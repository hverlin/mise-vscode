# Changelog

## [1.34.1](https://github.com/hverlin/mise-vscode/compare/v1.34.0...v1.34.1) (2026-12-31)


### Bug Fixes

* link tools of the packslip backend to their repository ([#426](https://github.com/hverlin/mise-vscode/issues/426)) ([9d30a2f](https://github.com/hverlin/mise-vscode/commit/9d30a2fbea92cf7ad06ceaafe93ef3d75f2ad54f)), refs [#422](https://github.com/hverlin/mise-vscode/issues/422)
* only resolve aliases for exact tool names ([4eeba21](https://github.com/hverlin/mise-vscode/commit/4eeba210d6c6653e0195632ba7efe1fd1c7ed125))

## [1.34.0](https://github.com/hverlin/mise-vscode/compare/v1.33.0...v1.34.0) (2026-12-22)


### Features

* support mise 2026.12.15 ([#419](https://github.com/hverlin/mise-vscode/issues/419)) ([9621dd2](https://github.com/hverlin/mise-vscode/commit/9621dd2a561e8a8615039034d4fcf4bffbe1e046))

## [1.33.0](https://github.com/hverlin/mise-vscode/compare/v1.32.0...v1.33.0) (2026-12-21)


### Features

* add subtask relations to the graph ([#417](https://github.com/hverlin/mise-vscode/issues/417)) ([16f6e86](https://github.com/hverlin/mise-vscode/commit/16f6e860a72340fd64baf0d132b32eb041f66f33))
* **bootstrap:** support macOS command line tools ([#408](https://github.com/hverlin/mise-vscode/issues/408)) ([0534771](https://github.com/hverlin/mise-vscode/commit/0534771cafd731543925209342280e076ec7ab0d))
* run mise lsp for the mise config files (experimental) ([#391](https://github.com/hverlin/mise-vscode/issues/391)) ([adc0f29](https://github.com/hverlin/mise-vscode/commit/adc0f292488561b737ccb7c056d42a116053f52c))


### Bug Fixes

* do not check the keys of rust-toolchain.toml ([3e87d38](https://github.com/hverlin/mise-vscode/commit/3e87d38c47b4a8c42022ae2ae7565fdea966a297)), refs [#399](https://github.com/hverlin/mise-vscode/issues/399)
* resolve the tools of a monorepo project from its directory ([d78c273](https://github.com/hverlin/mise-vscode/commit/d78c273bb35a040bba0ac0d5ad747e0618f3e7aa)), refs [#409](https://github.com/hverlin/mise-vscode/issues/409)
* **tasks:** do not report a task that only starts daemons as empty ([#411](https://github.com/hverlin/mise-vscode/issues/411)) ([d99aabc](https://github.com/hverlin/mise-vscode/commit/d99aabc3401b8993c8cb97a142ae3c1cf1010b4e))
* trust a saved env file mise refused before the save ended ([b472015](https://github.com/hverlin/mise-vscode/commit/b4720158c07f0ad88d5ed6173d78cf76ccbe7b06))

## [1.32.0](https://github.com/hverlin/mise-vscode/compare/v1.31.4...v1.32.0) (2026-10-26)


### Features

* keep tool symlinks up to date without writing settings ([#369](https://github.com/hverlin/mise-vscode/issues/369)) ([15285ff](https://github.com/hverlin/mise-vscode/commit/15285ff9b36e4af4342f614be3bad689e9e76bce))
* point SDK folder settings at mise's global link ([#370](https://github.com/hverlin/mise-vscode/issues/370)) ([607b24c](https://github.com/hverlin/mise-vscode/commit/607b24ca9c4ea758b7da5e07cc83c3833a7d0783))
* support the mise 2026.10.18-19 additions, go to definition for file task templates and usage variables ([#389](https://github.com/hverlin/mise-vscode/issues/389)) ([d380fe6](https://github.com/hverlin/mise-vscode/commit/d380fe6d2715ff16e6c4730ba216f67d0a3f8d58))

## [1.31.4](https://github.com/hverlin/mise-vscode/compare/v1.31.3...v1.31.4) (2026-10-25)


### Bug Fixes

* ignore watcher events for config files that did not change ([#386](https://github.com/hverlin/mise-vscode/issues/386)) ([040e1a6](https://github.com/hverlin/mise-vscode/commit/040e1a6b604fb3314bdbc435ad35b4c4d264d2d3))

## [1.31.3](https://github.com/hverlin/mise-vscode/compare/v1.31.2...v1.31.3) (2026-10-24)


### Bug Fixes

* highlight bracketed # [MISE] / # [USAGE] file task headers ([#383](https://github.com/hverlin/mise-vscode/issues/383)) ([5692d92](https://github.com/hverlin/mise-vscode/commit/5692d9240a32f55897e9aefc830083c301eea53a))

## [1.31.2](https://github.com/hverlin/mise-vscode/compare/v1.31.1...v1.31.2) (2026-10-22)


### Bug Fixes

* don't offer an empty version when a tool has no remote versions ([#374](https://github.com/hverlin/mise-vscode/issues/374)) ([6620f3d](https://github.com/hverlin/mise-vscode/commit/6620f3d4bebcb51f07e4e9106ac7362af8754635))
* list tool version completions newest first ([#372](https://github.com/hverlin/mise-vscode/issues/372)) ([ba66be9](https://github.com/hverlin/mise-vscode/commit/ba66be92b7dcb3549028fb9b25275dda0896074d))
* refresh the tool decorations after a reload ([#375](https://github.com/hverlin/mise-vscode/issues/375)) ([b0b5148](https://github.com/hverlin/mise-vscode/commit/b0b514867edb126546ae4e41abf87516c4eae2b9))
* wait for the shell of a new terminal before running a task in it ([#377](https://github.com/hverlin/mise-vscode/issues/377)) ([f8b2070](https://github.com/hverlin/mise-vscode/commit/f8b207019b1a0f73cf3890f3231011469fdb6653))

## [1.31.1](https://github.com/hverlin/mise-vscode/compare/v1.31.0...v1.31.1) (2026-10-22)


### Bug Fixes

* use Tombi 1.9.0's semanticTokens.strings.enabled setting ([#367](https://github.com/hverlin/mise-vscode/issues/367)) ([bb3ea90](https://github.com/hverlin/mise-vscode/commit/bb3ea90c8a5cc13b99e889019ce5f18849805c1f))

## [1.31.0](https://github.com/hverlin/mise-vscode/compare/v1.30.0...v1.31.0) (2026-10-22)


### Features

* offer to turn off Tombi's semantic tokens for strings ([#366](https://github.com/hverlin/mise-vscode/issues/366)) ([fbf3e7e](https://github.com/hverlin/mise-vscode/commit/fbf3e7eca46194632c9cd13c0a01704f24280e86))


### Bug Fixes

* never run a new mise.binPath before approval, recommend only Tombi ([#363](https://github.com/hverlin/mise-vscode/issues/363)) ([57724bf](https://github.com/hverlin/mise-vscode/commit/57724bffdb61d8caa0c8677242a12c855364ebf6))

## [1.30.0](https://github.com/hverlin/mise-vscode/compare/v1.29.1...v1.30.0) (2026-10-20)


### Features

* highlight run scripts as shell with any TOML grammar, and run arrays ([#361](https://github.com/hverlin/mise-vscode/issues/361)) ([e5272da](https://github.com/hverlin/mise-vscode/commit/e5272da5dc7cf2198361120cafc40f6a6fbbb1bc))

## [1.29.1](https://github.com/hverlin/mise-vscode/compare/v1.29.0...v1.29.1) (2026-10-20)


### Bug Fixes

* task snippets insert valid TOML with their defaults ([#357](https://github.com/hverlin/mise-vscode/issues/357)) ([4eff53d](https://github.com/hverlin/mise-vscode/commit/4eff53d3660d55e5d24d6a0c47940b52d834e6b1))
* Tera highlighting no longer runs over the file in task scripts ([#360](https://github.com/hverlin/mise-vscode/issues/360)) ([f4df9c1](https://github.com/hverlin/mise-vscode/commit/f4df9c11a747da5bd74d0c56bf8717cef54d7a08))

## [1.29.0](https://github.com/hverlin/mise-vscode/compare/v1.28.0...v1.29.0) (2026-10-19)


### Features

* Tera completions match the Tera 2 engine of mise ([#355](https://github.com/hverlin/mise-vscode/issues/355)) ([fd7a78e](https://github.com/hverlin/mise-vscode/commit/fd7a78e689ccf420e6cad4769b3619120fe4dcb2))

## [1.28.0](https://github.com/hverlin/mise-vscode/compare/v1.27.0...v1.28.0) (2026-10-19)


### Features

* daemon groups and preset data in the Daemons view ([#350](https://github.com/hverlin/mise-vscode/issues/350)) ([cedcc4c](https://github.com/hverlin/mise-vscode/commit/cedcc4c898e0433cf96a67ce7bdc680888f57352))
* daemon names in mise.toml, mise-daemon snippets ([#347](https://github.com/hverlin/mise-vscode/issues/347)) ([10235a8](https://github.com/hverlin/mise-vscode/commit/10235a822754a887f143a3df77a884a5bdeb40a6))
* Daemons view for mise and pitchfork daemons ([#346](https://github.com/hverlin/mise-vscode/issues/346)) ([41bc646](https://github.com/hverlin/mise-vscode/commit/41bc646b9decc6f4dd9e98e79d4b24cfed077685))
* notify daemon failures, daemons in the status bar ([#351](https://github.com/hverlin/mise-vscode/issues/351)) ([ca77fa7](https://github.com/hverlin/mise-vscode/commit/ca77fa717d51a402fca30c9c4a173f55d364ae86))
* pitchfork extras in the Daemons view ([#353](https://github.com/hverlin/mise-vscode/issues/353)) ([fe437b6](https://github.com/hverlin/mise-vscode/commit/fe437b6ee86d1f55a02c924ee3f79803ee9fb1ed))
* provide the mise and pitchfork MCP servers to VS Code ([#354](https://github.com/hverlin/mise-vscode/issues/354)) ([657f7d0](https://github.com/hverlin/mise-vscode/commit/657f7d02c23297b7654c0860c7cde16a2eae6057))

## [1.27.0](https://github.com/hverlin/mise-vscode/compare/v1.26.1...v1.27.0) (2026-10-19)


### Features

* config diagnostics for monorepo projects and open config files ([#345](https://github.com/hverlin/mise-vscode/issues/345)) ([f576afd](https://github.com/hverlin/mise-vscode/commit/f576afd94931ec35b8e44a55e9cf6857cf4a2d2f))
* lockfile code lenses ([#340](https://github.com/hverlin/mise-vscode/issues/340)) ([f964a7b](https://github.com/hverlin/mise-vscode/commit/f964a7b95cff4155d1e3fe00d2a1935e3fc2084b))
* new task fields and run affected tasks ([#332](https://github.com/hverlin/mise-vscode/issues/332)) ([759824c](https://github.com/hverlin/mise-vscode/commit/759824cdac72ad6bf3e0d94696dd8c06c9487c0b))
* registry descriptions in tool-name completions ([#344](https://github.com/hverlin/mise-vscode/issues/344)) ([e5c99ba](https://github.com/hverlin/mise-vscode/commit/e5c99ba0cf77a7fad6f697bde0f39d20e88575eb))
* show task problems and run project checks ([#334](https://github.com/hverlin/mise-vscode/issues/334)) ([bf8727a](https://github.com/hverlin/mise-vscode/commit/bf8727abb86777e4b46bd0b1dc86fb412798187a))
* tool release notes and website links, package registry search ([#338](https://github.com/hverlin/mise-vscode/issues/338)) ([0132e6d](https://github.com/hverlin/mise-vscode/commit/0132e6d91a8e325b92cc07476a019633d531d518))
* unknown and deprecated config keys, new #MISE header keys ([#342](https://github.com/hverlin/mise-vscode/issues/342)) ([50698cd](https://github.com/hverlin/mise-vscode/commit/50698cdebe8a8b5a0dea2af19355844d2f46b602))


### Bug Fixes

* do not report lazy tools as missing ([#335](https://github.com/hverlin/mise-vscode/issues/335)) ([0c67868](https://github.com/hverlin/mise-vscode/commit/0c67868d2bd32fecdd3493ca2b5debb5b234c6ad))
* mask the env values with smaller dots ([#339](https://github.com/hverlin/mise-vscode/issues/339)) ([6246c92](https://github.com/hverlin/mise-vscode/commit/6246c92829b74c5b10f64ff519cb5c58c207923c))
* paranoid mode categories and env file trust ([#341](https://github.com/hverlin/mise-vscode/issues/341)) ([c7ef199](https://github.com/hverlin/mise-vscode/commit/c7ef1997e0a8d2bcf8223098b2c75d7797f635f3))
* reload when an included config file or a miserc file changes ([#337](https://github.com/hverlin/mise-vscode/issues/337)) ([75a40e5](https://github.com/hverlin/mise-vscode/commit/75a40e57f25cb5fc9e8a6a75b1370b5caddea3be))
* Tombi reporting mise config problems twice, config diagnostics review follow-ups ([#343](https://github.com/hverlin/mise-vscode/issues/343)) ([3132e52](https://github.com/hverlin/mise-vscode/commit/3132e523d0f985844b8bafab1194728869ad84a2))

## [1.26.1](https://github.com/hverlin/mise-vscode/compare/v1.26.0...v1.26.1) (2026-10-17)


### Bug Fixes

* apply the mise env before activation resolves ([#331](https://github.com/hverlin/mise-vscode/issues/331)) ([07a0abc](https://github.com/hverlin/mise-vscode/commit/07a0abcbce98865ad796101312cdf1cf99749c93))
* only notify of a newer mise version ([#329](https://github.com/hverlin/mise-vscode/issues/329)) ([1b574d7](https://github.com/hverlin/mise-vscode/commit/1b574d7d48a21349fd408d62fb4c18a88edd4235))

## [1.26.0](https://github.com/hverlin/mise-vscode/compare/v1.25.3...v1.26.0) (2026-10-11)


### Features

* force run a task from its cache code lens ([#326](https://github.com/hverlin/mise-vscode/issues/326)) ([9e5754a](https://github.com/hverlin/mise-vscode/commit/9e5754a69d4bda90b754459a942af2c261186cb3))
* respect mise paranoid mode when trusting config files ([#325](https://github.com/hverlin/mise-vscode/issues/325)) ([a37920c](https://github.com/hverlin/mise-vscode/commit/a37920c466384a37dd83e12b39724c6dc5ea2b3a))


### Bug Fixes

* do not show task code lenses on comments and config files ([#312](https://github.com/hverlin/mise-vscode/issues/312)) ([42abcf4](https://github.com/hverlin/mise-vscode/commit/42abcf4effa20b97c0512434f3a0fa1ee19b3aff))
* support workspaces opened through a symlink ([#321](https://github.com/hverlin/mise-vscode/issues/321)) ([0d63b9c](https://github.com/hverlin/mise-vscode/commit/0d63b9c564c8c64fcd4a6642aec1e3817aef7908))

## [1.25.3](https://github.com/hverlin/mise-vscode/compare/v1.25.2...v1.25.3) (2026-09-14)


### Bug Fixes

* only run mise reshim if configureExtensionsUseShims is enabled ([9f6ff8c](https://github.com/hverlin/mise-vscode/commit/9f6ff8ccdd4277b95b22706ca36c7f30e5ddebc9))

## [1.25.2](https://github.com/hverlin/mise-vscode/compare/v1.25.1...v1.25.2) (2026-09-04)


### Bug Fixes

* do not treat the default mise.binPath as a workspace binary ([a62c80a](https://github.com/hverlin/mise-vscode/commit/a62c80a312738758f5b463142b7d729d463be4ce)), closes [#298](https://github.com/hverlin/mise-vscode/issues/298)

## [1.25.1](https://github.com/hverlin/mise-vscode/compare/v1.25.0...v1.25.1) (2026-09-04)


### Bug Fixes

* scan for linuxbrew folder to find mise ([e7b0ac7](https://github.com/hverlin/mise-vscode/commit/e7b0ac70898bc754283f2e7d0dc14dac056e6f3e))

## [1.25.0](https://github.com/hverlin/mise-vscode/compare/v1.24.0...v1.25.0) (2026-08-27)


### Features

* **tasks:** add support for toggling hidden tasks ([#293](https://github.com/hverlin/mise-vscode/issues/293)) ([1c1228d](https://github.com/hverlin/mise-vscode/commit/1c1228ddd402c89a5f5029b8908bdfa0c56f444e))


### Bug Fixes

* **tasks:** deps with leading whitespace were missing ([1c1228d](https://github.com/hverlin/mise-vscode/commit/1c1228ddd402c89a5f5029b8908bdfa0c56f444e))

## [1.24.0](https://github.com/hverlin/mise-vscode/compare/v1.23.1...v1.24.0) (2026-08-20)


### Features

* Setting to hide/show custom extension warning ([#289](https://github.com/hverlin/mise-vscode/issues/289)) ([89c2054](https://github.com/hverlin/mise-vscode/commit/89c205418009ee591897bd91ba3f1849fc0c0b81))

## [1.23.1](https://github.com/hverlin/mise-vscode/compare/v1.23.0...v1.23.1) (2026-08-16)


### Bug Fixes

* configure extensions per workspace folder in multi-root workspaces ([#280](https://github.com/hverlin/mise-vscode/issues/280)) ([#281](https://github.com/hverlin/mise-vscode/issues/281)) ([52a2104](https://github.com/hverlin/mise-vscode/commit/52a2104afad40fd56a2ead9858581db03716c1d9))

## [1.23.0](https://github.com/hverlin/mise-vscode/compare/v1.22.0...v1.23.0) (2026-08-05)


### Features

* only provide snippets in files mise support ([3423c8b](https://github.com/hverlin/mise-vscode/commit/3423c8b99ade892c170d54d6e0abcd1865768ad2))

## [1.22.0](https://github.com/hverlin/mise-vscode/compare/v1.21.0...v1.22.0) (2026-08-05)


### Features

* run task references ([3eaa690](https://github.com/hverlin/mise-vscode/commit/3eaa690214b6219257e9b27809febb5e4afd20c5))
* show task description in search/run/watch task action ([6db882d](https://github.com/hverlin/mise-vscode/commit/6db882d0a44b43cacb2ce3dd8093c2cb92feb397))
* **tasks:** support grouping tasks by projects in monorepos ([#276](https://github.com/hverlin/mise-vscode/issues/276)) ([a0c01b6](https://github.com/hverlin/mise-vscode/commit/a0c01b610c3c72cde7e2bb7edb191d3c540b73bc))


### Bug Fixes

* handle //:name depends without crashing task graph ([#274](https://github.com/hverlin/mise-vscode/issues/274)) ([9db4aae](https://github.com/hverlin/mise-vscode/commit/9db4aaefe858320a8d4badd54fc5c3711a82768a))

## [1.21.0](https://github.com/hverlin/mise-vscode/compare/v1.20.0...v1.21.0) (2026-08-05)


### Features

* bootstrap code lens ([#272](https://github.com/hverlin/mise-vscode/issues/272)) ([5202de5](https://github.com/hverlin/mise-vscode/commit/5202de56776e62ac872174f82eb748bc1ed9f0e9))
* bootstrap plan support ([#270](https://github.com/hverlin/mise-vscode/issues/270)) ([f58770a](https://github.com/hverlin/mise-vscode/commit/f58770aeec5a5d6c2a9a7c089f75f4e9b002dde0))


### Bug Fixes

* be more resilient to invalid config files ([#273](https://github.com/hverlin/mise-vscode/issues/273)) ([39b5b3b](https://github.com/hverlin/mise-vscode/commit/39b5b3b65821e6b7265c26cc16b6fc7ca1ad056d))

## [1.20.0](https://github.com/hverlin/mise-vscode/compare/v1.19.0...v1.20.0) (2026-08-04)


### Features

* add support for task cache ([#267](https://github.com/hverlin/mise-vscode/issues/267)) ([5471613](https://github.com/hverlin/mise-vscode/commit/5471613852aa714d34dd942c6b40f4fae412e99f))
* add support for task templates ([#269](https://github.com/hverlin/mise-vscode/issues/269)) ([4302ed9](https://github.com/hverlin/mise-vscode/commit/4302ed91fbef9d3a4e468f6cd554c7ea047ec1bd))

## [1.19.0](https://github.com/hverlin/mise-vscode/compare/v1.18.0...v1.19.0) (2026-08-03)


### Features

* auto-complete monorepo config_roots paths ([6f1bcf9](https://github.com/hverlin/mise-vscode/commit/6f1bcf96923df804beaf076dd651685b4cbc4d59))
* improve task graph ([fc885a4](https://github.com/hverlin/mise-vscode/commit/fc885a4f85acfcf0537c11a9be5346cf96be205e))

## [1.18.0](https://github.com/hverlin/mise-vscode/compare/v1.17.0...v1.18.0) (2026-08-03)


### Features

* tool-stub ([#261](https://github.com/hverlin/mise-vscode/issues/261)) ([7584450](https://github.com/hverlin/mise-vscode/commit/758445063d6a788de83e44501cf7570cca8600d3))


### Bug Fixes

* make toolSources match both registry short names and backend sources ([#192](https://github.com/hverlin/mise-vscode/issues/192)) ([#264](https://github.com/hverlin/mise-vscode/issues/264)) ([5e57ce3](https://github.com/hverlin/mise-vscode/commit/5e57ce3248798ef7fd57c85c6ce2d1938b1b6d73))

## [1.17.0](https://github.com/hverlin/mise-vscode/compare/v1.16.0...v1.17.0) (2026-08-02)


### Features

* replace tracked config view with projects list view ([#253](https://github.com/hverlin/mise-vscode/issues/253)) ([dbfb766](https://github.com/hverlin/mise-vscode/commit/dbfb766c381e761b8d1d6b2f8b07d07886d8aa0c))


### Bug Fixes

* improve tombi file association ([3c0865b](https://github.com/hverlin/mise-vscode/commit/3c0865be842aff1e36e5acb0c5a0ee3a161c7e31))
* improve usage support ([#255](https://github.com/hverlin/mise-vscode/issues/255)) ([b74766f](https://github.com/hverlin/mise-vscode/commit/b74766f49b4f7e3c96a35f002d3381547e9d17d4))

## [1.16.0](https://github.com/hverlin/mise-vscode/compare/v1.15.0...v1.16.0) (2026-08-02)


### Features

* improve monorepo support, search tasks ([#249](https://github.com/hverlin/mise-vscode/issues/249)) ([8753e1b](https://github.com/hverlin/mise-vscode/commit/8753e1b7db5e7c31557d02f9f70b956368f0a5e0))
* mise bootstrap support ([#247](https://github.com/hverlin/mise-vscode/issues/247)) ([93469b4](https://github.com/hverlin/mise-vscode/commit/93469b4eaf39e5c4e3e6bdc7d10a43eafc30af54))
* rewrite task deps graph ([#252](https://github.com/hverlin/mise-vscode/issues/252)) ([9ac024c](https://github.com/hverlin/mise-vscode/commit/9ac024c047f69dccd1710007457d5d7fc10229c5))


### Bug Fixes

* prevent command injection from workspace config, gate workspace mise binaries ([489c55f](https://github.com/hverlin/mise-vscode/commit/489c55ff2b86042ffe51bf23a9fedfe952645fca))

## [1.15.0](https://github.com/hverlin/mise-vscode/compare/v1.14.0...v1.15.0) (2026-08-01)


### Features

* improve toml parsing ([#243](https://github.com/hverlin/mise-vscode/issues/243)) ([73a67ed](https://github.com/hverlin/mise-vscode/commit/73a67ed750c9597bdaa160ceec38f16580c9a869))
* support monorepo config_roots path links ([46fcb5f](https://github.com/hverlin/mise-vscode/commit/46fcb5f7a4e884781cea7819a5c105eccee4a023))
* tool-versions file support ([#246](https://github.com/hverlin/mise-vscode/issues/246)) ([54517a9](https://github.com/hverlin/mise-vscode/commit/54517a9837be93314765f6b465660fb7f0420c1f))

## [1.14.0](https://github.com/hverlin/mise-vscode/compare/v1.13.0...v1.14.0) (2026-08-01)


### Features

* [#237](https://github.com/hverlin/mise-vscode/issues/237) add "Check for updates" button to the tools view (mise outdated --bump) ([#241](https://github.com/hverlin/mise-vscode/issues/241)) ([3e3135b](https://github.com/hverlin/mise-vscode/commit/3e3135b3c1770754a506e8483b892a5a141ea49b))


### Bug Fixes

* [#225](https://github.com/hverlin/mise-vscode/issues/225) support relative paths and ${workspaceFolder} in mise.binPath ([feaedb3](https://github.com/hverlin/mise-vscode/commit/feaedb3eaf266374f1efdb7855aff31cd20df017))

## [1.13.0](https://github.com/hverlin/mise-vscode/compare/v1.12.1...v1.13.0) (2026-08-01)


### Features

* [#189](https://github.com/hverlin/mise-vscode/issues/189) monorepo support ([#238](https://github.com/hverlin/mise-vscode/issues/238)) ([d80b80f](https://github.com/hverlin/mise-vscode/commit/d80b80f4a6e3d6146e50b460dd7ff0ab01c04463))
* [#234](https://github.com/hverlin/mise-vscode/issues/234) add setting to configure the mise-tools symlinks folder ([#240](https://github.com/hverlin/mise-vscode/issues/240)) ([19b09d7](https://github.com/hverlin/mise-vscode/commit/19b09d78c10d5c165da1bf3c57646d496f0bfadc))

## [1.12.1](https://github.com/hverlin/mise-vscode/compare/v1.12.0...v1.12.1) (2026-07-29)


### Bug Fixes

* Remove Tombi support ([#235](https://github.com/hverlin/mise-vscode/issues/235)) ([c2903e1](https://github.com/hverlin/mise-vscode/commit/c2903e1bd6817fc6094e52499df48cf7dde0d30f))

## [1.12.0](https://github.com/hverlin/mise-vscode/compare/v1.11.0...v1.12.0) (2026-06-21)


### Features

* Manage Node & Java settings for plugins ([#222](https://github.com/hverlin/mise-vscode/issues/222)) ([05e377c](https://github.com/hverlin/mise-vscode/commit/05e377c2ec0ca035f157192c108afd1d12e6ca6e))

## [1.11.0](https://github.com/hverlin/mise-vscode/compare/v1.10.0...v1.11.0) (2026-06-12)


### Features

* add multiple new langs ([#217](https://github.com/hverlin/mise-vscode/issues/217)) ([7169352](https://github.com/hverlin/mise-vscode/commit/7169352f4f6c3475197bc182c95052afa65e3d25))

## [1.10.0](https://github.com/hverlin/mise-vscode/compare/v1.9.3...v1.10.0) (2026-06-03)


### Features

* add "useArray" option to customBinaryExtensions ([#214](https://github.com/hverlin/mise-vscode/issues/214)) ([0907b5e](https://github.com/hverlin/mise-vscode/commit/0907b5e5ca0eef03a54c7e56a95287dbc8283162))

## [1.9.3](https://github.com/hverlin/mise-vscode/compare/v1.9.2...v1.9.3) (2026-05-29)


### Bug Fixes

* preserve hyphens in mise-tools symlink names ([#212](https://github.com/hverlin/mise-vscode/issues/212)) ([9a8d27e](https://github.com/hverlin/mise-vscode/commit/9a8d27eaeaab3027c0896b7f082062c2a536a6f6))

## [1.9.2](https://github.com/hverlin/mise-vscode/compare/v1.9.1...v1.9.2) (2026-05-12)


### Bug Fixes

* set mise.updateEnvAutomaticallyIncludePath back to true by default ([d4cfaec](https://github.com/hverlin/mise-vscode/commit/d4cfaec6f8b8fd13883f18987ad7ddc2864a902d)), closes [#201](https://github.com/hverlin/mise-vscode/issues/201)

## [1.9.1](https://github.com/hverlin/mise-vscode/compare/v1.9.0...v1.9.1) (2026-05-11)


### Bug Fixes

* Normalize v prefix on both sides of version check ([#199](https://github.com/hverlin/mise-vscode/issues/199)) ([fe92162](https://github.com/hverlin/mise-vscode/commit/fe92162aaebd3dfef5ec93459f1e70bffa7b675d))

## [1.9.0](https://github.com/hverlin/mise-vscode/compare/v1.8.0...v1.9.0) (2026-05-06)


### Features

* add swift support ([#197](https://github.com/hverlin/mise-vscode/issues/197)) ([a9b420e](https://github.com/hverlin/mise-vscode/commit/a9b420e5811b90b265366b9fd80802bd33d624d0))

## [1.8.0](https://github.com/hverlin/mise-vscode/compare/v1.7.0...v1.8.0) (2026-05-02)


### Features

* optional oxc-vscode support ([313444f](https://github.com/hverlin/mise-vscode/commit/313444febe635e7022ec68830a7e1f5b670dcdd4)), closes [#195](https://github.com/hverlin/mise-vscode/issues/195)
* update mise icon ([b47dbd9](https://github.com/hverlin/mise-vscode/commit/b47dbd9ec2d237a7b1967c192060c70f2421cd76))


### Bug Fixes

* cancel task run when 'Esc' is pressed during argument prompt ([1e5c29c](https://github.com/hverlin/mise-vscode/commit/1e5c29ca887ca2e8cb27238c5d9bbf9ececbbfd6)), closes [#190](https://github.com/hverlin/mise-vscode/issues/190)
* improve mise update notification if offline ([36e6184](https://github.com/hverlin/mise-vscode/commit/36e61848cca01389c7414babcc87f627f1837205)), closes [#194](https://github.com/hverlin/mise-vscode/issues/194)
* mise.updateEnvAutomaticallyIncludePath ([25ab996](https://github.com/hverlin/mise-vscode/commit/25ab9963310615a03545d814a11e27c79986755a)), closes [#193](https://github.com/hverlin/mise-vscode/issues/193)

## [1.7.0](https://github.com/hverlin/mise-vscode/compare/v1.6.0...v1.7.0) (2026-02-28)


### Features

* add configureExtensionsIncludeGlobalTools setting ([#187](https://github.com/hverlin/mise-vscode/issues/187)) ([83609ed](https://github.com/hverlin/mise-vscode/commit/83609ed57e51daf02962385abbe3dc1ab99d3cf8))

## [1.6.0](https://github.com/hverlin/mise-vscode/compare/v1.5.0...v1.6.0) (2026-02-24)


### Features

* (add symbol provider) ([#182](https://github.com/hverlin/mise-vscode/issues/182)) ([324ccfa](https://github.com/hverlin/mise-vscode/commit/324ccfa128aae41d9d68a22294829c6af4c6963b))
* add `mise.enableTaskSymbolProvider` setting to toggle document symbol provider ([9f44a3d](https://github.com/hverlin/mise-vscode/commit/9f44a3d3450cd28d09d6e0e10dee8691468f57d8))


### Bug Fixes

* deduplicate PATH entries (fix [#184](https://github.com/hverlin/mise-vscode/issues/184)) ([5d315c1](https://github.com/hverlin/mise-vscode/commit/5d315c16cb3a2dbdc5a9e3346ffda6ecfcde9f4b))

## [1.5.0](https://github.com/hverlin/mise-vscode/compare/v1.4.0...v1.5.0) (2026-02-22)


### Features

* display environment variables contributed by tools in inline decorations ([942b69a](https://github.com/hverlin/mise-vscode/commit/942b69a0a8abbfcf4e16c9fae7731276f6d31fa3))

## [1.4.0](https://github.com/hverlin/mise-vscode/compare/v1.3.1...v1.4.0) (2026-02-22)


### Features

* add tool links support in mise configuration files ([32c90b3](https://github.com/hverlin/mise-vscode/commit/32c90b3974d0dab005f97ef3ae70257b8126dc6e))


### Bug Fixes

* Clear previous environment variable collection (fix: [#173](https://github.com/hverlin/mise-vscode/issues/173)) ([a76da03](https://github.com/hverlin/mise-vscode/commit/a76da0351a0db27fef61f08e4c11a501794bd352))

## [1.3.1](https://github.com/hverlin/mise-vscode/compare/v1.3.0...v1.3.1) (2026-02-06)


### Bug Fixes

* replace 'watch' icon with 'eye-watch' icon ([#174](https://github.com/hverlin/mise-vscode/issues/174)) ([4135ad2](https://github.com/hverlin/mise-vscode/commit/4135ad24a00ccdf99dc238bcb0d01e7377c48073))

## [1.3.0](https://github.com/hverlin/mise-vscode/compare/v1.2.0...v1.3.0) (2026-01-13)


### Features

* read all tasks from monorepos ([#171](https://github.com/hverlin/mise-vscode/issues/171)) ([8d0194e](https://github.com/hverlin/mise-vscode/commit/8d0194e0efe9ab6f1f055489fd63400f7572ccf7))

## [1.2.0](https://github.com/hverlin/mise-vscode/compare/v1.1.0...v1.2.0) (2025-11-12)


### Features

* add configuration option to include PATH when updating VS Code environment variables using mise env ([6de2595](https://github.com/hverlin/mise-vscode/commit/6de2595d820d225f8e83b6fb2faae680f84e11ad))

## [1.1.0](https://github.com/hverlin/mise-vscode/compare/v1.0.2...v1.1.0) (2025-11-10)


### Features

* add status bar notification for invalid Mise configuration files ([1aa5980](https://github.com/hverlin/mise-vscode/commit/1aa5980a51a1b2cd4dd5e45aa58f097d533c1e45))

## [1.0.2](https://github.com/hverlin/mise-vscode/compare/v1.0.1...v1.0.2) (2025-11-09)


### Bug Fixes

* remove unused kdl language configuration ([c89a340](https://github.com/hverlin/mise-vscode/commit/c89a3408d71cd2d57394473609dc9779f369272c))
* skip updating env if no env. variables are returned from mise env ([91c2fcc](https://github.com/hverlin/mise-vscode/commit/91c2fcc9b5ef5e9419e16c6ed431dd3fbe42e221))

## [1.0.1](https://github.com/hverlin/mise-vscode/compare/v1.0.0...v1.0.1) (2025-11-02)


### Bug Fixes

* add custom shell syntax to prevent syntax highlighting from leaking ([6ea63a8](https://github.com/hverlin/mise-vscode/commit/6ea63a844f870bf81e5909c7c04ec2341185988b))

## [1.0.0](https://github.com/hverlin/mise-vscode/compare/v0.61.0...v1.0.0) (2025-11-02)


### ⚠ BREAKING CHANGES

* Set mise.configureExtensionsAutomatically to false by default

### Features

* Set mise.configureExtensionsAutomatically to false by default ([cf33381](https://github.com/hverlin/mise-vscode/commit/cf3338165f708cacc3ebdb6a3930e1587488e6bc))

## [0.61.0](https://github.com/hverlin/mise-vscode/compare/v0.60.0...v0.61.0) (2025-11-02)


### Features

* add kdl syntax highlighting in toml tasks ([e1f74de](https://github.com/hverlin/mise-vscode/commit/e1f74debb03cd1e80abdec4e3ed8312d22b660ed))
* add partial support for vscode web ([6c07fe9](https://github.com/hverlin/mise-vscode/commit/6c07fe9371ffd02efc83a1f070ed9d509f29cd72))

## [0.60.0](https://github.com/hverlin/mise-vscode/compare/v0.59.0...v0.60.0) (2025-11-02)


### Features

* allow running tasks in parallel ([#157](https://github.com/hverlin/mise-vscode/issues/157)) ([d71c925](https://github.com/hverlin/mise-vscode/commit/d71c925a2ce7bdb94050076eaac904fe5d167170))

## [0.59.0](https://github.com/hverlin/mise-vscode/compare/v0.58.0...v0.59.0) (2025-10-13)


### Features

* add a way to dismiss missing tools warning ([5c0cf81](https://github.com/hverlin/mise-vscode/commit/5c0cf817e284dc014e67adc8511d51ba63caa10b))

## [0.58.0](https://github.com/hverlin/mise-vscode/compare/v0.57.0...v0.58.0) (2025-10-13)


### Features

* add shell syntax highlighting in string blocks by default ([fe34692](https://github.com/hverlin/mise-vscode/commit/fe3469224a84bc8139627fef014a52230cdd046c))

## [0.57.0](https://github.com/hverlin/mise-vscode/compare/v0.56.0...v0.57.0) (2025-10-13)


### Features

* add biome extension support (disabled by default) ([fadf28d](https://github.com/hverlin/mise-vscode/commit/fadf28d108daae4a838e6bfd4a5c264c36a5574c))
* add buf extension support ([1724350](https://github.com/hverlin/mise-vscode/commit/172435000c5127903b41a1e0a0a0d4fe6264130e))


### Bug Fixes

* remove task[s]/toml auto-schema injection ([e510db3](https://github.com/hverlin/mise-vscode/commit/e510db351fb24750e8811b4c2b758d0cd46fb347))

## [0.56.0](https://github.com/hverlin/mise-vscode/compare/v0.55.0...v0.56.0) (2025-10-07)


### Features

* Add syntax highlighting for toml ([ec14289](https://github.com/hverlin/mise-vscode/commit/ec14289a0a5e44d90a4c1556aade9708e8550f3b))

## [0.55.0](https://github.com/hverlin/mise-vscode/compare/v0.54.0...v0.55.0) (2025-10-07)


### Features

* add support for extension joselitofilho.ginkgotestexplorer ([#147](https://github.com/hverlin/mise-vscode/issues/147)) ([943966b](https://github.com/hverlin/mise-vscode/commit/943966b42328b1000add5f2f21c4e0407fba7720))

## [0.54.0](https://github.com/hverlin/mise-vscode/compare/v0.53.0...v0.54.0) (2025-10-06)


### Features

* Do not require even-better-toml to be installed anymore ([225f1e9](https://github.com/hverlin/mise-vscode/commit/225f1e969d98d5506d44893032e1e9a77cd5d22e))

## [0.53.0](https://github.com/hverlin/mise-vscode/compare/v0.52.0...v0.53.0) (2025-07-31)


### Features

* Add mise.configureExtensionsAutomaticallyIncludeList setting ([4bc3544](https://github.com/hverlin/mise-vscode/commit/4bc35443c3a3ce6baa8e03504815628057a8e784))


### Bug Fixes

* Fix doc for mise.configureExtensionsAutomaticallyIncludeList setting ([1545dbf](https://github.com/hverlin/mise-vscode/commit/1545dbf51c614ae4f0f6b6c123526030fb44b5c8))

## [0.52.0](https://github.com/hverlin/mise-vscode/compare/v0.51.1...v0.52.0) (2025-07-21)


### Features

* get mise config use `--json` option" ([#118](https://github.com/hverlin/mise-vscode/issues/118)) ([fb4932c](https://github.com/hverlin/mise-vscode/commit/fb4932c468801a0c45f5aecb01cb7d843500459e))
* use mise dr --json to check if mise can self update ([d804507](https://github.com/hverlin/mise-vscode/commit/d804507c3b80b4ac38a5eda2a7893839a93d4aa6))


### Bug Fixes

* ensure tools list is resized correctly when closing terminal ([b40c6cb](https://github.com/hverlin/mise-vscode/commit/b40c6cbbf6050f1de65c2626471ccb43d105c9fd))

## [0.51.1](https://github.com/hverlin/mise-vscode/compare/v0.51.0...v0.51.1) (2025-07-21)


### Bug Fixes

* ziglang extension does not support shims or symlinks ([#131](https://github.com/hverlin/mise-vscode/issues/131)) ([4e0de85](https://github.com/hverlin/mise-vscode/commit/4e0de858b6464b08073fa8f560440f9a19b3676e))

## [0.51.0](https://github.com/hverlin/mise-vscode/compare/v0.50.1...v0.51.0) (2025-07-21)


### Features

* Update open repository action to handle the new backends supported by mise (github, gitlab, http) ([27b166f](https://github.com/hverlin/mise-vscode/commit/27b166f66bcae6575a0e12bfbb1ffaeac4e8d522))

## [0.50.1](https://github.com/hverlin/mise-vscode/compare/v0.50.0...v0.50.1) (2025-07-05)


### Bug Fixes

* Hide update button if `self-update` is not available ([#129](https://github.com/hverlin/mise-vscode/issues/129)) ([af320fe](https://github.com/hverlin/mise-vscode/commit/af320fe3f1144a87de5c25ff0f72cfc396fe3621))

## [0.50.0](https://github.com/hverlin/mise-vscode/compare/v0.49.2...v0.50.0) (2025-05-19)


### Features

* add support for extension 'signageos.signageos-vscode-sops' ([#123](https://github.com/hverlin/mise-vscode/issues/123)) ([0c29a35](https://github.com/hverlin/mise-vscode/commit/0c29a350654a5e438af21844a2120213175a6463))

## [0.49.2](https://github.com/hverlin/mise-vscode/compare/v0.49.1...v0.49.2) (2025-04-24)


### Bug Fixes

* Revert "get mise config use `--json` option" ([#118](https://github.com/hverlin/mise-vscode/issues/118)) ([e7112c8](https://github.com/hverlin/mise-vscode/commit/e7112c8d2379899c13f8929fc0de50f79bafaa6d))

## [0.49.1](https://github.com/hverlin/mise-vscode/compare/v0.49.0...v0.49.1) (2025-04-18)


### Bug Fixes

* improve error message when failing to parse mise configuration ([902162a](https://github.com/hverlin/mise-vscode/commit/902162a9117c22631030c37a1dfe0ba72278d2a9))

## [0.49.0](https://github.com/hverlin/mise-vscode/compare/v0.48.0...v0.49.0) (2025-03-31)


### Features

* add support for Java in Gradle extension ([#114](https://github.com/hverlin/mise-vscode/issues/114)) ([a289576](https://github.com/hverlin/mise-vscode/commit/a289576b2170f9e254705bb816bd9be33716705d))

## [0.48.0](https://github.com/hverlin/mise-vscode/compare/v0.47.9...v0.48.0) (2025-03-30)


### Features

* bump version ([5ab2866](https://github.com/hverlin/mise-vscode/commit/5ab2866f70de40dd56d7aee8ecdbed3ac409cce4))
* Update min_mise_version to v2025.1.5 ([cc277be](https://github.com/hverlin/mise-vscode/commit/cc277bec5911f66f0fcdd73d5b543913a3d6cc14))

## [0.47.9](https://github.com/hverlin/mise-vscode/compare/v0.47.8...v0.47.9) (2025-03-09)


### Bug Fixes

* ruff path type error ([5febcbb](https://github.com/hverlin/mise-vscode/commit/5febcbb9b69cedc45a82c1a0ae0a26c223a0e5d1))

## [0.47.8](https://github.com/hverlin/mise-vscode/compare/v0.47.7...v0.47.8) (2025-03-08)


### Bug Fixes

* **mise:** getSetting use cache ([d0d630b](https://github.com/hverlin/mise-vscode/commit/d0d630b64bfa6e1baae5379521c045e773851251))
* **task:** replace $(pwd) with {{cwd}} ([34c2f2d](https://github.com/hverlin/mise-vscode/commit/34c2f2de99ddf725a7f0d345c658b8f26c4160c6))
* **test:** fix test on windows ([dd89b7b](https://github.com/hverlin/mise-vscode/commit/dd89b7b5808e4e34cd5af4a703d6c44bf9b5c5a5))

## [0.47.7](https://github.com/hverlin/mise-vscode/compare/v0.47.6...v0.47.7) (2025-02-26)


### Bug Fixes

* Use correct paths when configuring some of the supported extensions on Windows ([db66e31](https://github.com/hverlin/mise-vscode/commit/db66e312be0a8c8c636c690eb80dfea8607e99cf))

## [0.47.6](https://github.com/hverlin/mise-vscode/compare/v0.47.5...v0.47.6) (2025-02-20)


### Bug Fixes

* Handle empty output for mise outdated ([fd62c2d](https://github.com/hverlin/mise-vscode/commit/fd62c2d2c3b3f60a84056fd5ad16bb4d408e895f))

## [0.47.5](https://github.com/hverlin/mise-vscode/compare/v0.47.4...v0.47.5) (2025-02-13)


### Bug Fixes

* Do not show an error message if the user does not select a task to run ([86c9787](https://github.com/hverlin/mise-vscode/commit/86c9787f4b828b05aef91d79d636e7f98d09a7bc))

## [0.47.4](https://github.com/hverlin/mise-vscode/compare/v0.47.3...v0.47.4) (2025-01-26)


### Bug Fixes

* useSymLinks does not work with deno ([38f05fe](https://github.com/hverlin/mise-vscode/commit/38f05fe3b74dce1789a171a3330b9c8ecd9f9507))

## [0.47.3](https://github.com/hverlin/mise-vscode/compare/v0.47.2...v0.47.3) (2025-01-26)


### Bug Fixes

* ensure we are on the correct file before displaying gutter icons in the active editor ([3e7b086](https://github.com/hverlin/mise-vscode/commit/3e7b086ca88c2fc4c491323eb9cccb729b3a2144))

## [0.47.2](https://github.com/hverlin/mise-vscode/compare/v0.47.1...v0.47.2) (2025-01-25)


### Bug Fixes

* do not use shims for python.defaultInterpreterPath ([16ef641](https://github.com/hverlin/mise-vscode/commit/16ef6413557ce13fc226b4896439f7dd98123cd2))

## [0.47.1](https://github.com/hverlin/mise-vscode/compare/v0.47.0...v0.47.1) (2025-01-19)


### Bug Fixes

* file watcher should also watch for env sources ([89a443e](https://github.com/hverlin/mise-vscode/commit/89a443ec1ab3b0eaaa1c69a96e1c975e49e7058b))
* update inline tool regex ([13413e9](https://github.com/hverlin/mise-vscode/commit/13413e9e44de30eee17a99e0cebbe1e95c1bbdbd))

## [0.47.0](https://github.com/hverlin/mise-vscode/compare/v0.46.2...v0.47.0) (2025-01-18)


### Features

* Add additional to skip auto-updating mise bin path ([84ed5b7](https://github.com/hverlin/mise-vscode/commit/84ed5b7b5ab8353a345c00326b03c07e58c0f66b))
* Add support for showing mise PATH/doctor ([44350d8](https://github.com/hverlin/mise-vscode/commit/44350d858c11d566ca1360241a090636897a1b56))
* Show run command if no description in task tree ([722f958](https://github.com/hverlin/mise-vscode/commit/722f9584c0e82412f1af852cb56801312ac9e735))

## [0.46.2](https://github.com/hverlin/mise-vscode/compare/v0.46.1...v0.46.2) (2025-01-16)


### Bug Fixes

* Do not show undefined if an env value is missing from mise env json output ([a6e3be2](https://github.com/hverlin/mise-vscode/commit/a6e3be25100ff41e6443e24f1fd1cd7acf258379))

## [0.46.1](https://github.com/hverlin/mise-vscode/compare/v0.46.0...v0.46.1) (2025-01-16)


### Bug Fixes

* Remove environment values commands from command palette ([d13945a](https://github.com/hverlin/mise-vscode/commit/d13945a63ff4c7834ef3f3574048a0fdceb3157c))

## [0.46.0](https://github.com/hverlin/mise-vscode/compare/v0.45.3...v0.46.0) (2025-01-16)


### Features

* Add ability to show/hide environment variables ([3ac7141](https://github.com/hverlin/mise-vscode/commit/3ac71413bc75594f5d1014af4a2acb758a4a6d81))

## [0.45.3](https://github.com/hverlin/mise-vscode/compare/v0.45.2...v0.45.3) (2025-01-16)


### Bug Fixes

* check if `mise` is valid binary when on PATH ([b008a9c](https://github.com/hverlin/mise-vscode/commit/b008a9c1a825a6923cebc3017df0a293c4b89b2d))

## [0.45.2](https://github.com/hverlin/mise-vscode/compare/v0.45.1...v0.45.2) (2025-01-16)


### Bug Fixes

* check for `where.exe mise` first ([7db6449](https://github.com/hverlin/mise-vscode/commit/7db6449d2be5dcc5d4ec044d8bbf7ca692347d57))

## [0.45.1](https://github.com/hverlin/mise-vscode/compare/v0.45.0...v0.45.1) (2025-01-15)


### Bug Fixes

* set mise.binPath to `mise` by default ([c382d5a](https://github.com/hverlin/mise-vscode/commit/c382d5a3d4a1b961d23a701079a045bf245da237))

## [0.45.0](https://github.com/hverlin/mise-vscode/compare/v0.44.0...v0.45.0) (2025-01-14)


### Features

* Use a status bar item instead of a notification for missing tools ([e92824e](https://github.com/hverlin/mise-vscode/commit/e92824e78ece2ec156f5391874903515605c0c10))


### Bug Fixes

* ensure top menu actions always show a file picker ([c9ef8ab](https://github.com/hverlin/mise-vscode/commit/c9ef8abe38161f894d1eb87b13bdb91b430addac))

## [0.44.0](https://github.com/hverlin/mise-vscode/compare/v0.43.0...v0.44.0) (2025-01-12)


### Features

* Add task hover provider ([caf058c](https://github.com/hverlin/mise-vscode/commit/caf058cecbab4704d9edab42c520cb519fa3ecf8))

## [0.43.0](https://github.com/hverlin/mise-vscode/compare/v0.42.1...v0.43.0) (2025-01-12)


### Features

* Add task reference provider ([ecac3e4](https://github.com/hverlin/mise-vscode/commit/ecac3e4c4811d842ad667cf3b665dd979b6c14c8))
* implement "go to definition" for task ([2e23343](https://github.com/hverlin/mise-vscode/commit/2e23343ca201adb92a09e9a6749894f8c3971cfd))
* show additional information in task tree tooltip ([8860af0](https://github.com/hverlin/mise-vscode/commit/8860af0f8097f724d0d5a0c6d1bfe9f4d3a7b906))

## [0.42.1](https://github.com/hverlin/mise-vscode/compare/v0.42.0...v0.42.1) (2025-01-09)


### Bug Fixes

* add support additional backends on tool hover ([27c0be5](https://github.com/hverlin/mise-vscode/commit/27c0be5b58d3e9e57c6470b3f39e9bd0a2756f05))
* use tool command ([8ba2207](https://github.com/hverlin/mise-vscode/commit/8ba220785955f694f1722e71396feb11ee49ef97))

## [0.42.0](https://github.com/hverlin/mise-vscode/compare/v0.41.0...v0.42.0) (2025-01-09)


### Features

* Add task dependency viewer ([f2e3d28](https://github.com/hverlin/mise-vscode/commit/f2e3d2830043f99176b1d6589b1bbc57fc0ecae0))

## [0.41.0](https://github.com/hverlin/mise-vscode/compare/v0.40.1...v0.41.0) (2025-01-06)


### Features

* Add tool hover provider to quickly navigate to the tool backend ([0da6ea6](https://github.com/hverlin/mise-vscode/commit/0da6ea658452331c37d45ed54fa75fbd50109acb))


### Bug Fixes

* Add command to open tool repository ([0e63fdc](https://github.com/hverlin/mise-vscode/commit/0e63fdc72c0b3dc0438fa21990634b094b00e188))

## [0.40.1](https://github.com/hverlin/mise-vscode/compare/v0.40.0...v0.40.1) (2024-12-31)


### Bug Fixes

* Improve snippets ([8832e76](https://github.com/hverlin/mise-vscode/commit/8832e76f373e4f0abad26379b228d03f122e5b3a))

## [0.40.0](https://github.com/hverlin/mise-vscode/compare/v0.39.0...v0.40.0) (2024-12-31)


### Features

* Add additional snippets ([3dda6ce](https://github.com/hverlin/mise-vscode/commit/3dda6ce6a2a6bb702296eda9ebe19013d6ffeb4a))

## [0.39.0](https://github.com/hverlin/mise-vscode/compare/v0.38.0...v0.39.0) (2024-12-28)


### Features

* multi-root workspaces: add ability to select folder to use with mise ([f18adb3](https://github.com/hverlin/mise-vscode/commit/f18adb348c09d17492f383137ec2dbe3121c4a01))

## [0.38.0](https://github.com/hverlin/mise-vscode/compare/v0.37.0...v0.38.0) (2024-12-28)


### Features

* Improve status bar tooltip ([2181d17](https://github.com/hverlin/mise-vscode/commit/2181d17f677f9a940a21e198880c0a686c862243))

## [0.37.0](https://github.com/hverlin/mise-vscode/compare/v0.36.0...v0.37.0) (2024-12-28)


### Features

* Add code-lens action to view all mise settings ([62248f1](https://github.com/hverlin/mise-vscode/commit/62248f1feab22a65068824118f78b43ef410ffb6))
* Improve settings editor ([968da8d](https://github.com/hverlin/mise-vscode/commit/968da8dcb174c9ff5536a38b433c4c16324f5531))
* preserve webview state ([1a69efb](https://github.com/hverlin/mise-vscode/commit/1a69efbb16115795dfaf07e6228beb5c1836a247))
* show all settings in settings view if none are modified ([2c284de](https://github.com/hverlin/mise-vscode/commit/2c284decd363bce8e110d866039d2320bb9bf9ff))
* show source in settings view ([e89d529](https://github.com/hverlin/mise-vscode/commit/e89d5292b166d849ab3b1b401f3fd65cd7008453))

## [0.36.0](https://github.com/hverlin/mise-vscode/compare/v0.35.0...v0.36.0) (2024-12-25)


### Features

* Add an icon for outdated tools in the editor gutter ([e1d761d](https://github.com/hverlin/mise-vscode/commit/e1d761d97b2394c46399fec58654a368ddd4f554))

## [0.35.0](https://github.com/hverlin/mise-vscode/compare/v0.34.4...v0.35.0) (2024-12-23)


### Features

* Add autocompletion for tool names and versions ([e742e6f](https://github.com/hverlin/mise-vscode/commit/e742e6faf6824a5f713491790f57a29e80c81345))
* Add mise fmt ([5e9be2e](https://github.com/hverlin/mise-vscode/commit/5e9be2e4b624875e8e6fba185a53fdb176399465))
* Open env variables defined in other files than toml files ([9c2f2ac](https://github.com/hverlin/mise-vscode/commit/9c2f2ace24713bae63281699501156457608015e))

## [0.34.4](https://github.com/hverlin/mise-vscode/compare/v0.34.3...v0.34.4) (2024-12-20)


### Bug Fixes

* Improve error handling. Improve file watcher. ([a9a3ae2](https://github.com/hverlin/mise-vscode/commit/a9a3ae2b5a39bfac48cde5cb98ca0bbedf2f64a3))

## [0.34.3](https://github.com/hverlin/mise-vscode/compare/v0.34.2...v0.34.3) (2024-12-20)


### Bug Fixes

* fix mise use action ([cdc5899](https://github.com/hverlin/mise-vscode/commit/cdc5899a6163a79477e8c5b30cd350f7d4c1631c))

## [0.34.2](https://github.com/hverlin/mise-vscode/compare/v0.34.1...v0.34.2) (2024-12-19)


### Bug Fixes

* rm -&gt; uninstall ([4c95bf1](https://github.com/hverlin/mise-vscode/commit/4c95bf1b42c4d29c5bf76ca8ca5eb2e90b37b1e4))

## [0.34.1](https://github.com/hverlin/mise-vscode/compare/v0.34.0...v0.34.1) (2024-12-18)


### Bug Fixes

* fix expandPath on windows ([8199a18](https://github.com/hverlin/mise-vscode/commit/8199a1893a5d9376ffc9d42b88b4604cd37f3ea4))

## [0.34.0](https://github.com/hverlin/mise-vscode/compare/v0.33.2...v0.34.0) (2024-12-16)


### Features

* check for additional install paths on windows ([45bd1dc](https://github.com/hverlin/mise-vscode/commit/45bd1dc74d1767a1a7e2f2a303ba8d3d0f64dd5f))


### Bug Fixes

* remove duplicated paths on windows when creating a task ([fb4acb9](https://github.com/hverlin/mise-vscode/commit/fb4acb9b1c39b08dd98e53616f12e16c28d2f900))

## [0.33.2](https://github.com/hverlin/mise-vscode/compare/v0.33.1...v0.33.2) (2024-12-15)


### Bug Fixes

* improve path handling on windows ([52e346c](https://github.com/hverlin/mise-vscode/commit/52e346c8f4b3e1ba50e8b35783ca03412f2910ae))
* remove resource scope for settings ([a7d42ab](https://github.com/hverlin/mise-vscode/commit/a7d42abb0c96795c0fb91b22e09c92bbb572b9de))

## [0.33.1](https://github.com/hverlin/mise-vscode/compare/v0.33.0...v0.33.1) (2024-12-14)


### Bug Fixes

* automatically trust mise configuration files when opening a trusted vscode workspace ([591f485](https://github.com/hverlin/mise-vscode/commit/591f485d285118b94a64ac3d91e15604ea0b44bd))
* fix copy bin paths command when there are multiple bins ([4ef1e36](https://github.com/hverlin/mise-vscode/commit/4ef1e36d5e9f207b6c9e103561dc3c329e869deb))

## [0.33.0](https://github.com/hverlin/mise-vscode/compare/v0.32.0...v0.33.0) (2024-12-13)


### Features

* Add syntax highlighting for uv python scripts ([9563fcc](https://github.com/hverlin/mise-vscode/commit/9563fcc4188ed16c998f36740962ae0e7e180c77))

## [0.32.0](https://github.com/hverlin/mise-vscode/compare/v0.31.2...v0.32.0) (2024-12-13)


### Features

* Add syntax highlighting for JS, python, ruby and shell if shebang is present ([4ccd287](https://github.com/hverlin/mise-vscode/commit/4ccd28782d50bc045ff5e29c2ffedd74ef1db5ae))

## [0.31.2](https://github.com/hverlin/mise-vscode/compare/v0.31.1...v0.31.2) (2024-12-13)


### Bug Fixes

* log error if activation fails ([286dd0f](https://github.com/hverlin/mise-vscode/commit/286dd0fcdb62404c335edc686b0a7bc311ec048a))

## [0.31.1](https://github.com/hverlin/mise-vscode/compare/v0.31.0...v0.31.1) (2024-12-11)


### Bug Fixes

* Fix for mise trust with latest release ([a1d6714](https://github.com/hverlin/mise-vscode/commit/a1d671451f0936ee5a1d6d7b3709e8a11d7e8af8))

## [0.31.0](https://github.com/hverlin/mise-vscode/compare/v0.30.0...v0.31.0) (2024-12-11)


### Features

* improve tera autocompletion ([6c4f572](https://github.com/hverlin/mise-vscode/commit/6c4f5720e261175d614ae23ba2cd0a4b0482ccad))
* show task description in sidebar ([afc7e8b](https://github.com/hverlin/mise-vscode/commit/afc7e8b47e747cc9b6b3ea8a7a70190f1410f726))

## [0.30.0](https://github.com/hverlin/mise-vscode/compare/v0.29.1...v0.30.0) (2024-12-09)


### Features

* automatically locate mise binary if installed with scoop ([0878839](https://github.com/hverlin/mise-vscode/commit/0878839a45dc091bb2e00781e37b36f61e9784db))

## [0.29.1](https://github.com/hverlin/mise-vscode/compare/v0.29.0...v0.29.1) (2024-12-09)


### Bug Fixes

* improve windows support ([d3b6e62](https://github.com/hverlin/mise-vscode/commit/d3b6e6295aa081b13825fac202b93a7af5d7a30d))

## [0.29.0](https://github.com/hverlin/mise-vscode/compare/v0.28.1...v0.29.0) (2024-12-09)


### Features

* Add flutter support ([4d91437](https://github.com/hverlin/mise-vscode/commit/4d91437a2dc8943cd94c9d3025b35aece70b8ff6))


### Bug Fixes

* Add experimental support for auto-completion in mise templates ([e31762e](https://github.com/hverlin/mise-vscode/commit/e31762e9f17283c8a6e27155d48bf537d1def998))

## [0.28.1](https://github.com/hverlin/mise-vscode/compare/v0.28.0...v0.28.1) (2024-12-07)


### Bug Fixes

* Only show code-lens in files detected by `mise` in current project ([6d05d56](https://github.com/hverlin/mise-vscode/commit/6d05d560da35b2ef3eb021d2c65ec64a827294d7))

## [0.28.0](https://github.com/hverlin/mise-vscode/compare/v0.27.0...v0.28.0) (2024-12-07)


### Features

* Add zig support ([f036579](https://github.com/hverlin/mise-vscode/commit/f036579a92cbe4c30d5be7567f3331f556275f38))


### Bug Fixes

* Remove some mise version update warnings ([952e730](https://github.com/hverlin/mise-vscode/commit/952e7309117046d47eddc877e9c35efc85a1b064))

## [0.27.0](https://github.com/hverlin/mise-vscode/compare/v0.26.0...v0.27.0) (2024-12-07)


### Features

* Add syntax highlighting for tera template ([9ba6852](https://github.com/hverlin/mise-vscode/commit/9ba68524464bf4de05e050735005ad70d113d809))
* Indicate that the extension depends on tamasfe.even-better-toml ([c67f70e](https://github.com/hverlin/mise-vscode/commit/c67f70e3eae6984536b422b50d3ce2234a5595ae))

## [0.26.0](https://github.com/hverlin/mise-vscode/compare/v0.25.0...v0.26.0) (2024-12-05)


### Features

* Create separate views for tools, settings and tracked configurations ([3df5dfe](https://github.com/hverlin/mise-vscode/commit/3df5dfecf2579c1cdf192f768152e6ea51fe9d49))
* Show tool information ([70611b7](https://github.com/hverlin/mise-vscode/commit/70611b7c50e3a7f078d95f1480d9d6821ee99b3a))

## [0.25.0](https://github.com/hverlin/mise-vscode/compare/v0.24.1...v0.25.0) (2024-12-02)


### Features

* use `mise --env` instead of `mise --profile` ([cc0f9bb](https://github.com/hverlin/mise-vscode/commit/cc0f9bb64208e321d187ba5e38af2368305ef3bd))

## [0.24.1](https://github.com/hverlin/mise-vscode/compare/v0.24.0...v0.24.1) (2024-11-30)


### Bug Fixes

* use toml output for settings view ([335b038](https://github.com/hverlin/mise-vscode/commit/335b0382161888213aee5601a2ee81db7c5854a3))

## [0.24.0](https://github.com/hverlin/mise-vscode/compare/v0.23.0...v0.24.0) (2024-11-29)


### Features

* skip confirmation prompt for mise self-update ([a046e15](https://github.com/hverlin/mise-vscode/commit/a046e15c44239227737364e5aa38199ef104d9c1))


### Bug Fixes

* setting view broken after 2024.11.34 release ([80a49b3](https://github.com/hverlin/mise-vscode/commit/80a49b358484fc7dfe17fb3855a7c65a14a9c4b3))

## [0.23.0](https://github.com/hverlin/mise-vscode/compare/v0.22.1...v0.23.0) (2024-11-28)


### Features

* Add the option to automatically set/unset env variables in open terminals ([efd8f89](https://github.com/hverlin/mise-vscode/commit/efd8f89dcdd53117513afa5c23ce51a08b701a32))
* automatically update environment variables ([9bf0216](https://github.com/hverlin/mise-vscode/commit/9bf0216aa0b6bcaff6f819ef2a0535ee22de2690))

## [0.22.1](https://github.com/hverlin/mise-vscode/compare/v0.22.0...v0.22.1) (2024-11-28)


### Bug Fixes

* Do not specify version with mise upgrade ([95f0e4f](https://github.com/hverlin/mise-vscode/commit/95f0e4fa62ff1a5ab36a469f7187bc3d1c348621))

## [0.22.0](https://github.com/hverlin/mise-vscode/compare/v0.21.0...v0.22.0) (2024-11-27)


### Features

* Improve remove tool action by calling `use --rm` ([58b76c1](https://github.com/hverlin/mise-vscode/commit/58b76c1f3712989d3cb18d1e371583a77d503819))


### Bug Fixes

* make sure icons are loaded correctly ([4a5c006](https://github.com/hverlin/mise-vscode/commit/4a5c0069c60f4fde4e7f4e95a30f0a8391e97b3c))

## [0.21.0](https://github.com/hverlin/mise-vscode/compare/v0.20.0...v0.21.0) (2024-11-27)


### Features

* find env. variable definition from mise.toml files ([5234e19](https://github.com/hverlin/mise-vscode/commit/5234e190b89704f803aa516c36c3176f70385a73))

## [0.20.0](https://github.com/hverlin/mise-vscode/compare/v0.19.0...v0.20.0) (2024-11-27)


### Features

* add prune tools & upgrade tool actions ([cedfa77](https://github.com/hverlin/mise-vscode/commit/cedfa77541614cc57e8b52849f644ec6d0ce5976))


### Bug Fixes

* do not hide/show panel on refresh ([427425b](https://github.com/hverlin/mise-vscode/commit/427425b9c4f779467097b10e31c1c20270ec6b5f))
* fix remove tool command ([e466acf](https://github.com/hverlin/mise-vscode/commit/e466acf9f61425427b3daba70aec06327b7ba047))

## [0.19.0](https://github.com/hverlin/mise-vscode/compare/v0.18.0...v0.19.0) (2024-11-26)


### Features

* allow disabling mise new version check ([c276217](https://github.com/hverlin/mise-vscode/commit/c27621761bcbd2f5a328c1e6075133c57624d1b1))
* show track configuration files ([e068e52](https://github.com/hverlin/mise-vscode/commit/e068e52dfb6679f25141f3549ca926d1ca27f7ea))

## [0.18.0](https://github.com/hverlin/mise-vscode/compare/v0.17.2...v0.18.0) (2024-11-25)


### Features

* make code lens and tool versions optional ([4f1daa0](https://github.com/hverlin/mise-vscode/commit/4f1daa0eb794c71d3210278d236cfaf5ea7ca7e0))


### Bug Fixes

* show full setting description ([1938eb0](https://github.com/hverlin/mise-vscode/commit/1938eb0263c92e5f507bc2474bafb0e0e9e405a4))

## [0.17.2](https://github.com/hverlin/mise-vscode/compare/v0.17.1...v0.17.2) (2024-11-22)


### Bug Fixes

* Do not run self-update if command is not available ([292aceb](https://github.com/hverlin/mise-vscode/commit/292aceb57ccf572e5fe83b7dfffdbd317dc312d0))
* support python venv ([292aceb](https://github.com/hverlin/mise-vscode/commit/292aceb57ccf572e5fe83b7dfffdbd317dc312d0))

## [0.17.1](https://github.com/hverlin/mise-vscode/compare/v0.17.0...v0.17.1) (2024-11-21)


### Bug Fixes

* add vfox plugin for dart as well ([95a6951](https://github.com/hverlin/mise-vscode/commit/95a69516c7961a8d11fba931f3b5262951e946f6))

## [0.17.0](https://github.com/hverlin/mise-vscode/compare/v0.16.0...v0.17.0) (2024-11-21)


### Features

* add support for Dart-Code.dart-code ([4baa9d2](https://github.com/hverlin/mise-vscode/commit/4baa9d224ef8141d6a6474b82a20269f43ab7711))

## [0.16.0](https://github.com/hverlin/mise-vscode/compare/v0.15.0...v0.16.0) (2024-11-21)


### Features

* add support for pgourlain.erlang ([9379342](https://github.com/hverlin/mise-vscode/commit/9379342964930f6811dac37bc314ae6a061ac078))

## [0.15.0](https://github.com/hverlin/mise-vscode/compare/v0.14.0...v0.15.0) (2024-11-20)


### Features

* Add code completion for `wait_for` ([08a6f66](https://github.com/hverlin/mise-vscode/commit/08a6f66c3af7bdc54c5c5bb4977809b80cd7d203))
* Add support for php and julia ([e23bf9c](https://github.com/hverlin/mise-vscode/commit/e23bf9c63572cad6e6b9717026f8bc721d53639c))
* Check mise version on startup ([b02151c](https://github.com/hverlin/mise-vscode/commit/b02151c898cd596ad6fb11425ec099dd5b5dd424))
* show installed version inline in editor ([7395075](https://github.com/hverlin/mise-vscode/commit/73950751274b4f9341897204335123e5bfd6937e))

## [0.14.0](https://github.com/hverlin/mise-vscode/compare/v0.13.0...v0.14.0) (2024-11-19)


### Features

* improve notification message when configuring several tools ([0c10571](https://github.com/hverlin/mise-vscode/commit/0c10571cf89477ad8727005e25c134545bb14925))


### Bug Fixes

* fix code lens in mise.*.toml files ([5bbc678](https://github.com/hverlin/mise-vscode/commit/5bbc678c028483a53d5c1a8f4316fa9e6bd6fd4b))

## [0.13.0](https://github.com/hverlin/mise-vscode/compare/v0.12.0...v0.13.0) (2024-11-18)


### Features

* Add cmd/ctrl+click support for filenames in `includes = [...]` ([03c4509](https://github.com/hverlin/mise-vscode/commit/03c4509ba577f98b7acc453d29e23822c4957c43))
* Add icon in tool list. Suggest adding a task if no mise.toml file exists ([5fcb5f9](https://github.com/hverlin/mise-vscode/commit/5fcb5f9099a97941803c9bef0bae72052d24e4fd))
* Add mise settings view ([4f85e2a](https://github.com/hverlin/mise-vscode/commit/4f85e2aed907b11fc441ef90f38ae8df59f09282))

## [0.12.0](https://github.com/hverlin/mise-vscode/compare/v0.11.0...v0.12.0) (2024-11-17)


### Features

* Add ignore list to prevent some extensions to be automatically configured ([03647fb](https://github.com/hverlin/mise-vscode/commit/03647fb99cc40b5eaeeae2f69c6d81589ca6508a))
* add open file action ([02e05cb](https://github.com/hverlin/mise-vscode/commit/02e05cb73b087ddb4e308543dc455626b3b28471))
* Improve file watcher ([02e05cb](https://github.com/hverlin/mise-vscode/commit/02e05cb73b087ddb4e308543dc455626b3b28471))
* Show outdated tools in tools view. Allow removing tools ([07f2212](https://github.com/hverlin/mise-vscode/commit/07f2212675a9a2ee0c90b4b6fd7556dfff4b32f6))
* Support mise set command ([7fe8cd6](https://github.com/hverlin/mise-vscode/commit/7fe8cd66b15036beed8c1ef3ec2758b02e4edfc8))

## [0.11.0](https://github.com/hverlin/mise-vscode/compare/v0.10.0...v0.11.0) (2024-11-17)


### Features

* add autocompletion for depends ([6d0ecfa](https://github.com/hverlin/mise-vscode/commit/6d0ecfa44a0712df24ff66a5873dc1067be406f3))
* add automatic toml schemas validation ([602cc7c](https://github.com/hverlin/mise-vscode/commit/602cc7c0770d068d337019405e2b4c75d13a4a01))
* Use registry to list available tools to install ([4d483e0](https://github.com/hverlin/mise-vscode/commit/4d483e09efacbcde09e6a781cbc868862b84ac68))


### Bug Fixes

* Improve code-lens file task detection ([de7d40f](https://github.com/hverlin/mise-vscode/commit/de7d40fc3d1859f0e12cf899b9f102c65080a8d6))
* Improve code-lens task detection ([ce2348e](https://github.com/hverlin/mise-vscode/commit/ce2348eec461a293426786a5a3f57cb372d04039))

## [0.10.0](https://github.com/hverlin/mise-vscode/compare/v0.9.1...v0.10.0) (2024-11-16)


### Features

* Add view to list all tools ([b4433cb](https://github.com/hverlin/mise-vscode/commit/b4433cb1895f1d21a7f8c99c4c2e8a7585a6509c))

## [0.9.1](https://github.com/hverlin/mise-vscode/compare/v0.9.0...v0.9.1) (2024-11-16)


### Bug Fixes

* Fix path for symlinked tools in `.vscode` ([816a2a3](https://github.com/hverlin/mise-vscode/commit/816a2a3dd415d8da757526e046072a1634e0de14))

## [0.9.0](https://github.com/hverlin/mise-vscode/compare/v0.8.0...v0.9.0) (2024-11-16)


### Features

* Add an option to symlinks tools to `.vscode/mise-tools` ([b8dd1c7](https://github.com/hverlin/mise-vscode/commit/b8dd1c70def37cbd8bf58deee57017d789671cac))
* allow disabling mise extension for a workspace ([4ac18b6](https://github.com/hverlin/mise-vscode/commit/4ac18b6e2680b5a3e418045faf5bf1510a1e684a))

## [0.8.0](https://github.com/hverlin/mise-vscode/compare/v0.7.0...v0.8.0) (2024-11-14)


### Features

* Add a notification if some tools are not installed ([71d6d81](https://github.com/hverlin/mise-vscode/commit/71d6d8174a9c0fe1c2ddf72f8ee42eec3d29b6e4))
* Add a notification to install watchexec ([a737e9d](https://github.com/hverlin/mise-vscode/commit/a737e9de1bafa0956454dae39f6d1e500ac59872))

## [0.7.0](https://github.com/hverlin/mise-vscode/compare/v0.6.0...v0.7.0) (2024-11-14)


### Features

* Add support for ms-vscode.js-debug ([ae72c82](https://github.com/hverlin/mise-vscode/commit/ae72c8237fe22067f2c6a19ac898bf966897f80b))
* Add support for oracle.oracle-java ([f4f8ec5](https://github.com/hverlin/mise-vscode/commit/f4f8ec59d917b43f55835b2c5dc0d54f55b48c15))
* Add support for timonwong.shellcheck ([93ae149](https://github.com/hverlin/mise-vscode/commit/93ae1497cdaea0c83e0800a96b17bd2d3a8ee667))

## [0.6.0](https://github.com/hverlin/mise-vscode/compare/v0.5.1...v0.6.0) (2024-11-14)


### Features

* add mise command menu ([cb3908a](https://github.com/hverlin/mise-vscode/commit/cb3908a0289bcc347e33a48733c7d564ce0db89c))
* add welcome views if mise is not installed/configured ([1731150](https://github.com/hverlin/mise-vscode/commit/17311502959203b56eede9a064fc3e3eff696d08))
* improve integration with vscode tasks ([f2612d5](https://github.com/hverlin/mise-vscode/commit/f2612d55e48c1d66297aa8ba4cf079a596390d23))

## [0.5.1](https://github.com/hverlin/mise-vscode/compare/v0.5.0...v0.5.1) (2024-11-14)


### Bug Fixes

* auto-save before running a task ([8104fc2](https://github.com/hverlin/mise-vscode/commit/8104fc254f48c8f1cb37c46148073de95e867d4c))
* update description ([caf68aa](https://github.com/hverlin/mise-vscode/commit/caf68aa215a9b3099137f4eb66cd9bb6aa469fdc))

## [0.5.0](https://github.com/hverlin/mise-vscode/compare/v0.4.0...v0.5.0) (2024-11-13)


### Features

* Add code lens for file tasks ([ff9f267](https://github.com/hverlin/mise-vscode/commit/ff9f2679754ec68782f7bf1721db36b135a30d53))
* Add snippets ([68e186a](https://github.com/hverlin/mise-vscode/commit/68e186ae9cb23d71a65926bbd140777e48df4613))

## [0.4.0](https://github.com/hverlin/mise-vscode/compare/v0.3.1...v0.4.0) (2024-11-13)


### Features

* allow adding toml tasks ([1d5eef9](https://github.com/hverlin/mise-vscode/commit/1d5eef97740d6b7478cba1c9ecfe2f0264c457d6))
* allow copying an environment variable name or value ([105dfb0](https://github.com/hverlin/mise-vscode/commit/105dfb05c3ce625c53225668dab30bc2fa8d39bc))

## [0.3.1](https://github.com/hverlin/mise-vscode/compare/v0.3.0...v0.3.1) (2024-11-13)


### Bug Fixes

* fix paths to shims ([4b846a4](https://github.com/hverlin/mise-vscode/commit/4b846a47abf340fa2230427052f638fc8eccbfb6))

## [0.3.0](https://github.com/hverlin/mise-vscode/compare/v0.2.0...v0.3.0) (2024-11-13)


### Features

* automatically configure extensions on startup ([e898dba](https://github.com/hverlin/mise-vscode/commit/e898dba66fde1465f00cdd99d3fac3cf373c8d0c))
* prompt the user if they want to use shims ([af4d41e](https://github.com/hverlin/mise-vscode/commit/af4d41eafae307540570fc842b73ac2102d3b7ad))

## [0.2.0](https://github.com/hverlin/mise-vscode/compare/v0.1.3...v0.2.0) (2024-11-13)


### Features

* add option to configure Deno path automatically ([1c9e79b](https://github.com/hverlin/mise-vscode/commit/1c9e79b6a6491e5dfc23b52e6c1250578aeef744))
* Allow configuring additional extensions (bun, ruff, go) ([22bb692](https://github.com/hverlin/mise-vscode/commit/22bb692f13f2ff51a61536c8f58f7de3a083b938))


### Bug Fixes

* improve error message if mise path is not set ([4e5423f](https://github.com/hverlin/mise-vscode/commit/4e5423f5345faf8c113d66974f4f50e13e632c0a))

## [0.1.3](https://github.com/hverlin/mise-vscode/compare/v0.1.2...v0.1.3) (2024-11-13)


### Bug Fixes

* release fix ([d02b20c](https://github.com/hverlin/mise-vscode/commit/d02b20c01880c77ad392d38c4f41692a16860f09))

## [0.1.2](https://github.com/hverlin/mise-vscode/compare/v0.1.1...v0.1.2) (2024-11-13)


### Bug Fixes

* release fix ([25e998b](https://github.com/hverlin/mise-vscode/commit/25e998be43c3dee3744da5c580438931c0cf730a))

## [0.1.1](https://github.com/hverlin/mise-vscode/compare/v0.1.0...v0.1.1) (2024-11-13)


### Bug Fixes

* release fix ([50c5f62](https://github.com/hverlin/mise-vscode/commit/50c5f622a620089a14eff9e9bb703925702be4e6))

## [0.1.0](https://github.com/hverlin/mise-vscode/compare/v0.0.21...v0.1.0) (2024-11-13)


### Features

* Add CI tests ([4d0b8ce](https://github.com/hverlin/mise-vscode/commit/4d0b8ce557e99a2ef48d0d06b950957aaec794e2))
