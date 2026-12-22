import { existsSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import * as vscode from "vscode";
import {
	MISE_INSTALL_ALL,
	MISE_LIST_ALL_TOOLS,
	MISE_REVIEW_UNTRUSTED_CONFIG,
	MISE_RUN_LOCK,
	MISE_RUN_TASK,
	MISE_SHOW_BOOTSTRAP,
	MISE_SHOW_SETTINGS,
	MISE_SHOW_TASK_CACHE_MENU,
	MISE_TOGGLE_TRUST_OWN_EDITS,
	MISE_USE_TOOL,
	MISE_WATCH_TASK,
} from "../commands";
import {
	CONFIGURATION_FLAGS,
	isBootstrapCodeLensEnabled,
	isCodeLensEnabled,
	isMiseExtensionEnabled,
	shouldAutomaticallyTrustMiseConfigFiles,
	shouldTrustOwnEditsInParanoidMode,
} from "../configuration";
import type { MiseService } from "../miseService";
import { groupBootstrapEntriesByDeclaringTable } from "../utils/bootstrapDocument";
import {
	BOOTSTRAP_OK_STATES,
	type BootstrapEntry,
	getBootstrapSections,
	isBootstrapEntryPending,
} from "../utils/bootstrapUtils";
import { getConfigRoot } from "../utils/configIncludes";
import { expandPath } from "../utils/fileUtils";
import {
	countTools,
	describeFormatRequirement,
	formatLockfileChange,
	getBumps,
	getChangesOfLockfile,
	getExpectedLockfile,
	getLockfileFormat,
	getLockfileKind,
	type LockFlag,
	type LockfileChange,
} from "../utils/lockfile";
import { logger } from "../utils/logger";
import { getCachedTomlParser } from "../utils/miseFileParser";
import {
	findCacheEnabledTasks,
	formatBytes,
	formatCacheSummary,
	totalCacheSize,
} from "../utils/taskCache";
import { getLocalTaskName, qualifyTaskName } from "../utils/taskNames";
import { isMiseConfigFile } from "../utils/taskTemplates";

function createRunTaskCodeLens(
	taskName: string,
	range: vscode.Range,
): vscode.CodeLens {
	return new vscode.CodeLens(range, {
		title: "$(play) Run",
		tooltip: `Run task ${taskName}`,
		command: MISE_RUN_TASK,
		arguments: [taskName],
	});
}

function createWatchTaskCodeLens(
	taskName: string,
	range: vscode.Range,
): vscode.CodeLens {
	return new vscode.CodeLens(range, {
		title: "$(eye-watch) Watch",
		tooltip: `Watch task ${taskName}`,
		command: MISE_WATCH_TASK,
		arguments: [taskName],
	});
}

function createRunAndWatchTaskCodeLens(
	taskName: string,
	range: vscode.Range,
): vscode.CodeLens[] {
	return [
		createRunTaskCodeLens(taskName, range),
		createWatchTaskCodeLens(taskName, range),
	];
}

function createAddToolCodeLens(
	range: vscode.Range,
	filePath: string,
): vscode.CodeLens {
	return new vscode.CodeLens(range, {
		title: "$(add) Add tool",
		tooltip: "Add tool",
		command: MISE_USE_TOOL,
		arguments: [filePath],
	});
}

function addListToolsCodeLens(range: vscode.Range): vscode.CodeLens {
	return new vscode.CodeLens(range, {
		title: "$(list-unordered) List tools",
		tooltip: "List tools",
		command: MISE_LIST_ALL_TOOLS,
		arguments: [],
	});
}

function addSettingsListCodeLens(range: vscode.Range): vscode.CodeLens {
	return new vscode.CodeLens(range, {
		title: "$(gear) Manage settings",
		tooltip: "Manage settings",
		command: MISE_SHOW_SETTINGS,
		arguments: [],
	});
}

function createTaskCacheCodeLens(
	taskName: string,
	entries: MiseTaskCacheEntry[],
	range: vscode.Range,
): vscode.CodeLens {
	return new vscode.CodeLens(range, {
		title: entries.length
			? `$(database) Cache · ${formatBytes(totalCacheSize(entries))}`
			: "$(database) Cache",
		tooltip: `Task output cache of ${taskName} (${formatCacheSummary(entries)})`,
		command: MISE_SHOW_TASK_CACHE_MENU,
		arguments: [taskName],
	});
}

/** entries listed in a lens tooltip before it is summarised */
const MAX_LISTED = 10;

/** `[bootstrap.packages]` reads as `bootstrap.packages`, `[dotfiles]` as `dotfiles` */
function tableLabel(tablePath: string[]): string {
	return tablePath.join(".");
}

function createBootstrapCodeLens(
	tablePath: string[],
	entries: BootstrapEntry[],
	range: vscode.Range,
): vscode.CodeLens {
	const pending = entries.filter(isBootstrapEntryPending);
	const label = tableLabel(tablePath);

	// entries mise could not inspect here (a Linux section on macOS, docker
	// down) are not actionable: reporting them as pending would be a false
	// alarm, and reporting them as ok would claim a state nobody checked
	const converged = entries.filter((entry) =>
		BOOTSTRAP_OK_STATES.has(entry.state),
	);
	// `1/2 pending` reads the same way as the bootstrap tree view sections
	let title: string;
	if (pending.length) {
		title = `$(warning) Bootstrap · ${pending.length}/${entries.length} pending`;
	} else if (converged.length) {
		title = `$(check) Bootstrap · ${converged.length} ok`;
	} else {
		title = "$(circle-slash) Bootstrap · not applicable here";
	}

	const listed = (pending.length ? pending : entries).slice(0, MAX_LISTED);
	const detail = listed
		.map((entry) => `${entry.label} (${entry.state})`)
		.join("\n");
	const remaining = (pending.length || entries.length) - listed.length;

	return new vscode.CodeLens(range, {
		title,
		tooltip: `[${label}] (${entries.length} ${
			entries.length === 1 ? "entry" : "entries"
		})\n${detail}${remaining > 0 ? `\n+${remaining} more` : ""}`,
		command: MISE_SHOW_BOOTSTRAP,
		arguments: [label],
	});
}

function createInstallMissingToolsCodeLens(
	range: vscode.Range,
): vscode.CodeLens {
	return new vscode.CodeLens(range, {
		title: "$(cloud-download) Install missing tools",
		tooltip: "Install missing tools",
		command: MISE_INSTALL_ALL,
	});
}

/** a lens on a lockfile and its tooltip lists the changes */
function describeLockfileChanges(
	intro: string,
	changes: LockfileChange[],
): string {
	const listed = changes.slice(0, MAX_LISTED).map(formatLockfileChange);
	const remaining = changes.length - listed.length;
	return [
		intro,
		...listed,
		...(remaining > 0 ? [`+${remaining} more`] : []),
	].join("\n");
}

/** a lens running `mise lock`, once confirmed */
function createLockCodeLens(
	range: vscode.Range,
	title: string,
	tooltip: string,
	lock: { configRoot: string; flags: LockFlag[]; lockfile: string },
): vscode.CodeLens {
	return new vscode.CodeLens(range, {
		title,
		tooltip,
		command: MISE_RUN_LOCK,
		arguments: [lock],
	});
}

/**
 * Finding the newer versions a lockfile can be bumped to looks them up online.
 * The other lenses wait this long for them, enough for a cached result: the
 * bump lens otherwise comes once they are found.
 */
const BUMP_WAIT_MS = 200;

/** `mise lock` updates the local lockfile too */
const ALSO_LOCAL =
	"It also updates mise.local.lock, for the tools of mise.local.toml.";

export class MiseTomlCodeLensProvider implements vscode.CodeLensProvider {
	private _onDidChangeCodeLenses: vscode.EventEmitter<void> =
		new vscode.EventEmitter<void>();
	public readonly onDidChangeCodeLenses: vscode.Event<void> =
		this._onDidChangeCodeLenses.event;

	constructor(private miseService: MiseService) {
		vscode.workspace.onDidChangeTextDocument((e) => {
			if (!isMiseExtensionEnabled()) {
				return;
			}

			if (!isCodeLensEnabled()) {
				return;
			}

			if (e.document.fileName.endsWith(".toml")) {
				this._onDidChangeCodeLenses.fire();
			}
		});

		// the task cache lens reports state that changes without the document
		// being touched, e.g. when a cached task runs in a terminal
		const refresh = () => this.refresh();
		miseService.subscribeToTaskCacheEvent(refresh);
		miseService.subscribeToReloadEvent(refresh);
		miseService.subscribeToUntrustedConfigChange(refresh);
		vscode.workspace.onDidChangeConfiguration((event) => {
			if (
				event.affectsConfiguration(
					`mise.${CONFIGURATION_FLAGS.trustOwnEditsInParanoidMode}`,
				)
			) {
				refresh();
			}
		});

		// nothing is kept from before a save the user asked for: a config broken
		// by hand shows as broken instead of hiding behind the previous lenses
		miseService.subscribeToRetainedStateDropped((uri) => {
			if (uri) {
				this.lastGoodLenses.delete(uri.toString());
			} else {
				this.lastGoodLenses.clear();
			}
			refresh();
		});

		vscode.workspace.onDidCloseTextDocument((document) => {
			this.lastGoodLenses.delete(document.uri.toString());
		});
	}

	private refresh() {
		if (isMiseExtensionEnabled() && isCodeLensEnabled()) {
			this._onDidChangeCodeLenses.fire();
		}
	}

	private handleInTasksSection(i: number, lineContent: string) {
		const trimmedLine = lineContent.trim();
		const inlineName = trimmedLine.split("=")[0]?.trim();
		if (
			inlineName &&
			!inlineName.includes(".") &&
			!inlineName.startsWith("[")
		) {
			const taskName = inlineName.replace(/^["']|["']$/g, "");

			const startPos = new vscode.Position(i, lineContent.indexOf(taskName));
			const endPos = startPos.translate(0, taskName.length);
			return createRunAndWatchTaskCodeLens(
				taskName,
				new vscode.Range(startPos, endPos),
			);
		}

		return [];
	}

	private handleTaskFile(document: vscode.TextDocument): vscode.CodeLens[] {
		// we are already in a [tasks] section so valid patterns are
		// abc = '333' or "lint:test" = '333'
		// [abc] or ["lint:ci"]
		// run = '333'
		const codeLenses: vscode.CodeLens[] = [];
		const lines = document.getText().split("\n");

		let inTasksSection = true;
		for (let i = 0; i < lines.length; i++) {
			const lineContent = lines[i];
			if (!lineContent) {
				continue;
			}
			const trimmedLine = lineContent.trim();
			// a comment is never a task, even when it looks like one
			if (!trimmedLine || trimmedLine.startsWith("#")) continue;

			if (/\[.*]/.test(trimmedLine)) {
				inTasksSection = false;
			}

			if (inTasksSection) {
				codeLenses.push(...this.handleInTasksSection(i, lineContent));
			} else {
				const match = trimmedLine.match(/^\s*\[["']?(.*)["']?]/);

				if (match) {
					const taskName = match[1] || match[2] || match[3];

					if (taskName) {
						const taskPosition = lineContent.indexOf(taskName);
						const startPos = new vscode.Position(i, taskPosition);
						const endPos = startPos.translate(0, taskName.length);
						codeLenses.push(
							...createRunAndWatchTaskCodeLens(
								taskName,
								new vscode.Range(startPos, endPos),
							),
						);
					}
				}
			}
		}
		return codeLenses;
	}

	private async handleMiseTomlFile(document: vscode.TextDocument) {
		const codeLenses: vscode.CodeLens[] = [];
		const lines = document.getText().split("\n");

		let inTasksSection = false;

		for (let i = 0; i < lines.length; i++) {
			const lineContent = lines[i];
			if (!lineContent) {
				continue;
			}
			const trimmedLine = lineContent.trim();
			// a comment is never a task, even when it looks like one
			if (!trimmedLine || trimmedLine.startsWith("#")) continue;

			if (trimmedLine.trim().startsWith("[settings]")) {
				const range = new vscode.Range(
					new vscode.Position(i, 0),
					new vscode.Position(i, 0),
				);
				codeLenses.push(addSettingsListCodeLens(range));
			}

			if (trimmedLine.trim().startsWith("[tools]")) {
				const range = new vscode.Range(
					new vscode.Position(i, 0),
					new vscode.Position(i, 0),
				);
				codeLenses.push(createAddToolCodeLens(range, document.uri.path));
				codeLenses.push(addListToolsCodeLens(range));
				if (await this.miseService.hasMissingTools()) {
					codeLenses.push(createInstallMissingToolsCodeLens(range));
				}
				const lockfileLens = await this.configLockfileLens(document, range);
				if (lockfileLens) {
					codeLenses.push(lockfileLens);
				}
			}

			// Check if we're entering [tasks] section
			if (trimmedLine === "[tasks]") {
				inTasksSection = true;
				continue;
			}

			// Check if we're leaving [tasks] section (entering a new section)
			if (trimmedLine.startsWith("[") && trimmedLine !== "[tasks]") {
				inTasksSection = false;
			}

			const match = trimmedLine.match(
				/^\s*\[tasks\.(?:["']([^"']+)["']|([^\]]+))\]/,
			);
			// tasks.aaa = '3'
			const match2 = trimmedLine.match(
				/^\s*tasks\.["']?(.*)["']?\s*=\s*['"]?(.*)['"]?/,
			);

			if (match || match2) {
				const taskName = match
					? match[1] || match[2] || match[3]
					: match2
						? match2[1]
						: null;

				if (taskName) {
					const taskPosition = lineContent.indexOf(taskName);
					const startPos = new vscode.Position(i, taskPosition);
					const endPos = startPos.translate(0, taskName.length);
					codeLenses.push(
						...createRunAndWatchTaskCodeLens(
							taskName,
							new vscode.Range(startPos, endPos),
						),
					);
				}
			} else if (inTasksSection) {
				codeLenses.push(...this.handleInTasksSection(i, lineContent));
			}
		}

		return codeLenses;
	}

	/**
	 * Monorepo tasks must be run with their qualified name, not the local name
	 * found in the document
	 */
	private async qualifyTaskNamesInLenses(
		document: vscode.TextDocument,
		codeLenses: vscode.CodeLens[],
	): Promise<vscode.CodeLens[]> {
		const tasks = await this.miseService.getAllCachedTasks();
		const documentPath = expandPath(document.uri.fsPath);

		for (const codeLens of codeLenses) {
			const { command } = codeLens;
			if (
				command?.arguments?.length !== 1 ||
				(command.command !== MISE_RUN_TASK &&
					command.command !== MISE_WATCH_TASK)
			) {
				continue;
			}

			const localName = command.arguments[0];
			if (typeof localName !== "string") {
				continue;
			}

			command.arguments = [qualifyTaskName(tasks, localName, documentPath)];
		}

		return codeLenses;
	}

	/**
	 * A cache lens next to the run lens of every task that opts into the
	 * experimental output cache. Nothing is fetched for documents without one,
	 * so the common case costs a single TOML parse (already cached).
	 */
	private async addTaskCacheLenses(
		document: vscode.TextDocument,
		codeLenses: vscode.CodeLens[],
	): Promise<vscode.CodeLens[]> {
		const parsed = getCachedTomlParser(document)?.parsed;
		if (!parsed) {
			return codeLenses;
		}

		const cacheEnabledTasks = findCacheEnabledTasks(parsed);
		if (cacheEnabledTasks.size === 0) {
			return codeLenses;
		}

		// a cached task can run without the extension noticing (from a terminal,
		// or outside of the editor), so the entries have to be watched
		this.miseService.ensureTaskCacheWatcher();

		const cacheInfo = await this.miseService.getTaskCacheInfo();
		const withCacheLenses: vscode.CodeLens[] = [];
		for (const codeLens of codeLenses) {
			withCacheLenses.push(codeLens);

			const { command } = codeLens;
			// task names are already qualified at this point
			const taskName = command?.arguments?.[0];
			if (command?.command !== MISE_RUN_TASK || typeof taskName !== "string") {
				continue;
			}
			if (!cacheEnabledTasks.has(getLocalTaskName(taskName))) {
				continue;
			}

			const entries =
				cacheInfo.find((info) => info.task === taskName)?.entries ?? [];
			withCacheLenses.push(
				createTaskCacheCodeLens(taskName, entries, codeLens.range),
			);
		}

		return withCacheLenses;
	}

	/**
	 * One lens per `[bootstrap.*]` table declared in this document, reporting
	 * how many of its entries are not in their desired state. Documents without
	 * a bootstrap section never read the status, which is what keeps this cheap:
	 * `mise bootstrap status` inspects the machine.
	 */
	private async addBootstrapLenses(
		document: vscode.TextDocument,
		codeLenses: vscode.CodeLens[],
	): Promise<vscode.CodeLens[]> {
		if (!isBootstrapCodeLensEnabled()) {
			return codeLenses;
		}

		const parsed = getCachedTomlParser(document)?.parsed as
			| { bootstrap?: unknown; dotfiles?: unknown }
			| undefined;
		if (!parsed?.bootstrap && !parsed?.dotfiles) {
			return codeLenses;
		}

		// a config file being edited does not parse, and every mise query fails
		// until it does. Never let that drop the lenses of the other features
		const status = await this.miseService.getBootstrapStatus().catch(() => {
			logger.debug("Skipping bootstrap lenses: could not read the status");
			return undefined;
		});
		if (!status) {
			return codeLenses;
		}

		// the status merges every config file, and an entry is not always written
		// in the table it is reported under, so the grouping is resolved against
		// this document rather than taken from the status
		const entries = getBootstrapSections(status).flatMap(
			(section) => section.entries,
		);

		return [
			...codeLenses,
			...groupBootstrapEntriesByDeclaringTable(document, entries).map(
				(section) =>
					createBootstrapCodeLens(
						section.tablePath,
						section.entries,
						section.range,
					),
			),
		];
	}

	/**
	 * Lenses of the last resolution that read a valid config, per document.
	 *
	 * With auto save on, a config file reaches disk half typed: mise then fails
	 * every query until the file parses again, and returning nothing would make
	 * the lenses blink out and the editor jump on nearly every keystroke. The
	 * previous lenses are shown instead until the file parses again. Their
	 * ranges can be a few lines off while typing, which is invisible next to
	 * the whole set disappearing and coming back.
	 */
	private readonly lastGoodLenses = new Map<string, vscode.CodeLens[]>();

	public async provideCodeLenses(
		document: vscode.TextDocument,
	): Promise<vscode.CodeLens[]> {
		if (!isMiseExtensionEnabled()) {
			return [];
		}

		if (!isCodeLensEnabled()) {
			return [];
		}

		// mise reads nothing else from a file it does not load
		const notLoadedLens = await this.notLoadedConfigLens(document);
		if (notLoadedLens) {
			return [notLoadedLens];
		}

		try {
			const codeLenses = await this.resolveCodeLenses(document);
			this.lastGoodLenses.set(document.uri.toString(), codeLenses);
			return codeLenses;
		} catch (error) {
			const previous = this.lastGoodLenses.get(document.uri.toString());
			if (!previous) {
				throw error;
			}
			logger.debug(
				`Keeping the previous code lenses of ${document.fileName}: ${error}`,
			);
			return previous;
		}
	}

	/**
	 * On top of a config file mise does not read: one that is not trusted, or
	 * that the user told it to ignore
	 */
	private async notLoadedConfigLens(
		document: vscode.TextDocument,
	): Promise<vscode.CodeLens | undefined> {
		const documentPath = expandPath(document.uri.fsPath);
		const top = new vscode.Position(0, 0);

		if (this.miseService.untrustedConfigFiles.includes(documentPath)) {
			return new vscode.CodeLens(new vscode.Range(top, top), {
				title: "$(shield) Not trusted. File not loaded",
				tooltip: "Trust this file, or read it first",
				command: MISE_REVIEW_UNTRUSTED_CONFIG,
			});
		}

		if ((await this.miseService.getIgnoredConfigFiles()).has(documentPath)) {
			return new vscode.CodeLens(new vscode.Range(top, top), {
				title: "$(eye-closed) Ignored by mise. File not loaded",
				tooltip: "mise ignores this file, as you asked. Click to trust it",
				command: MISE_REVIEW_UNTRUSTED_CONFIG,
				arguments: [documentPath],
			});
		}
		return undefined;
	}

	/**
	 * In paranoid mode, every change to a config file has to be approved again.
	 * Whether the user's own edits are approved without asking is one click away.
	 */
	private async paranoidModeLenses(): Promise<vscode.CodeLens[]> {
		if (!(await this.miseService.isParanoidMode())) {
			return [];
		}

		const top = new vscode.Position(0, 0);
		const range = new vscode.Range(top, top);
		const lenses = [
			new vscode.CodeLens(range, {
				title: "$(shield) Paranoid mode",
				tooltip: "mise asks to trust this file again after every change",
				command: "workbench.action.openSettings",
				arguments: [`mise.${CONFIGURATION_FLAGS.trustOwnEditsInParanoidMode}`],
			}),
		];

		// without automatic trust, the own edits are not trusted either
		if (shouldAutomaticallyTrustMiseConfigFiles()) {
			const trustOwnEdits = shouldTrustOwnEditsInParanoidMode();
			lenses.push(
				new vscode.CodeLens(range, {
					// a state, not an action: next to "Paranoid mode", a bare
					// "Trust my own edits" reads as if it were on
					title: `Trust my own edits: ${trustOwnEdits ? "on" : "off"}`,
					tooltip: trustOwnEdits
						? "On: a file you save in VS Code is trusted again. Click to be asked instead"
						: "Off: you are asked after every edit, yours included. Click to trust the files you save in VS Code",
					command: MISE_TOGGLE_TRUST_OWN_EDITS,
				}),
			);
		}
		return lenses;
	}

	/**
	 * The config root of a config file of the workspace, when mise can report
	 * on its lockfile. The global config, whose root is the home directory, has
	 * its own lockfile, that `mise lock --global` updates.
	 */
	private async lockfileConfigRoot(
		document: vscode.TextDocument,
		configPath: string,
	): Promise<string | undefined> {
		const configRoot = getConfigRoot(configPath);
		if (
			!vscode.workspace.getWorkspaceFolder(document.uri) ||
			configRoot === expandPath(os.homedir()) ||
			!(await this.miseService.supportsLockfileLenses())
		) {
			return undefined;
		}
		// lockfile = false: lockfiles are off
		if ((await this.miseService.getLockfileSetting(configRoot)) === false) {
			return undefined;
		}
		return configRoot;
	}

	/**
	 * On top of `mise.lock`: whether it has every tool of the config, the newer
	 * versions it can be bumped to, and whether its format is the latest one.
	 * Only for the lockfile of a config file mise loads: mise does not report
	 * on the others, such as the one of a directory without config.
	 */
	private async lockfileLenses(
		document: vscode.TextDocument,
	): Promise<vscode.CodeLens[]> {
		const kind = getLockfileKind(document.fileName);
		const lockfilePath = expandPath(document.uri.fsPath);
		const configPath = (await this.miseService.getCurrentConfigFiles()).find(
			(config) => {
				const expected = getExpectedLockfile(config);
				return expected && expandPath(expected) === lockfilePath;
			},
		);
		const configRoot =
			configPath && (await this.lockfileConfigRoot(document, configPath));
		if (!kind || !configRoot) {
			return [];
		}

		const name = path.basename(lockfilePath);
		const top = new vscode.Range(
			new vscode.Position(0, 0),
			new vscode.Position(0, 0),
		);
		const localFlags: LockFlag[] = kind.local ? ["--local"] : [];
		const alsoLocal = kind.local ? "" : `\n${ALSO_LOCAL}`;
		const lenses: vscode.CodeLens[] = [];

		const [changes, bumpChanges] = await Promise.all([
			this.miseService
				.getLockfileChanges(configRoot)
				.then((all) => getChangesOfLockfile(all, lockfilePath))
				.catch((error) => {
					logger.debug(`Could not check ${name}: ${error}`);
					return undefined;
				}),
			this.lockfileBumps(configRoot, lockfilePath),
		]);

		if (changes) {
			lenses.push(
				changes.length
					? createLockCodeLens(
							top,
							`$(warning) ${countTools(changes.length)} out of sync · Update`,
							describeLockfileChanges(
								`The config changed since ${name} was written. mise lock updates it:`,
								changes,
							) + alsoLocal,
							{ configRoot, flags: localFlags, lockfile: lockfilePath },
						)
					: createLockCodeLens(
							top,
							"$(check) In sync",
							`${name} has every tool of the config. Click to refresh their checksums and URLs with mise lock.${alsoLocal}`,
							{ configRoot, flags: localFlags, lockfile: lockfilePath },
						),
			);
		}

		const bumps = bumpChanges && getBumps(bumpChanges, changes ?? []);
		if (bumps?.length) {
			lenses.push(
				createLockCodeLens(
					top,
					`$(arrow-up) Bump ${countTools(bumps.length)}`,
					describeLockfileChanges(
						"mise lock --bump moves to the newest versions the config allows, without installing them:",
						bumps,
					) + alsoLocal,
					{
						configRoot,
						flags: [...localFlags, "--bump"],
						lockfile: lockfilePath,
					},
				),
			);
		}

		const format = getLockfileFormat(document.getText());
		const latest = await this.miseService.getLatestLockfileFormat();
		if (latest && format < latest.format) {
			lenses.push(
				createLockCodeLens(
					top,
					`$(versions) Upgrade format v${format} → v${latest.format}`,
					`mise lock --upgrade rewrites ${name} in format ${latest.format}. ${describeFormatRequirement(latest)}${alsoLocal}`,
					{
						configRoot,
						flags: [...localFlags, "--upgrade"],
						lockfile: lockfilePath,
					},
				),
			);
		}

		return lenses;
	}

	/**
	 * The changes of `mise lock --bump` to a lockfile. Undefined when they
	 * cannot be looked up, or not yet: the lenses are refreshed once they are.
	 */
	private async lockfileBumps(
		configRoot: string,
		lockfilePath: string,
	): Promise<LockfileChange[] | undefined> {
		const bumps = this.miseService
			.getLockfileChanges(configRoot, { bump: true })
			.then((all) => getChangesOfLockfile(all, lockfilePath));

		let timer: ReturnType<typeof setTimeout> | undefined;
		const waited = new Promise<"waited">((resolve) => {
			timer = setTimeout(() => resolve("waited"), BUMP_WAIT_MS);
		});
		try {
			const result = await Promise.race([bumps, waited]);
			if (result === "waited") {
				// kept by mise service, the next lenses have them
				bumps.then(
					() => this.refresh(),
					() => {},
				);
				return undefined;
			}
			return result;
		} catch (error) {
			logger.debug(`Could not look up newer versions to lock: ${error}`);
			return undefined;
		} finally {
			clearTimeout(timer);
		}
	}

	/**
	 * Next to the tools of a config file: its lockfile is missing, when mise
	 * is set to create one, or it does not match the config
	 */
	private async configLockfileLens(
		document: vscode.TextDocument,
		range: vscode.Range,
	): Promise<vscode.CodeLens | undefined> {
		const configPath = expandPath(document.uri.fsPath);
		const lockfile = getExpectedLockfile(configPath);
		const configRoot =
			lockfile && (await this.lockfileConfigRoot(document, configPath));
		if (!lockfile || !configRoot) {
			return undefined;
		}

		const exists = existsSync(lockfile);
		// lockfile unset: mise does not create one, nor does this suggest it.
		// MISE_LOCKFILE=1 reads as true but works the same way.
		if (
			!exists &&
			((await this.miseService.getLockfileSetting(configRoot)) !== true ||
				process.env.MISE_LOCKFILE)
		) {
			return undefined;
		}

		const changes = await this.miseService
			.getLockfileChanges(configRoot)
			.then((all) => getChangesOfLockfile(all, lockfile))
			.catch((error) => {
				logger.debug(`Could not check the lockfile: ${error}`);
				return undefined;
			});
		if (!changes?.length) {
			return undefined;
		}

		const name = path.basename(lockfile);
		const local = getLockfileKind(lockfile)?.local ?? false;
		const flags: LockFlag[] = local ? ["--local"] : [];
		if (!exists) {
			return createLockCodeLens(
				range,
				`$(lock) Create ${name}`,
				`mise lock writes the versions of these tools to ${name}, without installing them. ${
					local
						? "Keep it out of git, like mise.local.toml."
						: "Commit it so that every machine installs the same versions."
				}`,
				{ configRoot, flags, lockfile },
			);
		}
		return createLockCodeLens(
			range,
			`$(warning) ${name} out of date`,
			describeLockfileChanges(
				`${name} does not match the config. mise lock updates it:`,
				changes,
			) + (local ? "" : `\n${ALSO_LOCAL}`),
			{ configRoot, flags, lockfile },
		);
	}

	private async resolveCodeLenses(
		document: vscode.TextDocument,
	): Promise<vscode.CodeLens[]> {
		if (getLockfileKind(document.fileName)) {
			return this.lockfileLenses(document);
		}
		if (!document.fileName.endsWith(".toml")) {
			return [];
		}

		const files = await this.miseService.getCurrentConfigFiles();
		// mise lists no config file at all only when it could not read them, and
		// the caller keeps the previous lenses rather than blanking the document.
		// A non-empty list that leaves this document out is an answer, not a
		// failure: the file really is not part of the configuration
		if (files.length === 0) {
			throw new Error("mise returned no config file");
		}
		const documentPath = expandPath(document.uri.fsPath);
		if (!files.includes(documentPath)) {
			return [];
		}

		// a task file (`task_config.includes`) is a task source that mise does
		// not list as a config file. The file name cannot tell them apart:
		// `conf.d/*.toml` or `config.local.toml` are config files too
		const codeLenses = (await isMiseConfigFile(this.miseService, documentPath))
			? [
					...(await this.paranoidModeLenses()),
					...(await this.handleMiseTomlFile(document)),
				]
			: this.handleTaskFile(document);

		return this.addBootstrapLenses(
			document,
			await this.addTaskCacheLenses(
				document,
				await this.qualifyTaskNamesInLenses(document, codeLenses),
			),
		);
	}
}
