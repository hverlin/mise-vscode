import { existsSync } from "node:fs";
import path from "node:path";
import * as vscode from "vscode";
import {
	MISE_CONFIGURE_ALL_SDK_PATHS,
	MISE_CONFIGURE_SDK_PATH,
	MISE_COPY_TOOL_BIN_PATH,
	MISE_COPY_TOOL_INSTALL_PATH,
	MISE_INSTALL_ALL,
	MISE_INSTALL_TOOL,
	MISE_OPEN_FILE,
	MISE_OPEN_TOOL_DEFINITION,
	MISE_OPEN_TOOL_REPOSITORY,
	MISE_RELOAD,
	MISE_REMOVE_TOOL,
	MISE_RUN_LOCK,
	MISE_USE_TOOL,
	MISE_USE_TOOL_TOP_MENU,
} from "../commands";
import {
	getIgnoreList,
	getIncludeList,
	isMiseExtensionEnabled,
	shouldIncludeGlobalTools,
	shouldShowCustomExtensionConfigWarnings,
	shouldUseShims,
	shouldUseSymLinks,
} from "../configuration";
import type { MiseService } from "../miseService";
import { configureExtension } from "../utils/configureExtensionUtil";
import {
	compareSourcePaths,
	displayPathRelativeTo,
	expandPath,
	isWindows,
} from "../utils/fileUtils";
import {
	describeLockCommand,
	LOCK_FLAGS,
	type LockFlag,
} from "../utils/lockfile";
import { logger } from "../utils/logger";
import { findToolPosition } from "../utils/miseFileParser";
import {
	getWebsiteForTool,
	UNPARSED_CONFIG_DESCRIPTION,
	UNPARSED_CONFIG_TOOLTIP,
} from "../utils/miseUtilts";
import {
	type ConfigurableExtension,
	getAllConfigurableExtensions,
} from "../utils/supportedExtensions";
import { expandToolNames } from "../utils/toolNameMatching";
import { hasToolVersion } from "../utils/toolSearch";
import { buildMiseErrorItems, type MiseErrorItem } from "./miseErrorItems";
import { pickToolToUse } from "./toolPicker";

type TreeItem = ToolsSourceItem | ToolItem | MiseErrorItem;

export class MiseToolsProvider implements vscode.TreeDataProvider<TreeItem> {
	private _onDidChangeTreeData = new vscode.EventEmitter<
		TreeItem | undefined | null | void
	>();
	readonly onDidChangeTreeData = this._onDidChangeTreeData.event;

	constructor(private miseService: MiseService) {}

	refresh(): void {
		this._onDidChangeTreeData.fire();
	}

	getTreeItem(element: TreeItem): vscode.TreeItem {
		return element;
	}

	async getToolsSourceItems() {
		const [tools, configFiles] = await Promise.all([
			this.miseService.getCurrentToolsIncludingMonorepo(),
			this.miseService.getMiseConfigFiles(),
		]);

		const toolsBySource = this.groupToolsBySource(tools);
		for (const configFile of configFiles) {
			if (!toolsBySource[configFile.path]) {
				toolsBySource[configFile.path] = [];
			}
			toolsBySource[configFile.path]?.push(
				...configFile.tools
					.filter(
						(tool) =>
							!tools.find(
								(t) => t.name === tool && t.source?.path === configFile.path,
							),
					)
					.map((tool) => ({
						name: tool,
						version: "",
						source: { type: "file", path: configFile.path },
						requested_version: "",
						installed: true,
						active: false,
						install_path: "-",
					})),
			);
		}

		const currentWorkspaceFolderPath =
			this.miseService.getCurrentWorkspaceFolderPath();

		return Object.entries(toolsBySource)
			.filter(
				// an empty group is an "add tool here" affordance, which only makes
				// sense for toml files
				([source, tools]) => tools.length > 0 || source.endsWith(".toml"),
			)
			.sort(([sourceA], [sourceB]) =>
				compareSourcePaths(sourceA, sourceB, currentWorkspaceFolderPath),
			)
			.map(
				([source, tools]) =>
					new ToolsSourceItem(
						currentWorkspaceFolderPath || "",
						source,
						tools,
						this.miseService.isConfigFileUnparsed(source),
					),
			);
	}

