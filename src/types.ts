/** biome-ignore-all lint/correctness/noUnusedVariables: export types */

/**
 * Tables are provider-suggested entries (e.g. imported from turbo.json), or
 * select tasks by tag (mise 2026.11.9+): those with any of the tags, and
 * matching `task` when it is set too.
 */
type MiseTaskDependency =
	| string
	| string[]
	| { task?: string; tag?: string | string[]; optional?: boolean };

type depsArray = MiseTaskDependency[];

type MiseTaskOutputs = string[] | { auto: true };

type MiseTask = {
	name: string;
	/** e.g. `fmt` for a toml task, `//projects/frontend:test` for a workspace script task */
	aliases?: string[];
	/** labels to select tasks with (mise 2026.11.2+) */
	tags?: string[];
	source: string;
	description: string;
	// TODO: only in 2025.1.4. Force to upgrade mise version and remove the `?` later
	depends?: depsArray;
	depends_post?: depsArray;
	wait_for?: depsArray;
	env?: Record<string, string>;
	dir?: string;
	hide?: boolean;
	raw?: boolean;
	sources?: string[];
	outputs?: MiseTaskOutputs;
	shell?: string;
	quiet?: boolean;
	silent?: boolean;
	tools?: Record<string, string>;
	/** [experimental] daemons to start before the task, `true` for all of them */
	daemons?: string[] | boolean | null;
	/** [experimental] secret keys the task receives while it runs */
	secrets?: string[];
	timeout?: string | null;
	run?: MiseRunEntry[];
	file?: string;
	/** usage spec (https://usage.jdx.dev) of the arguments, empty without any */
	usage?: string;
};

/**
 * One entry of a task `run` array: a shell command, or a table referencing
 * other tasks (https://mise.jdx.dev/tasks/task-configuration.html#run).
 * mise reports the tables as-is in `mise tasks ls --json`.
 */
type MiseRunEntry =
	| string
	| {
			task?: string;
			/** tasks to run in parallel, with their dependencies */
			tasks?: string[];
			/** shell commands to run in parallel (mise 2026.12.0+) */
			parallel?: string[];
			args?: string[];
			env?: Record<string, string>;
	  };

/** Report of `mise tasks validate --json` (mise 2025.11.4+) */
type MiseTaskValidation = {
	tasks_validated: number;
	errors: number;
	warnings: number;
	issues: MiseTaskValidationIssue[];
};

type MiseTaskValidationIssue = {
	task: string;
	severity: "error" | "warning" | "info";
	/** kebab-case kind of problem, e.g. `missing-dependency` */
	category: string;
	message: string;
	details?: string | null;
};

/** Report of `mise doctor project --json` (mise 2026.9.6+) */
type MiseProjectChecksReport = {
	/** checks that could not be loaded or run at all */
	errors: string[];
	checks: MiseProjectCheck[];
};

/** One `[doctor.checks.<name>]` of a config file and how its command went */
type MiseProjectCheck = {
	name: string;
	description: string | null;
	/** config file declaring the check */
	source: string;
	/** `blocked`: a check it `depends` on did not pass (mise 2026.10.18+) */
	status: "pass" | "fail" | "error" | "blocked" | "skipped";
	message: string | null;
	hint: string | null;
};

/**
 * The monorepo projects affected by the git changes and the tasks that would
 * run in them, as reported by `mise run --affected --affected-json <tasks>`.
 */
type MiseAffectedSelection = {
	/** git revisions the changes are counted between */
	base: string;
	head: string;
	projects: Array<{
		id: string;
		/** config root of the project, relative to the monorepo root */
		root: string;
		reasons: Array<{ type: string; path?: string }>;
	}>;
	tasks: Array<{ name: string; projects: string[] }>;
};

/**
 * One stored artifact of a task output cache entry, as reported by
 * `mise cache task <pattern> --json` (mise 2026.8.1+, experimental).
 */
type MiseTaskCacheEntry = {
	key: string;
	artifact_checksum?: string;
	/** whether the entry matches the cache key the task would compute now */
	current: boolean;
	/** size of the stored artifact */
	size_bytes: number;
	/** size of the files a cache hit would restore */
	restored_bytes: number;
	/** how long the cached run took, i.e. what a hit saves */
	execution_duration_ns: number;
	/** unix timestamp, in seconds */
	last_accessed: number;
	outputs: string[];
};

/** Cache entries of a single task. Tasks without caching report no entries. */
type MiseTaskCacheInfo = {
	task: string;
	root: string;
	entries: MiseTaskCacheEntry[];
};

type MiseToolSource = {
	type: string;
	path: string;
};

