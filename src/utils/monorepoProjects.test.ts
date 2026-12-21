import { describe, expect, it } from "bun:test";
import { findProjectOfFile } from "./monorepoProjects";

describe("findProjectOfFile", () => {
	const projects = ["/repo/api", "/repo/api/integration", "/repo/web"];

	it("finds the innermost project of a file", () => {
		expect(findProjectOfFile("/repo/api/mise.toml", projects)).toBe(
			"/repo/api",
		);
		expect(
			findProjectOfFile("/repo/api/integration/.mise/config.toml", projects),
		).toBe("/repo/api/integration");
	});

	it("leaves out the files of no project", () => {
		expect(findProjectOfFile("/repo/mise.toml", projects)).toBeUndefined();
		expect(
			findProjectOfFile("/repo/api-docs/mise.toml", projects),
		).toBeUndefined();
	});
});
