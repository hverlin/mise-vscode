import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { parse } from "toml-v1";
import * as vscode from "vscode";
import { findStandardConfigFiles } from "../miseFileWatcher";
import type { MiseService } from "../miseService";
import {
	expandConfigRoots,
	getMonorepoConfigRoots,
} from "./configFilesToExplain";
import { expandPath } from "./fileUtils";
import { getConfigRootPaths } from "./taskNames";

/** A config file parsed, undefined when it cannot be read or parsed */
export async function readConfig(filePath: string): Promise<unknown> {
	try {
		return parse(await readFile(filePath, "utf8"));
	} catch {
		return undefined;
	}
}

async function listDirectories(directory: string): Promise<string[]> {
	const entries = await readdir(directory, { withFileTypes: true }).catch(
		() => [],
	);
	return entries
		.filter((entry) => entry.isDirectory())
		.map((entry) => entry.name);
}

/**
 * The directories of the monorepo projects of the workspace: the ones mise
 * reports tasks for, and the ones `[monorepo] config_roots` names, for a
 * project whose config mise refuses, and so lists no task of, or that has none.
 */
export async function findMonorepoProjects(
	miseService: MiseService,
): Promise<string[]> {
	const folders = (vscode.workspace.workspaceFolders ?? [])
		.filter((folder) => folder.uri.scheme === "file")
		.map((folder) => folder.uri.fsPath);
	const workspaceRoot = miseService.getCurrentWorkspaceFolderPath();
	const [tasks, declared] = await Promise.all([
		miseService.getAllCachedTasks().catch(() => []),
		Promise.all(
			folders.map(async (folder) => {
				const configs = await findStandardConfigFiles(folder);
				const patterns = (await Promise.all(configs.map(readConfig))).flatMap(
					getMonorepoConfigRoots,
				);
				return expandConfigRoots(folder, patterns, listDirectories);
			}),
		),
	]);
	const fromTasks = workspaceRoot
		? getConfigRootPaths(tasks).map((configRoot) =>
				path.join(workspaceRoot, configRoot),
			)
		: [];
	return [
		...new Set(
			[...fromTasks, ...declared.flat()].map((root) => expandPath(root)),
		),
	];
}

/** The project a file is in, the innermost one when projects are nested */
export function findProjectOfFile(
	filePath: string,
	projects: string[],
): string | undefined {
	return projects
		.filter((project) => filePath.startsWith(`${project}${path.sep}`))
		.sort((a, b) => b.length - a.length)[0];
}