/** A project of the workspace graph reported by `mise tasks graph --json` */
type MiseProject = {
	/** e.g. `node:frontend`, `cargo:my-crate`, `uv:my-pkg`, `go:example.com/mod` */
	id: string;
	/** path relative to the monorepo root, e.g. `projects/frontend` */
	root: string;
	metadata?: Record<string, string>;
	/** ids of the projects this project depends on */
	dependencies?: string[];
	/** which provider inferred the project, from which manifest */
	provenance?: { provider?: string; source?: string };
};

type MiseProjectConfigFile = {
	path: string;
	/** idiomatic version file (`.nvmrc`, `go.mod`, ...) rather than a mise config */
	idiomatic: boolean;
};

type MiseProjectTool = {
	name: string;
	/** requested version, formatted for display */
	version: string;
	/** config file requesting this version */
	source: string;
	/** requested by an idiomatic version file rather than a mise config */
	idiomatic: boolean;
	/** version requested by the global config, when the tool is defined there */
	globalVersion?: string;
	/** requests a different version than the global config default */
	overridesGlobal: boolean;
	/** resolved version reported by `mise ls --all-sources`, when available */
	resolvedVersion?: string;
	/** whether the resolved version is installed, when reported by mise */
	installed?: boolean;
};

/** A directory with mise configuration, shown in the Projects webview */
type MiseProjectEntry = {
	rootDir: string;
	configs: MiseProjectConfigFile[];
	tools: MiseProjectTool[];
	/** false when only idiomatic version files were found */
	hasMiseConfig: boolean;
};

/** One config file in the flat (per-file) view of the Projects webview */
type MiseProjectFlatConfigFile = {
	path: string;
	idiomatic: boolean;
	/** part of the global config rather than a project */
	global: boolean;
	tools: Record<string, string>;
};

type MiseProjectsData = {
	projects: MiseProjectEntry[];
	configFiles: MiseProjectFlatConfigFile[];
	/** folders the user added via "Scan folder…", scanned recursively */
	scanDirectories?: string[];
};

type MiseTool = {
	name: string;
	version: string;
	source?: MiseToolSource;
	requested_version: string;
	installed: boolean;
	active: boolean;
	install_path: string;
	/**
	 * declared with `lazy = true`: mise installs it on first use. Only resolved
	 * for the tools that are not installed.
	 */
	lazy?: boolean;
};

type MiseToolUpdate = {
	name: string;
	version: string;
	requested_version: string;
	latest: string | null;
	bump?: string | null;
	/** the release notes of `latest`, for some backends (mise 2026.8.15+) */
	release_url?: string;
	source?: MiseToolSource;
};

type MiseEnv = {
	name: string;
	value: string;
};

type MiseEnvWithInfo = MiseEnv & {
	source?: string;
	tool?: string;
};

type MiseSettingInfo = {
	value: string | number | boolean | string[] | number[] | boolean[] | object;
	source?: string;
};

type MiseToolInfo = {
	backend: string;
	description: string | null;
	/** the website of the project, from the registry when it has one */
	url?: string | null;
	installed_versions: string[];
	requested_versions: string[] | null;
	active_versions: string[] | null;
	config_source: { type: string; path: string } | null;
	tool_options: {
		os?: string[] | null;
		/** installed on first use (mise 2026.9.0+) */
		lazy?: boolean | null;
		install_env?: Record<string, string>;
		api_url?: string | null;
		url?: string | null;
		provider?: string | null;
		channel?: string | null;
	};
};

type MiseDirs = {
	data?: string;
	config?: string;
	cache?: string;
	state?: string;
	shims: string;
	[key: string]: string | undefined;
};

type MiseConfig = {
	dirs: MiseDirs;
	self_update_available?: boolean;
};

type MiseBootstrapPackage = {
	package: string;
	requested_version: string;
	/** e.g. `installed`, `missing` */
	state: string;
	installed_version: string;
};

type MiseBootstrapPackageManager = {
	available: boolean;
	packages: MiseBootstrapPackage[];
};

type MiseBootstrapRepo = {
	path: string;
	path_raw: string;
	url: string;
	ref: string | null;
	origin: string | null;
	current_ref: string | null;
	current_sha: string | null;
	state: string;
	reason: string;
};

type MiseBootstrapDotfile = {
	target: string;
	source: string;
	mode: string;
	/** e.g. `applied`, `missing`, `source_missing`, `differs` */
	state: string;
};

type MiseBootstrapShellActivation = {
	/** e.g. `zshrc` */
	target: string;
	shell: string;
	path: string;
	/** e.g. `activate`, `shims` */
	mode: string;
	state: string;
};

