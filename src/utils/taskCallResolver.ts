import {
	expandTaskTemplate,
	findTasksMatchingDependsPatternForRoot,
	getTaskConfigRoot,
	type TaskGraphEdge,
} from "./taskNames";
import type { TemplateScope } from "./taskTemplateScope";

/** A call edge; `unresolved` is the call as written, when no task matches it */
export type CallEdge = TaskGraphEdge & { unresolved?: string };

const MAX_DEPTH = 20;

type UsageArg = { name: string; default?: string };

/** The positional `arg` lines of a usage spec, with their defaults */
export function parseUsageArgs(usage: string | undefined): UsageArg[] {
	const args: UsageArg[] = [];
	for (const match of (usage ?? "").matchAll(
		/\barg\s+"[<[]([^>\]."]+)[^"]*[>\]]"([^\n]*)/g,
	)) {
		const name = match[1];
		if (!name) {
			continue;
		}
		const def = /\bdefault\s*=\s*(?:"([^"]*)"|'([^']*)'|(\S+))/.exec(
			match[2] ?? "",
		);
		args.push({ name, default: def?.[1] ?? def?.[2] ?? def?.[3] });
	}
	return args;
}

/** Splits a call into words, keeping quoted parts together */
export function splitCallWords(text: string): string[] {
	return [...text.matchAll(/"([^"]*)"|'([^']*)'|(\S+)/g)].map(
		(m) => m[1] ?? m[2] ?? m[3] ?? "",
	);
}

/** What the arguments of the called task are, from the words of the call */
function bindArgs(target: MiseTask, words: string[]): Record<string, string> {
	const bound: Record<string, string> = {};
	parseUsageArgs(target.usage).forEach((arg, index) => {
		const given = words[index];
		if (given !== undefined && !given.includes("{{")) {
			bound[arg.name] = given;
		} else if (arg.default !== undefined) {
			bound[arg.name] = arg.default;
		}
	});
	return bound;
}

function callsOf(task: MiseTask): string[] {
	return (task.run ?? []).flatMap((entry) => {
		if (typeof entry === "string") {
			return [];
		}
		const args = (entry.args ?? []).join(" ");
		return [entry.task, ...(entry.tasks ?? [])]
			.filter((call): call is string => !!call?.trim())
			.map((call) => (args ? `${call} ${args}` : call));
	});
}

/**
 * The calls reachable from the selected tasks, with the arguments handed
 * down the chain: `A` calling `B foo` makes `{{usage.bin}}` in `B` be `foo`.
 * Calls whose task name can't be resolved come back as `unresolved`.
 */
export function resolveCallsFrom(
	tasks: MiseTask[],
	projects: MiseProject[],
	selected: string[],
	getScope: (task: MiseTask) => TemplateScope,
): CallEdge[] {
	const byName = new Map(tasks.map((task) => [task.name, task]));
	const edges = new Map<string, CallEdge>();
	const visited = new Set<string>();

	const walk = (
		task: MiseTask,
		usage: Record<string, string>,
		depth: number,
	) => {
		const key = `${task.name}\0${JSON.stringify(usage)}`;
		if (depth > MAX_DEPTH || visited.has(key)) {
			return;
		}
		visited.add(key);
		const scope = { ...getScope(task), usage };
		for (const call of callsOf(task)) {
			const [name, ...words] = splitCallWords(expandTaskTemplate(call, scope));
			if (!name) {
				continue;
			}
			if (name.includes("{{")) {
				const id = `unresolved:${task.name}:${name}`;
				edges.set(id, {
					from: task.name,
					to: id,
					kind: "run",
					unresolved: name,
				});
				continue;
			}
			const targets = findTasksMatchingDependsPatternForRoot(
				tasks,
				name,
				getTaskConfigRoot(task),
				projects,
			);
			for (const target of targets) {
				if (target.name === task.name) {
					continue;
				}
				edges.set(`${task.name}\0${target.name}`, {
					from: task.name,
					to: target.name,
					kind: "run",
				});
				walk(target, bindArgs(target, words), depth + 1);
			}
		}
	};

	for (const name of selected) {
		const task = byName.get(name);
		if (task) {
			walk(task, bindArgs(task, []), 0);
		}
	}
	return [...edges.values()];
}
