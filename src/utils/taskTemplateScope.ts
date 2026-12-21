import { readFileSync } from "node:fs";
import path from "node:path";
import { parse } from "toml-v1";
import { expandPath } from "./fileUtils";
import { getTaskLocalNames, getTaskProjectRootPath } from "./taskNames";

/** Values a `{{ vars.NAME }}` / `{{ env.NAME }}` in a task can resolve to */
export type TemplateScope = {
	vars: Record<string, string>;
	env: Record<string, string>;
};

/** vars and env mise reports for a directory, parent configs included */
export type DirScopeFetcher = (dir: string) => Promise<TemplateScope>;

const stringify = (value: unknown) =>
	typeof value === "string" ? value : String(value);

/** `mise tasks ls --json` reports the task env as `KEY=value` strings */
export function parseTaskEnv(env: unknown): Record<string, string> {
	if (Array.isArray(env)) {
		return Object.fromEntries(
			env
				.filter((entry): entry is string => typeof entry === "string")
				.map((entry) => {
					const at = entry.indexOf("=");
					return at < 0
						? [entry, ""]
						: [entry.slice(0, at), entry.slice(at + 1)];
				}),
		);
	}
	if (env && typeof env === "object") {
		return Object.fromEntries(
			Object.entries(env).map(([key, value]) => [key, stringify(value)]),
		);
	}
	return {};
}

/** `vars` of the tasks in a config file, by task name */
export function readTaskVars(
	toml: string,
	localNames: string[],
): Record<string, string> {
	try {
		const tasks = (parse(toml) as { tasks?: Record<string, unknown> }).tasks;
		for (const name of localNames) {
			const vars = (tasks?.[name] as { vars?: Record<string, unknown> })?.vars;
			if (vars && typeof vars === "object") {
				return Object.fromEntries(
					Object.entries(vars).map(([key, value]) => [key, stringify(value)]),
				);
			}
		}
	} catch {
		// an invalid file has no readable vars
	}
	return {};
}

/** Whether a task calls others with a `{{ vars.NAME }}` or `{{ env.NAME }}` */
const callsWithTemplates = (task: MiseTask) =>
	(task.run ?? []).some(
		(entry) =>
			typeof entry !== "string" &&
			[entry.task, ...(entry.tasks ?? []), ...(entry.args ?? [])].some((text) =>
				/\{\{\s*(vars|env)\./.test(text ?? ""),
			),
	);

/**
 * The scope of the tasks whose calls need it, resolved like mise does it: the
 * task's own `vars` and `env` win over what its project configs define, which
 * wins over their parents (mise already merges those per directory). Reading
 * the env of a directory runs its `_.source` scripts, so the other tasks are
 * left out.
 */
export async function getTaskTemplateScopes(
	tasks: MiseTask[],
	workspaceRoot: string | undefined,
	fetchDirScope: DirScopeFetcher,
	readFile: (file: string) => string | undefined = (file) => {
		try {
			return readFileSync(file, "utf8");
		} catch {
			return undefined;
		}
	},
): Promise<Map<string, TemplateScope>> {
	const dirScopes = new Map<string, Promise<TemplateScope>>();
	const files = new Map<string, string | undefined>();
	const scopes = new Map<string, TemplateScope>();

	for (const task of tasks) {
		if (!callsWithTemplates(task)) {
			continue;
		}
		const dir =
			(workspaceRoot && getTaskProjectRootPath(task, workspaceRoot)) ||
			path.dirname(expandPath(task.source));
		if (!dirScopes.has(dir)) {
			dirScopes.set(dir, fetchDirScope(dir));
		}
		const base = await dirScopes.get(dir);
		const source = expandPath(task.source);
		if (!files.has(source)) {
			files.set(source, readFile(source));
		}
		const text = files.get(source);
		scopes.set(task.name, {
			vars: {
				...base?.vars,
				...(text ? readTaskVars(text, getTaskLocalNames(task)) : {}),
			},
			env: { ...base?.env, ...parseTaskEnv(task.env) },
		});
	}
	return scopes;
}