	async getChildren(element?: TreeItem): Promise<TreeItem[]> {
		if (!isMiseExtensionEnabled()) {
			return [];
		}

		if (!element) {
			try {
				return await this.getToolsSourceItems();
			} catch (error) {
				logger.info("Failed to get tools source items", error);
				vscode.commands.executeCommand(
					"setContext",
					"mise.toolsProviderError",
					true,
				);
				// say what mise said, with the actions that help for it
				return buildMiseErrorItems(error, "tools");
			}
		}

		if (element instanceof ToolsSourceItem) {
			return element.tools.map((tool) => new ToolItem(tool));
		}

		return [];
	}

	private groupToolsBySource(tools: MiseTool[]): Record<string, MiseTool[]> {
		const groupedTools: Record<string, MiseTool[]> = {};
		for (const tool of tools) {
			const source = tool.source?.path || "Unknown";
			if (!groupedTools[source]) {
				groupedTools[source] = [];
			}
			groupedTools[source].push(tool);
		}
		return groupedTools;
	}
}

class ToolsSourceItem extends vscode.TreeItem {
	constructor(
		readonly workspaceFolderPath: string,
		public readonly source: string,
		public readonly tools: MiseTool[],
		unparsed = false,
	) {
		const pathShown = displayPathRelativeTo(source, workspaceFolderPath);

		super(
			pathShown,
			tools.length === 0
				? vscode.TreeItemCollapsibleState.None
				: pathShown.startsWith("/") || pathShown.startsWith("~")
					? vscode.TreeItemCollapsibleState.Collapsed
					: vscode.TreeItemCollapsibleState.Expanded,
		);

		this.tooltip = unparsed
			? UNPARSED_CONFIG_TOOLTIP
			: `Source: ${source}
Number of tools: ${tools.length}`;
		if (unparsed) {
			this.iconPath = new vscode.ThemeIcon(
				"warning",
				new vscode.ThemeColor("list.warningForeground"),
			);
		}

		this.contextValue = "miseToolGroup";
		if (unparsed) {
			this.description = UNPARSED_CONFIG_DESCRIPTION;
			return;
		}
		this.description = `(${
			tools.length === 0
				? "no tools"
				: `${tools.length} tool${tools.length > 1 ? "s" : ""}`
		})`;
		if (tools.length === 0) {
			this.collapsibleState = vscode.TreeItemCollapsibleState.None;
			this.iconPath = new vscode.ThemeIcon("chevron-right");
			this.command = {
				command: MISE_OPEN_FILE,
				title: "Open file",
				arguments: [this.source],
			};
		} else {
			// resourceUri + ThemeIcon.File renders the icon theme's file icon
			this.resourceUri = vscode.Uri.file(expandPath(source));
			this.iconPath = vscode.ThemeIcon.File;
		}
	}
}

class ToolItem extends vscode.TreeItem {
	tool: MiseTool;
	constructor(tool: MiseTool) {
		super(
			[tool.name, tool.version].filter(Boolean).join(" "),
			vscode.TreeItemCollapsibleState.None,
		);
		this.description = tool.lazy
			? `${tool.requested_version} · installs on first use`
			: tool.requested_version;
		this.tool = tool;
		this.tooltip = `Tool: ${tool.name}
Version: ${tool.version}
Requested Version: ${tool.requested_version}
Source: ${tool.source?.path || "Unknown"}
Activated: ${tool.active}
Installed: ${tool.installed}${tool.lazy ? " (lazy, installs on first use)" : ""}
Install Path: ${tool.install_path}`;

		this.iconPath = this.getToolIcon(tool);
		this.contextValue = !tool.version
			? ""
			: tool.installed
				? "tool-installed"
				: "tool-notinstalled";

		if (tool.source?.path) {
			this.command = {
				command: MISE_OPEN_TOOL_DEFINITION,
				title: "Open Tool Definition",
				arguments: [tool],
			};
		}
	}

	private getToolIcon(tool: MiseTool): vscode.ThemeIcon {
		if (tool.lazy) {
			return new vscode.ThemeIcon("cloud-download");
		}
		if (!tool.installed) {
			return new vscode.ThemeIcon("alert");
		}
		if (tool.active) {
			return new vscode.ThemeIcon("check");
		}
		return new vscode.ThemeIcon("circle-filled");
	}
}

export type ConfigureAllSdkPathsOptions = {
	/**
	 * false only keeps the tool symlinks up to date, without touching the
	 * settings (`mise.configureExtensionsUseSymLinks` without
	 * `mise.configureExtensionsAutomatically`)
	 */
	writeSettings?: boolean;
};