type MiseBootstrapMacosDefault = {
	domain: string;
	key: string;
	value: unknown;
	current: string | null;
	/** e.g. `set`, `differs` */
	state: string;
};

type MiseBootstrapLaunchdAgent = {
	name: string;
	label: string;
	path: string;
	loaded: boolean;
	state: string;
};

type MiseBootstrapSystemdUnit = {
	name: string;
	unit: string;
	state: string;
};

type MiseBootstrapLoginShell = {
	available: boolean;
	shell: string;
	user: string;
	current: string | null;
	shell_listed: boolean;
	state: string;
};

type MiseBootstrapTool = {
	tool: string;
	requested_version: string;
	resolved_version: string;
	state: string;
	installed: boolean;
};

/**
 * Identity of one declarative bootstrap resource. `kind` is the resource type
 * mise reports: `user`, `group`, `package`, `file`, `directory`, `service`,
 * `firewall`, `firewall-rule` or `compose`.
 */
type MiseBootstrapResourceId = {
	kind: string;
	name: string;
};

/** The operation needed to converge a declarative resource */
type MiseBootstrapResourceAction =
	"create" | "update" | "remove" | "noop" | "unknown";

/**
 * One declarative bootstrap resource, as reported by the `files`, `services`,
 * `firewall`, `compose` and `accounts` sections of `bootstrap status --json`
 * and by `bootstrap plan --json` (mise 2026.8.2+).
 */
type MiseBootstrapResource = {
	id: MiseBootstrapResourceId;
	/** human-readable current state, e.g. `absent`, `file mode 0644 uid 0 gid 0` */
	current: string;
	/** human-readable desired state, e.g. `file mode 0644` */
	desired: string;
	action: MiseBootstrapResourceAction;
	/** resources that must converge first; omitted when empty */
	depends_on?: MiseBootstrapResourceId[];
};

/** A `[bootstrap.secrets]` input, reported without ever revealing its value */
type MiseBootstrapSecret = {
	name: string;
	/** environment variable the value is read from */
	env: string;
	/** e.g. `available`, `missing`, `empty`, `invalid_unicode` */
	state: string;
	description?: string;
};

/** Output of `mise bootstrap plan --json` (mise 2026.8.2+) */
type MiseBootstrapPlan = {
	resources: MiseBootstrapResource[];
	summary: {
		create: number;
		update: number;
		remove: number;
		unchanged: number;
		/** hooks (mise 2026.11.8+) */
		run?: number;
		unknown: number;
	};
};

/** Output of `mise bootstrap status --json` */
type MiseBootstrapStatus = {
	packages: Record<string, MiseBootstrapPackageManager>;
	repos: MiseBootstrapRepo[];
	dotfiles: {
		files: MiseBootstrapDotfile[];
		edits: MiseBootstrapDotfile[];
	};
	mise_shell_activate: MiseBootstrapShellActivation[];
	macos_defaults: { available?: boolean; entries: MiseBootstrapMacosDefault[] };
	/** `[bootstrap.macos] command_line_tools = true` */
	command_line_tools?: { available?: boolean; state: string };
	launchd: { available?: boolean; agents: MiseBootstrapLaunchdAgent[] };
	systemd: {
		available?: boolean;
		reason?: string;
		units: MiseBootstrapSystemdUnit[];
	};
	login_shell: MiseBootstrapLoginShell | null;
	tools: MiseBootstrapTool[];
	plugin_deps?: unknown[];
	// declarative provisioning sections, added in mise 2026.8.2 — optional so
	// status from an older mise still type-checks
	/** `[bootstrap.secrets]` inputs referenced by a template */
	secrets?: MiseBootstrapSecret[];
	/** `[bootstrap.users]` and `[bootstrap.groups]` (Linux) */
	accounts?: MiseBootstrapResource[];
	/** `[bootstrap.files]` and `[bootstrap.directories]` */
	files?: MiseBootstrapResource[];
	/** `[bootstrap.services]` systemd system services (Linux) */
	services?: MiseBootstrapResource[];
	/** `[bootstrap.linux.firewall]` policy and rules (Linux) */
	firewall?: MiseBootstrapResource[];
	/** `[bootstrap.compose]` Docker Compose projects */
	compose?: MiseBootstrapResource[];
};

/*
	{
		"version": "2025.3.2 windows-x64 (2025-03-07)",
		"latest": "2025.3.2",
		"os": "windows",
		"arch": "x64",
		"build_time": "2025-03-07 16:41:51 +00:00"
	}
*/
type MiseVersion = {
	version: string;
	latest: string | null;
	os: string;
	arch: string;
	build_time: string;
};
