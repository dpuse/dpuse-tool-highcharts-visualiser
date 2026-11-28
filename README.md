# DPUse Highcharts Visualiser Tool

<!-- OPENING_START -->

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![CI](https://github.com/dpuse/dpuse-tool-highcharts-visualiser/actions/workflows/ci.yml/badge.svg)](https://github.com/dpuse/dpuse-tool-highcharts-visualiser/actions/workflows/ci.yml)
[![CodeQL](https://github.com/dpuse/dpuse-tool-highcharts-visualiser/actions/workflows/codeql.yml/badge.svg)](https://github.com/dpuse/dpuse-tool-highcharts-visualiser/security/code-scanning)
![Coverage](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fdpuse%2Fdpuse-tool-highcharts-visualiser%2Fmain%2Fcode-health-reports%2Fvitest%2Fbadge.json)
[![DPUse version](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.dpuse.app%2Fconfigs%2Fdpuse-tool-highcharts-visualiser&query=%24.data.version&prefix=v&label=DPUse&color=blue)](https://github.com/dpuse/dpuse-tool-highcharts-visualiser/releases/latest)
[![npm version](https://img.shields.io/npm/v/@dpuse/dpuse-tool-highcharts-visualiser?label=npm)](https://www.npmjs.com/package/@dpuse/dpuse-tool-highcharts-visualiser)

A TypeScript wrapper for Highcharts that implements the Data Positioning chart-rendering interface. It optimizes browser memory usage by maintaining a single Highcharts instance shared across all presenters, loading optional modules only as needed.

[Report a Vulnerability](https://github.com/dpuse/dpuse-tool-highcharts-visualiser/security/advisories/new) · [Open an Issue](https://github.com/dpuse/dpuse-tool-highcharts-visualiser/issues)

## About DPUse

DPUse (Data Positioning & Use) is a browser-based app that helps you prepare your data for use in two main steps: Sourcing and Contextualising. Once your data is contextualised, Presentations and Cookbooks give you two ways to put it to use.

**Sourcing** uses Connectors to link to applications, databases, file stores, and curated datasets. These Connections help you set up tabular Data Views from your sources.

**Contextualising** maps events from your Data Views to detailed Context Models. These models give the DPUse Engine the structure it needs to create clear transactions, facts, or observations.

**Presentations** use ready-made Presenters to show your contextualised data in a meaningful way as soon as it's ready.

**Cookbooks** of Recipes guide you in building Data Apps, and additional Presenters, with your contextualised data using your preferred tools.

## Introduction

...

<!-- OPENING_END -->

A TypeScript wrapper for Highcharts that implements the Data Positioning chart-rendering interface. It improves browser memory efficiency by sharing a single Highcharts instance shared across all presenters and loading optional modules on demand.

<!-- USAGE_START -->

## Usage

This [package](https://www.npmjs.com/package/@dpuse/dpuse-tool-highcharts-visualiser) is available on [npm](https://www.npmjs.com/). Install it with:

```bash
npm install @dpuse/dpuse-tool-highcharts-visualiser
```

_Requires [Node.js](https://nodejs.org/) 24 or later, [npm](https://www.npmjs.com/) 12 or later._

To work on the source instead, clone this repository.

```bash
git clone https://github.com/dpuse/dpuse-tool-highcharts-visualiser.git
cd dpuse-tool-highcharts-visualiser
npm install
```

_Working on the source also requires [TypeScript](https://www.typescriptlang.org/) 6.0.3 or a later 6.0 release. Later versions, including TypeScript 7, are not supported yet._

This repository is managed using the common set of actions provided by [@dpuse/dpuse-development](https://github.com/dpuse/dpuse-development). See the `scripts` block in [package.json](https://github.com/dpuse/dpuse-tool-highcharts-visualiser/blob/main/package.json) for details.

### Release Status

DPUse is a new product, and this package is a release candidate: complete and in use across DPUse, but not yet at its first stable release.

The last number of the version increases with every push to GitHub, whether or not that push is released, so the versions of consecutive releases can skip numbers, for example from 1.1.120 to 1.1.124. Until the first stable release, any release may include changes that need updates in the projects that use it, so depend on an exact version to avoid unexpected changes. Once stable, versions will follow [Semantic Versioning](https://semver.org): breaking changes in the first number, new features in the second and fixes in the last.

Every release is listed on the [Releases](https://github.com/dpuse/dpuse-tool-highcharts-visualiser/releases) page.

<!-- USAGE_END -->

There’s no need to install this tool manually. Once released, it’s uploaded to the Data Positioning Engine cloud and becomes instantly available to all new instances of the browser app. A notification about the new version is also sent to all existing browser apps.

Basic usage example with no error handling.

```typescript
import { loadTool } from '@dpuse/dpuse-shared';
import type { HighchartsView, Tool as HighchartsTool } from '@dpuse/dpuse-tool-highcharts-visualiser';

// 'toolConfigs' lists the tools registered in DPUse; 'loadTool' imports the registered version from the engine's domain.
const highchartsTool = await loadTool<HighchartsTool>(toolConfigs, 'highcharts-visualiser');

const cartesianChart: HighchartsView = await highchartsTool.renderCartesianChart(/* arguments... */);
const polarChart: HighchartsView = await highchartsTool.renderPolarChart(/* arguments... */);
const rangeChart: HighchartsView = await highchartsTool.renderRangeChart(/* arguments... */);
```

<!-- DEPENDENCY_LICENSES_START -->

## Dependency Licenses

License data is updated each time `npm run document` is run, using [CycloneDX](https://github.com/CycloneDX/cyclonedx-node-npm). The following table lists every package whose code, styles or assets are included in this project's build, as recorded by the build itself. Modules loaded at run time are not included; each documents its own. These dependencies have been checked and confirmed to use https://www.highcharts.com/license, whose own terms decide whether commercial use is allowed. All are used as published. Where the build has to adjust a dependency so it can be bundled, the adjustment only affects how its files are located and loaded, never what the code does. Developers cloning this repository should independently verify development dependencies.

| Dependency                                                  | Version | License(s)                                 | Document                                                    |
| :---------------------------------------------------------- | :-----: | :----------------------------------------- | :---------------------------------------------------------- |
| [highcharts](https://github.com/highcharts/highcharts-dist) | 13.1.1  | Custom: https://www.highcharts.com/license | [LICENSE](licenses/downloads/highcharts@13.1.1-LICENSE.txt) |

### Dependency Tree

The dependency tree below shows how each package in the table above is reached — direct and transitive — along with its installed version, release date, and update status. A package that does not ship itself, such as one whose parts are bundled separately, is left out and what ships beneath it is shown in its place. Packages flagged ❗ have a newer version available; ⚠️ indicates a package that hasn't been updated in the last 6 months or longer. Neither flag necessarily indicates a problem: we let new releases stabilise before upgrading, and some packages are mature and stable (have limited or no dependencies), so they require no active development.

- **[highcharts](https://github.com/highcharts/highcharts-dist)** 13.1.1 — 2 mths ago: 2026-09-20

<!-- DEPENDENCY_LICENSES_END -->

<!-- BUNDLE_START -->

## Bundle Analysis

This report is updated with each release, from the bundle the release builds, using [Sonda](https://sonda.dev/), which analyses final source maps to reveal the actual effects of tree-shaking and minification rather than relying on pre-build estimates.

_Note: Sonda's Vite reports currently exclude CSS files, since Vite does not generate source maps for CSS._

| Chunk/Module/File                                                                                                                                                 | Composition                                                                                     |
| :---------------------------------------------------------------------------------------------------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------- |
| **All 12 files**                                                                                                                                                  | 625.2&nbsp;kB&nbsp;·&nbsp;gzip&nbsp;193.0&nbsp;kB                                               |
| **dist/dpuse-tool-highcharts-visualiser.es.js**                                                                                                                   | 404.2&nbsp;kB&nbsp;·&nbsp;gzip&nbsp;115.1&nbsp;kB&nbsp;·&nbsp;64.7%&nbsp;of&nbsp;the&nbsp;build |
| &nbsp;&nbsp;&nbsp;&nbsp;highcharts → es-modules/Core/Axis/Axis.js + 81 more                                                                                       | `██████████████████░░`&nbsp;92.4%&nbsp;·&nbsp;373.6&nbsp;kB                                     |
| &nbsp;&nbsp;&nbsp;&nbsp;src → index.ts                                                                                                                            | `░░░░░░░░░░░░░░░░░░░░`&nbsp;0.9%&nbsp;·&nbsp;3.5&nbsp;kB                                        |
| &nbsp;&nbsp;&nbsp;&nbsp;(bundler output, whitespace & JSON)                                                                                                       | `█░░░░░░░░░░░░░░░░░░░`&nbsp;6.7%&nbsp;·&nbsp;27.1&nbsp;kB                                       |
| **dist/CenteredUtilities-rJWr3V1E.js**                                                                                                                            | 57.8&nbsp;kB&nbsp;·&nbsp;gzip&nbsp;19.7&nbsp;kB&nbsp;·&nbsp;9.2%&nbsp;of&nbsp;the&nbsp;build    |
| &nbsp;&nbsp;&nbsp;&nbsp;highcharts → es-modules/Core/Series/Series.js + 9 more                                                                                    | `███████████████████░`&nbsp;93.3%&nbsp;·&nbsp;53.9&nbsp;kB                                      |
| &nbsp;&nbsp;&nbsp;&nbsp;(bundler output, whitespace & JSON)                                                                                                       | `█░░░░░░░░░░░░░░░░░░░`&nbsp;6.7%&nbsp;·&nbsp;3.9&nbsp;kB                                        |
| **dist/highchartsMoreCustom-DV98jQNq.js**                                                                                                                         | 53.9&nbsp;kB&nbsp;·&nbsp;gzip&nbsp;17.4&nbsp;kB&nbsp;·&nbsp;8.6%&nbsp;of&nbsp;the&nbsp;build    |
| &nbsp;&nbsp;&nbsp;&nbsp;highcharts → <abbr title="es-modules/Series/PolarComposition.js">…modules/Series/PolarComposition.js</abbr> + 16 more                     | `███████████████████░`&nbsp;93.5%&nbsp;·&nbsp;50.4&nbsp;kB                                      |
| &nbsp;&nbsp;&nbsp;&nbsp;src → highchartsMoreCustom.ts                                                                                                             | `░░░░░░░░░░░░░░░░░░░░`&nbsp;0.5%&nbsp;·&nbsp;251&nbsp;B                                         |
| &nbsp;&nbsp;&nbsp;&nbsp;(bundler output, whitespace & JSON)                                                                                                       | `█░░░░░░░░░░░░░░░░░░░`&nbsp;6.1%&nbsp;·&nbsp;3.3&nbsp;kB                                        |
| **dist/AnimationUtilities-D1QHlSZB.js**                                                                                                                           | 33.5&nbsp;kB&nbsp;·&nbsp;gzip&nbsp;11.9&nbsp;kB&nbsp;·&nbsp;5.4%&nbsp;of&nbsp;the&nbsp;build    |
| &nbsp;&nbsp;&nbsp;&nbsp;highcharts → es-modules/Shared/Utilities.js + 10 more                                                                                     | `██████████████████░░`&nbsp;90.8%&nbsp;·&nbsp;30.4&nbsp;kB                                      |
| &nbsp;&nbsp;&nbsp;&nbsp;(bundler output, whitespace & JSON)                                                                                                       | `██░░░░░░░░░░░░░░░░░░`&nbsp;9.2%&nbsp;·&nbsp;3.1&nbsp;kB                                        |
| **dist/SeriesRegistry-DbYyPO_9.js**                                                                                                                               | 19.9&nbsp;kB&nbsp;·&nbsp;gzip&nbsp;7.8&nbsp;kB&nbsp;·&nbsp;3.2%&nbsp;of&nbsp;the&nbsp;build     |
| &nbsp;&nbsp;&nbsp;&nbsp;highcharts → es-modules/Core/Series/Point.js + 3 more                                                                                     | `███████████████████░`&nbsp;94.0%&nbsp;·&nbsp;18.7&nbsp;kB                                      |
| &nbsp;&nbsp;&nbsp;&nbsp;(bundler output, whitespace & JSON)                                                                                                       | `█░░░░░░░░░░░░░░░░░░░`&nbsp;6.0%&nbsp;·&nbsp;1.2&nbsp;kB                                        |
| **dist/SVGElement-DaW6LTy6.js**                                                                                                                                   | 16.1&nbsp;kB&nbsp;·&nbsp;gzip&nbsp;6.0&nbsp;kB&nbsp;·&nbsp;2.6%&nbsp;of&nbsp;the&nbsp;build     |
| &nbsp;&nbsp;&nbsp;&nbsp;highcharts → <abbr title="es-modules/Core/Renderer/SVG/SVGElement.js">…es/Core/Renderer/SVG/SVGElement.js</abbr>                          | `██████████████████░░`&nbsp;92.1%&nbsp;·&nbsp;14.8&nbsp;kB                                      |
| &nbsp;&nbsp;&nbsp;&nbsp;(bundler output, whitespace & JSON)                                                                                                       | `██░░░░░░░░░░░░░░░░░░`&nbsp;7.9%&nbsp;·&nbsp;1.3&nbsp;kB                                        |
| **dist/sankey.src-CN7-bWiO.js**                                                                                                                                   | 15.9&nbsp;kB&nbsp;·&nbsp;gzip&nbsp;5.6&nbsp;kB&nbsp;·&nbsp;2.5%&nbsp;of&nbsp;the&nbsp;build     |
| &nbsp;&nbsp;&nbsp;&nbsp;highcharts → <abbr title="es-modules/Series/Sankey/SankeySeries.js">…ules/Series/Sankey/SankeySeries.js</abbr> + 5 more                   | `██████████████████░░`&nbsp;87.8%&nbsp;·&nbsp;13.9&nbsp;kB                                      |
| &nbsp;&nbsp;&nbsp;&nbsp;(bundler output, whitespace & JSON)                                                                                                       | `██░░░░░░░░░░░░░░░░░░`&nbsp;12.2%&nbsp;·&nbsp;1.9&nbsp;kB                                       |
| **dist/pattern-fill.src-DkmvcAg7.js**                                                                                                                             | 8.6&nbsp;kB&nbsp;·&nbsp;gzip&nbsp;3.1&nbsp;kB&nbsp;·&nbsp;1.4%&nbsp;of&nbsp;the&nbsp;build      |
| &nbsp;&nbsp;&nbsp;&nbsp;highcharts → <abbr title="es-modules/Extensions/PatternFill.js">…-modules/Extensions/PatternFill.js</abbr> + 1 more                       | `███████████████████░`&nbsp;94.3%&nbsp;·&nbsp;8.1&nbsp;kB                                       |
| &nbsp;&nbsp;&nbsp;&nbsp;(bundler output, whitespace & JSON)                                                                                                       | `█░░░░░░░░░░░░░░░░░░░`&nbsp;5.7%&nbsp;·&nbsp;503&nbsp;B                                         |
| **dist/dependency-wheel.src-D1iLdye7.js**                                                                                                                         | 5.4&nbsp;kB&nbsp;·&nbsp;gzip&nbsp;2.2&nbsp;kB&nbsp;·&nbsp;0.9%&nbsp;of&nbsp;the&nbsp;build      |
| &nbsp;&nbsp;&nbsp;&nbsp;highcharts → <abbr title="es-modules/Series/DependencyWheel/DependencyWheelSeries.js">…encyWheel/DependencyWheelSeries.js</abbr> + 3 more | `████████████████░░░░`&nbsp;80.2%&nbsp;·&nbsp;4.4&nbsp;kB                                       |
| &nbsp;&nbsp;&nbsp;&nbsp;(bundler output, whitespace & JSON)                                                                                                       | `████░░░░░░░░░░░░░░░░`&nbsp;19.8%&nbsp;·&nbsp;1.1&nbsp;kB                                       |
| **dist/TextPath-BJUB9q7B.js**                                                                                                                                     | 4.6&nbsp;kB&nbsp;·&nbsp;gzip&nbsp;2.0&nbsp;kB&nbsp;·&nbsp;0.7%&nbsp;of&nbsp;the&nbsp;build      |
| &nbsp;&nbsp;&nbsp;&nbsp;highcharts → es-modules/Extensions/TextPath.js + 1 more                                                                                   | `██████████████████░░`&nbsp;88.2%&nbsp;·&nbsp;4.1&nbsp;kB                                       |
| &nbsp;&nbsp;&nbsp;&nbsp;(bundler output, whitespace & JSON)                                                                                                       | `██░░░░░░░░░░░░░░░░░░`&nbsp;11.8%&nbsp;·&nbsp;553&nbsp;B                                        |
| **dist/BorderRadius-B1BSl0t\_.js**                                                                                                                                | 4.6&nbsp;kB&nbsp;·&nbsp;gzip&nbsp;1.9&nbsp;kB&nbsp;·&nbsp;0.7%&nbsp;of&nbsp;the&nbsp;build      |
| &nbsp;&nbsp;&nbsp;&nbsp;highcharts → <abbr title="es-modules/Extensions/BorderRadius.js">…modules/Extensions/BorderRadius.js</abbr>                               | `██████████████████░░`&nbsp;90.5%&nbsp;·&nbsp;4.1&nbsp;kB                                       |
| &nbsp;&nbsp;&nbsp;&nbsp;(bundler output, whitespace & JSON)                                                                                                       | `██░░░░░░░░░░░░░░░░░░`&nbsp;9.5%&nbsp;·&nbsp;445&nbsp;B                                         |
| **dist/streamgraph.src-BTolu_Qd.js**                                                                                                                              | 715&nbsp;B&nbsp;·&nbsp;gzip&nbsp;456&nbsp;B&nbsp;·&nbsp;0.1%&nbsp;of&nbsp;the&nbsp;build        |
| &nbsp;&nbsp;&nbsp;&nbsp;highcharts → <abbr title="es-modules/Series/Streamgraph/StreamgraphSeries.js">…s/Streamgraph/StreamgraphSeries.js</abbr> + 1 more         | `██████████████░░░░░░`&nbsp;68.5%&nbsp;·&nbsp;490&nbsp;B                                        |
| &nbsp;&nbsp;&nbsp;&nbsp;(bundler output, whitespace & JSON)                                                                                                       | `██████░░░░░░░░░░░░░░`&nbsp;31.5%&nbsp;·&nbsp;225&nbsp;B                                        |

Bars show each row's share of its output file.

- n more = the row also holds n more files from the same package or folder, each no larger than the one named. A package can appear under several output files, each holding different files, never the same file twice.

(bundler output, whitespace & JSON) = bytes Sonda can't trace to a source file: whitespace (indentation and line breaks), code the bundler generates (region comments, the combined import/export lines, its small runtime helper and wrappers), and imported JSON such as `config.json`, which the bundler doesn't map. The JSON and the generated code are real bytes that ship; the whitespace mostly disappears once compressed.

<!-- BUNDLE_END -->

<!-- QUALITY_SECURITY_START -->

## Quality & Security

This section is updated each time `npm run document` is run. Settings come from the repository's workflow files and GitHub. Test coverage and the Fallow score are measured at the same time.

### Testing

| Check                | Status | What it does                                                                                                                                                                                              |
| :------------------- | :----- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Unit tests           | ✅ On  | [Vitest](https://vitest.dev) runs the unit tests. Part of the [CI workflow](https://github.com/dpuse/dpuse-tool-highcharts-visualiser/actions/workflows/ci.yml) on every push and pull request to `main`. |
| Property-based tests | ❌ Off | [fast-check](https://fast-check.dev) runs many random inputs per test to find edge cases, alongside the unit tests.                                                                                       |
| Test coverage        | ✅ On  | [Vitest's V8 coverage](https://vitest.dev/guide/coverage) measures the share of source lines the unit tests run.                                                                                          |

### Code Quality

| Check         | Status | What it does                                                                                                                                                                                                                                                                                                                      |
| :------------ | :----- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Linting       | ✅ On  | [ESLint](https://eslint.org) checks the code for errors and style problems, and the [TypeScript](https://www.typescriptlang.org/) compiler type-checks the whole project. Part of the [CI workflow](https://github.com/dpuse/dpuse-tool-highcharts-visualiser/actions/workflows/ci.yml) on every push and pull request to `main`. |
| Code analysis | ❌ Off | [SonarCloud](https://sonarcloud.io) checks every push for bugs, code smells and vulnerabilities.                                                                                                                                                                                                                                  |

### Security Analysis

| Check           | Status | What it does                                                                                                                                                                                                      |
| :-------------- | :----- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Push protection | ✅ On  | [GitHub push protection](https://docs.github.com/en/code-security/secret-scanning/push-protection-for-repositories-and-organizations) blocks pushes that contain credentials.                                     |
| Static analysis | ✅ On  | [GitHub CodeQL](https://codeql.github.com) scans GitHub Actions and JavaScript/TypeScript for security vulnerabilities, using the extended security queries, on every push and pull request to `main` and weekly. |
| Secret scanning | ✅ On  | [GitHub secret scanning](https://docs.github.com/en/code-security/secret-scanning) detects credentials, such as API keys and tokens, committed to the repository.                                                 |

### Dependencies

| Check               | Status | What it does                                                                                                                                                                                                                                                                                                                            |
| :------------------ | :----- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Vulnerability audit | ✅ On  | [npm audit](https://docs.npmjs.com/cli/commands/npm-audit) fails when a shipped dependency has any known vulnerability, or a development dependency has a high or critical one. Part of the [CI workflow](https://github.com/dpuse/dpuse-tool-highcharts-visualiser/actions/workflows/ci.yml) on every push and pull request to `main`. |
| Supply chain risk   | ✅ On  | [Socket.dev](https://socket.dev) flags malicious packages, typosquatting and suspicious behaviour that may not yet have a CVE.                                                                                                                                                                                                          |
| Security alerts     | ✅ On  | [GitHub Dependabot](https://docs.github.com/en/code-security/dependabot) alerts when a dependency has a known vulnerability, using the GitHub Advisory Database.                                                                                                                                                                        |
| Dependency updates  | ❌ Off | [GitHub Dependabot](https://docs.github.com/en/code-security/dependabot) can open pull requests for new and vulnerable dependency versions. Dependencies are updated by hand with `npm run check` instead.                                                                                                                              |

### OpenSSF 🚧

[![OpenSSF Scorecard](https://api.scorecard.dev/projects/github.com/dpuse/dpuse-tool-highcharts-visualiser/badge)](https://scorecard.dev/viewer/?uri=github.com/dpuse/dpuse-tool-highcharts-visualiser)

This project is working towards the [OpenSSF Best Practices](https://www.bestpractices.dev) Passing badge, a self-certification covering security policy, vulnerability reporting, build processes, code quality, and more. Currently the [OpenSSF Scorecard](https://scorecard.dev) provides an independent automated assessment of the project's security practices and is an ongoing area of improvement.

### Reporting Vulnerabilities

Please do not open public GitHub issues for security vulnerabilities. Use [GitHub private vulnerability reporting](https://github.com/dpuse/dpuse-tool-highcharts-visualiser/security/advisories/new) instead. See [SECURITY.md](./SECURITY.md) for the full disclosure policy, contact details, and expected response times.

<!-- QUALITY_SECURITY_END -->

<!-- CONTRIBUTING_LICENSE_START -->

## Contributing

This repository is maintained solely by its owner and does not, at present, accept external contributions.

For security vulnerabilities, see [Reporting Vulnerabilities](#reporting-vulnerabilities). For bugs, inconsistencies, or other feedback, [open a GitHub issue](https://github.com/dpuse/dpuse-tool-highcharts-visualiser/issues) — feedback is read, but responses and fixes are at the maintainer's discretion.

## License

This project is licensed under the MIT License, permitting free use, modification, and distribution.

[MIT](./LICENSE) © 2026 Jonathan Terrell

<!-- CONTRIBUTING_LICENSE_END -->
