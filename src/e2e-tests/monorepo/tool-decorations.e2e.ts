import * as assert from "node:assert";
import { execFile } from "node:child_process";
import { mkdir, rm, writeFile } from "node:fs/promises";
import * as path from "node:path";
import { promisify } from "node:util";
import * as sinon from "sinon";
import * as vscode from "vscode";
import { MiseService } from "../../miseService";
import {
	showOutdatedToolsGutterIcons,
	showToolVersionInline,
} from "../../providers/inlineToolDecorator";

const execFileAsync = promisify(execFile);

/**
 * The version next to a tool of a project config, which mise only resolves
 * from the directory of the project, not from the workspace root.
 */
suite("Monorepo Tool Decorations Test Suite", function () {
	this.timeout(60_000);

	const sandbox = sinon.createSandbox();

	// the service only reads workspaceState from the context
	const fakeContext = {
		workspaceState: { get: () => undefined },
	} as unknown as vscode.ExtensionContext;

	let projectDir: string;
	let miseService: MiseService;
	let tool: { name: string; version: string };

	suiteSetup(async function () {
		const root = vscode.workspace.workspaceFolders?.[0]?.uri.fsPath ?? "";
		// matches the `go/*` config root, without any task
		projectDir = path.join(root, "go", "tools-only");

		miseService = new MiseService(fakeContext);
		await miseService.initializeMisePath();
		const { stdout } = await execFileAsync(
			miseService.getMiseBinaryPath() ?? "",
			["ls", "--installed", "--offline", "--json"],
			{ cwd: root },
		);
		// any tool installed on the machine that no config of the root declares
		const installed = Object.entries(
			JSON.parse(stdout) as Record<
				string,
				{ version: string; source?: unknown }[]
			>,
		).find(
			([name, versions]) =>
				/^[a-z]+$/.test(name) &&
				versions.every((version) => !version.source) &&
				/^\d+\.\d+\.\d+$/.test(versions[0]?.version ?? ""),
		);
		if (!installed?.[1][0]) {
			this.skip();
		}
		tool = { name: installed[0], version: installed[1][0].version };
	});

	teardown(async () => {
		sandbox.restore();
		await rm(projectDir, { recursive: true, force: true });
	});

	test("shows the installed version in a project without tasks", async () => {
		const configPath = path.join(projectDir, "mise.toml");
		await mkdir(projectDir, { recursive: true });
		await writeFile(configPath, `[tools]\n${tool.name} = "${tool.version}"\n`);
		const document = await vscode.workspace.openTextDocument(configPath);

		// VS Code does not expose the decorations it draws
		const drawn: string[] = [];
		sandbox.stub(vscode.window, "visibleTextEditors").get(() => [
			{
				document,
				setDecorations: (_: unknown, options: vscode.DecorationOptions[]) =>
					drawn.push(
						...options.map((o) => o.renderOptions?.after?.contentText ?? ""),
					),
			},
		]);

		await showToolVersionInline(document, miseService);
		// a reload of the extension may draw it too
		assert.ok(drawn.length > 0, "Expected a decoration");
		for (const text of drawn) {
			assert.ok(
				text.startsWith(`\t\t# ${tool.version}`),
				`Expected ${tool.version}, got: ${text}`,
			);
		}
	});

	test("warns about a missing tool of a project without tasks", async () => {
		const configPath = path.join(projectDir, "mise.toml");
		await mkdir(projectDir, { recursive: true });
		// not installed, and only the project declares it
		await writeFile(configPath, `[tools]\n${tool.name} = "0.0.1"\n`);
		const document = await vscode.workspace.openTextDocument(configPath);

		const lines: number[] = [];
		sandbox.stub(vscode.window, "visibleTextEditors").get(() => [
			{
				document,
				setDecorations: (_: unknown, options: vscode.DecorationOptions[]) =>
					lines.push(
						// the gutter icons have a hover, the versions do not
						...options
							.filter((o) => o.hoverMessage)
							.map((o) => o.range.start.line),
					),
			},
		]);

		await showOutdatedToolsGutterIcons(document, miseService);
		assert.ok(lines.length > 0, "Expected a gutter icon");
		assert.deepEqual([...new Set(lines)], [1]);
	});
});
