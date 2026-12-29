# @commercetools-frontend/create-mc-app

## 27.20.2

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@27.20.2

## 27.20.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@27.20.1

## 27.20.0

### Minor Changes

- [#4248](https://github.com/commercetools/merchant-center-application-kit/pull/4248) [`62fe08b`](https://github.com/commercetools/merchant-center-application-kit/commit/62fe08b8503e9f2fe704456c046f95a898d08915) Thanks [@ByronDWall](https://github.com/ByronDWall)! - Raise the minimum supported Node.js version to `^22.23.5 || ^24.22.3 || >=26.15.1`.

  Node.js 26 releases before 26.15.1 are affected by CVE-2026-143945, a remote code execution vulnerability in `JSON.parse`. Only the Node.js 26 minimum changes; the Node.js 22 and 24 minimums stay the same.

  This is released as a minor version as a security exception. If you run Custom Applications or Custom Views on Node.js 26, upgrade to Node.js 26.15.1 or newer and rebuild your images.

### Patch Changes

- Updated dependencies [[`62fe08b`](https://github.com/commercetools/merchant-center-application-kit/commit/62fe08b8503e9f2fe704456c046f95a898d08915)]:
  - @commercetools-frontend/application-config@27.20.0

## 27.19.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@27.19.0

## 27.18.0

### Patch Changes

- Updated dependencies [[`8c8012d`](https://github.com/commercetools/merchant-center-application-kit/commit/8c8012d22b3996ba124ee497fe846c2c27f32fff)]:
  - @commercetools-frontend/application-config@27.18.0

## 27.17.1

### Patch Changes

- [#4229](https://github.com/commercetools/merchant-center-application-kit/pull/4229) [`0028a19`](https://github.com/commercetools/merchant-center-application-kit/commit/0028a196a36fb773fd4f8e98c695022a887f1452) Thanks [@fparadelact](https://github.com/fparadelact)! - Fix `create-mc-app` crashing with `Invalid version` when run with npm 12, whose `npm view --json` always returns an array. The latest-version lookup now only drives the "new version available" hint and never stops the CLI. Dependencies declared as `workspace:` in the template are now pinned to the cloned template's own version, so `--template-version` also gets matching App Kit packages.

- Updated dependencies []:
  - @commercetools-frontend/application-config@27.17.1

## 27.17.0

### Patch Changes

- Updated dependencies [[`e9d468b`](https://github.com/commercetools/merchant-center-application-kit/commit/e9d468b08996834c54b0784487344efab5b81436)]:
  - @commercetools-frontend/application-config@27.17.0

## 27.16.0

### Minor Changes

- [#4201](https://github.com/commercetools/merchant-center-application-kit/pull/4201) [`d116794`](https://github.com/commercetools/merchant-center-application-kit/commit/d1167945f576230952aad7b3cf64c35d72042d2b) Thanks [@Rombelirk](https://github.com/Rombelirk)! - Raise the minimum supported Node.js version to `^22.23.4 || ^24.22.1 || >=26.12.1`.

  These are the first Node.js releases that remove the compromised `emSign ECC Root CA - G3`, `emSign Root CA - C1` and `emSign ECC Root CA - C3` certificates from the bundled root store. Node.js 18, 20, 21 and 25 do not receive a fix and are no longer supported.

  This is released as a minor version as a security exception. If you run Custom Applications or Custom Views on an older Node.js version, upgrade Node.js to one of the versions above and rebuild your images.

### Patch Changes

- [#4207](https://github.com/commercetools/merchant-center-application-kit/pull/4207) [`187310c`](https://github.com/commercetools/merchant-center-application-kit/commit/187310cb53cac688a5b6244a381526a44038a4ab) Thanks [@misama-ct](https://github.com/misama-ct)! - Update dependencies to the latest minor and patch versions.

  Runtime dependencies with a new pinned version:

  - `@commercetools/nimbus` 3.5.1 → 3.8.0
  - `@flopflip/*` 15.1.12 → 15.1.14
  - `@pmmmwh/react-refresh-webpack-plugin` 0.6.2 → 0.6.3
  - `@radix-ui/react-dialog` 1.1.23 → 1.3.1
  - `@reduxjs/toolkit` 2.12.0 → 2.13.0
  - `@rollup/pluginutils` 5.4.0 → 5.5.1
  - `babel-jest` 30.4.1 → 30.5.2
  - `babel-preset-jest` 30.4.0 → 30.5.0
  - `fs-extra` 11.4.0 → 11.4.1
  - `jest-environment-jsdom` 30.4.1 → 30.5.2
  - `jest-mock` 30.4.1 → 30.5.2
  - `postcss` 8.5.26 → 8.5.31
  - `reselect` 5.2.0 → 5.3.0
  - `serialize-javascript` 7.1.0 → 7.1.2
  - `uuid` 14.0.1 → 14.0.3
  - `webpack` 5.109.2 → 5.112.0
  - `webpack-dev-server` 5.2.6 → 5.2.7

  The browser data (`caniuse-lite`, `browserslist`) used by the build is refreshed, so the compiled output of the packages can use more modern syntax for the same browserslist queries.

- Updated dependencies [[`187310c`](https://github.com/commercetools/merchant-center-application-kit/commit/187310cb53cac688a5b6244a381526a44038a4ab), [`d116794`](https://github.com/commercetools/merchant-center-application-kit/commit/d1167945f576230952aad7b3cf64c35d72042d2b)]:
  - @commercetools-frontend/application-config@27.16.0

## 27.15.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@27.15.0

## 27.14.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@27.14.0

## 27.13.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@27.13.0

## 27.12.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@27.12.0

## 27.11.4

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@27.11.4

## 27.11.3

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@27.11.3

## 27.11.2

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@27.11.2

## 27.11.1

### Patch Changes

- Updated dependencies [[`0e20dd5`](https://github.com/commercetools/merchant-center-application-kit/commit/0e20dd5d1b9e1c839d5d4d3c331cf838f64507d7)]:
  - @commercetools-frontend/application-config@27.11.1

## 27.11.0

### Patch Changes

- Updated dependencies [[`fc1906c`](https://github.com/commercetools/merchant-center-application-kit/commit/fc1906c9ef094eb2577d6fd1e47586b6c9bc1343), [`4684a40`](https://github.com/commercetools/merchant-center-application-kit/commit/4684a406fb63d0a9693525d95a4ec3ad3b5a0f82)]:
  - @commercetools-frontend/application-config@27.11.0

## 27.10.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@27.10.0

## 27.9.6

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@27.9.6

## 27.9.5

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@27.9.5

## 27.9.4

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@27.9.4

## 27.9.3

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@27.9.3

## 27.9.2

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@27.9.2

## 27.9.1

### Patch Changes

- [#4077](https://github.com/commercetools/merchant-center-application-kit/pull/4077) [`959d69e`](https://github.com/commercetools/merchant-center-application-kit/commit/959d69e609263f5a6486c1060954ec5a379f0cb5) Thanks [@ByronDWall](https://github.com/ByronDWall)! - Batch-consolidated patch/minor Renovate dependency updates (rate-limited dashboard backlog, ~116 items reviewed).

  The `@flopflip/*` 15.1.7 → 15.1.11 bump pulls in `@launchdarkly/js-client-sdk` v4 as a
  transitive dependency, replacing the unscoped `launchdarkly-js-client-sdk` v3. This is a
  breaking change for `SetupFlopFlipProvider` in `application-shell`:

  - The LaunchDarkly user context type now requires either a `key` or `anonymous: true`,
    never an optional `key`. `getUserContextForLaunchDarklyAdapter` now returns an
    anonymous context when there's no authenticated user, instead of a context with an
    undefined `key`.
  - `sdk.clientOptions.sendEventsOnlyForVariation` was removed; the new SDK's `allFlags`
    no longer sends analytics events by default, which was the entire point of that option.

  `@commercetools/composable-commerce-test-data` 13.12.0 → 13.13.1 pulling in
  `@faker-js/faker` v10 (which dropped its CJS build) was previously allowlisted in the
  root `jest.test.config.js`'s `transformIgnorePatterns`, but `jest-preset-mc-app`'s own
  preset — the one actually consumed by the standalone starter templates
  (`application-templates/starter{,-typescript}`, `custom-views-templates/starter{,-typescript}`)
  — has its own separate `transformIgnorePatterns` and was missed, so their CI jobs kept
  failing with `Cannot use import statement outside a module`. Added `@faker-js/faker`
  to that preset's allowlist too.

  Bumped the following, each a real `dependencies` entry (not `devDependencies`) of the listed package(s), so each gets a version bump here:

  - `@flopflip/*` (combine-adapters, http-adapter, launchdarkly-adapter, memory-adapter, react-broadcast, types) 15.1.7 → 15.1.11 — `application-shell` (all six), `application-components` (`react-broadcast`)
  - `@pmmmwh/react-refresh-webpack-plugin` 0.6.1 → 0.6.2 — `mc-scripts`
  - `@radix-ui/react-dialog` 1.1.14 → 1.1.23, `@types/react-dom` ^19.0.2 → ^19.2.4 — `application-components`
  - `semver` 7.7.2 → 7.8.5, `uuid` 14.0.0 → 14.0.1 — `cypress`
  - `@rollup/pluginutils` 5.2.0 → 5.4.0, `graphql` 16.11.0 → 16.14.2, `html-webpack-plugin` 5.6.3 → 5.6.8, `mini-css-extract-plugin` 2.9.4 → 2.10.2, `postcss` 8.5.23 → 8.5.26, `react-refresh` 0.17.0 → 0.18.0 — `mc-scripts` (`webpack` 5.105.1 → 5.109.2 was reverted; see below)
  - `graphql` 16.11.0 → 16.14.2, `uuid` 14.0.0 → 14.0.1 — `application-shell-connectors`
  - `cosmiconfig` 9.0.0 → 9.0.2, `graphql` 16.11.0 → 16.14.2 — `jest-preset-mc-app` (the `jest`/`babel-jest`/`babel-preset-jest`/`jest-environment-jsdom`/`jest-mock` bump was reverted; see the pnpm-regression/typecheck fix commits on this branch for why)
  - `@types/react-dom` ^19.0.2 → ^19.2.4 — `react-notifications`, `application-shell` (also `@reduxjs/toolkit` 2.9.0 → 2.12.0, `graphql` 16.11.0 → 16.14.2, `uuid` 14.0.0 → 14.0.1)
  - `typescript` 5.9.2 → 5.9.3 — `eslint-config-mc-app`, `eslint-config-node`
  - `semver` 7.7.2 → 7.8.5 — `create-mc-app`
  - `uuid` 14.0.0 → 14.0.1 — `sdk`
  - `@formatjs/icu-messageformat-parser` 2.11.2 → 2.11.4 — `i18n`
  - `@sentry/browser`, `@sentry/react`, `@sentry/types` 8.55.0 → 8.55.2 — `sentry`
  - `serialize-javascript` 7.0.5 → 7.0.7 — `mc-html-template`
  - `ajv` 8.18.0 → 8.20.0, `cosmiconfig` 9.0.0 → 9.0.2, `cosmiconfig-typescript-loader` 6.1.0 → 6.3.0 — `application-config`
  - `winston` 3.17.0 → 3.19.0 — `loggers`

  Other updates in this batch (`@testing-library/*`, `@manypkg/cli`, `@percy/cypress`, `@percy/puppeteer`, `@preconstruct/cli`, `@apollo/client`, `jest`, `jest-each`, `react`, `react-dom`, `react-redux`, `@commercetools/nimbus`, `@commercetools/composable-commerce-test-data`, `@percy/cli`, `@percy/core`, `@changesets/*`, `rimraf`, `sentry-testkit`, `start-server-and-test`, `fflate`, `formik`, `qs`, `node`, `pnpm`, and GitHub Actions digest/version pins) only touch devDependencies, `peerDependencies`, root-level repo tooling, CI configuration, or private template/playground packages, so they don't require a version bump here.

  `webpack` 5.105.1 → 5.109.2 was reverted: webpack's `ProgressPlugin` now defers option-schema validation from the constructor to a `compiler.hooks.validate` tap, reading `this.options` at that later point instead of validating the raw constructor args immediately. `webpackbar@5.0.2` (unmaintained, used by `mc-scripts`'s dev config via `new WebpackBar()`) calls `super({ activeModules: true })` and then immediately overwrites `this.options` with its own `name`/`color`/`reporters`/`reporter` keys — none of which are in `ProgressPlugin`'s schema. With eager validation this was masked; with the new deferred validation it fails every `mc-scripts start`/dev build with "Invalid options object. Progress Plugin has been initialized using an options object that does not match the API schema." Held back at 5.105.1 until `webpackbar` is fixed/replaced or dropped in favor of webpack's now-built-in progress bar.

- Updated dependencies [[`959d69e`](https://github.com/commercetools/merchant-center-application-kit/commit/959d69e609263f5a6486c1060954ec5a379f0cb5)]:
  - @commercetools-frontend/application-config@27.9.1

## 27.9.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@27.9.0

## 27.8.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@27.8.0

## 27.7.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@27.7.1

## 27.7.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@27.7.0

## 27.6.3

### Patch Changes

- [#4019](https://github.com/commercetools/merchant-center-application-kit/pull/4019) [`2bf3322`](https://github.com/commercetools/merchant-center-application-kit/commit/2bf33221525be981c8a03a951bfb6387438624a6) Thanks [@misama-ct](https://github.com/misama-ct)! - Support `workspace:^` and `catalog:` specifiers when scaffolding —
  previously the CLI only handled `workspace:*`, so apps generated from
  the latest templates failed to install.

  Scaffolded `package.json` files now pin internal
  `@commercetools-frontend/*` deps with caret ranges (`^x.y.z`) instead
  of exact versions. Application Kit packages release in lockstep, so a
  caret range always resolves to a synchronized set of latest patches —
  the lockstep invariant is preserved, and subsequent
  `npm install` / `yarn install` / `pnpm install` runs pick up
  patch/minor updates automatically.

  `npx create-mc-app …` continues to work against any template version,
  old or new.

- Updated dependencies []:
  - @commercetools-frontend/application-config@27.6.3

## 27.6.2

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@27.6.2

## 27.6.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@27.6.1

## 27.6.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@27.6.0

## 27.5.4

### Patch Changes

- Updated dependencies [[`fae9486`](https://github.com/commercetools/merchant-center-application-kit/commit/fae9486539443d6d66a053290ff70dcf482c7254)]:
  - @commercetools-frontend/application-config@27.5.4

## 27.5.3

### Patch Changes

- [#3989](https://github.com/commercetools/merchant-center-application-kit/pull/3989) [`222259a`](https://github.com/commercetools/merchant-center-application-kit/commit/222259a810691eaf7904e89acddca444ac8bd0b6) Thanks [@misama-ct](https://github.com/misama-ct)! - Bump transitive dependencies via pnpm overrides to address 46 high-severity Dependabot alerts. Updated dependencies:

  - `@isaacs/brace-expansion` >= 5.0.1
  - `@remix-run/router` >= 1.23.2
  - `@xmldom/xmldom` >= 0.8.13
  - `axios` >= 1.15.2
  - `immutable` >= 3.8.3
  - `lodash-es` >= 4.17.21
  - `minimatch@^3` ^3.1.4
  - `minimatch@^4` ^4.2.5
  - `minimatch@^9` ^9.0.7
  - `minimatch@^10` ^10.2.3
  - `path-to-regexp@^6` ^6.3.0
  - `picomatch@^4` ^4.0.4
  - `rollup` ^4.59.0
  - `semver@^6` ^6.3.1
  - `svgo` >= 2.8.1
  - `systeminformation` >= 5.31.0
  - `tar` >= 7.5.11
  - `tar-fs` >= 3.1.1
  - `undici` >= 6.24.0

- Updated dependencies [[`222259a`](https://github.com/commercetools/merchant-center-application-kit/commit/222259a810691eaf7904e89acddca444ac8bd0b6)]:
  - @commercetools-frontend/application-config@27.5.3

## 27.5.2

### Patch Changes

- Updated dependencies [[`241d4b2`](https://github.com/commercetools/merchant-center-application-kit/commit/241d4b2ee47dcea78b436111b3dbc76213dcafca)]:
  - @commercetools-frontend/application-config@27.5.2

## 27.5.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@27.5.1

## 27.5.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@27.5.0

## 27.4.2

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@27.4.2

## 27.4.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@27.4.1

## 27.4.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@27.4.0

## 27.3.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@27.3.0

## 27.2.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@27.2.0

## 27.1.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@27.1.0

## 27.0.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@27.0.0

## 26.1.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@26.1.0

## 26.0.2

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@26.0.2

## 26.0.1

### Patch Changes

- Updated dependencies [[`65cc17a`](https://github.com/commercetools/merchant-center-application-kit/commit/65cc17a46dab1e4375b7e5d8e5454ff0aee7d5ff)]:
  - @commercetools-frontend/application-config@26.0.1

## 26.0.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@26.0.0

## 25.2.0

### Patch Changes

- [#3923](https://github.com/commercetools/merchant-center-application-kit/pull/3923) [`3b47e62`](https://github.com/commercetools/merchant-center-application-kit/commit/3b47e62fc0d7f63ac9fbf05fba907e4ac5705f41) Thanks [@tylermorrisford](https://github.com/tylermorrisford)! - Adds overrides for two transient dependencies.

- [#3922](https://github.com/commercetools/merchant-center-application-kit/pull/3922) [`4d19484`](https://github.com/commercetools/merchant-center-application-kit/commit/4d19484452f0955c84ecd4d13f1949bdfbdeadbf) Thanks [@tylermorrisford](https://github.com/tylermorrisford)! - Adds override for transient dependency security issue.

- [#3924](https://github.com/commercetools/merchant-center-application-kit/pull/3924) [`a19546c`](https://github.com/commercetools/merchant-center-application-kit/commit/a19546c7d145da501b8e6d922664c2adaafad524) Thanks [@tylermorrisford](https://github.com/tylermorrisford)! - Adds override for tar package version.

- Updated dependencies [[`3b47e62`](https://github.com/commercetools/merchant-center-application-kit/commit/3b47e62fc0d7f63ac9fbf05fba907e4ac5705f41), [`4d19484`](https://github.com/commercetools/merchant-center-application-kit/commit/4d19484452f0955c84ecd4d13f1949bdfbdeadbf), [`08c578c`](https://github.com/commercetools/merchant-center-application-kit/commit/08c578c9e956392f5c4e1c0c3c6a7f6fee1806c0), [`a19546c`](https://github.com/commercetools/merchant-center-application-kit/commit/a19546c7d145da501b8e6d922664c2adaafad524), [`d817733`](https://github.com/commercetools/merchant-center-application-kit/commit/d8177335fb7d007e7bd798d9752becfb1cf3c055)]:
  - @commercetools-frontend/application-config@25.2.0

## 25.1.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@25.1.0

## 25.0.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@25.0.0

## 24.13.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@24.13.0

## 24.12.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@24.12.0

## 24.11.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@24.11.0

## 24.10.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@24.10.0

## 24.9.0

### Patch Changes

- Updated dependencies [[`3c2049b`](https://github.com/commercetools/merchant-center-application-kit/commit/3c2049b83639d16a59e23fb91c03e9ae43c5a5d1)]:
  - @commercetools-frontend/application-config@24.9.0

## 24.8.1

### Patch Changes

- Updated dependencies [[`bc7aafe`](https://github.com/commercetools/merchant-center-application-kit/commit/bc7aafe0215a6bcf18042eb0c6700271a2391eed)]:
  - @commercetools-frontend/application-config@24.8.1

## 24.8.0

### Patch Changes

- [#3639](https://github.com/commercetools/merchant-center-application-kit/pull/3639) [`f2d1596`](https://github.com/commercetools/merchant-center-application-kit/commit/f2d1596c3b8d88105b543e8c2a7c76062549f74a) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies to latest minor versions, see https://github.com/commercetools/merchant-center-application-kit/pull/3639 for details

- Updated dependencies [[`f2d1596`](https://github.com/commercetools/merchant-center-application-kit/commit/f2d1596c3b8d88105b543e8c2a7c76062549f74a)]:
  - @commercetools-frontend/application-config@24.8.0

## 24.7.2

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@24.7.2

## 24.7.1

### Patch Changes

- Updated dependencies [[`bc07e1c`](https://github.com/commercetools/merchant-center-application-kit/commit/bc07e1cd4eb389251f12f3d77a8030fac02dd96a)]:
  - @commercetools-frontend/application-config@24.7.1

## 24.7.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@24.7.0

## 24.6.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@24.6.0

## 24.5.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@24.5.0

## 24.4.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@24.4.0

## 24.3.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@24.3.0

## 24.2.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@24.2.1

## 24.2.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@24.2.0

## 24.1.0

### Minor Changes

- [#3771](https://github.com/commercetools/merchant-center-application-kit/pull/3771) [`23e0e7d`](https://github.com/commercetools/merchant-center-application-kit/commit/23e0e7d3d89aef129203b9c8539ff3b1d06e6f7c) Thanks [@mustafaasif2](https://github.com/mustafaasif2)! - Fix compatibility issues with Yarn 3 and Yarn 4 in starter templates by configuring nodeLinker to use node-modules.

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@24.1.0

## 24.0.0

### Major Changes

- [#3687](https://github.com/commercetools/merchant-center-application-kit/pull/3687) [`552de5e`](https://github.com/commercetools/merchant-center-application-kit/commit/552de5e6d40bd9d7f1b5d51ea4892ad1a2a448ae) Thanks [@kark](https://github.com/kark)! - Upgrade UI Kit to React 19.

  From this version onwards, this is the minimum version an application using this library should be depending on.

### Patch Changes

- Updated dependencies [[`552de5e`](https://github.com/commercetools/merchant-center-application-kit/commit/552de5e6d40bd9d7f1b5d51ea4892ad1a2a448ae)]:
  - @commercetools-frontend/application-config@24.0.0

## 23.4.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@23.4.0

## 23.3.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@23.3.0

## 23.2.3

### Patch Changes

- [#3754](https://github.com/commercetools/merchant-center-application-kit/pull/3754) [`9888b5e`](https://github.com/commercetools/merchant-center-application-kit/commit/9888b5e485fad03416cd346261baa4bb19fa4a39) Thanks [@emmenko](https://github.com/emmenko)! - Use `moduleResolution: bundler` to be compatible with ESM packages.

- Updated dependencies []:
  - @commercetools-frontend/application-config@23.2.3

## 23.2.2

### Patch Changes

- [#3749](https://github.com/commercetools/merchant-center-application-kit/pull/3749) [`e9cd323`](https://github.com/commercetools/merchant-center-application-kit/commit/e9cd3235c235304809bf3cfe336c3e3e3ab85468) Thanks [@emmenko](https://github.com/emmenko)! - Fix parsing of CLI arguments

- Updated dependencies []:
  - @commercetools-frontend/application-config@23.2.2

## 23.2.1

### Patch Changes

- [#3739](https://github.com/commercetools/merchant-center-application-kit/pull/3739) [`9dba306`](https://github.com/commercetools/merchant-center-application-kit/commit/9dba306fd920a53a027e1a4ded112c1a09eaefc3) Thanks [@emmenko](https://github.com/emmenko)! - Migrate CLI program to `commander`.

- Updated dependencies []:
  - @commercetools-frontend/application-config@23.2.1

## 23.2.0

### Patch Changes

- Updated dependencies [[`55bf796`](https://github.com/commercetools/merchant-center-application-kit/commit/55bf7965c817f43f3536cb87724d5600fda3fccf)]:
  - @commercetools-frontend/application-config@23.2.0

## 23.1.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@23.1.0

## 23.0.0

### Major Changes

- [#3530](https://github.com/commercetools/merchant-center-application-kit/pull/3530) [`18ace8a`](https://github.com/commercetools/merchant-center-application-kit/commit/18ace8a93b90efe4c47ac18c6cc9b424372f6d65) Thanks [@emmenko](https://github.com/emmenko)! - Drop support for Node.js `v16`, which reached EOL. The minimal required version is `v18` but we recommend to use `v20` or `v22` if possible, as `v18` will also reach EOL mid of 2025.

- [#3530](https://github.com/commercetools/merchant-center-application-kit/pull/3530) [`18ace8a`](https://github.com/commercetools/merchant-center-application-kit/commit/18ace8a93b90efe4c47ac18c6cc9b424372f6d65) Thanks [@emmenko](https://github.com/emmenko)! - Migrate to Vite `v6`. If you have Vite enabled via `ENABLE_EXPERIMENTAL_VITE_BUNDLER` and you are using `vite` as a dependency, make sure you upgrade to `v6` (see [Migration from v4](https://v5.vite.dev/guide/migration.html) and [Migration from v5](https://vite.dev/guide/migration.html)).

### Patch Changes

- Updated dependencies [[`18ace8a`](https://github.com/commercetools/merchant-center-application-kit/commit/18ace8a93b90efe4c47ac18c6cc9b424372f6d65), [`18ace8a`](https://github.com/commercetools/merchant-center-application-kit/commit/18ace8a93b90efe4c47ac18c6cc9b424372f6d65)]:
  - @commercetools-frontend/application-config@23.0.0

## 22.42.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@22.42.1

## 22.42.0

### Patch Changes

- Updated dependencies [[`f4607a3`](https://github.com/commercetools/merchant-center-application-kit/commit/f4607a38465855904d59f4ef5c03796b78c3a669)]:
  - @commercetools-frontend/application-config@22.42.0

## 22.41.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@22.41.0

## 22.40.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@22.40.0

## 22.39.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@22.39.1

## 22.39.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@22.39.0

## 22.38.3

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@22.38.3

## 22.38.2

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@22.38.2

## 22.38.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@22.38.1

## 22.38.0

### Patch Changes

- [#3684](https://github.com/commercetools/merchant-center-application-kit/pull/3684) [`455cccf`](https://github.com/commercetools/merchant-center-application-kit/commit/455cccfdbac803fd7f821c6127635c1b2e593f27) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

- Updated dependencies [[`455cccf`](https://github.com/commercetools/merchant-center-application-kit/commit/455cccfdbac803fd7f821c6127635c1b2e593f27), [`a435e7f`](https://github.com/commercetools/merchant-center-application-kit/commit/a435e7fda60f05557b740b27f8c14d3c5ce1060e), [`9fde2af`](https://github.com/commercetools/merchant-center-application-kit/commit/9fde2afe40616d728cef32d34d39f682a1bf4e31)]:
  - @commercetools-frontend/application-config@22.38.0

## 22.37.0

### Patch Changes

- Updated dependencies [[`5583f0c`](https://github.com/commercetools/merchant-center-application-kit/commit/5583f0cbd9b09e7382a81c57df33dac80420cceb)]:
  - @commercetools-frontend/application-config@22.37.0

## 22.36.0

### Patch Changes

- Updated dependencies [[`57ef01b`](https://github.com/commercetools/merchant-center-application-kit/commit/57ef01b81e27f1ae5e5a1f2c18ed27f1eb9cb1be), [`1f67b19`](https://github.com/commercetools/merchant-center-application-kit/commit/1f67b1976ff0cb36409a4303523bae95c35e850f)]:
  - @commercetools-frontend/application-config@22.36.0

## 22.35.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@22.35.1

## 22.35.0

### Patch Changes

- Updated dependencies [[`8e5b0cf`](https://github.com/commercetools/merchant-center-application-kit/commit/8e5b0cf6584b9205df39977745f29db0fdb13c44)]:
  - @commercetools-frontend/application-config@22.35.0

## 22.34.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@22.34.0

## 22.33.0

### Patch Changes

- Updated dependencies [[`c699f1b`](https://github.com/commercetools/merchant-center-application-kit/commit/c699f1bd797f52764944e18dc5e138f22f25a79b)]:
  - @commercetools-frontend/application-config@22.33.0

## 22.32.2

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@22.32.2

## 22.32.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@22.32.1

## 22.32.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@22.32.0

## 22.31.0

### Patch Changes

- Updated dependencies [[`2fe2e11`](https://github.com/commercetools/merchant-center-application-kit/commit/2fe2e119982c7fa347f70ac8e203eb1f1e1743b7)]:
  - @commercetools-frontend/application-config@22.31.0

## 22.30.3

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@22.30.3

## 22.30.2

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@22.30.2

## 22.30.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@22.30.1

## 22.30.0

### Minor Changes

- [#3564](https://github.com/commercetools/merchant-center-application-kit/pull/3564) [`96eb231`](https://github.com/commercetools/merchant-center-application-kit/commit/96eb231e0738ce152d2a792e8248466b32e3a0c8) Thanks [@mustafaasif2](https://github.com/mustafaasif2)! - Added a `--cloud-identifier` option to the `create-mc-app` CLI, allowing to specify the [cloudIdentifier](https://docs.commercetools.com/merchant-center-customizations/api-reference/custom-application-config#cloudidentifier) in the customization configuration file.

  Example usage:

  ```bash
  npx @commercetools-frontend/create-mc-app@latest \
    my-new-custom-application-project \
    --template starter \
    --cloud-identifier gcp-us
  ```

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@22.30.0

## 22.29.0

## 22.28.0

### Patch Changes

- [#3533](https://github.com/commercetools/merchant-center-application-kit/pull/3533) [`146cf67`](https://github.com/commercetools/merchant-center-application-kit/commit/146cf672eb15a7b4d858c54d6a01f92d0437a86f) Thanks [@renovate](https://github.com/apps/renovate)! - Update all dependencies

## 22.27.0

### Patch Changes

- [#3468](https://github.com/commercetools/merchant-center-application-kit/pull/3468) [`4ab4bf6`](https://github.com/commercetools/merchant-center-application-kit/commit/4ab4bf6035d3c8b419fd439ca445c8f971ea2fc9) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

## 22.26.0

## 22.25.1

## 22.25.0

### Patch Changes

- [#3502](https://github.com/commercetools/merchant-center-application-kit/pull/3502) [`b55d4e6`](https://github.com/commercetools/merchant-center-application-kit/commit/b55d4e606a07e5f5ac1522126b77213c67297a0c) Thanks [@Rombelirk](https://github.com/Rombelirk)! - Replace fs.exists with fs.access

## 22.24.0

### Patch Changes

- [#3491](https://github.com/commercetools/merchant-center-application-kit/pull/3491) [`c2bba1d`](https://github.com/commercetools/merchant-center-application-kit/commit/c2bba1d065b6fd7882e6feb9162d91538962d85d) Thanks [@emmenko](https://github.com/emmenko)! - Adjust links to new docs

## 22.23.3

## 22.23.2

### Patch Changes

- [#3478](https://github.com/commercetools/merchant-center-application-kit/pull/3478) [`ec61112`](https://github.com/commercetools/merchant-center-application-kit/commit/ec611124dad11f685d24bd33fbfca92decccc130) Thanks [@CarlosCortizasCT](https://github.com/CarlosCortizasCT)! - Fix documentation links used in the cli when creating a new custom aplication or custom view.

## 22.23.1

## 22.23.0

### Patch Changes

- [#3435](https://github.com/commercetools/merchant-center-application-kit/pull/3435) [`e7299e2`](https://github.com/commercetools/merchant-center-application-kit/commit/e7299e265ceb8579ed4901adddcb2fde791c62db) Thanks [@renovate](https://github.com/apps/renovate)! - Update all dependencies

## 22.22.0

## 22.21.0

## 22.20.0

## 22.19.0

## 22.18.0

## 22.17.2

## 22.17.1

## 22.17.0

### Minor Changes

- [#3379](https://github.com/commercetools/merchant-center-application-kit/pull/3379) [`d2e3a2236`](https://github.com/commercetools/merchant-center-application-kit/commit/d2e3a22361140ee77b4aa7f624d7b2b71de35bab) Thanks [@tylermorrisford](https://github.com/tylermorrisford)! - Update all logos in `assets/logos/`, all logos in `assets/images/` and embedded logo in `application.html`.

## 22.16.0

## 22.15.1

## 22.15.0

## 22.14.3

## 22.14.2

### Patch Changes

- [#3337](https://github.com/commercetools/merchant-center-application-kit/pull/3337) [`3d4d5028f`](https://github.com/commercetools/merchant-center-application-kit/commit/3d4d5028fa26c13d0a9f5a3d3d01128536de1f26) Thanks [@emmenko](https://github.com/emmenko)! - Fix docs link

## 22.14.1

## 22.14.0

## 22.13.2

## 22.13.1

## 22.13.0

### Minor Changes

- [#3295](https://github.com/commercetools/merchant-center-application-kit/pull/3295) [`83eb0f4e1`](https://github.com/commercetools/merchant-center-application-kit/commit/83eb0f4e176f583fdbada2cdc9797d895ddd1408) Thanks [@CarlosCortizasCT](https://github.com/CarlosCortizasCT)! - Enable bootstraping Custom Views without locally setting an environment variable

## 22.12.0

## 22.11.0

## 22.10.0

## 22.9.1

## 22.9.0

## 22.8.4

## 22.8.3

## 22.8.2

## 22.8.1

## 22.8.0

### Patch Changes

- [#3082](https://github.com/commercetools/merchant-center-application-kit/pull/3082) [`e29ab64b6`](https://github.com/commercetools/merchant-center-application-kit/commit/e29ab64b6032ff42bdb2254ef4e57d16291a45db) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

## 22.7.1

## 22.7.0

## 22.6.0

## 22.5.0

### Patch Changes

- [#3135](https://github.com/commercetools/merchant-center-application-kit/pull/3135) [`6c4094e0e`](https://github.com/commercetools/merchant-center-application-kit/commit/6c4094e0e99461b860e3a2eda7b47094858ea329) Thanks [@renovate](https://github.com/apps/renovate)! - Update `@tsconfig/node16` dependency.

## 22.4.0

### Minor Changes

- [#3119](https://github.com/commercetools/merchant-center-application-kit/pull/3119) [`5c989899c`](https://github.com/commercetools/merchant-center-application-kit/commit/5c989899c2b80539182d74ab20374304d6709395) Thanks [@renovate](https://github.com/apps/renovate)! - Update `semver` dependency.

### Patch Changes

- [#3138](https://github.com/commercetools/merchant-center-application-kit/pull/3138) [`5f4c47f8f`](https://github.com/commercetools/merchant-center-application-kit/commit/5f4c47f8f98e798ed24ce33b66130a273fa2e25a) Thanks [@emmenko](https://github.com/emmenko)! - Run `npm install` command with `--legacy-peer-deps` option

## 22.3.4

## 22.3.3

## 22.3.2

## 22.3.1

## 22.3.0

### Minor Changes

- [#2976](https://github.com/commercetools/merchant-center-application-kit/pull/2976) [`9add8f46b`](https://github.com/commercetools/merchant-center-application-kit/commit/9add8f46b668fb95b2c966a087bfb00c807ab55e) Thanks [@emmenko](https://github.com/emmenko)! - We migrate from Yarn to Pnpm as the package manager for the App Kit repository. As a result of it there were several packages that didn't specify all the needed dependencies. This is fixed now.

- [#3087](https://github.com/commercetools/merchant-center-application-kit/pull/3087) [`31326fc31`](https://github.com/commercetools/merchant-center-application-kit/commit/31326fc315517e98f98b2b661e7b3d8598ca3316) Thanks [@emmenko](https://github.com/emmenko)! - Support new CLI options `--package-manager`. This is useful to explicitly configure the template with the package manager of you choice.

  For backwards compatibility, Yarn will be automatically used if available if the `--package-manager` option is not provided.

## 22.2.1

## 22.2.0

## 22.1.0

## 22.0.1

### Patch Changes

- [#3033](https://github.com/commercetools/merchant-center-application-kit/pull/3033) [`6629d8470`](https://github.com/commercetools/merchant-center-application-kit/commit/6629d84708e94cae14df8d1ce3df1eb1f99e2023) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

## 22.0.0

### Major Changes

- [#3039](https://github.com/commercetools/merchant-center-application-kit/pull/3039) [`76ba54c16`](https://github.com/commercetools/merchant-center-application-kit/commit/76ba54c164dbac75ef3e3962292933b06f4843e7) Thanks [@emmenko](https://github.com/emmenko)! - Drop support for Node.js `v14`. Make sure you use Node.js `v16` or `>=v18`.

## 21.25.2

## 21.25.1

## 21.25.0

## 21.24.3

## 21.24.2

## 21.24.1

## 21.24.0

### Patch Changes

- [#2992](https://github.com/commercetools/merchant-center-application-kit/pull/2992) [`e42f8d903`](https://github.com/commercetools/merchant-center-application-kit/commit/e42f8d9037626d51abc2b5611ff5939c549cca73) Thanks [@emmenko](https://github.com/emmenko)! - Reorder imports

- [#2999](https://github.com/commercetools/merchant-center-application-kit/pull/2999) [`975f3f505`](https://github.com/commercetools/merchant-center-application-kit/commit/975f3f505eb686d77b05e058dd9fea9ccd7f3e5e) Thanks [@renovate](https://github.com/apps/renovate)! - Update all dependencies

## 21.23.10

## 21.23.9

### Patch Changes

- [#2979](https://github.com/commercetools/merchant-center-application-kit/pull/2979) [`6dcd48525`](https://github.com/commercetools/merchant-center-application-kit/commit/6dcd48525a9943ea7348345f32ae218a5154867b) Thanks [@emmenko](https://github.com/emmenko)! - Refine engine version requirements for Nodejs to be `14.x || >=16.0.0`

## 21.23.8

## 21.23.7

### Patch Changes

- [#2958](https://github.com/commercetools/merchant-center-application-kit/pull/2958) [`c8069d85d`](https://github.com/commercetools/merchant-center-application-kit/commit/c8069d85d8218578f1a863a531cb2c3e76551eeb) Thanks [@kark](https://github.com/kark)! - Replace `rcfile` for reading Prettier config with Prettier API

- [#2960](https://github.com/commercetools/merchant-center-application-kit/pull/2960) [`4377b3642`](https://github.com/commercetools/merchant-center-application-kit/commit/4377b3642c08fd9480016a287a18ada780191ad6) Thanks [@emmenko](https://github.com/emmenko)! - Update dependencies

## 21.23.6

## 21.23.5

## 21.23.4

## 21.23.3

## 21.23.2

## 21.23.1

## 21.23.0

## 21.22.1

## 21.22.0

## 21.21.2

## 21.21.1

### Patch Changes

- [#2881](https://github.com/commercetools/merchant-center-application-kit/pull/2881) [`e3ffe6c11`](https://github.com/commercetools/merchant-center-application-kit/commit/e3ffe6c11ff993296028219ab8c45562dc294963) Thanks [@emmenko](https://github.com/emmenko)! - Ensure the latest App Kit release is used in the template projects.

- [#2881](https://github.com/commercetools/merchant-center-application-kit/pull/2881) [`e3ffe6c11`](https://github.com/commercetools/merchant-center-application-kit/commit/e3ffe6c11ff993296028219ab8c45562dc294963) Thanks [@emmenko](https://github.com/emmenko)! - Use `workspace:` version syntax for link workspace packages

## 21.21.0

## 21.20.5

## 21.20.4

## 21.20.3

## 21.20.2

## 21.20.1

## 21.20.0

## 21.19.0

## 21.18.1

## 21.18.0

### Patch Changes

- [#2837](https://github.com/commercetools/merchant-center-application-kit/pull/2837) [`3959ed2a0`](https://github.com/commercetools/merchant-center-application-kit/commit/3959ed2a0012077b6366c3a22c749fe7d6e74784) Thanks [@renovate](https://github.com/apps/renovate)! - Update all dependencies

## 21.17.0

## 21.16.0

### Patch Changes

- [#2580](https://github.com/commercetools/merchant-center-application-kit/pull/2580) [`1c40c40c9`](https://github.com/commercetools/merchant-center-application-kit/commit/1c40c40c947574ba24b411c9376640bb18c489ac) Thanks [@renovate](https://github.com/apps/renovate)! - Update `@testing-library/react-hooks` package to version `8.0.0`.

## 21.15.0

## 21.14.3

## 21.14.2

### Patch Changes

- [#2776](https://github.com/commercetools/merchant-center-application-kit/pull/2776) [`00d9edcb4`](https://github.com/commercetools/merchant-center-application-kit/commit/00d9edcb49a144797ba3690db012e429e88a30fa) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

## 21.14.1

## 21.14.0

## 21.13.1

### Patch Changes

- [`482ad98ee`](https://github.com/commercetools/merchant-center-application-kit/commit/482ad98eeb4570a583d58d476a7902ffe6cc2a94) Thanks [@emmenko](https://github.com/emmenko)! - Nothing changed, the previous release `21.13.0` had an issue publishing to NPM so we're bumping versions to trigger a new release.

## 21.13.0

### Patch Changes

- [#2761](https://github.com/commercetools/merchant-center-application-kit/pull/2761) [`d012420e5`](https://github.com/commercetools/merchant-center-application-kit/commit/d012420e563b34a1678693f19905bdd79b2317e2) Thanks [@CarlosCortizasCT](https://github.com/CarlosCortizasCT)! - Update all dependencies

## 21.12.0

## 21.11.0

## 21.10.0

### Minor Changes

- [#2666](https://github.com/commercetools/merchant-center-application-kit/pull/2666) [`f1ac3f0b`](https://github.com/commercetools/merchant-center-application-kit/commit/f1ac3f0b35eed8e3bb7e0003242cc5fa5d7d6944) Thanks [@emmenko](https://github.com/emmenko)! - Migrate CLI to TypeScript

## 21.9.0

### Patch Changes

- [#2702](https://github.com/commercetools/merchant-center-application-kit/pull/2702) [`69a1fe13`](https://github.com/commercetools/merchant-center-application-kit/commit/69a1fe13362188977c0a9df86754634fdc81a413) Thanks [@emmenko](https://github.com/emmenko)! - Update Babel dependencies

## 21.8.1

## 21.8.0

### Minor Changes

- [#2615](https://github.com/commercetools/merchant-center-application-kit/pull/2615) [`d6bfecf1`](https://github.com/commercetools/merchant-center-application-kit/commit/d6bfecf17c0a6a38330943cc5f195f1854248770) Thanks [@kark](https://github.com/kark)! - There is a new starter template to develop Custom Applications in TypeScript!

  To install it via the `@commercetools-frontend/create-mc-app` CLI:

  ```bash
  $ npx @commercetools-frontend/create-mc-app@latest <folder_name> \
    --template starter-typescript
  ```

  The TypeScript starter template is the same as the standard JS starter template in terms of functionality
  but it includes the additional TypeScript setup.

  If you already have a Custom Application in TypeScript or are planning to migrate an existing one to it
  we recommend to take a look at the tooling setup of the TypeScript starter template, in particular:

  - `.prettierrc` for using the `typescript` parser.
  - `jest.*.config.js` to include the file extensions `.ts` and `.tsx`.
  - `tsconfig.json`

### Patch Changes

- [#2661](https://github.com/commercetools/merchant-center-application-kit/pull/2661) [`43a9df21`](https://github.com/commercetools/merchant-center-application-kit/commit/43a9df2193000b49a0299c02d5218c50d71567ed) Thanks [@emmenko](https://github.com/emmenko)! - Drop the copyright year from the license files

* [#2676](https://github.com/commercetools/merchant-center-application-kit/pull/2676) [`d691e60a`](https://github.com/commercetools/merchant-center-application-kit/commit/d691e60a0b884a4b0f9b7b7cf3f019b025583577) Thanks [@emmenko](https://github.com/emmenko)! - Fix file formatting when patching constants file

## 21.6.0

### Patch Changes

- [#2555](https://github.com/commercetools/merchant-center-application-kit/pull/2555) [`0b7a3743`](https://github.com/commercetools/merchant-center-application-kit/commit/0b7a3743207172ace7f2b6893b9c7d61c351967b) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

## 21.3.4

### Patch Changes

- [#2546](https://github.com/commercetools/merchant-center-application-kit/pull/2546) [`dc76e5a9`](https://github.com/commercetools/merchant-center-application-kit/commit/dc76e5a9a7f875dadf2ed5a11c48a1ddff7b431c) Thanks [@renovate](https://github.com/apps/renovate)! - Upgrade dependencies

## 21.3.0

### Patch Changes

- [#2520](https://github.com/commercetools/merchant-center-application-kit/pull/2520) [`6f3a2083`](https://github.com/commercetools/merchant-center-application-kit/commit/6f3a2083efac387e9a2994fbaaeb18914e739aa8) Thanks [@renovate](https://github.com/apps/renovate)! - Upgrade dependencies

* [#2528](https://github.com/commercetools/merchant-center-application-kit/pull/2528) [`9235a721`](https://github.com/commercetools/merchant-center-application-kit/commit/9235a721df2be2ca5753994cd11312d577d0b293) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

## 21.1.0

### Patch Changes

- [#2491](https://github.com/commercetools/merchant-center-application-kit/pull/2491) [`ede1624c`](https://github.com/commercetools/merchant-center-application-kit/commit/ede1624cdd1034a343940ff0a6dd2f4d5ccb9b84) Thanks [@kark](https://github.com/kark)! - Fix compatibility with Node `< v14.18` for reading user input.

* [#2490](https://github.com/commercetools/merchant-center-application-kit/pull/2490) [`99e2a570`](https://github.com/commercetools/merchant-center-application-kit/commit/99e2a57075db6eef67f774aa1e602f87e7c773ac) Thanks [@CarlosCortizasCT](https://github.com/CarlosCortizasCT)! - Update `engines.node` attribute in `package.json` to explicitly state supported versions (not 15)

## 21.0.0

### Major Changes

- [#2430](https://github.com/commercetools/merchant-center-application-kit/pull/2430) [`bb1f7d75`](https://github.com/commercetools/merchant-center-application-kit/commit/bb1f7d75ff54f7fef05c4d2b3328b88e400b4867) Thanks [@emmenko](https://github.com/emmenko)! - Drop Node.js `v12`. Recommended min Node.js version is `v14` or `v16`.

* [#2430](https://github.com/commercetools/merchant-center-application-kit/pull/2430) [`bb1f7d75`](https://github.com/commercetools/merchant-center-application-kit/commit/bb1f7d75ff54f7fef05c4d2b3328b88e400b4867) Thanks [@emmenko](https://github.com/emmenko)! - Following breaking changes were introduced:

  - The starter template has been updated to use the new Org-level Custom Application features.
  - The Custom Application config of the starter template has been converted from `.json` to `.mjs`, to allow importing and referencing constants.
  - When installing the starter template using the `create-mc-app` CLI, the Custom Application config is updated with some of the user inputs, like `entryPointUriPath`.
    - If no `entryPointUriPath` is provided, a random one is assigned.

  For more information see [Release notes v21](https://docs.commercetools.com/custom-applications/releases/2022-01-31-custom-applications-v21).

### Patch Changes

- [#2430](https://github.com/commercetools/merchant-center-application-kit/pull/2430) [`bb1f7d75`](https://github.com/commercetools/merchant-center-application-kit/commit/bb1f7d75ff54f7fef05c4d2b3328b88e400b4867) Thanks [@emmenko](https://github.com/emmenko)! - Use version range for Babel packages.

## 21.0.0-rc.1

### Patch Changes

- [#2430](https://github.com/commercetools/merchant-center-application-kit/pull/2430) [`5ea8baf1`](https://github.com/commercetools/merchant-center-application-kit/commit/5ea8baf1b2ca2661aac9a6a572d2c8e596ee0b2c) Thanks [@emmenko](https://github.com/emmenko)! - Use version range for Babel packages.

## 21.0.0-rc.0

### Major Changes

- [#2430](https://github.com/commercetools/merchant-center-application-kit/pull/2430) [`1c363fad`](https://github.com/commercetools/merchant-center-application-kit/commit/1c363fad7ab770a739ac8080358e41ae4af42074) Thanks [@emmenko](https://github.com/emmenko)! - Drop Node.js `v12`. Recommended min Node.js version is `v14` or `v16`.

* [#2430](https://github.com/commercetools/merchant-center-application-kit/pull/2430) [`e079fdcb`](https://github.com/commercetools/merchant-center-application-kit/commit/e079fdcb21ae7dddf14e554be1bd6e36f7346417) Thanks [@emmenko](https://github.com/emmenko)! - Following breaking changes were introduced:

  - The starter template has been updated to use the new Org-level Custom Application features.
  - The Custom Application config of the starter template has been converted from `.json` to `.mjs`, to allow importing and referencing constants.
  - When installing the starter template using the `create-mc-app` CLI, the Custom Application config is updated with some of the user inputs, like `entryPointUriPath`.
    - If no `entryPointUriPath` is provided, a random one is assigned.

  For more information see [Release notes v21](https://docs.commercetools.com/custom-applications/releases/2022-01-31-custom-applications-v21).

## 20.10.6

### Patch Changes

- [#2386](https://github.com/commercetools/merchant-center-application-kit/pull/2386) [`d7fcf6fc`](https://github.com/commercetools/merchant-center-application-kit/commit/d7fcf6fc8495d4eae68e0a4f4c1f1b3e0e394454) Thanks [@emmenko](https://github.com/emmenko)! - Upgrade to Yarn v3

## 20.10.1

### Patch Changes

- [#2348](https://github.com/commercetools/merchant-center-application-kit/pull/2348) [`3247e604`](https://github.com/commercetools/merchant-center-application-kit/commit/3247e6048533a72c9f64cd316621dd51471cd1a8) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

* [#2356](https://github.com/commercetools/merchant-center-application-kit/pull/2356) [`e34fe076`](https://github.com/commercetools/merchant-center-application-kit/commit/e34fe076aab6681cdcc54622d84123f2c22020e6) Thanks [@ByronDWall](https://github.com/ByronDWall)! - set node version to 16.8 in nvmrc to avoid a bug in node/v8

## 20.10.0

### Minor Changes

- [#2335](https://github.com/commercetools/merchant-center-application-kit/pull/2335) [`f8f9d5c7`](https://github.com/commercetools/merchant-center-application-kit/commit/f8f9d5c79f86b31fffdc68f034b5c0bb3c4a32ed) Thanks [@emmenko](https://github.com/emmenko)! - Derives the `entryPointUriPath` from the folder name, then replaces it in the template in the custom app config and in the constants file.

## 20.4.0

### Patch Changes

- [#2247](https://github.com/commercetools/merchant-center-application-kit/pull/2247) [`f8f759b6`](https://github.com/commercetools/merchant-center-application-kit/commit/f8f759b6f0f6d8cc677efd90fecbd19d103c6a4f) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update all dependencies

## 20.3.1

### Patch Changes

- [#2234](https://github.com/commercetools/merchant-center-application-kit/pull/2234) [`4dd3398a`](https://github.com/commercetools/merchant-center-application-kit/commit/4dd3398a6cd951a29237e6e468f8accc8632981e) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update all dependencies

## 19.4.2

### Patch Changes

- [#2173](https://github.com/commercetools/merchant-center-application-kit/pull/2173) [`fec92125`](https://github.com/commercetools/merchant-center-application-kit/commit/fec92125a2a0e5678c1b42ad78a2c0d46669ae32) Thanks [@emmenko](https://github.com/emmenko)! - Fix windows support when installing the template

## 19.0.2

### Patch Changes

- [#2140](https://github.com/commercetools/merchant-center-application-kit/pull/2140) [`6496e66c`](https://github.com/commercetools/merchant-center-application-kit/commit/6496e66c4c5572267a40df9d108783083a33aa13) Thanks [@emmenko](https://github.com/emmenko)! - Only check for `latest` version for outdated version hint.

## 19.0.0

### Major Changes

- [#2041](https://github.com/commercetools/merchant-center-application-kit/pull/2041) [`a240f657`](https://github.com/commercetools/merchant-center-application-kit/commit/a240f6574a9240a2ac82febb67b0f6c814db979f) Thanks [@emmenko](https://github.com/emmenko)! - - Changes required Node.js engine version to `>=12 || >=14` in `package.json`.

* [#2041](https://github.com/commercetools/merchant-center-application-kit/pull/2041) [`a240f657`](https://github.com/commercetools/merchant-center-application-kit/commit/a240f6574a9240a2ac82febb67b0f6c814db979f) Thanks [@emmenko](https://github.com/emmenko)! - Upgrade and migrate packages to use `ui-kit@v12`

## 18.7.0

### Patch Changes

- [#2110](https://github.com/commercetools/merchant-center-application-kit/pull/2110) [`c850d6dc`](https://github.com/commercetools/merchant-center-application-kit/commit/c850d6dcf8edabb5eb9390e41def4b6b52879b7a) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

## 18.5.4

### Patch Changes

- [`d44f5b69`](https://github.com/commercetools/merchant-center-application-kit/commit/d44f5b6916c3897ce198eb06757d29d40535b8d4) [#2076](https://github.com/commercetools/merchant-center-application-kit/pull/2076) Thanks [@tdeekens](https://github.com/tdeekens)! - refactor: to remove lerna and only use many-pkg

## 18.2.3

### Patch Changes

- [`e5c77399`](https://github.com/commercetools/merchant-center-application-kit/commit/e5c77399f90ebc0a199a7620d0a8500ca53229f0) [#2036](https://github.com/commercetools/merchant-center-application-kit/pull/2036) Thanks [@tdeekens](https://github.com/tdeekens)! - Release to pull from main branch by default

## 18.1.0

### Patch Changes

- [`3bf32993`](https://github.com/commercetools/merchant-center-application-kit/commit/3bf329935a109a73a7c33580fdf618e60fdbcc2c) [#1971](https://github.com/commercetools/merchant-center-application-kit/pull/1971) Thanks [@tdeekens](https://github.com/tdeekens)! - Add internal opt-in support for combining feature flag adapters.

## 17.6.2

### Patch Changes

- [`1a96e83`](https://github.com/commercetools/merchant-center-application-kit/commit/1a96e831c94250e10de61dee40e682a77313445f) [#1905](https://github.com/commercetools/merchant-center-application-kit/pull/1905) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

* [`5b7ab6b`](https://github.com/commercetools/merchant-center-application-kit/commit/5b7ab6bcbcf5bf827e6e0f294cc8ccb4a8f8e45c) [#1920](https://github.com/commercetools/merchant-center-application-kit/pull/1920) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update dependency execa to v5

## 17.6.0

### Patch Changes

- [`2287813`](https://github.com/commercetools/merchant-center-application-kit/commit/2287813c19a54b7edb7005d417c5f6a7b34cad1f) [#1871](https://github.com/commercetools/merchant-center-application-kit/pull/1871) Thanks [@emmenko](https://github.com/emmenko)! - Compile and bundle packages using [preconstruct](https://preconstruct.tools)

## 17.3.0

### Patch Changes

- [`71c9111`](https://github.com/commercetools/merchant-center-application-kit/commit/71c9111308832009d1a27e91e4f2d2da4c53367c) [#1866](https://github.com/commercetools/merchant-center-application-kit/pull/1866) Thanks [@emmenko](https://github.com/emmenko)! - Update to uikit v10.39.8

## 17.2.1

### Patch Changes

- [`310e98c`](https://github.com/commercetools/merchant-center-application-kit/commit/310e98c39c0b6479175b7685b3f29ea0a5baa22b) Thanks [@emmenko](https://github.com/emmenko)! - Update dependencies (https://github.com/commercetools/merchant-center-application-kit/pull/1857)

## 17.2.0

### Patch Changes

- [`e0ec004`](https://github.com/commercetools/merchant-center-application-kit/commit/e0ec004d611f93b24f015120d09f6f18389b219f) [#1854](https://github.com/commercetools/merchant-center-application-kit/pull/1854) Thanks [@emmenko](https://github.com/emmenko)! - chore: update deps

## 16.15.3

### Patch Changes

- [`6d98245`](https://github.com/commercetools/merchant-center-application-kit/commit/6d98245615ddb83e805e5cc2cc0620920b4a71c7) [#1643](https://github.com/commercetools/merchant-center-application-kit/pull/1643) Thanks [@emmenko](https://github.com/emmenko)! - Update copyright date to 2020 in LICENSE files

## 16.15.2

### Patch Changes

- [`0f3dcc3`](https://github.com/commercetools/merchant-center-application-kit/commit/0f3dcc38c81a5fb3c668faecce9a13057f66a66b) [#1638](https://github.com/commercetools/merchant-center-application-kit/pull/1638) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

## 16.15.0

### Patch Changes

- [`cc8b37b`](https://github.com/commercetools/merchant-center-application-kit/commit/cc8b37bf85d4683a605a6c3233100627e670ebe7) [#1627](https://github.com/commercetools/merchant-center-application-kit/pull/1627) Thanks [@renovate](https://github.com/apps/renovate)! - chore: update dependencies

## 16.9.1

### Patch Changes

- [`f92ec54`](https://github.com/commercetools/merchant-center-application-kit/commit/f92ec54e78edb668e8dff53342e8542e96d8c319) [#1551](https://github.com/commercetools/merchant-center-application-kit/pull/1551) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

## 16.8.6

### Patch Changes

- [`9391762`](https://github.com/commercetools/merchant-center-application-kit/commit/939176298df3558970a267b6e6478051a355ffae) [#1530](https://github.com/commercetools/merchant-center-application-kit/pull/1530) Thanks [@emmenko](https://github.com/emmenko)! - Update `@commercetools-uikit/*` packages to `10.21.0`

## 16.8.5

### Patch Changes

- [`a66fb1f`](https://github.com/commercetools/merchant-center-application-kit/commit/a66fb1f37a06271b0fad0b2a3f6ea41c61455f0e) [#1518](https://github.com/commercetools/merchant-center-application-kit/pull/1518) Thanks [@tdeekens](https://github.com/tdeekens)! - chore(deps): update all dependencies

## 16.8.4

### Patch Changes

- [`6ffe293`](https://github.com/commercetools/merchant-center-application-kit/commit/6ffe29312433e357ac6c57ce39e98cf9cba49ba5) [#1508](https://github.com/commercetools/merchant-center-application-kit/pull/1508) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies
