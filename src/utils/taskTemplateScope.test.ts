import { describe, expect, it } from "bun:test";
import {
	getTaskTemplateScopes,
	parseTaskEnv,
	readTaskVars,
} from "./taskTemplateScope";

describe("parseTaskEnv", () => {
	it("reads KEY=value strings and tables", () => {
		expect(parseTaskEnv(["A=b=c", "D"])).toEqual({ A: "b=c", D: "" });
		expect(parseTaskEnv({ A: "b" })).toEqual({ A: "b" });
		expect(parseTaskEnv(undefined)).toEqual({});
	});
});

describe("readTaskVars", () => {
	it("reads the vars of a task", () => {
		const toml = `[tasks.a]\nvars = { y = "lint" }\n[tasks.b]\nrun = "x"`;
		expect(readTaskVars(toml, ["a"])).toEqual({ y: "lint" });
		expect(readTaskVars(toml, ["b"])).toEqual({});
		expect(readTaskVars("not toml [", ["a"])).toEqual({});
	});
});

describe("getTaskTemplateScopes", () => {
	it("lets the task win over its project", async () => {
		const task = {
			name: "a",
			source: "/repo/mise.toml",
			description: "",
			env: ["E=task"],
			run: [{ task: "{{ vars.x }}" }],
		} as unknown as MiseTask;
		const scopes = await getTaskTemplateScopes(
			[task],
			"/repo",
			async () => ({
				vars: { x: "project", y: "project" },
				env: { E: "project", F: "project" },
			}),
			() => `[tasks.a]\nvars = { x = "task" }`,
		);
		expect(scopes.get("a")).toEqual({
			vars: { x: "task", y: "project" },
			env: { E: "task", F: "project" },
		});
	});

	it("does not read the scope of tasks without a template in their calls", async () => {
		const task = {
			name: "a",
			source: "/repo/mise.toml",
			description: "",
			run: ["echo {{ vars.x }}", { task: "b {{usage.bin}}" }],
		} as unknown as MiseTask;
		let reads = 0;
		const scopes = await getTaskTemplateScopes([task], "/repo", async () => {
			reads++;
			return { vars: {}, env: {} };
		});
		expect(scopes.size).toBe(0);
		expect(reads).toBe(0);
	});
});