export function registerToolsCommands(
	context: vscode.ExtensionContext,
	miseService: MiseService,
) {
	// Tool names are matched against both the name a tool is declared with in
	// mise.toml and its registry equivalents (short name <-> backend source),
	// so `shfmt` and `aqua:mvdan/sh` both match either declaration
	const buildConfigurableExtensionsLookup = async () => {
		const allExtensions = getAllConfigurableExtensions();

		const extByToolName = new Map<string, ConfigurableExtension[]>();
		for (const ext of allExtensions) {
			for (const toolName of ext.toolNames) {
				const existing = extByToolName.get(toolName) ?? [];
				existing.push(ext);
				extByToolName.set(toolName, existing);
			}
		}

		const registry = await miseService.miseRegistry();
		const forToolName = (toolName: string) => {
			const extensions = new Set<ConfigurableExtension>();
			for (const name of expandToolNames(toolName, registry)) {
				for (const ext of extByToolName.get(name) ?? []) {
					extensions.add(ext);
				}
			}
			return [...extensions];
		};

		return { allExtensions, forToolName };
	};

	context.subscriptions.push(
		vscode.commands.registerCommand(
			MISE_OPEN_TOOL_DEFINITION,
			async (tool: MiseTool | string | undefined) => {
				let selectedTool = tool;
				if (typeof selectedTool === "string") {
					const tools = await miseService.getCurrentTools();
					selectedTool = tools.find((t) => t.name === tool);
				}
				if (!selectedTool) {
					const tools = await miseService.getCurrentTools();
					const toolNames = tools.map(
						(tool) => `${tool.name} | ${tool.version}`,
					);
					const selectedToolName = await vscode.window.showQuickPick(
						toolNames,
						{ canPickMany: false, placeHolder: "Select a tool to open" },
					);
					selectedTool = tools.find(
						(tool) => `${tool.name} | ${tool.version}` === selectedToolName,
					);
				}

				if (!selectedTool?.source?.path) {
					return;
				}

				const document = await vscode.workspace.openTextDocument(
					selectedTool.source.path,
				);
				const editor = await vscode.window.showTextDocument(document);
				const range = findToolPosition(document, selectedTool.name);
				if (range) {
					editor.selection = new vscode.Selection(range.start, range.end);
					editor.revealRange(range, vscode.TextEditorRevealType.InCenter);
				}
			},
		),

		vscode.commands.registerCommand(
			MISE_REMOVE_TOOL,
			async (inputTool: undefined | MiseTool | ToolItem) => {
				let tool = inputTool;
				if (!tool) {
					const tools = await miseService.getCurrentTools();
					const toolNames = tools
						.filter((tool) => tool.installed)
						.map((tool) => `${tool.name} ${tool.version}`);

					const selectedToolName = await vscode.window.showQuickPick(
						toolNames,
						{ canPickMany: false, placeHolder: "Select a tool to remove" },
					);

					tool = tools.find(
						(tool) => `${tool.name} ${tool.version}` === selectedToolName,
					);
				} else if (inputTool instanceof ToolItem) {
					tool = inputTool.tool;
				}

				if (!tool) {
					return;
				}

				tool = tool as MiseTool;
				await miseService.removeToolInConsole(tool.name, tool.version);
				if (tool.source?.path.endsWith(".toml")) {
					const removeToolFromConfigFile = await vscode.window.showQuickPick(
						["Yes", "No"],
						{
							placeHolder: `Remove tool from configuration file? ${tool.source.path}`,
							ignoreFocusOut: true,
						},
					);
					if (removeToolFromConfigFile === "Yes") {
						await miseService.rmUseTool(
							expandPath(tool.source?.path || ""),
							tool.name,
						);
					}
				}
			},
		),

		vscode.commands.registerCommand(
			MISE_INSTALL_TOOL,
			async (inputTool: undefined | MiseTool | ToolItem) => {
				let tool = inputTool;
				if (!tool) {
					const tools = await miseService.getCurrentTools();
					const toolNames = tools
						.filter((tool) => !tool.installed)
						.map((tool) => `${tool.name} ${tool.version}`);
					const selectedToolName = await vscode.window.showQuickPick(
						toolNames,
						{ canPickMany: false, placeHolder: "Select a tool to install" },
					);
					tool = tools.find(
						(tool) => `${tool.name} ${tool.version}` === selectedToolName,
					);
				} else if (inputTool instanceof ToolItem) {
					tool = inputTool.tool;
				}

				if (!tool) {
					return;
				}

				tool = tool as MiseTool;
				await miseService.runMiseToolActionInConsole(
					["install", `${tool.name}@${tool.requested_version}`],
					"Install Tool",
				);
			},
		),
		vscode.commands.registerCommand(MISE_INSTALL_ALL, async () => {
			await miseService.runMiseToolActionInConsole(["install"], "Install Tool");
			await vscode.commands.executeCommand(MISE_RELOAD);
		}),
		vscode.commands.registerCommand(
			MISE_RUN_LOCK,
			async (
				lock:
					| { configRoot?: unknown; flags?: unknown; lockfile?: unknown }
					| undefined,
			) => {
				const configRoot =
					typeof lock?.configRoot === "string" ? lock.configRoot : undefined;
				// the command can be run from anywhere, e.g. a link in a hover
				const flags = Array.isArray(lock?.flags)
					? lock.flags.filter((flag): flag is LockFlag =>
							LOCK_FLAGS.includes(flag),
						)
					: [];
				const lockfile =
					typeof lock?.lockfile === "string" ? lock.lockfile : undefined;
				const args = [
					...(configRoot ? ["-C", configRoot] : []),
					"lock",
					...flags,
				];
				// what runs in the terminal, as it is written there
				const command = miseService.createMiseCommand(args);
				if (!command) {
					return;
				}

				const { question, detail, action, warning } = describeLockCommand(
					flags,
					lockfile
						? path.basename(lockfile)
						: flags.includes("--local")
							? "mise.local.lock"
							: "mise.lock",
					lockfile ? existsSync(lockfile) : true,
					flags.includes("--upgrade")
						? await miseService.getLatestLockfileFormat()
						: undefined,
				);
				const options = { modal: true, detail: `${detail}\n\n${command}` };
				const selection = warning
					? await vscode.window.showWarningMessage(question, options, action)
					: await vscode.window.showInformationMessage(
							question,
							options,
							action,
						);
				if (selection !== action) {
					return;
				}

				await miseService.runMiseToolActionInConsole(
					args,
					`Lock ${flags.join(" ")}`.trim(),
				);
			},
		),
		vscode.commands.registerCommand(MISE_USE_TOOL_TOP_MENU, async () => {
			await vscode.commands.executeCommand(MISE_USE_TOOL);
		}),
		vscode.commands.registerCommand(
			MISE_USE_TOOL,
			async (path: string | ToolsSourceItem | undefined) => {
				let selectedPath = path;
				if (!selectedPath) {
					selectedPath = await vscode.window.showQuickPick(
						await miseService.getMiseTomlConfigFilePathsEvenIfMissing(),
						{ placeHolder: "Select a configuration file" },
					);
				} else if (selectedPath instanceof ToolsSourceItem) {
					selectedPath = path instanceof ToolsSourceItem ? path.source : path;
				}

				if (!selectedPath) {
					return;
				}

				const selection = await pickToolToUse(miseService);
				if (!selection) {
					return;
				}

				let selectedToolName = selection;
				// a tool typed with its version, e.g. `npm:prettier@3`, is used as is
				if (!hasToolVersion(selection)) {
					const availableVersions =
						await miseService.listRemoteVersions(selectedToolName);
					const selectedVersion = await vscode.window.showQuickPick(
						["latest"].concat(availableVersions),
						{
							placeHolder: "Select a version to use",
							canPickMany: false,
						},
					);
					if (!selectedVersion) {
						return;
					}
					selectedToolName = `${selectedToolName}@${selectedVersion}`;
				}

				const normalizedPath = isWindows
					? selectedPath.replace(/\\/g, "/").replace(/^\//, "")
					: selectedPath;

				await miseService.runMiseToolActionInConsole(
					["use", "--path", normalizedPath, selectedToolName],
					"Use Tool",
				);
			},
		),

		vscode.commands.registerCommand(
			MISE_COPY_TOOL_INSTALL_PATH,
			async (providedTool: MiseTool | ToolItem) => {
				let tool = providedTool;
				if (tool instanceof ToolItem) {
					tool = tool.tool;
				}

				if (!tool) {
					return;
				}

				await vscode.env.clipboard.writeText(tool.install_path);
				vscode.window.showInformationMessage(
					`Copied install path to clipboard: ${tool.install_path}`,
				);
			},
		),

		vscode.commands.registerCommand(
			MISE_COPY_TOOL_BIN_PATH,
			async (providedTool: MiseTool | ToolItem) => {
				let tool = providedTool;
				if (tool instanceof ToolItem) {
					tool = tool.tool;
				}

				if (!tool) {
					return;
				}

				const binPath = await miseService.getAllBinsForTool(tool.name);
				await vscode.env.clipboard.writeText(binPath.join("\n"));
				vscode.window.showInformationMessage(
					`Copied bin paths to clipboard: ${binPath}`,
				);
			},
		),

		vscode.commands.registerCommand(
			MISE_OPEN_TOOL_REPOSITORY,
			async (providedTool: MiseTool | ToolItem | undefined) => {
				let tool = providedTool;
				if (!tool) {
					const tools = await miseService.getCurrentTools();
					const toolNames = tools.map((tool) => tool.name);
					const selectedToolName = await vscode.window.showQuickPick(
						toolNames,
						{ canPickMany: false, placeHolder: "Select a tool to open" },
					);
					tool = tools.find((tool) => tool.name === selectedToolName);
				}

				if (tool instanceof ToolItem) {
					tool = tool.tool;
				}

				if (!tool) {
					return;
				}

				const toolInfo = await miseService.miseToolInfo(tool.name);
				if (!toolInfo) {
					return;
				}

				const uri = await getWebsiteForTool(toolInfo);
				if (!uri) {
					return;
				}
				vscode.env.openExternal(vscode.Uri.parse(uri));
			},
		),

		vscode.commands.registerCommand(
			MISE_CONFIGURE_SDK_PATH,
			async (toolName: string | undefined) => {
				let selectedToolName = toolName;

				const { forToolName } = await buildConfigurableExtensionsLookup();
				const tools = await miseService.getCurrentTools();
				const configurableTools = tools.filter((tool) => {
					return forToolName(tool.name).some((configurableExtension) => {
						return vscode.extensions.getExtension(
							configurableExtension.extensionId,
						);
					});
				});

				if (!configurableTools.length) {
					vscode.window.showErrorMessage(
						"No configurable tools found. Please install a tool first.",
					);
					return;
				}

				if (selectedToolName && !forToolName(selectedToolName).length) {
					vscode.window.showErrorMessage(
						`Tool ${toolName} is not configurable (not supported yet)`,
					);
					return;
				}

				if (!toolName) {
					selectedToolName = await vscode.window.showQuickPick(
						configurableTools.map((tool) => tool.name),
						{ canPickMany: false, placeHolder: "Select a tool to configure" },
					);
				}

				if (!selectedToolName) {
					return;
				}

				const useMiseShims = await vscode.window.showQuickPick(
					shouldUseShims() ? ["Yes", "No"] : ["No", "Yes"],
					{
						placeHolder: `Use mise shims for ${selectedToolName}? (recommended as it will automatically load environment variables)`,
						ignoreFocusOut: true,
					},
				);

				if (!useMiseShims) {
					return;
				}

				const selectedTool = configurableTools.find(
					(tool) => tool.name === selectedToolName,
				);
				const configurableExtensions = forToolName(selectedToolName);

				if (!configurableExtensions.length || !selectedTool) {
					return;
				}

				const miseConfig = await miseService.getMiseConfiguration();
				const useSymLinks = shouldUseSymLinks();
				const useShims = useMiseShims === "Yes";
				if (useShims) {
					// the settings point at the mise shims, so they must exist first
					await miseService.miseReshim();
				}
				for (const configurableExtension of configurableExtensions) {
					configureExtension({
						tool: selectedTool,
						miseConfig,
						configurableExtension,
						useShims,
						miseService,
						useSymLinks,
					})
						.then(({ configurableExtension, updatedKeys }) => {
							if (updatedKeys.length === 0) {
								return;
							}

							vscode.window
								.showInformationMessage(
									`Mise: Extension ${configurableExtension.extensionId} configured.\n(updated: ${updatedKeys.join("\n")})`,
									"Show settings",
								)
								.then((selection) => {
									if (selection === "Show settings") {
										vscode.commands.executeCommand(
											"workbench.action.openWorkspaceSettingsFile",
										);
									}
								});
						})
						.catch((error) => {
							logger.error(
								`Failed to configure the extension ${configurableExtension.extensionId} for ${selectedTool.name}: ${error}`,
							);
						});
				}
			},
		),
		vscode.commands.registerCommand(
			MISE_CONFIGURE_ALL_SDK_PATHS,
			async (options?: ConfigureAllSdkPathsOptions) => {
				// from the command palette, the settings are written
				const writeSettings = options?.writeSettings !== false;
				if (shouldUseShims()) {
					// the settings point at the mise shims, so they must exist first
					await miseService.miseReshim();
				}

				const ignoreList = getIgnoreList();
				const includeList = getIncludeList();

				const { allExtensions, forToolName } =
					await buildConfigurableExtensionsLookup();

				// each folder of a multi-root workspace gets the settings of its own
				// mise config, written at folder scope. A single-folder window keeps
				// the plain workspace-wide settings.
				const workspaceFolders = vscode.workspace.workspaceFolders ?? [];
				const primaryFolderPath = miseService.getCurrentWorkspaceFolderPath();
				const folders: Array<vscode.WorkspaceFolder | undefined> =
					workspaceFolders.length > 1 ? [...workspaceFolders] : [undefined];

				const miseConfig = await miseService.getMiseConfiguration();
				const notificationContent: string[] = [];
				const allTools: MiseTool[] = [];

				for (const folder of folders) {
					const folderService = folder
						? miseService.forWorkspaceFolder(folder.uri.fsPath)
						: miseService;

					const tools = shouldIncludeGlobalTools()
						? await folderService.getCurrentTools()
						: await folderService.getCurrentTools({ local: true });
					allTools.push(...tools);

					const configurableTools = tools.filter((tool) => {
						const configurableExtensions = forToolName(tool.name);
						if (!configurableExtensions.length) {
							return false;
						}

						return configurableExtensions.some((configurableExtension) => {
							if (ignoreList.includes(configurableExtension.extensionId)) {
								return false;
							}

							if (
								!includeList.includes(configurableExtension.extensionId) &&
								!includeList.includes("all")
							) {
								return false;
							}

							return vscode.extensions.getExtension(
								configurableExtension.extensionId,
							);
						});
					});

					const configurableExtensionsWithTools = configurableTools
						.filter((tool) => tool.installed)
						.flatMap((tool) => {
							return forToolName(tool.name).map((configurableExtension) => ({
								tool,
								configurableExtension,
							}));
						});

					await Promise.allSettled(
						configurableExtensionsWithTools.map(
							async ({ tool, configurableExtension }) => {
								try {
									const { updatedKeys } = await configureExtension({
										tool: tool,
										miseConfig: miseConfig,
										configurableExtension,
										miseService: folderService,
										useSymLinks: shouldUseSymLinks(),
										useShims: shouldUseShims(),
										workspaceFolder: folder,
										isPrimaryFolder:
											!folder || folder.uri.fsPath === primaryFolderPath,
										writeSettings,
									});

									if (updatedKeys.length === 0) {
										return;
									}

									notificationContent.push(
										`${folder ? `[${folder.name}] ` : ""}${configurableExtension.extensionId} (${updatedKeys.join(", ")})`,
									);
								} catch (error) {
									logger.error(
										`Failed to configure the extension ${configurableExtension.extensionId} for ${tool.name}: ${error}`,
									);
								}
							},
						),
					);
				}

				// these warnings are about the settings: keeping only the symlinks
				// would show them on every reload
				if (writeSettings && shouldShowCustomExtensionConfigWarnings()) {
					const matchedCustomExtensions = new Set<ConfigurableExtension>();
					for (const tool of allTools) {
						for (const ext of forToolName(tool.name)) {
							if (ext.isCustom) {
								matchedCustomExtensions.add(ext);
							}
						}
					}

					for (const ext of allExtensions) {
						if (ext.isCustom && !matchedCustomExtensions.has(ext)) {
							logger.warn(
								`Custom extension config for ${ext.extensionId}: no current tool matches toolSources [${ext.toolNames.join(", ")}]. toolSources are matched against the tool names from \`mise ls\` and their registry equivalents.`,
							);
						}
					}
				}

				if (notificationContent.length === 0) {
					return;
				}

				vscode.window
					.showInformationMessage(
						`Mise: Configured extensions:\n${notificationContent.join(",\n")}`,
						"Show settings",
					)
					.then((selection) => {
						if (selection === "Show settings") {
							vscode.commands.executeCommand(
								"workbench.action.openWorkspaceSettingsFile",
							);
						}
					});
			},
		),
	);
}
