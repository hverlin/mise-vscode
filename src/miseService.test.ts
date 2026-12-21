import {
	afterEach,
	beforeEach,
	describe,
	expect,
	it,
	mock,
	spyOn,
} from "bun:test";
import { mkdtemp, realpath, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import * as vscode from "vscode";
import { MiseService } from "./miseService";
import { logger } from "./utils/logger";

/** a service whose `mise ls-remote` prints `stdout` */
function createService(stdout: string) {
	const service = new MiseService({} as vscode.ExtensionContext);
	spyOn(service, "getMiseBinaryPath").mockReturnValue("/usr/bin/mise");
	Object.assign(service, {
		longTTLCache: { execCmd: async () => ({ stdout, stderr: "" }) },
	});
	return service;
}

describe("listRemoteVersions", () => {
	it("lists the versions newest first", async () => {
		const versions = await createService(
			"2.0.0\n2.1.0\n2.2.0\n",
		).listRemoteVersions("deno");
		expect(versions).toEqual(["2.2.0", "2.1.0", "2.0.0"]);
	});

	it("lists no version when mise prints none", async () => {
		expect(await createService("").listRemoteVersions("deno")).toEqual([]);
		expect(await createService("\n").listRemoteVersions("deno")).toEqual([]);
	});
});

describe("trustOwnEdit", () => {
	const saved = new vscode.EventEmitter<vscode.TextDocument>();
	const original = { ...vscode.workspace };
	let directory: string;
	let envFile: string;
	let document: { isDirty: boolean; uri: vscode.Uri; getText: () => string };

	beforeEach(async () => {
		directory = await realpath(await mkdtemp(path.join(tmpdir(), "mise-")));
		envFile = path.join(directory, ".env");
		document = {
			isDirty: true,
			uri: { fsPath: envFile } as vscode.Uri,
			getText: () => "A=two\n",
		};
		Object.assign(vscode.workspace, {
			textDocuments: [document],
			onDidSaveTextDocument: saved.event,
		});
	});

	afterEach(async () => {
		mock.restore();
		Object.assign(
			vscode.workspace,
			{ textDocuments: undefined, onDidSaveTextDocument: undefined },
			original,
		);
		await rm(directory, { recursive: true });
	});

	/** a service expecting the user to write the env file */
	function createSavingService(expiresIn: number) {
		const service = createService("");
		const trust = spyOn(service, "miseTrustFile").mockResolvedValue();
		spyOn(logger, "info").mockImplementation(() => {});
		Object.assign(service, {
			envFiles: new Set([envFile]),
			ownEdits: new Map([[envFile, Date.now() + expiresIn]]),
		});
		return { service, trust };
	}

	const endSave = () => {
		document.isDirty = false;
		saved.fire(document as unknown as vscode.TextDocument);
	};

	it("trusts an env file mise refused before VS Code ended its save", async () => {
		const { service, trust } = createSavingService(10_000);
		await writeFile(envFile, "A=two\n");

		// a mise command read the new content, the document is still dirty
		const fromRefusal = service.trustOwnEdit(envFile);
		await Bun.sleep(10);
		expect(trust).not.toHaveBeenCalled();

		endSave();
		await Promise.all([fromRefusal, service.trustOwnEdit(envFile)]);
		expect(trust.mock.calls).toEqual([[envFile]]);
	});

	it("does not trust content that is not the one of the editor", async () => {
		const { service, trust } = createSavingService(10_000);
		await writeFile(envFile, "A=outside\n");

		const renewal = service.trustOwnEdit(envFile);
		endSave();
		await renewal;
		expect(trust).not.toHaveBeenCalled();
	});

	it("stops waiting for a save that does not end", async () => {
		const { service, trust } = createSavingService(30);
		await writeFile(envFile, "A=two\n");

		await service.trustOwnEdit(envFile);
		expect(trust).not.toHaveBeenCalled();
	});
});
