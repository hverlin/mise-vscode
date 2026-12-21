import { describe, expect, it } from "bun:test";
import {
	parseUsageArgs,
	resolveCallsFrom,
	splitCallWords,
} from "./taskCallResolver";

const task = (name: string, extra: Partial<MiseTask> = {}): MiseTask => ({
	name,
	source: "/repo/mise.toml",
	description: "",
	...extra,
});
const scope = () => ({ vars: {}, env: {} });

describe("parseUsageArgs", () => {
	it("reads positional args and their defaults", () => {
		expect(
			parseUsageArgs(
				'arg "<bin>" help="x"\narg "[mode]" default="fast" required=#false',
			),
		).toEqual([{ name: "bin" }, { name: "mode", default: "fast" }]);
		expect(parseUsageArgs(undefined)).toEqual([]);
	});
});

describe("splitCallWords", () => {
	it("keeps quoted words together", () => {
		expect(splitCallWords(`serve "a b" 'c d' e`)).toEqual([
			"serve",
			"a b",
			"c d",
			"e",
		]);
	});
});

describe("resolveCallsFrom", () => {
	const tasks = [
		task("guide", { run: [{ task: "pkg train" }] }),
		task("pkg", {
			usage: 'arg "<bin>"',
			run: [{ task: "{{usage.bin}} --x" }],
		}),
		task("train"),
		task("dflt", {
			usage: 'arg "<bin>" default="train"',
			run: [{ task: "{{usage.bin}}" }],
		}),
		task("open", { usage: 'arg "<bin>"', run: [{ task: "{{usage.bin}}" }] }),
	];

	it("hands literal arguments down the chain", () => {
		expect(resolveCallsFrom(tasks, [], ["guide"], scope)).toEqual([
			{ from: "guide", to: "pkg", kind: "run" },
			{ from: "pkg", to: "train", kind: "run" },
		]);
	});

	it("falls back to the defaults of the selected task", () => {
		expect(resolveCallsFrom(tasks, [], ["dflt"], scope)).toEqual([
			{ from: "dflt", to: "train", kind: "run" },
		]);
	});

	it("reports calls that stay unknown", () => {
		expect(resolveCallsFrom(tasks, [], ["open"], scope)).toEqual([
			{
				from: "open",
				to: "unresolved:open:{{usage.bin}}",
				kind: "run",
				unresolved: "{{usage.bin}}",
			},
		]);
	});

	it("stops on cycles", () => {
		const loop = [
			task("a", { run: [{ task: "b" }] }),
			task("b", { run: [{ task: "a" }] }),
		];
		expect(resolveCallsFrom(loop, [], ["a"], scope)).toHaveLength(2);
	});
});
