# @commercetools-frontend/application-shell-connectors

## 27.20.2

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@27.20.2
  - @commercetools-frontend/browser-history@27.20.2
  - @commercetools-frontend/constants@27.20.2
  - @commercetools-frontend/sentry@27.20.2

## 27.20.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@27.20.1
  - @commercetools-frontend/browser-history@27.20.1
  - @commercetools-frontend/constants@27.20.1
  - @commercetools-frontend/sentry@27.20.1

## 27.20.0

### Minor Changes

- [#4248](https://github.com/commercetools/merchant-center-application-kit/pull/4248) [`62fe08b`](https://github.com/commercetools/merchant-center-application-kit/commit/62fe08b8503e9f2fe704456c046f95a898d08915) Thanks [@ByronDWall](https://github.com/ByronDWall)! - Raise the minimum supported Node.js version to `^22.23.5 || ^24.22.3 || >=26.15.1`.

  Node.js 26 releases before 26.15.1 are affected by CVE-2026-143945, a remote code execution vulnerability in `JSON.parse`. Only the Node.js 26 minimum changes; the Node.js 22 and 24 minimums stay the same.

  This is released as a minor version as a security exception. If you run Custom Applications or Custom Views on Node.js 26, upgrade to Node.js 26.15.1 or newer and rebuild your images.

### Patch Changes

- Updated dependencies [[`62fe08b`](https://github.com/commercetools/merchant-center-application-kit/commit/62fe08b8503e9f2fe704456c046f95a898d08915)]:
  - @commercetools-frontend/application-config@27.20.0
  - @commercetools-frontend/browser-history@27.20.0
  - @commercetools-frontend/constants@27.20.0
  - @commercetools-frontend/sentry@27.20.0

## 27.19.0

### Patch Changes

- Updated dependencies [[`55d62f4`](https://github.com/commercetools/merchant-center-application-kit/commit/55d62f4c246896ed4a7f6bc6f752d6c96dd47f97)]:
  - @commercetools-frontend/constants@27.19.0
  - @commercetools-frontend/application-config@27.19.0
  - @commercetools-frontend/browser-history@27.19.0
  - @commercetools-frontend/sentry@27.19.0

## 27.18.0

### Patch Changes

- Updated dependencies [[`e09a2b9`](https://github.com/commercetools/merchant-center-application-kit/commit/e09a2b9b3623b6445005d4c6447e8d4fa77aeed3), [`8c8012d`](https://github.com/commercetools/merchant-center-application-kit/commit/8c8012d22b3996ba124ee497fe846c2c27f32fff)]:
  - @commercetools-frontend/sentry@27.18.0
  - @commercetools-frontend/application-config@27.18.0
  - @commercetools-frontend/browser-history@27.18.0
  - @commercetools-frontend/constants@27.18.0

## 27.17.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@27.17.1
  - @commercetools-frontend/browser-history@27.17.1
  - @commercetools-frontend/constants@27.17.1
  - @commercetools-frontend/sentry@27.17.1

## 27.17.0

### Patch Changes

- Updated dependencies [[`e9d468b`](https://github.com/commercetools/merchant-center-application-kit/commit/e9d468b08996834c54b0784487344efab5b81436), [`26efa84`](https://github.com/commercetools/merchant-center-application-kit/commit/26efa84f651763d524d12debc4c5827d77008777)]:
  - @commercetools-frontend/application-config@27.17.0
  - @commercetools-frontend/sentry@27.17.0
  - @commercetools-frontend/browser-history@27.17.0
  - @commercetools-frontend/constants@27.17.0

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
  - @commercetools-frontend/sentry@27.16.0
  - @commercetools-frontend/browser-history@27.16.0
  - @commercetools-frontend/constants@27.16.0

## 27.15.0

### Patch Changes

- Updated dependencies [[`b5c257f`](https://github.com/commercetools/merchant-center-application-kit/commit/b5c257f2e43fd5f129a77e708b64531a7861ecae), [`c8d0b8e`](https://github.com/commercetools/merchant-center-application-kit/commit/c8d0b8eca76a95bed0ddd4725a2b3f2b1013f6eb)]:
  - @commercetools-frontend/constants@27.15.0
  - @commercetools-frontend/application-config@27.15.0
  - @commercetools-frontend/browser-history@27.15.0
  - @commercetools-frontend/sentry@27.15.0

## 27.14.0

### Patch Changes

- Updated dependencies [[`787b02c`](https://github.com/commercetools/merchant-center-application-kit/commit/787b02c52a2d8850ead2f28c1d0ede241dec8e81)]:
  - @commercetools-frontend/constants@27.14.0
  - @commercetools-frontend/application-config@27.14.0
  - @commercetools-frontend/browser-history@27.14.0
  - @commercetools-frontend/sentry@27.14.0

## 27.13.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@27.13.0
  - @commercetools-frontend/browser-history@27.13.0
  - @commercetools-frontend/constants@27.13.0
  - @commercetools-frontend/sentry@27.13.0

## 27.12.0

### Patch Changes

- Updated dependencies [[`43ed645`](https://github.com/commercetools/merchant-center-application-kit/commit/43ed645d245a5479a55c49a48f5ddb759f1b54d1)]:
  - @commercetools-frontend/constants@27.12.0
  - @commercetools-frontend/sentry@27.12.0
  - @commercetools-frontend/application-config@27.12.0
  - @commercetools-frontend/browser-history@27.12.0

## 27.11.4

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@27.11.4
  - @commercetools-frontend/browser-history@27.11.4
  - @commercetools-frontend/constants@27.11.4
  - @commercetools-frontend/sentry@27.11.4

## 27.11.3

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@27.11.3
  - @commercetools-frontend/browser-history@27.11.3
  - @commercetools-frontend/constants@27.11.3
  - @commercetools-frontend/sentry@27.11.3

## 27.11.2

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@27.11.2
  - @commercetools-frontend/browser-history@27.11.2
  - @commercetools-frontend/constants@27.11.2
  - @commercetools-frontend/sentry@27.11.2

## 27.11.1

### Patch Changes

- Updated dependencies [[`0e20dd5`](https://github.com/commercetools/merchant-center-application-kit/commit/0e20dd5d1b9e1c839d5d4d3c331cf838f64507d7)]:
  - @commercetools-frontend/application-config@27.11.1
  - @commercetools-frontend/constants@27.11.1
  - @commercetools-frontend/browser-history@27.11.1
  - @commercetools-frontend/sentry@27.11.1

## 27.11.0

### Minor Changes

- [#4155](https://github.com/commercetools/merchant-center-application-kit/pull/4155) [`ee91114`](https://github.com/commercetools/merchant-center-application-kit/commit/ee911142849a4bf872c3f8924e145ddfc319588f) Thanks [@emmenko](https://github.com/emmenko)! - Add support for new menu item permissions `Administrator` and `AdministratorOfCurrentProject`.

- [#4156](https://github.com/commercetools/merchant-center-application-kit/pull/4156) [`4684a40`](https://github.com/commercetools/merchant-center-application-kit/commit/4684a406fb63d0a9693525d95a4ec3ad3b5a0f82) Thanks [@emmenko](https://github.com/emmenko)! - Support routing for new top-level route

### Patch Changes

- Updated dependencies [[`fc1906c`](https://github.com/commercetools/merchant-center-application-kit/commit/fc1906c9ef094eb2577d6fd1e47586b6c9bc1343), [`4684a40`](https://github.com/commercetools/merchant-center-application-kit/commit/4684a406fb63d0a9693525d95a4ec3ad3b5a0f82)]:
  - @commercetools-frontend/application-config@27.11.0
  - @commercetools-frontend/constants@27.11.0
  - @commercetools-frontend/browser-history@27.11.0
  - @commercetools-frontend/sentry@27.11.0

## 27.10.0

### Patch Changes

- Updated dependencies [[`d3a87b2`](https://github.com/commercetools/merchant-center-application-kit/commit/d3a87b26150754d03555ed9dec7d6f2a0e3f6011)]:
  - @commercetools-frontend/sentry@27.10.0
  - @commercetools-frontend/application-config@27.10.0
  - @commercetools-frontend/browser-history@27.10.0
  - @commercetools-frontend/constants@27.10.0

## 27.9.6

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@27.9.6
  - @commercetools-frontend/browser-history@27.9.6
  - @commercetools-frontend/constants@27.9.6
  - @commercetools-frontend/sentry@27.9.6

## 27.9.5

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@27.9.5
  - @commercetools-frontend/browser-history@27.9.5
  - @commercetools-frontend/constants@27.9.5
  - @commercetools-frontend/sentry@27.9.5

## 27.9.4

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@27.9.4
  - @commercetools-frontend/browser-history@27.9.4
  - @commercetools-frontend/constants@27.9.4
  - @commercetools-frontend/sentry@27.9.4

## 27.9.3

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@27.9.3
  - @commercetools-frontend/browser-history@27.9.3
  - @commercetools-frontend/constants@27.9.3
  - @commercetools-frontend/sentry@27.9.3

## 27.9.2

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@27.9.2
  - @commercetools-frontend/browser-history@27.9.2
  - @commercetools-frontend/constants@27.9.2
  - @commercetools-frontend/sentry@27.9.2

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

- Updated dependencies [[`959d69e`](https://github.com/commercetools/merchant-center-application-kit/commit/959d69e609263f5a6486c1060954ec5a379f0cb5), [`cf89841`](https://github.com/commercetools/merchant-center-application-kit/commit/cf898418eddf3dbde7275d44705cd751bdc87c37)]:
  - @commercetools-frontend/sentry@27.9.1
  - @commercetools-frontend/application-config@27.9.1
  - @commercetools-frontend/browser-history@27.9.1
  - @commercetools-frontend/constants@27.9.1

## 27.9.0

### Patch Changes

- Updated dependencies [[`1c22248`](https://github.com/commercetools/merchant-center-application-kit/commit/1c2224895cfbabf27670d0b5f4db8c5052705f28)]:
  - @commercetools-frontend/constants@27.9.0
  - @commercetools-frontend/application-config@27.9.0
  - @commercetools-frontend/browser-history@27.9.0
  - @commercetools-frontend/sentry@27.9.0

## 27.8.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@27.8.0
  - @commercetools-frontend/browser-history@27.8.0
  - @commercetools-frontend/constants@27.8.0
  - @commercetools-frontend/sentry@27.8.0

## 27.7.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@27.7.1
  - @commercetools-frontend/browser-history@27.7.1
  - @commercetools-frontend/constants@27.7.1
  - @commercetools-frontend/sentry@27.7.1

## 27.7.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@27.7.0
  - @commercetools-frontend/browser-history@27.7.0
  - @commercetools-frontend/constants@27.7.0
  - @commercetools-frontend/sentry@27.7.0

## 27.6.3

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@27.6.3
  - @commercetools-frontend/browser-history@27.6.3
  - @commercetools-frontend/constants@27.6.3
  - @commercetools-frontend/sentry@27.6.3

## 27.6.2

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@27.6.2
  - @commercetools-frontend/browser-history@27.6.2
  - @commercetools-frontend/constants@27.6.2
  - @commercetools-frontend/sentry@27.6.2

## 27.6.1

### Patch Changes

- [#4012](https://github.com/commercetools/merchant-center-application-kit/pull/4012) [`063cef2`](https://github.com/commercetools/merchant-center-application-kit/commit/063cef2df4098074d1180bca1721150386570b75) Thanks [@ByronDWall](https://github.com/ByronDWall)! - Upgrade `uuid` from 9.0.1 to 14.0.0 to address CVE-2026-41907 (High). Remove `@types/uuid` as uuid@14 ships its own type definitions.

- Updated dependencies []:
  - @commercetools-frontend/application-config@27.6.1
  - @commercetools-frontend/browser-history@27.6.1
  - @commercetools-frontend/constants@27.6.1
  - @commercetools-frontend/sentry@27.6.1

## 27.6.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@27.6.0
  - @commercetools-frontend/browser-history@27.6.0
  - @commercetools-frontend/constants@27.6.0
  - @commercetools-frontend/sentry@27.6.0

## 27.5.4

### Patch Changes

- [#4009](https://github.com/commercetools/merchant-center-application-kit/pull/4009) [`fae9486`](https://github.com/commercetools/merchant-center-application-kit/commit/fae9486539443d6d66a053290ff70dcf482c7254) Thanks [@ByronDWall](https://github.com/ByronDWall)! - Scope the `rollup` pnpm override to `rollup@^4` so it only affects Rollup 4.x consumers.

  The unscoped `"rollup": "^4.59.0"` override introduced in 27.5.3 forced `@preconstruct/cli`'s `rollup@^2` dependency to resolve to Rollup 4.x. Rollup 4 no longer emits `Object.defineProperty(exports, '__esModule', { value: true })` in CJS output by default, which broke `jest.spyOn` on namespace imports (`import * as X from 'module'`) in downstream consumers.

- Updated dependencies [[`fae9486`](https://github.com/commercetools/merchant-center-application-kit/commit/fae9486539443d6d66a053290ff70dcf482c7254)]:
  - @commercetools-frontend/application-config@27.5.4
  - @commercetools-frontend/browser-history@27.5.4
  - @commercetools-frontend/constants@27.5.4
  - @commercetools-frontend/sentry@27.5.4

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
  - @commercetools-frontend/browser-history@27.5.3
  - @commercetools-frontend/constants@27.5.3
  - @commercetools-frontend/sentry@27.5.3

## 27.5.2

### Patch Changes

- Updated dependencies [[`241d4b2`](https://github.com/commercetools/merchant-center-application-kit/commit/241d4b2ee47dcea78b436111b3dbc76213dcafca)]:
  - @commercetools-frontend/application-config@27.5.2
  - @commercetools-frontend/browser-history@27.5.2
  - @commercetools-frontend/constants@27.5.2
  - @commercetools-frontend/sentry@27.5.2

## 27.5.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@27.5.1
  - @commercetools-frontend/browser-history@27.5.1
  - @commercetools-frontend/constants@27.5.1
  - @commercetools-frontend/sentry@27.5.1

## 27.5.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@27.5.0
  - @commercetools-frontend/browser-history@27.5.0
  - @commercetools-frontend/constants@27.5.0
  - @commercetools-frontend/sentry@27.5.0

## 27.4.2

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@27.4.2
  - @commercetools-frontend/browser-history@27.4.2
  - @commercetools-frontend/constants@27.4.2
  - @commercetools-frontend/sentry@27.4.2

## 27.4.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@27.4.1
  - @commercetools-frontend/browser-history@27.4.1
  - @commercetools-frontend/constants@27.4.1
  - @commercetools-frontend/sentry@27.4.1

## 27.4.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@27.4.0
  - @commercetools-frontend/browser-history@27.4.0
  - @commercetools-frontend/constants@27.4.0
  - @commercetools-frontend/sentry@27.4.0

## 27.3.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@27.3.0
  - @commercetools-frontend/browser-history@27.3.0
  - @commercetools-frontend/constants@27.3.0
  - @commercetools-frontend/sentry@27.3.0

## 27.2.0

### Patch Changes

- Updated dependencies [[`f9e80c7`](https://github.com/commercetools/merchant-center-application-kit/commit/f9e80c720718697ab5b11745a19c23617c6fe6be)]:
  - @commercetools-frontend/constants@27.2.0
  - @commercetools-frontend/application-config@27.2.0
  - @commercetools-frontend/sentry@27.2.0
  - @commercetools-frontend/browser-history@27.2.0

## 27.1.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@27.1.0
  - @commercetools-frontend/browser-history@27.1.0
  - @commercetools-frontend/constants@27.1.0
  - @commercetools-frontend/sentry@27.1.0

## 27.0.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@27.0.0
  - @commercetools-frontend/browser-history@27.0.0
  - @commercetools-frontend/constants@27.0.0
  - @commercetools-frontend/sentry@27.0.0

## 26.1.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@26.1.0
  - @commercetools-frontend/browser-history@26.1.0
  - @commercetools-frontend/constants@26.1.0
  - @commercetools-frontend/sentry@26.1.0

## 26.0.2

### Patch Changes

- [#3944](https://github.com/commercetools/merchant-center-application-kit/pull/3944) [`f1f0129`](https://github.com/commercetools/merchant-center-application-kit/commit/f1f0129db29082c35990b8b10fe22997c48e7905) Thanks [@jaikumar-tj](https://github.com/jaikumar-tj)! - Expose `productCatalogModel` in application context

- Updated dependencies []:
  - @commercetools-frontend/application-config@26.0.2
  - @commercetools-frontend/browser-history@26.0.2
  - @commercetools-frontend/constants@26.0.2
  - @commercetools-frontend/sentry@26.0.2

## 26.0.1

### Patch Changes

- Updated dependencies [[`65cc17a`](https://github.com/commercetools/merchant-center-application-kit/commit/65cc17a46dab1e4375b7e5d8e5454ff0aee7d5ff)]:
  - @commercetools-frontend/application-config@26.0.1
  - @commercetools-frontend/browser-history@26.0.1
  - @commercetools-frontend/constants@26.0.1
  - @commercetools-frontend/sentry@26.0.1

## 26.0.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@26.0.0
  - @commercetools-frontend/browser-history@26.0.0
  - @commercetools-frontend/constants@26.0.0
  - @commercetools-frontend/sentry@26.0.0

## 25.2.0

### Patch Changes

- [#3923](https://github.com/commercetools/merchant-center-application-kit/pull/3923) [`3b47e62`](https://github.com/commercetools/merchant-center-application-kit/commit/3b47e62fc0d7f63ac9fbf05fba907e4ac5705f41) Thanks [@tylermorrisford](https://github.com/tylermorrisford)! - Adds overrides for two transient dependencies.

- [#3922](https://github.com/commercetools/merchant-center-application-kit/pull/3922) [`4d19484`](https://github.com/commercetools/merchant-center-application-kit/commit/4d19484452f0955c84ecd4d13f1949bdfbdeadbf) Thanks [@tylermorrisford](https://github.com/tylermorrisford)! - Adds override for transient dependency security issue.

- [#3924](https://github.com/commercetools/merchant-center-application-kit/pull/3924) [`a19546c`](https://github.com/commercetools/merchant-center-application-kit/commit/a19546c7d145da501b8e6d922664c2adaafad524) Thanks [@tylermorrisford](https://github.com/tylermorrisford)! - Adds override for tar package version.

- Updated dependencies [[`3b47e62`](https://github.com/commercetools/merchant-center-application-kit/commit/3b47e62fc0d7f63ac9fbf05fba907e4ac5705f41), [`4d19484`](https://github.com/commercetools/merchant-center-application-kit/commit/4d19484452f0955c84ecd4d13f1949bdfbdeadbf), [`08c578c`](https://github.com/commercetools/merchant-center-application-kit/commit/08c578c9e956392f5c4e1c0c3c6a7f6fee1806c0), [`a19546c`](https://github.com/commercetools/merchant-center-application-kit/commit/a19546c7d145da501b8e6d922664c2adaafad524), [`d817733`](https://github.com/commercetools/merchant-center-application-kit/commit/d8177335fb7d007e7bd798d9752becfb1cf3c055)]:
  - @commercetools-frontend/application-config@25.2.0
  - @commercetools-frontend/browser-history@25.2.0
  - @commercetools-frontend/constants@25.2.0
  - @commercetools-frontend/sentry@25.2.0

## 25.1.0

### Patch Changes

- Updated dependencies [[`086d7e3`](https://github.com/commercetools/merchant-center-application-kit/commit/086d7e3ef99d692b342950f557bf9e7e72392f4f)]:
  - @commercetools-frontend/constants@25.1.0
  - @commercetools-frontend/application-config@25.1.0
  - @commercetools-frontend/sentry@25.1.0
  - @commercetools-frontend/browser-history@25.1.0

## 25.0.0

### Major Changes

- [#3910](https://github.com/commercetools/merchant-center-application-kit/pull/3910) [`95dba14`](https://github.com/commercetools/merchant-center-application-kit/commit/95dba1403532fd8b871afab2d5bce13cf0707731) Thanks [@Sarah4VT](https://github.com/Sarah4VT)! - **Jest 30 upgrade** - [Upgrade guide](https://jestjs.io/docs/upgrading-to-jest30)

  - Removed `globals` configuration (NODE_ENV set automatically)
  - Removed `crypto.randomUUID` polyfill (JSDOM 26 native support)
  - Removed `uuid` dependency
  - Updated peer dependency to Jest 30.x
  - Breaking changes: deprecated matcher aliases removed, non-enumerable properties excluded from object matchers
  - JSDOM upgraded from v21 to v26 with improved spec compliance

### Patch Changes

- Updated dependencies [[`95dba14`](https://github.com/commercetools/merchant-center-application-kit/commit/95dba1403532fd8b871afab2d5bce13cf0707731), [`1a8c379`](https://github.com/commercetools/merchant-center-application-kit/commit/1a8c379b4d0b0e47edac272aa4bdf6871cb3146c)]:
  - @commercetools-frontend/constants@25.0.0
  - @commercetools-frontend/sentry@25.0.0
  - @commercetools-frontend/application-config@25.0.0
  - @commercetools-frontend/browser-history@25.0.0

## 24.13.0

### Minor Changes

- [#3889](https://github.com/commercetools/merchant-center-application-kit/pull/3889) [`3256ef6`](https://github.com/commercetools/merchant-center-application-kit/commit/3256ef6d32488fe311e26c19dfa7e66d15241841) Thanks [@kark](https://github.com/kark)! - Decommission menu visibilities evaluation in the navbar

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@24.13.0
  - @commercetools-frontend/browser-history@24.13.0
  - @commercetools-frontend/constants@24.13.0
  - @commercetools-frontend/sentry@24.13.0

## 24.12.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@24.12.0
  - @commercetools-frontend/browser-history@24.12.0
  - @commercetools-frontend/constants@24.12.0
  - @commercetools-frontend/sentry@24.12.0

## 24.11.0

### Minor Changes

- [#3871](https://github.com/commercetools/merchant-center-application-kit/pull/3871) [`9ca3b44`](https://github.com/commercetools/merchant-center-application-kit/commit/9ca3b44b82de969318fa5cf6d520bf08795047dd) Thanks [@mario-priceless](https://github.com/mario-priceless)! - read user language from storage

### Patch Changes

- Updated dependencies [[`9ca3b44`](https://github.com/commercetools/merchant-center-application-kit/commit/9ca3b44b82de969318fa5cf6d520bf08795047dd)]:
  - @commercetools-frontend/constants@24.11.0
  - @commercetools-frontend/application-config@24.11.0
  - @commercetools-frontend/sentry@24.11.0
  - @commercetools-frontend/browser-history@24.11.0

## 24.10.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@24.10.0
  - @commercetools-frontend/browser-history@24.10.0
  - @commercetools-frontend/constants@24.10.0
  - @commercetools-frontend/sentry@24.10.0

## 24.9.0

### Minor Changes

- [#3866](https://github.com/commercetools/merchant-center-application-kit/pull/3866) [`3c2049b`](https://github.com/commercetools/merchant-center-application-kit/commit/3c2049b83639d16a59e23fb91c03e9ae43c5a5d1) Thanks [@kark](https://github.com/kark)! - Add support for legacy login mode for local development of customizations.
  In order to opt in, in your `custom-application-config.mjs` or `custom-view-config.mjs` file set:

  ```js
  env: {
      development: {
          mcIdentityLoginModeOverride: 'legacy',
      }
  }
  ```

### Patch Changes

- Updated dependencies [[`3c2049b`](https://github.com/commercetools/merchant-center-application-kit/commit/3c2049b83639d16a59e23fb91c03e9ae43c5a5d1)]:
  - @commercetools-frontend/application-config@24.9.0
  - @commercetools-frontend/constants@24.9.0
  - @commercetools-frontend/sentry@24.9.0
  - @commercetools-frontend/browser-history@24.9.0

## 24.8.1

### Patch Changes

- Updated dependencies [[`bc7aafe`](https://github.com/commercetools/merchant-center-application-kit/commit/bc7aafe0215a6bcf18042eb0c6700271a2391eed)]:
  - @commercetools-frontend/application-config@24.8.1
  - @commercetools-frontend/browser-history@24.8.1
  - @commercetools-frontend/constants@24.8.1
  - @commercetools-frontend/sentry@24.8.1

## 24.8.0

### Minor Changes

- [#3851](https://github.com/commercetools/merchant-center-application-kit/pull/3851) [`ac4943c`](https://github.com/commercetools/merchant-center-application-kit/commit/ac4943cc0c5fb3c690f9d8a939a80c94391cd87c) Thanks [@ByronDWall](https://github.com/ByronDWall)! - Update UI Kit versions to `^20.2.3`. Update MSW to `1.3.5`.

### Patch Changes

- [#3639](https://github.com/commercetools/merchant-center-application-kit/pull/3639) [`f2d1596`](https://github.com/commercetools/merchant-center-application-kit/commit/f2d1596c3b8d88105b543e8c2a7c76062549f74a) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies to latest minor versions, see https://github.com/commercetools/merchant-center-application-kit/pull/3639 for details

- Updated dependencies [[`f2d1596`](https://github.com/commercetools/merchant-center-application-kit/commit/f2d1596c3b8d88105b543e8c2a7c76062549f74a)]:
  - @commercetools-frontend/application-config@24.8.0
  - @commercetools-frontend/sentry@24.8.0
  - @commercetools-frontend/browser-history@24.8.0
  - @commercetools-frontend/constants@24.8.0

## 24.7.2

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@24.7.2
  - @commercetools-frontend/browser-history@24.7.2
  - @commercetools-frontend/constants@24.7.2
  - @commercetools-frontend/sentry@24.7.2

## 24.7.1

### Patch Changes

- Updated dependencies [[`bc07e1c`](https://github.com/commercetools/merchant-center-application-kit/commit/bc07e1cd4eb389251f12f3d77a8030fac02dd96a)]:
  - @commercetools-frontend/application-config@24.7.1
  - @commercetools-frontend/browser-history@24.7.1
  - @commercetools-frontend/constants@24.7.1
  - @commercetools-frontend/sentry@24.7.1

## 24.7.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@24.7.0
  - @commercetools-frontend/browser-history@24.7.0
  - @commercetools-frontend/constants@24.7.0
  - @commercetools-frontend/sentry@24.7.0

## 24.6.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@24.6.0
  - @commercetools-frontend/browser-history@24.6.0
  - @commercetools-frontend/constants@24.6.0
  - @commercetools-frontend/sentry@24.6.0

## 24.5.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@24.5.0
  - @commercetools-frontend/browser-history@24.5.0
  - @commercetools-frontend/constants@24.5.0
  - @commercetools-frontend/sentry@24.5.0

## 24.4.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@24.4.0
  - @commercetools-frontend/browser-history@24.4.0
  - @commercetools-frontend/constants@24.4.0
  - @commercetools-frontend/sentry@24.4.0

## 24.3.0

### Minor Changes

- [#3810](https://github.com/commercetools/merchant-center-application-kit/pull/3810) [`81e9331`](https://github.com/commercetools/merchant-center-application-kit/commit/81e93311e89d898d881ceb82726d850faae931e9) Thanks [@mustafaasif2](https://github.com/mustafaasif2)! - Implement `useCustomViewParentDataRefresher` hook to enable flexible and extensible data refresh for host applications when Custom Views close.

### Patch Changes

- Updated dependencies [[`81e9331`](https://github.com/commercetools/merchant-center-application-kit/commit/81e93311e89d898d881ceb82726d850faae931e9), [`77f85fc`](https://github.com/commercetools/merchant-center-application-kit/commit/77f85fced3ef6f7c95d505fa84f98d3f10a41b0e)]:
  - @commercetools-frontend/constants@24.3.0
  - @commercetools-frontend/application-config@24.3.0
  - @commercetools-frontend/sentry@24.3.0
  - @commercetools-frontend/browser-history@24.3.0

## 24.2.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@24.2.1
  - @commercetools-frontend/browser-history@24.2.1
  - @commercetools-frontend/constants@24.2.1
  - @commercetools-frontend/sentry@24.2.1

## 24.2.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@24.2.0
  - @commercetools-frontend/browser-history@24.2.0
  - @commercetools-frontend/constants@24.2.0
  - @commercetools-frontend/sentry@24.2.0

## 24.1.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@24.1.0
  - @commercetools-frontend/browser-history@24.1.0
  - @commercetools-frontend/constants@24.1.0
  - @commercetools-frontend/sentry@24.1.0

## 24.0.0

### Major Changes

- [#3687](https://github.com/commercetools/merchant-center-application-kit/pull/3687) [`552de5e`](https://github.com/commercetools/merchant-center-application-kit/commit/552de5e6d40bd9d7f1b5d51ea4892ad1a2a448ae) Thanks [@kark](https://github.com/kark)! - Upgrade UI Kit to React 19.

  From this version onwards, this is the minimum version an application using this library should be depending on.

### Patch Changes

- Updated dependencies [[`552de5e`](https://github.com/commercetools/merchant-center-application-kit/commit/552de5e6d40bd9d7f1b5d51ea4892ad1a2a448ae)]:
  - @commercetools-frontend/application-config@24.0.0
  - @commercetools-frontend/sentry@24.0.0
  - @commercetools-frontend/browser-history@24.0.0
  - @commercetools-frontend/constants@24.0.0

## 23.4.0

### Minor Changes

- [#3775](https://github.com/commercetools/merchant-center-application-kit/pull/3775) [`57ba68c`](https://github.com/commercetools/merchant-center-application-kit/commit/57ba68c0f7a63b40f11ad41023d1fc207072a1f4) Thanks [@CarlosCortizasCT](https://github.com/CarlosCortizasCT)! - We're updating the way the Apollo error link reports unhandled GraphQL errors to Sentry.
  In a previous version we configured it so every unhandled error would be reported but now we're changing that implementation so no errors will be reported unless the query includes the (_boolean_) `enableSentryErrorReporting` parameter in the query context.
  Example:

  ```ts
  const { loading, data, error } = useMcQuery<
    TFetchLoggedInUserQuery,
    TFetchLoggedInUserQueryVariables
  >(LoggedInUserQuery, {
    context: {
      target: GRAPHQL_TARGETS.MERCHANT_CENTER_BACKEND,
      enableSentryErrorReporting: true,
    },
  });
  ```

  This allows for a more granular control of the errors reported to Sentry which is more close to what we had before with the usage of the (now deprecated) `onError` callback of the `useQuery` hook.

- [#3768](https://github.com/commercetools/merchant-center-application-kit/pull/3768) [`7991432`](https://github.com/commercetools/merchant-center-application-kit/commit/79914322945d3af16d48bffcd65f3d68ef6d5686) Thanks [@CarlosCortizasCT](https://github.com/CarlosCortizasCT)! - Update the Apollo client `error` link to report unhandled errors to Sentry.
  The error is only sent to Sentry if it is enabled for the application the the `ApplicationShell` component is used for.

### Patch Changes

- Updated dependencies [[`96c7db1`](https://github.com/commercetools/merchant-center-application-kit/commit/96c7db1c8bf57adc1042efc7aacc696dfb102d0d)]:
  - @commercetools-frontend/constants@23.4.0
  - @commercetools-frontend/application-config@23.4.0
  - @commercetools-frontend/sentry@23.4.0
  - @commercetools-frontend/browser-history@23.4.0

## 23.3.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@23.3.0
  - @commercetools-frontend/browser-history@23.3.0
  - @commercetools-frontend/constants@23.3.0
  - @commercetools-frontend/sentry@23.3.0

## 23.2.3

### Patch Changes

- Updated dependencies [[`b6ea280`](https://github.com/commercetools/merchant-center-application-kit/commit/b6ea2802d38f2cc0c83b44c98f010d4c00fc3d83)]:
  - @commercetools-frontend/sentry@23.2.3
  - @commercetools-frontend/application-config@23.2.3
  - @commercetools-frontend/browser-history@23.2.3
  - @commercetools-frontend/constants@23.2.3

## 23.2.2

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@23.2.2
  - @commercetools-frontend/browser-history@23.2.2
  - @commercetools-frontend/constants@23.2.2
  - @commercetools-frontend/sentry@23.2.2

## 23.2.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@23.2.1
  - @commercetools-frontend/browser-history@23.2.1
  - @commercetools-frontend/constants@23.2.1
  - @commercetools-frontend/sentry@23.2.1

## 23.2.0

### Patch Changes

- Updated dependencies [[`ff395bd`](https://github.com/commercetools/merchant-center-application-kit/commit/ff395bd74fea80a4216469190f341705d4166ddc), [`55bf796`](https://github.com/commercetools/merchant-center-application-kit/commit/55bf7965c817f43f3536cb87724d5600fda3fccf)]:
  - @commercetools-frontend/sentry@23.2.0
  - @commercetools-frontend/application-config@23.2.0
  - @commercetools-frontend/browser-history@23.2.0
  - @commercetools-frontend/constants@23.2.0

## 23.1.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@23.1.0
  - @commercetools-frontend/browser-history@23.1.0
  - @commercetools-frontend/constants@23.1.0
  - @commercetools-frontend/sentry@23.1.0

## 23.0.0

### Major Changes

- [#3530](https://github.com/commercetools/merchant-center-application-kit/pull/3530) [`18ace8a`](https://github.com/commercetools/merchant-center-application-kit/commit/18ace8a93b90efe4c47ac18c6cc9b424372f6d65) Thanks [@emmenko](https://github.com/emmenko)! - Drop support for Node.js `v16`, which reached EOL. The minimal required version is `v18` but we recommend to use `v20` or `v22` if possible, as `v18` will also reach EOL mid of 2025.

- [#3530](https://github.com/commercetools/merchant-center-application-kit/pull/3530) [`18ace8a`](https://github.com/commercetools/merchant-center-application-kit/commit/18ace8a93b90efe4c47ac18c6cc9b424372f6d65) Thanks [@emmenko](https://github.com/emmenko)! - Migrate to Vite `v6`. If you have Vite enabled via `ENABLE_EXPERIMENTAL_VITE_BUNDLER` and you are using `vite` as a dependency, make sure you upgrade to `v6` (see [Migration from v4](https://v5.vite.dev/guide/migration.html) and [Migration from v5](https://vite.dev/guide/migration.html)).

### Patch Changes

- Updated dependencies [[`18ace8a`](https://github.com/commercetools/merchant-center-application-kit/commit/18ace8a93b90efe4c47ac18c6cc9b424372f6d65), [`18ace8a`](https://github.com/commercetools/merchant-center-application-kit/commit/18ace8a93b90efe4c47ac18c6cc9b424372f6d65)]:
  - @commercetools-frontend/application-config@23.0.0
  - @commercetools-frontend/browser-history@23.0.0
  - @commercetools-frontend/constants@23.0.0
  - @commercetools-frontend/sentry@23.0.0

## 22.42.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@22.42.1
  - @commercetools-frontend/browser-history@22.42.1
  - @commercetools-frontend/constants@22.42.1
  - @commercetools-frontend/sentry@22.42.1

## 22.42.0

### Minor Changes

- [#3722](https://github.com/commercetools/merchant-center-application-kit/pull/3722) [`f4607a3`](https://github.com/commercetools/merchant-center-application-kit/commit/f4607a38465855904d59f4ef5c03796b78c3a669) Thanks [@emmenko](https://github.com/emmenko)! - Packages are built using the `bundler` option for TypeScript's `moduleResolution`.
  This is the recommended option for libraries to have more optimized bundles and have better compatibility.

  This also helps solving a compatibility issue with Emotion's version `11.14.0`.

### Patch Changes

- Updated dependencies [[`f4607a3`](https://github.com/commercetools/merchant-center-application-kit/commit/f4607a38465855904d59f4ef5c03796b78c3a669)]:
  - @commercetools-frontend/application-config@22.42.0
  - @commercetools-frontend/sentry@22.42.0
  - @commercetools-frontend/browser-history@22.42.0
  - @commercetools-frontend/constants@22.42.0

## 22.41.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@22.41.0
  - @commercetools-frontend/browser-history@22.41.0
  - @commercetools-frontend/constants@22.41.0
  - @commercetools-frontend/sentry@22.41.0

## 22.40.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@22.40.0
  - @commercetools-frontend/browser-history@22.40.0
  - @commercetools-frontend/constants@22.40.0
  - @commercetools-frontend/sentry@22.40.0

## 22.39.1

### Patch Changes

- [#3709](https://github.com/commercetools/merchant-center-application-kit/pull/3709) [`c8ee91a`](https://github.com/commercetools/merchant-center-application-kit/commit/c8ee91a31600a76455912479cad6d448984fd7f3) Thanks [@CarlosCortizasCT](https://github.com/CarlosCortizasCT)! - Remove the operation name query parameter we had introduced in the `/graphql` endpoint as it was forcing consumers to update part of their codebases.

  As an alternative we recommend using any browser extension that provides customized information for GraphQL requests ([here](https://chromewebstore.google.com/detail/graphql-network-inspector/ndlbedplllcgconngcnfmkadhokfaaln)'s an example for Chromium based browsers).

- Updated dependencies []:
  - @commercetools-frontend/application-config@22.39.1
  - @commercetools-frontend/browser-history@22.39.1
  - @commercetools-frontend/constants@22.39.1
  - @commercetools-frontend/sentry@22.39.1

## 22.39.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@22.39.0
  - @commercetools-frontend/browser-history@22.39.0
  - @commercetools-frontend/constants@22.39.0
  - @commercetools-frontend/sentry@22.39.0

## 22.38.3

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@22.38.3
  - @commercetools-frontend/browser-history@22.38.3
  - @commercetools-frontend/constants@22.38.3
  - @commercetools-frontend/sentry@22.38.3

## 22.38.2

### Patch Changes

- Updated dependencies [[`f158094`](https://github.com/commercetools/merchant-center-application-kit/commit/f15809419de1cc278484ab07b542eacd99dbf499)]:
  - @commercetools-frontend/constants@22.38.2
  - @commercetools-frontend/application-config@22.38.2
  - @commercetools-frontend/sentry@22.38.2
  - @commercetools-frontend/browser-history@22.38.2

## 22.38.1

### Patch Changes

- [#3690](https://github.com/commercetools/merchant-center-application-kit/pull/3690) [`2fec608`](https://github.com/commercetools/merchant-center-application-kit/commit/2fec608c3f47de05c83eb7806f89246b6bdc5ae7) Thanks [@emmenko](https://github.com/emmenko)! - Evaluate `window.app` lazily. This is useful when the package is not being used within the Merchant Center context.

- Updated dependencies []:
  - @commercetools-frontend/application-config@22.38.1
  - @commercetools-frontend/browser-history@22.38.1
  - @commercetools-frontend/constants@22.38.1
  - @commercetools-frontend/sentry@22.38.1

## 22.38.0

### Patch Changes

- [#3679](https://github.com/commercetools/merchant-center-application-kit/pull/3679) [`3bcdba5`](https://github.com/commercetools/merchant-center-application-kit/commit/3bcdba5452b8b7b7940b3e8570dbfd6837e4788b) Thanks [@emmenko](https://github.com/emmenko)! - Append the GraphQL operation name as a query parameter to the `/graphql` endpoint. This is useful for debugging purposes, for example when inspecting the network tab.

- [#3671](https://github.com/commercetools/merchant-center-application-kit/pull/3671) [`a435e7f`](https://github.com/commercetools/merchant-center-application-kit/commit/a435e7fda60f05557b740b27f8c14d3c5ce1060e) Thanks [@renovate](https://github.com/apps/renovate)! - Update UI Kit dependencies to v19.20.1

- Updated dependencies [[`455cccf`](https://github.com/commercetools/merchant-center-application-kit/commit/455cccfdbac803fd7f821c6127635c1b2e593f27), [`9fde2af`](https://github.com/commercetools/merchant-center-application-kit/commit/9fde2afe40616d728cef32d34d39f682a1bf4e31), [`a435e7f`](https://github.com/commercetools/merchant-center-application-kit/commit/a435e7fda60f05557b740b27f8c14d3c5ce1060e), [`9fde2af`](https://github.com/commercetools/merchant-center-application-kit/commit/9fde2afe40616d728cef32d34d39f682a1bf4e31)]:
  - @commercetools-frontend/application-config@22.38.0
  - @commercetools-frontend/constants@22.38.0
  - @commercetools-frontend/sentry@22.38.0
  - @commercetools-frontend/browser-history@22.38.0

## 22.37.0

### Patch Changes

- Updated dependencies [[`5583f0c`](https://github.com/commercetools/merchant-center-application-kit/commit/5583f0cbd9b09e7382a81c57df33dac80420cceb)]:
  - @commercetools-frontend/application-config@22.37.0
  - @commercetools-frontend/browser-history@22.37.0
  - @commercetools-frontend/constants@22.37.0
  - @commercetools-frontend/sentry@22.37.0

## 22.36.0

### Patch Changes

- Updated dependencies [[`57ef01b`](https://github.com/commercetools/merchant-center-application-kit/commit/57ef01b81e27f1ae5e5a1f2c18ed27f1eb9cb1be), [`1f67b19`](https://github.com/commercetools/merchant-center-application-kit/commit/1f67b1976ff0cb36409a4303523bae95c35e850f)]:
  - @commercetools-frontend/application-config@22.36.0
  - @commercetools-frontend/browser-history@22.36.0
  - @commercetools-frontend/constants@22.36.0
  - @commercetools-frontend/sentry@22.36.0

## 22.35.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@22.35.1
  - @commercetools-frontend/browser-history@22.35.1
  - @commercetools-frontend/constants@22.35.1
  - @commercetools-frontend/sentry@22.35.1

## 22.35.0

### Patch Changes

- Updated dependencies [[`292719b`](https://github.com/commercetools/merchant-center-application-kit/commit/292719bcad34c04a5a242af48c0db5d533d0bca9), [`be08ecc`](https://github.com/commercetools/merchant-center-application-kit/commit/be08ecc1607ef0a2eecb5d8272fc634d2c297a21), [`8e5b0cf`](https://github.com/commercetools/merchant-center-application-kit/commit/8e5b0cf6584b9205df39977745f29db0fdb13c44)]:
  - @commercetools-frontend/sentry@22.35.0
  - @commercetools-frontend/constants@22.35.0
  - @commercetools-frontend/application-config@22.35.0
  - @commercetools-frontend/browser-history@22.35.0

## 22.34.0

### Patch Changes

- Updated dependencies [[`e27a447`](https://github.com/commercetools/merchant-center-application-kit/commit/e27a447ba610aa54290224e9a504d47a34149ea0), [`545f22d`](https://github.com/commercetools/merchant-center-application-kit/commit/545f22de90be07244bbab73112e2a74662e9d231)]:
  - @commercetools-frontend/constants@22.34.0
  - @commercetools-frontend/sentry@22.34.0
  - @commercetools-frontend/application-config@22.34.0
  - @commercetools-frontend/browser-history@22.34.0

## 22.33.0

### Patch Changes

- Updated dependencies [[`c699f1b`](https://github.com/commercetools/merchant-center-application-kit/commit/c699f1bd797f52764944e18dc5e138f22f25a79b)]:
  - @commercetools-frontend/application-config@22.33.0
  - @commercetools-frontend/browser-history@22.33.0
  - @commercetools-frontend/constants@22.33.0
  - @commercetools-frontend/sentry@22.33.0

## 22.32.2

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@22.32.2
  - @commercetools-frontend/browser-history@22.32.2
  - @commercetools-frontend/constants@22.32.2
  - @commercetools-frontend/sentry@22.32.2

## 22.32.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@22.32.1
  - @commercetools-frontend/browser-history@22.32.1
  - @commercetools-frontend/constants@22.32.1
  - @commercetools-frontend/sentry@22.32.1

## 22.32.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@22.32.0
  - @commercetools-frontend/browser-history@22.32.0
  - @commercetools-frontend/constants@22.32.0
  - @commercetools-frontend/sentry@22.32.0

## 22.31.0

### Patch Changes

- Updated dependencies [[`2fe2e11`](https://github.com/commercetools/merchant-center-application-kit/commit/2fe2e119982c7fa347f70ac8e203eb1f1e1743b7), [`d4a26cd`](https://github.com/commercetools/merchant-center-application-kit/commit/d4a26cd4daba200567486a81b580749a17d648f5)]:
  - @commercetools-frontend/application-config@22.31.0
  - @commercetools-frontend/constants@22.31.0
  - @commercetools-frontend/sentry@22.31.0
  - @commercetools-frontend/browser-history@22.31.0

## 22.30.3

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@22.30.3
  - @commercetools-frontend/browser-history@22.30.3
  - @commercetools-frontend/constants@22.30.3
  - @commercetools-frontend/sentry@22.30.3

## 22.30.2

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@22.30.2
  - @commercetools-frontend/browser-history@22.30.2
  - @commercetools-frontend/constants@22.30.2
  - @commercetools-frontend/sentry@22.30.2

## 22.30.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@22.30.1
  - @commercetools-frontend/browser-history@22.30.1
  - @commercetools-frontend/constants@22.30.1
  - @commercetools-frontend/sentry@22.30.1

## 22.30.0

### Patch Changes

- [#3571](https://github.com/commercetools/merchant-center-application-kit/pull/3571) [`a3a8e85`](https://github.com/commercetools/merchant-center-application-kit/commit/a3a8e85a4200e0495285cbf8befe9c407760d11b) Thanks [@ahmehri](https://github.com/ahmehri)! - Expose field `isProductionProject` to `ApplicationContext`.

- Updated dependencies []:
  - @commercetools-frontend/application-config@22.30.0
  - @commercetools-frontend/browser-history@22.30.0
  - @commercetools-frontend/constants@22.30.0
  - @commercetools-frontend/sentry@22.30.0

## 22.29.0

### Patch Changes

- [#3539](https://github.com/commercetools/merchant-center-application-kit/pull/3539) [`4bd0fb6`](https://github.com/commercetools/merchant-center-application-kit/commit/4bd0fb65319fde21dafdfee36b7e6c7b7c9a5a52) Thanks [@renovate](https://github.com/apps/renovate)! - Update all dependencies

- Updated dependencies [[`4bd0fb6`](https://github.com/commercetools/merchant-center-application-kit/commit/4bd0fb65319fde21dafdfee36b7e6c7b7c9a5a52), [`5363548`](https://github.com/commercetools/merchant-center-application-kit/commit/53635480ff4aef9dbc3960970d8d6bc0ba3991ef)]:
  - @commercetools-frontend/application-config@22.29.0
  - @commercetools-frontend/sentry@22.29.0
  - @commercetools-frontend/browser-history@22.29.0
  - @commercetools-frontend/constants@22.29.0

## 22.28.0

### Patch Changes

- Updated dependencies [[`146cf67`](https://github.com/commercetools/merchant-center-application-kit/commit/146cf672eb15a7b4d858c54d6a01f92d0437a86f)]:
  - @commercetools-frontend/sentry@22.28.0
  - @commercetools-frontend/application-config@22.28.0
  - @commercetools-frontend/browser-history@22.28.0
  - @commercetools-frontend/constants@22.28.0

## 22.27.0

### Patch Changes

- [#3468](https://github.com/commercetools/merchant-center-application-kit/pull/3468) [`4ab4bf6`](https://github.com/commercetools/merchant-center-application-kit/commit/4ab4bf6035d3c8b419fd439ca445c8f971ea2fc9) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

- [#3523](https://github.com/commercetools/merchant-center-application-kit/pull/3523) [`7e48e90`](https://github.com/commercetools/merchant-center-application-kit/commit/7e48e9081dfc792740604b4d22b420919d717b89) Thanks [@obulaworld](https://github.com/obulaworld)! - Add `isUserAdminOfCurrentProject` to project query, map value to project context.

- Updated dependencies [[`4ab4bf6`](https://github.com/commercetools/merchant-center-application-kit/commit/4ab4bf6035d3c8b419fd439ca445c8f971ea2fc9), [`4f00d48`](https://github.com/commercetools/merchant-center-application-kit/commit/4f00d488be6da8689d8cb50ce060250749130013)]:
  - @commercetools-frontend/application-config@22.27.0
  - @commercetools-frontend/sentry@22.27.0
  - @commercetools-frontend/constants@22.27.0
  - @commercetools-frontend/browser-history@22.27.0

## 22.26.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@22.26.0
  - @commercetools-frontend/browser-history@22.26.0
  - @commercetools-frontend/constants@22.26.0
  - @commercetools-frontend/sentry@22.26.0

## 22.25.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@22.25.1
  - @commercetools-frontend/browser-history@22.25.1
  - @commercetools-frontend/constants@22.25.1
  - @commercetools-frontend/sentry@22.25.1

## 22.25.0

### Patch Changes

- Updated dependencies [[`b5e797f`](https://github.com/commercetools/merchant-center-application-kit/commit/b5e797f4c8a3552b911a16759ee8dd77416cefb2), [`b55d4e6`](https://github.com/commercetools/merchant-center-application-kit/commit/b55d4e606a07e5f5ac1522126b77213c67297a0c)]:
  - @commercetools-frontend/constants@22.25.0
  - @commercetools-frontend/application-config@22.25.0
  - @commercetools-frontend/sentry@22.25.0
  - @commercetools-frontend/browser-history@22.25.0

## 22.24.0

### Patch Changes

- [#3491](https://github.com/commercetools/merchant-center-application-kit/pull/3491) [`c2bba1d`](https://github.com/commercetools/merchant-center-application-kit/commit/c2bba1d065b6fd7882e6feb9162d91538962d85d) Thanks [@emmenko](https://github.com/emmenko)! - Adjust links to new docs

- Updated dependencies [[`2431917`](https://github.com/commercetools/merchant-center-application-kit/commit/2431917db9ee4297e58717924779855f556e38cb), [`c2bba1d`](https://github.com/commercetools/merchant-center-application-kit/commit/c2bba1d065b6fd7882e6feb9162d91538962d85d)]:
  - @commercetools-frontend/constants@22.24.0
  - @commercetools-frontend/application-config@22.24.0
  - @commercetools-frontend/browser-history@22.24.0
  - @commercetools-frontend/sentry@22.24.0

## 22.23.3

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@22.23.3
  - @commercetools-frontend/browser-history@22.23.3
  - @commercetools-frontend/constants@22.23.3
  - @commercetools-frontend/sentry@22.23.3

## 22.23.2

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@22.23.2
  - @commercetools-frontend/browser-history@22.23.2
  - @commercetools-frontend/constants@22.23.2
  - @commercetools-frontend/sentry@22.23.2

## 22.23.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@22.23.1
  - @commercetools-frontend/browser-history@22.23.1
  - @commercetools-frontend/constants@22.23.1
  - @commercetools-frontend/sentry@22.23.1

## 22.23.0

### Patch Changes

- [#3435](https://github.com/commercetools/merchant-center-application-kit/pull/3435) [`e7299e2`](https://github.com/commercetools/merchant-center-application-kit/commit/e7299e265ceb8579ed4901adddcb2fde791c62db) Thanks [@renovate](https://github.com/apps/renovate)! - Update all dependencies

- Updated dependencies [[`e7299e2`](https://github.com/commercetools/merchant-center-application-kit/commit/e7299e265ceb8579ed4901adddcb2fde791c62db), [`5fa5dd6`](https://github.com/commercetools/merchant-center-application-kit/commit/5fa5dd6d29f0974a97718f86259f6e717d5fdb5e), [`aa60c8e`](https://github.com/commercetools/merchant-center-application-kit/commit/aa60c8ed4d7e873485b6c7be80cc93ed988cca07)]:
  - @commercetools-frontend/application-config@22.23.0
  - @commercetools-frontend/sentry@22.23.0
  - @commercetools-frontend/constants@22.23.0
  - @commercetools-frontend/browser-history@22.23.0

## 22.22.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@22.22.0
  - @commercetools-frontend/browser-history@22.22.0
  - @commercetools-frontend/constants@22.22.0
  - @commercetools-frontend/sentry@22.22.0

## 22.21.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@22.21.0
  - @commercetools-frontend/browser-history@22.21.0
  - @commercetools-frontend/constants@22.21.0
  - @commercetools-frontend/sentry@22.21.0

## 22.20.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@22.20.0
  - @commercetools-frontend/browser-history@22.20.0
  - @commercetools-frontend/constants@22.20.0
  - @commercetools-frontend/sentry@22.20.0

## 22.19.0

### Patch Changes

- Updated dependencies [[`dc2b492db`](https://github.com/commercetools/merchant-center-application-kit/commit/dc2b492db5e727d263017679a6fb4c5c61c1c01f), [`325224ea5`](https://github.com/commercetools/merchant-center-application-kit/commit/325224ea5de9517065cf1c6f70cfef8e28b6eb51)]:
  - @commercetools-frontend/constants@22.19.0
  - @commercetools-frontend/application-config@22.19.0
  - @commercetools-frontend/sentry@22.19.0
  - @commercetools-frontend/browser-history@22.19.0

## 22.18.0

### Patch Changes

- [#3403](https://github.com/commercetools/merchant-center-application-kit/pull/3403) [`d575e8402`](https://github.com/commercetools/merchant-center-application-kit/commit/d575e8402d480b6efa513db4cb856aee9e0a1fa2) Thanks [@chloe0592](https://github.com/chloe0592)! - New UI of the App Bar selectors.

- Updated dependencies []:
  - @commercetools-frontend/application-config@22.18.0
  - @commercetools-frontend/browser-history@22.18.0
  - @commercetools-frontend/constants@22.18.0
  - @commercetools-frontend/sentry@22.18.0

## 22.17.2

### Patch Changes

- [#3404](https://github.com/commercetools/merchant-center-application-kit/pull/3404) [`f69913f8b`](https://github.com/commercetools/merchant-center-application-kit/commit/f69913f8ba98e5c0e09bd5cf06e3afb788752404) Thanks [@emmenko](https://github.com/emmenko)! - Compatibility with SSR when evaluating `window`.

- Updated dependencies []:
  - @commercetools-frontend/application-config@22.17.2
  - @commercetools-frontend/browser-history@22.17.2
  - @commercetools-frontend/constants@22.17.2
  - @commercetools-frontend/sentry@22.17.2

## 22.17.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@22.17.1
  - @commercetools-frontend/browser-history@22.17.1
  - @commercetools-frontend/constants@22.17.1
  - @commercetools-frontend/sentry@22.17.1

## 22.17.0

### Minor Changes

- [#3379](https://github.com/commercetools/merchant-center-application-kit/pull/3379) [`d2e3a2236`](https://github.com/commercetools/merchant-center-application-kit/commit/d2e3a22361140ee77b4aa7f624d7b2b71de35bab) Thanks [@tylermorrisford](https://github.com/tylermorrisford)! - Update all logos in `assets/logos/`, all logos in `assets/images/` and embedded logo in `application.html`.

### Patch Changes

- Updated dependencies [[`047e44e01`](https://github.com/commercetools/merchant-center-application-kit/commit/047e44e0119032707f6a1feac8846f58d4d44f28), [`d2e3a2236`](https://github.com/commercetools/merchant-center-application-kit/commit/d2e3a22361140ee77b4aa7f624d7b2b71de35bab)]:
  - @commercetools-frontend/application-config@22.17.0
  - @commercetools-frontend/browser-history@22.17.0
  - @commercetools-frontend/constants@22.17.0
  - @commercetools-frontend/sentry@22.17.0

## 22.16.0

### Minor Changes

- [#3376](https://github.com/commercetools/merchant-center-application-kit/pull/3376) [`4e6a89b40`](https://github.com/commercetools/merchant-center-application-kit/commit/4e6a89b40e697562abb1e15e904d400fc84930c7) Thanks [@jaikumar-tj](https://github.com/jaikumar-tj)! - Add cloud environment property for launch darkly

### Patch Changes

- [#3372](https://github.com/commercetools/merchant-center-application-kit/pull/3372) [`d7bff45b9`](https://github.com/commercetools/merchant-center-application-kit/commit/d7bff45b9ba10530139eb4ea52a7dbb8dddc86e7) Thanks [@chloe0592](https://github.com/chloe0592)! - Add `isProductionProject` to project query.

- Updated dependencies []:
  - @commercetools-frontend/application-config@22.16.0
  - @commercetools-frontend/browser-history@22.16.0
  - @commercetools-frontend/constants@22.16.0
  - @commercetools-frontend/sentry@22.16.0

## 22.15.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@22.15.1
  - @commercetools-frontend/browser-history@22.15.1
  - @commercetools-frontend/constants@22.15.1
  - @commercetools-frontend/sentry@22.15.1

## 22.15.0

### Patch Changes

- [#3365](https://github.com/commercetools/merchant-center-application-kit/pull/3365) [`996be773d`](https://github.com/commercetools/merchant-center-application-kit/commit/996be773de148122402f8b1ced36ec8ab10025ef) Thanks [@emmenko](https://github.com/emmenko)! - Fix login flow for local development to safely run the side effects when using React strict mode

- Updated dependencies [[`48f11f9dd`](https://github.com/commercetools/merchant-center-application-kit/commit/48f11f9dd17e977c628206506d2f6af0cee1c269), [`72ae1d305`](https://github.com/commercetools/merchant-center-application-kit/commit/72ae1d305ca209d23552d0062f96324e19e40679), [`30ecac441`](https://github.com/commercetools/merchant-center-application-kit/commit/30ecac4410a8ed2ba5393fa57054653111284e4e), [`72ae1d305`](https://github.com/commercetools/merchant-center-application-kit/commit/72ae1d305ca209d23552d0062f96324e19e40679)]:
  - @commercetools-frontend/constants@22.15.0
  - @commercetools-frontend/application-config@22.15.0
  - @commercetools-frontend/sentry@22.15.0
  - @commercetools-frontend/browser-history@22.15.0

## 22.14.3

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@22.14.3
  - @commercetools-frontend/browser-history@22.14.3
  - @commercetools-frontend/constants@22.14.3
  - @commercetools-frontend/sentry@22.14.3

## 22.14.2

### Patch Changes

- Updated dependencies [[`483fae792`](https://github.com/commercetools/merchant-center-application-kit/commit/483fae792f1e85a20ba7959fe937d4e9faa30efd)]:
  - @commercetools-frontend/constants@22.14.2
  - @commercetools-frontend/application-config@22.14.2
  - @commercetools-frontend/sentry@22.14.2
  - @commercetools-frontend/browser-history@22.14.2

## 22.14.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@22.14.1
  - @commercetools-frontend/browser-history@22.14.1
  - @commercetools-frontend/constants@22.14.1
  - @commercetools-frontend/sentry@22.14.1

## 22.14.0

### Minor Changes

- [#3299](https://github.com/commercetools/merchant-center-application-kit/pull/3299) [`66ee37b2a`](https://github.com/commercetools/merchant-center-application-kit/commit/66ee37b2ab19a832e8ff90c4adfa0f7b07fea70d) Thanks [@kark](https://github.com/kark)! - Integrate menu groups for improved navigation in the navbar

### Patch Changes

- [#3299](https://github.com/commercetools/merchant-center-application-kit/pull/3299) [`66ee37b2a`](https://github.com/commercetools/merchant-center-application-kit/commit/66ee37b2ab19a832e8ff90c4adfa0f7b07fea70d) Thanks [@kark](https://github.com/kark)! - Update `@commercetools-test-data/*` packages to version 6.6.0

- Updated dependencies []:
  - @commercetools-frontend/application-config@22.14.0
  - @commercetools-frontend/browser-history@22.14.0
  - @commercetools-frontend/constants@22.14.0
  - @commercetools-frontend/sentry@22.14.0

## 22.13.2

### Patch Changes

- [#3322](https://github.com/commercetools/merchant-center-application-kit/pull/3322) [`13aa6ae2f`](https://github.com/commercetools/merchant-center-application-kit/commit/13aa6ae2fc7c007d5b603d48a030597a4e323923) Thanks [@CarlosCortizasCT](https://github.com/CarlosCortizasCT)! - Updated `@emotion/react` dependency

- Updated dependencies [[`13aa6ae2f`](https://github.com/commercetools/merchant-center-application-kit/commit/13aa6ae2fc7c007d5b603d48a030597a4e323923)]:
  - @commercetools-frontend/sentry@22.13.2
  - @commercetools-frontend/application-config@22.13.2
  - @commercetools-frontend/browser-history@22.13.2
  - @commercetools-frontend/constants@22.13.2

## 22.13.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@22.13.1
  - @commercetools-frontend/browser-history@22.13.1
  - @commercetools-frontend/constants@22.13.1
  - @commercetools-frontend/sentry@22.13.1

## 22.13.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@22.13.0
  - @commercetools-frontend/browser-history@22.13.0
  - @commercetools-frontend/constants@22.13.0
  - @commercetools-frontend/sentry@22.13.0

## 22.12.0

### Minor Changes

- [#3292](https://github.com/commercetools/merchant-center-application-kit/pull/3292) [`5de8c88ed`](https://github.com/commercetools/merchant-center-application-kit/commit/5de8c88ed385215a88fcf366bf013bcc725bf87a) Thanks [@CarlosCortizasCT](https://github.com/CarlosCortizasCT)! - Extend the `userCustomViewContext` so it not only returns the context specific to Custom View cofiguration but also to the underlying application context (user, project, etc.).

- [#3291](https://github.com/commercetools/merchant-center-application-kit/pull/3291) [`d3f4c91f1`](https://github.com/commercetools/merchant-center-application-kit/commit/d3f4c91f179a0f44801370e3d807b31e352a6ca2) Thanks [@kark](https://github.com/kark)! - Enhance the functionality of the `mc-scripts config:sync` command to support custom views.

### Patch Changes

- Updated dependencies [[`5de8c88ed`](https://github.com/commercetools/merchant-center-application-kit/commit/5de8c88ed385215a88fcf366bf013bcc725bf87a), [`d3f4c91f1`](https://github.com/commercetools/merchant-center-application-kit/commit/d3f4c91f179a0f44801370e3d807b31e352a6ca2)]:
  - @commercetools-frontend/application-config@22.12.0
  - @commercetools-frontend/constants@22.12.0
  - @commercetools-frontend/sentry@22.12.0
  - @commercetools-frontend/browser-history@22.12.0

## 22.11.0

### Patch Changes

- Updated dependencies [[`0375328b1`](https://github.com/commercetools/merchant-center-application-kit/commit/0375328b1c84dd6065270b5fb991db134fa53016)]:
  - @commercetools-frontend/constants@22.11.0
  - @commercetools-frontend/application-config@22.11.0
  - @commercetools-frontend/sentry@22.11.0
  - @commercetools-frontend/browser-history@22.11.0

## 22.10.0

### Minor Changes

- [#3269](https://github.com/commercetools/merchant-center-application-kit/pull/3269) [`6398b1946`](https://github.com/commercetools/merchant-center-application-kit/commit/6398b1946f24ee89b241f3f2eb7dd6d68de6e105) Thanks [@ragafus](https://github.com/ragafus)! - Allow `TypedDocumentNode` as a type for query and mutation params in MC Apollo hooks

### Patch Changes

- Updated dependencies [[`deed7bafc`](https://github.com/commercetools/merchant-center-application-kit/commit/deed7bafcb70b8ec2258d4c752f7e81b7eccf079)]:
  - @commercetools-frontend/application-config@22.10.0
  - @commercetools-frontend/browser-history@22.10.0
  - @commercetools-frontend/constants@22.10.0
  - @commercetools-frontend/sentry@22.10.0

## 22.9.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@22.9.1
  - @commercetools-frontend/browser-history@22.9.1
  - @commercetools-frontend/constants@22.9.1
  - @commercetools-frontend/sentry@22.9.1

## 22.9.0

### Patch Changes

- [#3242](https://github.com/commercetools/merchant-center-application-kit/pull/3242) [`6023ff29e`](https://github.com/commercetools/merchant-center-application-kit/commit/6023ff29eb52ab322303065657c643100ecc4fa1) Thanks [@CarlosCortizasCT](https://github.com/CarlosCortizasCT)! - Expose HTTP utilities from `application-shell-connectors` package.

  - `buildApiUrl`
  - `createApolloClient`
  - `createApolloContextForProxyForwardTo`
  - `createHttpClientOptions`
  - `executeHttpClientRequest`
  - `getMcApiUrl`
  - `selectUserId`
  - `selectProjectKeyFromUrl`
  - `useMcQuery`
  - `useMcLazyQuery`
  - `useMcMutation`

  For backwards compatibility these are also exported from the `application-shell` package.

- Updated dependencies [[`6023ff29e`](https://github.com/commercetools/merchant-center-application-kit/commit/6023ff29eb52ab322303065657c643100ecc4fa1)]:
  - @commercetools-frontend/constants@22.9.0
  - @commercetools-frontend/application-config@22.9.0
  - @commercetools-frontend/sentry@22.9.0
  - @commercetools-frontend/browser-history@22.9.0

## 22.8.4

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@22.8.4
  - @commercetools-frontend/sentry@22.8.4

## 22.8.3

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@22.8.3
  - @commercetools-frontend/sentry@22.8.3

## 22.8.2

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@22.8.2
  - @commercetools-frontend/sentry@22.8.2

## 22.8.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@22.8.1
  - @commercetools-frontend/sentry@22.8.1

## 22.8.0

### Minor Changes

- [#3175](https://github.com/commercetools/merchant-center-application-kit/pull/3175) [`bd9df94b5`](https://github.com/commercetools/merchant-center-application-kit/commit/bd9df94b565faf308f82bd39d6ca4ebf5892ed9f) Thanks [@CarlosCortizasCT](https://github.com/CarlosCortizasCT)! - Define context for Custom Views

- [#3175](https://github.com/commercetools/merchant-center-application-kit/pull/3175) [`bd9df94b5`](https://github.com/commercetools/merchant-center-application-kit/commit/bd9df94b565faf308f82bd39d6ca4ebf5892ed9f) Thanks [@CarlosCortizasCT](https://github.com/CarlosCortizasCT)! - Support loading and parsing of new config for Custom Views

### Patch Changes

- [#3082](https://github.com/commercetools/merchant-center-application-kit/pull/3082) [`e29ab64b6`](https://github.com/commercetools/merchant-center-application-kit/commit/e29ab64b6032ff42bdb2254ef4e57d16291a45db) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

- [#3224](https://github.com/commercetools/merchant-center-application-kit/pull/3224) [`bef02f8ac`](https://github.com/commercetools/merchant-center-application-kit/commit/bef02f8ac0185eb293e0d295f320f753cc0eff18) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update dependency graphql to v16.8.1 [security]

- Updated dependencies [[`bd9df94b5`](https://github.com/commercetools/merchant-center-application-kit/commit/bd9df94b565faf308f82bd39d6ca4ebf5892ed9f), [`e29ab64b6`](https://github.com/commercetools/merchant-center-application-kit/commit/e29ab64b6032ff42bdb2254ef4e57d16291a45db)]:
  - @commercetools-frontend/constants@22.8.0
  - @commercetools-frontend/sentry@22.8.0

## 22.7.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@22.7.1
  - @commercetools-frontend/sentry@22.7.1

## 22.7.0

### Patch Changes

- Updated dependencies [[`69667013c`](https://github.com/commercetools/merchant-center-application-kit/commit/69667013c73636d0d0ce7ac97da3780a004ff7b6), [`f3a06a444`](https://github.com/commercetools/merchant-center-application-kit/commit/f3a06a44462768241d4df1cb44f60f294ab28699)]:
  - @commercetools-frontend/constants@22.7.0
  - @commercetools-frontend/sentry@22.7.0

## 22.6.0

### Patch Changes

- Updated dependencies [[`2fef66247`](https://github.com/commercetools/merchant-center-application-kit/commit/2fef66247ff08f225dfa03f75f3aaf640659f32b)]:
  - @commercetools-frontend/constants@22.6.0
  - @commercetools-frontend/sentry@22.6.0

## 22.5.0

### Minor Changes

- [#3142](https://github.com/commercetools/merchant-center-application-kit/pull/3142) [`91c60f154`](https://github.com/commercetools/merchant-center-application-kit/commit/91c60f154cd874755512691bb7d014acf631afb4) Thanks [@tylermorrisford](https://github.com/tylermorrisford)! - Add `sampleDataImportDataset` to project query, map value to project context.

### Patch Changes

- Updated dependencies [[`6b6f15623`](https://github.com/commercetools/merchant-center-application-kit/commit/6b6f15623f06dc7a301bbdddee2757303dd223d9)]:
  - @commercetools-frontend/constants@22.5.0
  - @commercetools-frontend/sentry@22.5.0

## 22.4.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@22.4.0
  - @commercetools-frontend/sentry@22.4.0

## 22.3.4

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@22.3.4
  - @commercetools-frontend/sentry@22.3.4

## 22.3.3

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@22.3.3
  - @commercetools-frontend/sentry@22.3.3

## 22.3.2

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@22.3.2
  - @commercetools-frontend/sentry@22.3.2

## 22.3.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@22.3.1
  - @commercetools-frontend/sentry@22.3.1

## 22.3.0

### Minor Changes

- [#2976](https://github.com/commercetools/merchant-center-application-kit/pull/2976) [`9add8f46b`](https://github.com/commercetools/merchant-center-application-kit/commit/9add8f46b668fb95b2c966a087bfb00c807ab55e) Thanks [@emmenko](https://github.com/emmenko)! - We migrate from Yarn to Pnpm as the package manager for the App Kit repository. As a result of it there were several packages that didn't specify all the needed dependencies. This is fixed now.

### Patch Changes

- [#3061](https://github.com/commercetools/merchant-center-application-kit/pull/3061) [`448774957`](https://github.com/commercetools/merchant-center-application-kit/commit/44877495721371ae251e11f6b7d926344cfeae0b) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies.

- Updated dependencies [[`448774957`](https://github.com/commercetools/merchant-center-application-kit/commit/44877495721371ae251e11f6b7d926344cfeae0b), [`9add8f46b`](https://github.com/commercetools/merchant-center-application-kit/commit/9add8f46b668fb95b2c966a087bfb00c807ab55e)]:
  - @commercetools-frontend/sentry@22.3.0
  - @commercetools-frontend/constants@22.3.0

## 22.2.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@22.2.1
  - @commercetools-frontend/sentry@22.2.1

## 22.2.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@22.2.0
  - @commercetools-frontend/sentry@22.2.0

## 22.1.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@22.1.0
  - @commercetools-frontend/sentry@22.1.0

## 22.0.1

### Patch Changes

- [#3033](https://github.com/commercetools/merchant-center-application-kit/pull/3033) [`6629d8470`](https://github.com/commercetools/merchant-center-application-kit/commit/6629d84708e94cae14df8d1ce3df1eb1f99e2023) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

- Updated dependencies [[`6629d8470`](https://github.com/commercetools/merchant-center-application-kit/commit/6629d84708e94cae14df8d1ce3df1eb1f99e2023)]:
  - @commercetools-frontend/sentry@22.0.1
  - @commercetools-frontend/constants@22.0.1

## 22.0.0

### Major Changes

- [#3039](https://github.com/commercetools/merchant-center-application-kit/pull/3039) [`76ba54c16`](https://github.com/commercetools/merchant-center-application-kit/commit/76ba54c164dbac75ef3e3962292933b06f4843e7) Thanks [@emmenko](https://github.com/emmenko)! - Drop support for Node.js `v14`. Make sure you use Node.js `v16` or `>=v18`.

### Patch Changes

- Updated dependencies [[`1f64ec6bd`](https://github.com/commercetools/merchant-center-application-kit/commit/1f64ec6bd4ad43a1a014b4faca2b2fc118618b84)]:
  - @commercetools-frontend/constants@22.0.0
  - @commercetools-frontend/sentry@22.0.0

## 21.25.2

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@21.25.2
  - @commercetools-frontend/sentry@21.25.2

## 21.25.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@21.25.1
  - @commercetools-frontend/sentry@21.25.1

## 21.25.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@21.25.0
  - @commercetools-frontend/sentry@21.25.0

## 21.24.3

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@21.24.3
  - @commercetools-frontend/sentry@21.24.3

## 21.24.2

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@21.24.2
  - @commercetools-frontend/sentry@21.24.2

## 21.24.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@21.24.1
  - @commercetools-frontend/sentry@21.24.1

## 21.24.0

### Patch Changes

- [#2992](https://github.com/commercetools/merchant-center-application-kit/pull/2992) [`e42f8d903`](https://github.com/commercetools/merchant-center-application-kit/commit/e42f8d9037626d51abc2b5611ff5939c549cca73) Thanks [@emmenko](https://github.com/emmenko)! - Reorder imports

- [#2974](https://github.com/commercetools/merchant-center-application-kit/pull/2974) [`007cb8a04`](https://github.com/commercetools/merchant-center-application-kit/commit/007cb8a04d2d4813d6b1bd6001abd5e6b30c0de6) Thanks [@renovate](https://github.com/apps/renovate)! - Update all dependencies

- [#2995](https://github.com/commercetools/merchant-center-application-kit/pull/2995) [`9b20f5c15`](https://github.com/commercetools/merchant-center-application-kit/commit/9b20f5c1520a85c2f84d700e591e414e98c427e9) Thanks [@emmenko](https://github.com/emmenko)! - Cleanup unnecessary props and types, refactor `<Route>` to always render using children.

- Updated dependencies [[`e42f8d903`](https://github.com/commercetools/merchant-center-application-kit/commit/e42f8d9037626d51abc2b5611ff5939c549cca73), [`007cb8a04`](https://github.com/commercetools/merchant-center-application-kit/commit/007cb8a04d2d4813d6b1bd6001abd5e6b30c0de6), [`9b20f5c15`](https://github.com/commercetools/merchant-center-application-kit/commit/9b20f5c1520a85c2f84d700e591e414e98c427e9), [`975f3f505`](https://github.com/commercetools/merchant-center-application-kit/commit/975f3f505eb686d77b05e058dd9fea9ccd7f3e5e)]:
  - @commercetools-frontend/sentry@21.24.0
  - @commercetools-frontend/constants@21.24.0

## 21.23.10

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@21.23.10
  - @commercetools-frontend/sentry@21.23.10

## 21.23.9

### Patch Changes

- [#2979](https://github.com/commercetools/merchant-center-application-kit/pull/2979) [`6dcd48525`](https://github.com/commercetools/merchant-center-application-kit/commit/6dcd48525a9943ea7348345f32ae218a5154867b) Thanks [@emmenko](https://github.com/emmenko)! - Refine engine version requirements for Nodejs to be `14.x || >=16.0.0`

- Updated dependencies [[`2b9d36a2d`](https://github.com/commercetools/merchant-center-application-kit/commit/2b9d36a2d6b9f6f54fd03a8d7ad13f58436805b5)]:
  - @commercetools-frontend/sentry@21.23.9
  - @commercetools-frontend/constants@21.23.9

## 21.23.8

### Patch Changes

- Updated dependencies [[`78c6ad44c`](https://github.com/commercetools/merchant-center-application-kit/commit/78c6ad44cd37fd6076c2c0bdfc0e6ddd59465bbc)]:
  - @commercetools-frontend/constants@21.23.8
  - @commercetools-frontend/sentry@21.23.8

## 21.23.7

### Patch Changes

- [#2960](https://github.com/commercetools/merchant-center-application-kit/pull/2960) [`4377b3642`](https://github.com/commercetools/merchant-center-application-kit/commit/4377b3642c08fd9480016a287a18ada780191ad6) Thanks [@emmenko](https://github.com/emmenko)! - Update dependencies

- Updated dependencies [[`4377b3642`](https://github.com/commercetools/merchant-center-application-kit/commit/4377b3642c08fd9480016a287a18ada780191ad6)]:
  - @commercetools-frontend/constants@21.23.7
  - @commercetools-frontend/sentry@21.23.7

## 21.23.6

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@21.23.6
  - @commercetools-frontend/sentry@21.23.6

## 21.23.5

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@21.23.5
  - @commercetools-frontend/sentry@21.23.5

## 21.23.4

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@21.23.4
  - @commercetools-frontend/sentry@21.23.4

## 21.23.3

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@21.23.3
  - @commercetools-frontend/sentry@21.23.3

## 21.23.2

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@21.23.2
  - @commercetools-frontend/sentry@21.23.2

## 21.23.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@21.23.1
  - @commercetools-frontend/sentry@21.23.1

## 21.23.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@21.23.0
  - @commercetools-frontend/sentry@21.23.0

## 21.22.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@21.22.1
  - @commercetools-frontend/sentry@21.22.1

## 21.22.0

### Patch Changes

- [#2926](https://github.com/commercetools/merchant-center-application-kit/pull/2926) [`8f463adbc`](https://github.com/commercetools/merchant-center-application-kit/commit/8f463adbc840bfb85736086f2ee34ea1cbb4ca14) Thanks [@stephsprinkle](https://github.com/stephsprinkle)! - feat(application-shell): fetch and expose user created date

- Updated dependencies []:
  - @commercetools-frontend/constants@21.22.0
  - @commercetools-frontend/sentry@21.22.0

## 21.21.2

### Patch Changes

- [#2918](https://github.com/commercetools/merchant-center-application-kit/pull/2918) [`e52e8a782`](https://github.com/commercetools/merchant-center-application-kit/commit/e52e8a78228677cad28f1649bc4b1af473308a9a) Thanks [@emmenko](https://github.com/emmenko)! - Revert using `workspace:` protocol

- Updated dependencies [[`e52e8a782`](https://github.com/commercetools/merchant-center-application-kit/commit/e52e8a78228677cad28f1649bc4b1af473308a9a)]:
  - @commercetools-frontend/sentry@21.21.2
  - @commercetools-frontend/constants@21.21.2

## 21.21.1

### Patch Changes

- [#2913](https://github.com/commercetools/merchant-center-application-kit/pull/2913) [`fb4907897`](https://github.com/commercetools/merchant-center-application-kit/commit/fb4907897356c21e4b24b277db0df740609db870) Thanks [@jaikamat](https://github.com/jaikamat)! - reverted changes to stubbed verificationStatus field

- [#2881](https://github.com/commercetools/merchant-center-application-kit/pull/2881) [`e3ffe6c11`](https://github.com/commercetools/merchant-center-application-kit/commit/e3ffe6c11ff993296028219ab8c45562dc294963) Thanks [@emmenko](https://github.com/emmenko)! - Use `workspace:` version syntax for link workspace packages

- Updated dependencies [[`e3ffe6c11`](https://github.com/commercetools/merchant-center-application-kit/commit/e3ffe6c11ff993296028219ab8c45562dc294963)]:
  - @commercetools-frontend/sentry@21.21.1
  - @commercetools-frontend/constants@21.21.1

## 21.21.0

### Patch Changes

- Updated dependencies [[`033d95e08`](https://github.com/commercetools/merchant-center-application-kit/commit/033d95e08143eec0ad36040f4989c744ba30302b)]:
  - @commercetools-frontend/constants@21.21.0
  - @commercetools-frontend/sentry@21.21.0

## 21.20.5

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@21.20.5
  - @commercetools-frontend/sentry@21.20.5

## 21.20.4

### Patch Changes

- Updated dependencies [[`6cd82e332`](https://github.com/commercetools/merchant-center-application-kit/commit/6cd82e332b21efba21d5ac86399729786e8bbcc6)]:
  - @commercetools-frontend/sentry@21.20.4
  - @commercetools-frontend/constants@21.20.4

## 21.20.3

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@21.20.3
  - @commercetools-frontend/sentry@21.20.3

## 21.20.2

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@21.20.2
  - @commercetools-frontend/sentry@21.20.2

## 21.20.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@21.20.1
  - @commercetools-frontend/sentry@21.20.1

## 21.20.0

### Patch Changes

- Updated dependencies [[`530c97d1f`](https://github.com/commercetools/merchant-center-application-kit/commit/530c97d1f9006559cde3514ffa53165ae74d0b3a)]:
  - @commercetools-frontend/sentry@21.20.0
  - @commercetools-frontend/constants@21.20.0

## 21.19.0

### Patch Changes

- Updated dependencies [[`671436ba3`](https://github.com/commercetools/merchant-center-application-kit/commit/671436ba322ccbbed3301f54e73c0d669d026e0b)]:
  - @commercetools-frontend/sentry@21.19.0
  - @commercetools-frontend/constants@21.19.0

## 21.18.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@21.18.1
  - @commercetools-frontend/sentry@21.18.1

## 21.18.0

### Minor Changes

- [#2844](https://github.com/commercetools/merchant-center-application-kit/pull/2844) [`19ae7155b`](https://github.com/commercetools/merchant-center-application-kit/commit/19ae7155b3fd91ba20050434c045c47665df9504) Thanks [@jaikamat](https://github.com/jaikamat)! - Include new user-related entity information in application context

### Patch Changes

- [#2837](https://github.com/commercetools/merchant-center-application-kit/pull/2837) [`3959ed2a0`](https://github.com/commercetools/merchant-center-application-kit/commit/3959ed2a0012077b6366c3a22c749fe7d6e74784) Thanks [@renovate](https://github.com/apps/renovate)! - Update all dependencies

- [#2846](https://github.com/commercetools/merchant-center-application-kit/pull/2846) [`9649818ac`](https://github.com/commercetools/merchant-center-application-kit/commit/9649818ac924b3677203ca9df3e3a4aff6a0b080) Thanks [@kark](https://github.com/kark)! - Fix redundant Sentry error reports when SSO user additional claims are falsy

- Updated dependencies [[`3959ed2a0`](https://github.com/commercetools/merchant-center-application-kit/commit/3959ed2a0012077b6366c3a22c749fe7d6e74784)]:
  - @commercetools-frontend/sentry@21.18.0
  - @commercetools-frontend/constants@21.18.0

## 21.17.0

### Minor Changes

- [#2841](https://github.com/commercetools/merchant-center-application-kit/pull/2841) [`a5e405db4`](https://github.com/commercetools/merchant-center-application-kit/commit/a5e405db45114a5cdd4d6814968bd199e6c8a480) Thanks [@CarlosCortizasCT](https://github.com/CarlosCortizasCT)! - Logged-in [user data](https://docs.commercetools.com/custom-applications/api-reference/commercetools-frontend-application-shell-connectors#user) that can be accessed from the [application context](https://docs.commercetools.com/custom-applications/api-reference/commercetools-frontend-application-shell-connectors#useapplicationcontext) can now optionally include new info for SSO logged-in users (Identity Provider OIDC token claims).

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@21.17.0
  - @commercetools-frontend/sentry@21.17.0

## 21.16.0

### Patch Changes

- [#2580](https://github.com/commercetools/merchant-center-application-kit/pull/2580) [`1c40c40c9`](https://github.com/commercetools/merchant-center-application-kit/commit/1c40c40c947574ba24b411c9376640bb18c489ac) Thanks [@renovate](https://github.com/apps/renovate)! - Update `@testing-library/react-hooks` package to version `8.0.0`.

- Updated dependencies [[`1c40c40c9`](https://github.com/commercetools/merchant-center-application-kit/commit/1c40c40c947574ba24b411c9376640bb18c489ac), [`11192ad4b`](https://github.com/commercetools/merchant-center-application-kit/commit/11192ad4bf186ff529255c68e95193a362308620)]:
  - @commercetools-frontend/sentry@21.16.0
  - @commercetools-frontend/constants@21.16.0

## 21.15.0

### Patch Changes

- Updated dependencies [[`0e49a78f8`](https://github.com/commercetools/merchant-center-application-kit/commit/0e49a78f8e3b228a9b0bb3d90781aa8e940de4bc)]:
  - @commercetools-frontend/sentry@21.15.0
  - @commercetools-frontend/constants@21.15.0

## 21.14.3

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@21.14.3
  - @commercetools-frontend/sentry@21.14.3

## 21.14.2

### Patch Changes

- [#2776](https://github.com/commercetools/merchant-center-application-kit/pull/2776) [`00d9edcb4`](https://github.com/commercetools/merchant-center-application-kit/commit/00d9edcb49a144797ba3690db012e429e88a30fa) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

- Updated dependencies [[`00d9edcb4`](https://github.com/commercetools/merchant-center-application-kit/commit/00d9edcb49a144797ba3690db012e429e88a30fa)]:
  - @commercetools-frontend/constants@21.14.2
  - @commercetools-frontend/sentry@21.14.2

## 21.14.1

### Patch Changes

- [#2791](https://github.com/commercetools/merchant-center-application-kit/pull/2791) [`ea9d188bf`](https://github.com/commercetools/merchant-center-application-kit/commit/ea9d188bf301366e7738e6d18b5bc99e7783dda2) Thanks [@dependabot](https://github.com/apps/dependabot)! - Security patch of `moment-timezone`

- Updated dependencies []:
  - @commercetools-frontend/constants@21.14.1
  - @commercetools-frontend/sentry@21.14.1

## 21.14.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@21.14.0
  - @commercetools-frontend/sentry@21.14.0

## 21.13.1

### Patch Changes

- [`482ad98ee`](https://github.com/commercetools/merchant-center-application-kit/commit/482ad98eeb4570a583d58d476a7902ffe6cc2a94) Thanks [@emmenko](https://github.com/emmenko)! - Nothing changed, the previous release `21.13.0` had an issue publishing to NPM so we're bumping versions to trigger a new release.

- Updated dependencies [[`482ad98ee`](https://github.com/commercetools/merchant-center-application-kit/commit/482ad98eeb4570a583d58d476a7902ffe6cc2a94)]:
  - @commercetools-frontend/constants@21.13.1
  - @commercetools-frontend/sentry@21.13.1

## 21.13.0

### Patch Changes

- [#2767](https://github.com/commercetools/merchant-center-application-kit/pull/2767) [`5614ec9d8`](https://github.com/commercetools/merchant-center-application-kit/commit/5614ec9d8b9fc9c40c92ff1fde0beacbc3290e5e) Thanks [@emmenko](https://github.com/emmenko)! - Avoid using deprecated fields when fetching application menu links

- Updated dependencies [[`d012420e5`](https://github.com/commercetools/merchant-center-application-kit/commit/d012420e563b34a1678693f19905bdd79b2317e2)]:
  - @commercetools-frontend/sentry@21.13.0
  - @commercetools-frontend/constants@21.13.0

## 21.12.0

### Patch Changes

- [#2723](https://github.com/commercetools/merchant-center-application-kit/pull/2723) [`e40fcd6c`](https://github.com/commercetools/merchant-center-application-kit/commit/e40fcd6cda229fd8f7af8b33f6a5c3541f361aa0) Thanks [@emmenko](https://github.com/emmenko)! - Better reuse the `getMcApiUrl` function and do some maintenance on it.

- Updated dependencies []:
  - @commercetools-frontend/constants@21.12.0
  - @commercetools-frontend/sentry@21.12.0

## 21.11.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@21.11.0
  - @commercetools-frontend/sentry@21.11.0

## 21.10.0

### Patch Changes

- Updated dependencies [[`73977f3f`](https://github.com/commercetools/merchant-center-application-kit/commit/73977f3fcc52acd6195b698c37b8a9a80547670d)]:
  - @commercetools-frontend/constants@21.10.0
  - @commercetools-frontend/sentry@21.10.0

## 21.9.0

### Minor Changes

- [#2695](https://github.com/commercetools/merchant-center-application-kit/pull/2695) [`de0980f9`](https://github.com/commercetools/merchant-center-application-kit/commit/de0980f9d151f3f0a98ddbf06e0629aaf03f5239) Thanks [@emmenko](https://github.com/emmenko)! - Update dependency `graphql` to `v16`.

### Patch Changes

- [#2707](https://github.com/commercetools/merchant-center-application-kit/pull/2707) [`d0584935`](https://github.com/commercetools/merchant-center-application-kit/commit/d058493588821ee249333db6f11beced11594c74) Thanks [@emmenko](https://github.com/emmenko)! - Update Apollo dependency to `v3.6.9`

* [#2705](https://github.com/commercetools/merchant-center-application-kit/pull/2705) [`abe2c475`](https://github.com/commercetools/merchant-center-application-kit/commit/abe2c475be2aff3781ac6151178aede1e0801f77) Thanks [@emmenko](https://github.com/emmenko)! - Update typescript dependencies

- [#2703](https://github.com/commercetools/merchant-center-application-kit/pull/2703) [`8cd781a6`](https://github.com/commercetools/merchant-center-application-kit/commit/8cd781a6f2d626fd564e6e1fd0be30991c27b4ea) Thanks [@emmenko](https://github.com/emmenko)! - Update Emotion dependencies to `v11.9.3`

* [#2702](https://github.com/commercetools/merchant-center-application-kit/pull/2702) [`69a1fe13`](https://github.com/commercetools/merchant-center-application-kit/commit/69a1fe13362188977c0a9df86754634fdc81a413) Thanks [@emmenko](https://github.com/emmenko)! - Update Babel dependencies

* Updated dependencies [[`abe2c475`](https://github.com/commercetools/merchant-center-application-kit/commit/abe2c475be2aff3781ac6151178aede1e0801f77), [`69a1fe13`](https://github.com/commercetools/merchant-center-application-kit/commit/69a1fe13362188977c0a9df86754634fdc81a413), [`8ab624e5`](https://github.com/commercetools/merchant-center-application-kit/commit/8ab624e593d6f9e56efe5d1f8562788bf93a3a62)]:
  - @commercetools-frontend/sentry@21.9.0
  - @commercetools-frontend/constants@21.9.0

## 21.8.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@21.8.1
  - @commercetools-frontend/sentry@21.8.1

## 21.8.0

### Patch Changes

- [#2639](https://github.com/commercetools/merchant-center-application-kit/pull/2639) [`78de0ec6`](https://github.com/commercetools/merchant-center-application-kit/commit/78de0ec6b569b7daa23edf4fd21cae0842857ca8) Thanks [@ddouglasz](https://github.com/ddouglasz)! - There is a new React hook which you can use to access the Project Images rewrite configuration [see documentation](https://docs.commercetools.com/custom-applications/api-reference/commercetools-frontend-application-shell-connectors#project-image-settings).

  You would use it like this:

  ```js
  function MyComponent() {
    const { isLoading, imageRegex } = useProjectExtensionImageRegex();

    if (isLoading) return <LoadingSpinner />;

    return (
      <div>
        <h1>Project images regex: {imageRegex}</h1>
      </div>
    );
  }

  function MyApp() {
    return (
      <ProjectExtensionProviderForImageRegex>
        <MyComponent />
      </ProjectExtensionProviderForImageRegex>
    );
  }
  ```

  Both `GetProjectExtensionImageRegex` component and `withProjectExtensionImageRegex` still exists for backwards compatibility but have been marked as deprecated.

* [#2661](https://github.com/commercetools/merchant-center-application-kit/pull/2661) [`43a9df21`](https://github.com/commercetools/merchant-center-application-kit/commit/43a9df2193000b49a0299c02d5218c50d71567ed) Thanks [@emmenko](https://github.com/emmenko)! - Drop the copyright year from the license files

- [#2653](https://github.com/commercetools/merchant-center-application-kit/pull/2653) [`405aa67b`](https://github.com/commercetools/merchant-center-application-kit/commit/405aa67bb55dd61e39f0856c120614030e9c8398) Thanks [@kark](https://github.com/kark)! - Export `TImageRegexContext` type

- Updated dependencies [[`43a9df21`](https://github.com/commercetools/merchant-center-application-kit/commit/43a9df2193000b49a0299c02d5218c50d71567ed)]:
  - @commercetools-frontend/constants@21.8.0
  - @commercetools-frontend/sentry@21.8.0

## 21.6.0

### Patch Changes

- [#2555](https://github.com/commercetools/merchant-center-application-kit/pull/2555) [`0b7a3743`](https://github.com/commercetools/merchant-center-application-kit/commit/0b7a3743207172ace7f2b6893b9c7d61c351967b) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

- Updated dependencies [[`0b7a3743`](https://github.com/commercetools/merchant-center-application-kit/commit/0b7a3743207172ace7f2b6893b9c7d61c351967b)]:
  - @commercetools-frontend/sentry@21.6.0

## 21.3.4

### Patch Changes

- [#2546](https://github.com/commercetools/merchant-center-application-kit/pull/2546) [`dc76e5a9`](https://github.com/commercetools/merchant-center-application-kit/commit/dc76e5a9a7f875dadf2ed5a11c48a1ddff7b431c) Thanks [@renovate](https://github.com/apps/renovate)! - Upgrade dependencies

- Updated dependencies [[`dc76e5a9`](https://github.com/commercetools/merchant-center-application-kit/commit/dc76e5a9a7f875dadf2ed5a11c48a1ddff7b431c)]:
  - @commercetools-frontend/constants@21.3.4
  - @commercetools-frontend/sentry@21.3.4

## 21.3.0

### Patch Changes

- [#2520](https://github.com/commercetools/merchant-center-application-kit/pull/2520) [`6f3a2083`](https://github.com/commercetools/merchant-center-application-kit/commit/6f3a2083efac387e9a2994fbaaeb18914e739aa8) Thanks [@renovate](https://github.com/apps/renovate)! - Upgrade dependencies

* [#2528](https://github.com/commercetools/merchant-center-application-kit/pull/2528) [`9235a721`](https://github.com/commercetools/merchant-center-application-kit/commit/9235a721df2be2ca5753994cd11312d577d0b293) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

* Updated dependencies [[`6f3a2083`](https://github.com/commercetools/merchant-center-application-kit/commit/6f3a2083efac387e9a2994fbaaeb18914e739aa8), [`9235a721`](https://github.com/commercetools/merchant-center-application-kit/commit/9235a721df2be2ca5753994cd11312d577d0b293)]:
  - @commercetools-frontend/constants@21.3.0
  - @commercetools-frontend/sentry@21.3.0

## 21.2.1

### Patch Changes

- [#2471](https://github.com/commercetools/merchant-center-application-kit/pull/2471) [`dc02733d`](https://github.com/commercetools/merchant-center-application-kit/commit/dc02733dfe14ce864e6efd36c6746892170ade3d) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

* [#2511](https://github.com/commercetools/merchant-center-application-kit/pull/2511) [`dd5e33ea`](https://github.com/commercetools/merchant-center-application-kit/commit/dd5e33ea58b15e32a2d9aeb1d95cb4a4aec8d069) Thanks [@emmenko](https://github.com/emmenko)! - Avoid using `useLazyQuery` to load application menu data. This allows us to update the `@apollo/client` version to `>3.5.7`, as the [issue](https://github.com/apollographql/apollo-client/issues/9375) with `useLazyQuery` and `fetchPolicy` does not seem to be fixed by Apollo any time soon.

* Updated dependencies [[`dc02733d`](https://github.com/commercetools/merchant-center-application-kit/commit/dc02733dfe14ce864e6efd36c6746892170ade3d)]:
  - @commercetools-frontend/sentry@21.2.1

## 21.0.0

### Major Changes

- [#2430](https://github.com/commercetools/merchant-center-application-kit/pull/2430) [`bb1f7d75`](https://github.com/commercetools/merchant-center-application-kit/commit/bb1f7d75ff54f7fef05c4d2b3328b88e400b4867) Thanks [@emmenko](https://github.com/emmenko)! - Drop Node.js `v12`. Recommended min Node.js version is `v14` or `v16`.

### Patch Changes

- [#2450](https://github.com/commercetools/merchant-center-application-kit/pull/2450) [`eb8f5b2c`](https://github.com/commercetools/merchant-center-application-kit/commit/eb8f5b2c885a4c3ffc7857a61e50508b429bf964) Thanks [@emmenko](https://github.com/emmenko)! - Update dependencies

* [#2430](https://github.com/commercetools/merchant-center-application-kit/pull/2430) [`bb1f7d75`](https://github.com/commercetools/merchant-center-application-kit/commit/bb1f7d75ff54f7fef05c4d2b3328b88e400b4867) Thanks [@emmenko](https://github.com/emmenko)! - Use version range for Babel packages.

* Updated dependencies [[`eb8f5b2c`](https://github.com/commercetools/merchant-center-application-kit/commit/eb8f5b2c885a4c3ffc7857a61e50508b429bf964), [`bb1f7d75`](https://github.com/commercetools/merchant-center-application-kit/commit/bb1f7d75ff54f7fef05c4d2b3328b88e400b4867), [`bb1f7d75`](https://github.com/commercetools/merchant-center-application-kit/commit/bb1f7d75ff54f7fef05c4d2b3328b88e400b4867)]:
  - @commercetools-frontend/constants@21.0.0
  - @commercetools-frontend/sentry@21.0.0

## 21.0.0-rc.3

### Patch Changes

- Updated dependencies [[`e6051a9d`](https://github.com/commercetools/merchant-center-application-kit/commit/e6051a9dde8fd77a1e949fe34393b4c7a61dee55)]:
  - @commercetools-frontend/constants@21.0.0-rc.3
  - @commercetools-frontend/sentry@21.0.0-rc.3

## 21.0.0-rc.1

### Patch Changes

- [#2430](https://github.com/commercetools/merchant-center-application-kit/pull/2430) [`5ea8baf1`](https://github.com/commercetools/merchant-center-application-kit/commit/5ea8baf1b2ca2661aac9a6a572d2c8e596ee0b2c) Thanks [@emmenko](https://github.com/emmenko)! - Use version range for Babel packages.

- Updated dependencies [[`5ea8baf1`](https://github.com/commercetools/merchant-center-application-kit/commit/5ea8baf1b2ca2661aac9a6a572d2c8e596ee0b2c)]:
  - @commercetools-frontend/constants@21.0.0-rc.1
  - @commercetools-frontend/sentry@21.0.0-rc.1

## 21.0.0-rc.0

### Major Changes

- [#2430](https://github.com/commercetools/merchant-center-application-kit/pull/2430) [`1c363fad`](https://github.com/commercetools/merchant-center-application-kit/commit/1c363fad7ab770a739ac8080358e41ae4af42074) Thanks [@emmenko](https://github.com/emmenko)! - Drop Node.js `v12`. Recommended min Node.js version is `v14` or `v16`.

### Patch Changes

- [#2450](https://github.com/commercetools/merchant-center-application-kit/pull/2450) [`eb8f5b2c`](https://github.com/commercetools/merchant-center-application-kit/commit/eb8f5b2c885a4c3ffc7857a61e50508b429bf964) Thanks [@emmenko](https://github.com/emmenko)! - Update dependencies

- Updated dependencies [[`eb8f5b2c`](https://github.com/commercetools/merchant-center-application-kit/commit/eb8f5b2c885a4c3ffc7857a61e50508b429bf964)]:
  - @commercetools-frontend/constants@21.0.0-rc.0
  - @commercetools-frontend/sentry@21.0.0-rc.0

## 20.12.3

### Patch Changes

- [#2433](https://github.com/commercetools/merchant-center-application-kit/pull/2433) [`d65e29e4`](https://github.com/commercetools/merchant-center-application-kit/commit/d65e29e4eea4d1809abaa8cc82cc246c681dfa27) Thanks [@emmenko](https://github.com/emmenko)! - Replace `ts-jest/utils` with `jest-mock`, for using the `mocked` function.

* [#2433](https://github.com/commercetools/merchant-center-application-kit/pull/2433) [`d65e29e4`](https://github.com/commercetools/merchant-center-application-kit/commit/d65e29e4eea4d1809abaa8cc82cc246c681dfa27) Thanks [@emmenko](https://github.com/emmenko)! - Update dependencies

* Updated dependencies [[`d65e29e4`](https://github.com/commercetools/merchant-center-application-kit/commit/d65e29e4eea4d1809abaa8cc82cc246c681dfa27), [`d65e29e4`](https://github.com/commercetools/merchant-center-application-kit/commit/d65e29e4eea4d1809abaa8cc82cc246c681dfa27)]:
  - @commercetools-frontend/constants@20.12.3
  - @commercetools-frontend/sentry@20.12.3

## 20.12.1

### Patch Changes

- [#2384](https://github.com/commercetools/merchant-center-application-kit/pull/2384) [`cf914004`](https://github.com/commercetools/merchant-center-application-kit/commit/cf9140043ade6edb3ee71a7558b757f5e19bee81) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

- Updated dependencies [[`cf914004`](https://github.com/commercetools/merchant-center-application-kit/commit/cf9140043ade6edb3ee71a7558b757f5e19bee81)]:
  - @commercetools-frontend/constants@20.12.1
  - @commercetools-frontend/sentry@20.12.1

## 20.12.0

### Patch Changes

- Updated dependencies [[`f549637b`](https://github.com/commercetools/merchant-center-application-kit/commit/f549637b4a235ecc768ca77710784ddf63d1889b), [`fc8a3546`](https://github.com/commercetools/merchant-center-application-kit/commit/fc8a3546eb402cb58eea8ad1ff1169f6ed697a5e)]:
  - @commercetools-frontend/constants@20.12.0
  - @commercetools-frontend/sentry@20.12.0

## 20.11.0

### Patch Changes

- [#2398](https://github.com/commercetools/merchant-center-application-kit/pull/2398) [`22a1b35d`](https://github.com/commercetools/merchant-center-application-kit/commit/22a1b35daf802958552e66d78924676f5f93534a) Thanks [@emmenko](https://github.com/emmenko)! - Replace `.graphqlrc.yml` with `codegen.yml` config files and simplify setup. GraphQL types are also regenerated.

- Updated dependencies [[`fc7f62ba`](https://github.com/commercetools/merchant-center-application-kit/commit/fc7f62bad0bad3d432bb52438e3bbf0660130bf4)]:
  - @commercetools-frontend/constants@20.11.0
  - @commercetools-frontend/sentry@20.11.0

## 20.10.6

### Patch Changes

- [#2386](https://github.com/commercetools/merchant-center-application-kit/pull/2386) [`d7fcf6fc`](https://github.com/commercetools/merchant-center-application-kit/commit/d7fcf6fc8495d4eae68e0a4f4c1f1b3e0e394454) Thanks [@emmenko](https://github.com/emmenko)! - Upgrade to Yarn v3

- Updated dependencies [[`d7fcf6fc`](https://github.com/commercetools/merchant-center-application-kit/commit/d7fcf6fc8495d4eae68e0a4f4c1f1b3e0e394454)]:
  - @commercetools-frontend/constants@20.10.6
  - @commercetools-frontend/sentry@20.10.6

## 20.10.4

### Patch Changes

- [#2380](https://github.com/commercetools/merchant-center-application-kit/pull/2380) [`7fa4d7d0`](https://github.com/commercetools/merchant-center-application-kit/commit/7fa4d7d0c560226eba69ccb73c4014879939e8da) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

- Updated dependencies [[`7fa4d7d0`](https://github.com/commercetools/merchant-center-application-kit/commit/7fa4d7d0c560226eba69ccb73c4014879939e8da)]:
  - @commercetools-frontend/sentry@20.10.4

## 20.10.3

### Patch Changes

- [#2362](https://github.com/commercetools/merchant-center-application-kit/pull/2362) [`f6b3ae02`](https://github.com/commercetools/merchant-center-application-kit/commit/f6b3ae02133927642976f976d2d2fd5eb675ce84) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

- Updated dependencies [[`f6b3ae02`](https://github.com/commercetools/merchant-center-application-kit/commit/f6b3ae02133927642976f976d2d2fd5eb675ce84)]:
  - @commercetools-frontend/sentry@20.10.3

## 20.10.1

### Patch Changes

- [#2348](https://github.com/commercetools/merchant-center-application-kit/pull/2348) [`3247e604`](https://github.com/commercetools/merchant-center-application-kit/commit/3247e6048533a72c9f64cd316621dd51471cd1a8) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

* [#2342](https://github.com/commercetools/merchant-center-application-kit/pull/2342) [`91ba0910`](https://github.com/commercetools/merchant-center-application-kit/commit/91ba0910ce09ab7f3552fd381983724a63d7243d) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

- [#2356](https://github.com/commercetools/merchant-center-application-kit/pull/2356) [`e34fe076`](https://github.com/commercetools/merchant-center-application-kit/commit/e34fe076aab6681cdcc54622d84123f2c22020e6) Thanks [@ByronDWall](https://github.com/ByronDWall)! - set node version to 16.8 in nvmrc to avoid a bug in node/v8

- Updated dependencies [[`3247e604`](https://github.com/commercetools/merchant-center-application-kit/commit/3247e6048533a72c9f64cd316621dd51471cd1a8), [`91ba0910`](https://github.com/commercetools/merchant-center-application-kit/commit/91ba0910ce09ab7f3552fd381983724a63d7243d), [`e34fe076`](https://github.com/commercetools/merchant-center-application-kit/commit/e34fe076aab6681cdcc54622d84123f2c22020e6)]:
  - @commercetools-frontend/constants@20.10.1
  - @commercetools-frontend/sentry@20.10.1

## 20.9.4

### Patch Changes

- [#2331](https://github.com/commercetools/merchant-center-application-kit/pull/2331) [`670ec977`](https://github.com/commercetools/merchant-center-application-kit/commit/670ec977ecf711b2e363da50830b831863e3a756) Thanks [@emmenko](https://github.com/emmenko)! - Upgrade to [Apollo Client v3.4](https://github.com/apollographql/apollo-client/blob/main/CHANGELOG.md#apollo-client-340).

* [#2336](https://github.com/commercetools/merchant-center-application-kit/pull/2336) [`8c6c13a7`](https://github.com/commercetools/merchant-center-application-kit/commit/8c6c13a79f91ea9476983e12c48ae834ca4640c1) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

- [#2337](https://github.com/commercetools/merchant-center-application-kit/pull/2337) [`7665f22d`](https://github.com/commercetools/merchant-center-application-kit/commit/7665f22d6df48df7d63d53c92ad3b15d32664ece) Thanks [@renovate](https://github.com/apps/renovate)! - Regenerate GraphQL types

- Updated dependencies [[`8c6c13a7`](https://github.com/commercetools/merchant-center-application-kit/commit/8c6c13a79f91ea9476983e12c48ae834ca4640c1)]:
  - @commercetools-frontend/sentry@20.9.4

## 20.9.3

### Patch Changes

- [#2318](https://github.com/commercetools/merchant-center-application-kit/pull/2318) [`83f2add2`](https://github.com/commercetools/merchant-center-application-kit/commit/83f2add2a56ba6696c51fd930a0a1dadbf36c134) Thanks [@renovate](https://github.com/apps/renovate)! - Update all dependencies

- Updated dependencies [[`83f2add2`](https://github.com/commercetools/merchant-center-application-kit/commit/83f2add2a56ba6696c51fd930a0a1dadbf36c134)]:
  - @commercetools-frontend/constants@20.9.3
  - @commercetools-frontend/sentry@20.9.3

## 20.9.0

### Patch Changes

- [#2323](https://github.com/commercetools/merchant-center-application-kit/pull/2323) [`a0e1cd72`](https://github.com/commercetools/merchant-center-application-kit/commit/a0e1cd72847cccb80f0d3436fbf44cada6d86bd0) Thanks [@emmenko](https://github.com/emmenko)! - Move exported types into a separate file, to avoid having type imports/exports in the package entry point.

  > This change is only useful in development in the merchant-center-application-kit repository.

## 20.8.0

### Patch Changes

- [#2313](https://github.com/commercetools/merchant-center-application-kit/pull/2313) [`9826a605`](https://github.com/commercetools/merchant-center-application-kit/commit/9826a605cd7b84c433383b02c1b94985c8173cda) Thanks [@emmenko](https://github.com/emmenko)! - Use new TS compiler options `jsx: react-jsx` and `jsxImportSource: @emotion/react`. All unused React imports then have been removed or migrated to destructured named imports.

* [#2300](https://github.com/commercetools/merchant-center-application-kit/pull/2300) [`b3437eab`](https://github.com/commercetools/merchant-center-application-kit/commit/b3437eab6fd7b1529f5eac78eda658028474afa7) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update all dependencies

* Updated dependencies [[`9826a605`](https://github.com/commercetools/merchant-center-application-kit/commit/9826a605cd7b84c433383b02c1b94985c8173cda), [`ca4e1441`](https://github.com/commercetools/merchant-center-application-kit/commit/ca4e14410537c2eadaccfb537431036fb8fae883), [`b3437eab`](https://github.com/commercetools/merchant-center-application-kit/commit/b3437eab6fd7b1529f5eac78eda658028474afa7)]:
  - @commercetools-frontend/sentry@20.8.0
  - @commercetools-frontend/constants@20.8.0

## 20.7.0

### Minor Changes

- [#2292](https://github.com/commercetools/merchant-center-application-kit/pull/2292) [`cd381943`](https://github.com/commercetools/merchant-center-application-kit/commit/cd38194393e052ae2d10714c2693bb72a1bc8719) Thanks [@emmenko](https://github.com/emmenko)! - Support rendering menu icons using `<InlineSvg>` component.

### Patch Changes

- [#2293](https://github.com/commercetools/merchant-center-application-kit/pull/2293) [`c7325b0d`](https://github.com/commercetools/merchant-center-application-kit/commit/c7325b0d4e45132ff0c9a5243132537057dfa406) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

- Updated dependencies [[`f5aa350a`](https://github.com/commercetools/merchant-center-application-kit/commit/f5aa350a29983383dd5933ac38c0beb56f0b9cf5)]:
  - @commercetools-frontend/sentry@20.7.0

## 20.5.2

### Patch Changes

- [#2274](https://github.com/commercetools/merchant-center-application-kit/pull/2274) [`374659f3`](https://github.com/commercetools/merchant-center-application-kit/commit/374659f3a06f61a2c9a0218d298ba5ee0de0c9c4) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update dependency @testing-library/react to v12

* [#2273](https://github.com/commercetools/merchant-center-application-kit/pull/2273) [`b96d4f3d`](https://github.com/commercetools/merchant-center-application-kit/commit/b96d4f3d6ab177da66bc8cab337172bf3a85b2c6) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update all dependencies

* Updated dependencies [[`b96d4f3d`](https://github.com/commercetools/merchant-center-application-kit/commit/b96d4f3d6ab177da66bc8cab337172bf3a85b2c6)]:
  - @commercetools-frontend/constants@20.5.2
  - @commercetools-frontend/sentry@20.5.2

## 20.5.1

### Patch Changes

- [#2264](https://github.com/commercetools/merchant-center-application-kit/pull/2264) [`e0ea1333`](https://github.com/commercetools/merchant-center-application-kit/commit/e0ea1333218aa7a916ff0971a52ed8175be4d697) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

* [#2268](https://github.com/commercetools/merchant-center-application-kit/pull/2268) [`c370f242`](https://github.com/commercetools/merchant-center-application-kit/commit/c370f242bb85bc0041b4825bc4ebc877eaaa61e4) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update all dependencies

* Updated dependencies [[`e0ea1333`](https://github.com/commercetools/merchant-center-application-kit/commit/e0ea1333218aa7a916ff0971a52ed8175be4d697), [`c370f242`](https://github.com/commercetools/merchant-center-application-kit/commit/c370f242bb85bc0041b4825bc4ebc877eaaa61e4)]:
  - @commercetools-frontend/constants@20.5.1
  - @commercetools-frontend/sentry@20.5.1

## 20.5.0

### Patch Changes

- Updated dependencies [[`b9196aa7`](https://github.com/commercetools/merchant-center-application-kit/commit/b9196aa7097dae058d46f335e6332a5ee014a9d1)]:
  - @commercetools-frontend/constants@20.5.0
  - @commercetools-frontend/sentry@20.5.0

## 20.4.0

### Patch Changes

- Updated dependencies [[`f8f759b6`](https://github.com/commercetools/merchant-center-application-kit/commit/f8f759b6f0f6d8cc677efd90fecbd19d103c6a4f)]:
  - @commercetools-frontend/sentry@20.4.0

## 20.3.1

### Patch Changes

- [#2230](https://github.com/commercetools/merchant-center-application-kit/pull/2230) [`035ec444`](https://github.com/commercetools/merchant-center-application-kit/commit/035ec444c928d6b13f299012cfcdd0dec0e68af8) Thanks [@tdeekens](https://github.com/tdeekens)! - fix: update left behind dependencies

- Updated dependencies [[`035ec444`](https://github.com/commercetools/merchant-center-application-kit/commit/035ec444c928d6b13f299012cfcdd0dec0e68af8)]:
  - @commercetools-frontend/sentry@20.3.1

## 20.3.0

### Patch Changes

- [#2223](https://github.com/commercetools/merchant-center-application-kit/pull/2223) [`6de28034`](https://github.com/commercetools/merchant-center-application-kit/commit/6de28034f51e53b3cd1f293eaa16b8f66d9ae9e0) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

* [#2160](https://github.com/commercetools/merchant-center-application-kit/pull/2160) [`7734f69e`](https://github.com/commercetools/merchant-center-application-kit/commit/7734f69e07fdff9e5a4517f6193541ac1170dff7) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependency eslint-plugin-testing-library to v4 and use `screen` over assigning to `rendered`

- [#2212](https://github.com/commercetools/merchant-center-application-kit/pull/2212) [`5961c019`](https://github.com/commercetools/merchant-center-application-kit/commit/5961c019ab908bc1a5d58acd4511e7c579976797) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

- Updated dependencies [[`6de28034`](https://github.com/commercetools/merchant-center-application-kit/commit/6de28034f51e53b3cd1f293eaa16b8f66d9ae9e0), [`11a6c70d`](https://github.com/commercetools/merchant-center-application-kit/commit/11a6c70d9b76f595933d399f5688d7e85c805c66), [`5961c019`](https://github.com/commercetools/merchant-center-application-kit/commit/5961c019ab908bc1a5d58acd4511e7c579976797)]:
  - @commercetools-frontend/sentry@20.3.0
  - @commercetools-frontend/constants@20.3.0

## 20.2.1

### Patch Changes

- Updated dependencies [[`f8b4acc1`](https://github.com/commercetools/merchant-center-application-kit/commit/f8b4acc1acd175b8dc6a65c6aead2162771fd748)]:
  - @commercetools-frontend/sentry@20.2.1

## 20.1.2

### Patch Changes

- [#2199](https://github.com/commercetools/merchant-center-application-kit/pull/2199) [`0bfa1613`](https://github.com/commercetools/merchant-center-application-kit/commit/0bfa16134450fb0699018b2210e0da904f646140) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

## 20.0.1

### Patch Changes

- [#2178](https://github.com/commercetools/merchant-center-application-kit/pull/2178) [`26d4487a`](https://github.com/commercetools/merchant-center-application-kit/commit/26d4487a15dcee5c526de7b1f227e042e2711d3f) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

- Updated dependencies [[`26d4487a`](https://github.com/commercetools/merchant-center-application-kit/commit/26d4487a15dcee5c526de7b1f227e042e2711d3f)]:
  - @commercetools-frontend/constants@20.0.1
  - @commercetools-frontend/sentry@20.0.1

## 19.3.1

### Patch Changes

- [#2157](https://github.com/commercetools/merchant-center-application-kit/pull/2157) [`e757dd2b`](https://github.com/commercetools/merchant-center-application-kit/commit/e757dd2b114f0c751400eca6179700bddbb3aecc) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

- Updated dependencies [[`e757dd2b`](https://github.com/commercetools/merchant-center-application-kit/commit/e757dd2b114f0c751400eca6179700bddbb3aecc)]:
  - @commercetools-frontend/constants@19.3.1
  - @commercetools-frontend/sentry@19.3.1

## 19.0.1

### Patch Changes

- [#2135](https://github.com/commercetools/merchant-center-application-kit/pull/2135) [`598d3bb5`](https://github.com/commercetools/merchant-center-application-kit/commit/598d3bb52a43b261f4ddf0393722927b76339870) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

## 19.0.0

### Major Changes

- [#2041](https://github.com/commercetools/merchant-center-application-kit/pull/2041) [`a240f657`](https://github.com/commercetools/merchant-center-application-kit/commit/a240f6574a9240a2ac82febb67b0f6c814db979f) Thanks [@emmenko](https://github.com/emmenko)! - - Requires a peer dependency of `react@17`.
  - The `@types/react*` peer dependencies have been removed and included as normal dependencies with a minor range version.
  - Changes required Node.js engine version to `>=12 || >=14` in `package.json`.
  - Uses `graphql@15`.

* [#2041](https://github.com/commercetools/merchant-center-application-kit/pull/2041) [`a240f657`](https://github.com/commercetools/merchant-center-application-kit/commit/a240f6574a9240a2ac82febb67b0f6c814db979f) Thanks [@emmenko](https://github.com/emmenko)! - Upgrade and migrate packages to use `ui-kit@v12`

### Patch Changes

- Updated dependencies [[`a240f657`](https://github.com/commercetools/merchant-center-application-kit/commit/a240f6574a9240a2ac82febb67b0f6c814db979f), [`a240f657`](https://github.com/commercetools/merchant-center-application-kit/commit/a240f6574a9240a2ac82febb67b0f6c814db979f)]:
  - @commercetools-frontend/sentry@19.0.0

## 18.7.0

### Patch Changes

- [#2110](https://github.com/commercetools/merchant-center-application-kit/pull/2110) [`c850d6dc`](https://github.com/commercetools/merchant-center-application-kit/commit/c850d6dcf8edabb5eb9390e41def4b6b52879b7a) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

## 18.6.0

### Patch Changes

- [#2099](https://github.com/commercetools/merchant-center-application-kit/pull/2099) [`d09a154b`](https://github.com/commercetools/merchant-center-application-kit/commit/d09a154b9e74bc180da033acd8e74ac8ed32fc75) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

- Updated dependencies [[`d09a154b`](https://github.com/commercetools/merchant-center-application-kit/commit/d09a154b9e74bc180da033acd8e74ac8ed32fc75)]:
  - @commercetools-frontend/constants@18.6.0
  - @commercetools-frontend/sentry@18.6.0

## 18.5.6

### Patch Changes

- [`ca4ea6eb`](https://github.com/commercetools/merchant-center-application-kit/commit/ca4ea6eb17c14bf015a8448248c58881e005ac99) [#2085](https://github.com/commercetools/merchant-center-application-kit/pull/2085) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

- Updated dependencies [[`ca4ea6eb`](https://github.com/commercetools/merchant-center-application-kit/commit/ca4ea6eb17c14bf015a8448248c58881e005ac99)]:
  - @commercetools-frontend/constants@18.5.6
  - @commercetools-frontend/sentry@18.5.6

## 18.5.2

### Patch Changes

- [`7f26c54e`](https://github.com/commercetools/merchant-center-application-kit/commit/7f26c54e55eff8aeac786ec0d011d36e40b0d263) [#2066](https://github.com/commercetools/merchant-center-application-kit/pull/2066) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update all dependencies

- Updated dependencies [[`7f26c54e`](https://github.com/commercetools/merchant-center-application-kit/commit/7f26c54e55eff8aeac786ec0d011d36e40b0d263)]:
  - @commercetools-frontend/constants@18.5.2
  - @commercetools-frontend/sentry@18.5.2

## 18.5.1

### Patch Changes

- [`bb2ceac2`](https://github.com/commercetools/merchant-center-application-kit/commit/bb2ceac229b94836482dbed57824d679a9cbd5d6) [#2062](https://github.com/commercetools/merchant-center-application-kit/pull/2062) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

- Updated dependencies [[`bb2ceac2`](https://github.com/commercetools/merchant-center-application-kit/commit/bb2ceac229b94836482dbed57824d679a9cbd5d6)]:
  - @commercetools-frontend/constants@18.5.1
  - @commercetools-frontend/sentry@18.5.1

## 18.4.1

### Patch Changes

- [`074ec33d`](https://github.com/commercetools/merchant-center-application-kit/commit/074ec33d97282fc9750fd59ccceb33ff0430da41) [#2053](https://github.com/commercetools/merchant-center-application-kit/pull/2053) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

- Updated dependencies [[`074ec33d`](https://github.com/commercetools/merchant-center-application-kit/commit/074ec33d97282fc9750fd59ccceb33ff0430da41)]:
  - @commercetools-frontend/sentry@18.4.1

## 18.4.0

### Patch Changes

- [`eb2fbb22`](https://github.com/commercetools/merchant-center-application-kit/commit/eb2fbb2279eff99048c91da352a69e1883eb54af) [#2044](https://github.com/commercetools/merchant-center-application-kit/pull/2044) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

- Updated dependencies [[`eb2fbb22`](https://github.com/commercetools/merchant-center-application-kit/commit/eb2fbb2279eff99048c91da352a69e1883eb54af)]:
  - @commercetools-frontend/constants@18.4.0
  - @commercetools-frontend/sentry@18.4.0

## 18.2.2

### Patch Changes

- Updated dependencies [[`27b6690c`](https://github.com/commercetools/merchant-center-application-kit/commit/27b6690c75c9b83bb11ffcf83251b039a6f06cf0)]:
  - @commercetools-frontend/constants@18.2.2
  - @commercetools-frontend/sentry@18.2.2

## 18.1.4

### Patch Changes

- Updated dependencies [[`c9589f5e`](https://github.com/commercetools/merchant-center-application-kit/commit/c9589f5e3d1fd18393c7bf501c3b23b8ec402804)]:
  - @commercetools-frontend/sentry@18.1.4

## 18.1.0

### Patch Changes

- [`3bf32993`](https://github.com/commercetools/merchant-center-application-kit/commit/3bf329935a109a73a7c33580fdf618e60fdbcc2c) [#1971](https://github.com/commercetools/merchant-center-application-kit/pull/1971) Thanks [@tdeekens](https://github.com/tdeekens)! - Add internal opt-in support for combining feature flag adapters.

- Updated dependencies [[`3bf32993`](https://github.com/commercetools/merchant-center-application-kit/commit/3bf329935a109a73a7c33580fdf618e60fdbcc2c)]:
  - @commercetools-frontend/constants@18.1.0
  - @commercetools-frontend/sentry@18.1.0

## 17.10.1

### Patch Changes

- [`5557c5c`](https://github.com/commercetools/merchant-center-application-kit/commit/5557c5c5744bf34a981247d04dc2f1117c15767d) [#1976](https://github.com/commercetools/merchant-center-application-kit/pull/1976) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

- Updated dependencies [[`5557c5c`](https://github.com/commercetools/merchant-center-application-kit/commit/5557c5c5744bf34a981247d04dc2f1117c15767d)]:
  - @commercetools-frontend/constants@17.10.1
  - @commercetools-frontend/sentry@17.10.1

## 17.10.0

### Minor Changes

- [`d86c2e8`](https://github.com/commercetools/merchant-center-application-kit/commit/d86c2e86179aca2729d92fa18545241e2bf36fca) [#1934](https://github.com/commercetools/merchant-center-application-kit/pull/1934) Thanks [@emmenko](https://github.com/emmenko)! - Introduce a new **experimental opt-in** feature to authenticate the application for local development, using an OIDC-like workflow.

  > Disclaimer: this is an opt-in experimental feature. Use it at your own risk.
  > We want to test this feature internally first. Until then, we discourage you to try it out.

  The feature can be enabled by setting the `ENABLE_OIDC_FOR_DEVELOPMENT=true` environment variable.

  In addition to that, we have a new package `@commercetools-frontend/cypress`, to include some useful commands for testing Custom Applications.

### Patch Changes

- Updated dependencies [[`d86c2e8`](https://github.com/commercetools/merchant-center-application-kit/commit/d86c2e86179aca2729d92fa18545241e2bf36fca)]:
  - @commercetools-frontend/constants@17.10.0
  - @commercetools-frontend/sentry@17.10.0

## 17.9.0

### Patch Changes

- Updated dependencies [[`4f7e081`](https://github.com/commercetools/merchant-center-application-kit/commit/4f7e081c001e285e8f4c7771894f5d09509daf8e)]:
  - @commercetools-frontend/constants@17.9.0
  - @commercetools-frontend/sentry@17.9.0

## 17.8.0

### Patch Changes

- [`48a9886`](https://github.com/commercetools/merchant-center-application-kit/commit/48a98861dcf4193041e02e8ac11eb2940826f5d0) [#1954](https://github.com/commercetools/merchant-center-application-kit/pull/1954) Thanks [@tdeekens](https://github.com/tdeekens)! - chore: update dependencies across packages

* [`4971a78`](https://github.com/commercetools/merchant-center-application-kit/commit/4971a78438fb4d2ca5487764192a0bb1ffc3b18e) [#1952](https://github.com/commercetools/merchant-center-application-kit/pull/1952) Thanks [@tdeekens](https://github.com/tdeekens)! - chore: add and apply fixes via manypkg for automatic mono-repo validation

* Updated dependencies [[`48a9886`](https://github.com/commercetools/merchant-center-application-kit/commit/48a98861dcf4193041e02e8ac11eb2940826f5d0), [`4971a78`](https://github.com/commercetools/merchant-center-application-kit/commit/4971a78438fb4d2ca5487764192a0bb1ffc3b18e)]:
  - @commercetools-frontend/sentry@17.8.0

## 17.7.1

### Patch Changes

- [`f6f3c5e`](https://github.com/commercetools/merchant-center-application-kit/commit/f6f3c5ebd08226fd4eca22aec5c39791cf5c5d6a) [#1935](https://github.com/commercetools/merchant-center-application-kit/pull/1935) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

- Updated dependencies [[`f6f3c5e`](https://github.com/commercetools/merchant-center-application-kit/commit/f6f3c5ebd08226fd4eca22aec5c39791cf5c5d6a)]:
  - @commercetools-frontend/sentry@17.7.1

## 17.7.0

### Minor Changes

- [`b9fe353`](https://github.com/commercetools/merchant-center-application-kit/commit/b9fe353046fc6998c2bb43c80609db07cb88900a) [#1922](https://github.com/commercetools/merchant-center-application-kit/pull/1922) Thanks [@emmenko](https://github.com/emmenko)! - Fetch permissions for menu links using a separate query field `allPermissionsForAllApplications`.

### Patch Changes

- [`1ec4379`](https://github.com/commercetools/merchant-center-application-kit/commit/1ec4379938b093d4444ec9e4079524c48afd4a42) [#1923](https://github.com/commercetools/merchant-center-application-kit/pull/1923) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

## 17.6.2

### Patch Changes

- [`1a96e83`](https://github.com/commercetools/merchant-center-application-kit/commit/1a96e831c94250e10de61dee40e682a77313445f) [#1905](https://github.com/commercetools/merchant-center-application-kit/pull/1905) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

- Updated dependencies [[`1a96e83`](https://github.com/commercetools/merchant-center-application-kit/commit/1a96e831c94250e10de61dee40e682a77313445f)]:
  - @commercetools-frontend/sentry@17.6.2

## 17.6.0

### Patch Changes

- [`2287813`](https://github.com/commercetools/merchant-center-application-kit/commit/2287813c19a54b7edb7005d417c5f6a7b34cad1f) [#1871](https://github.com/commercetools/merchant-center-application-kit/pull/1871) Thanks [@emmenko](https://github.com/emmenko)! - Compile and bundle packages using [preconstruct](https://preconstruct.tools)

- Updated dependencies [[`2287813`](https://github.com/commercetools/merchant-center-application-kit/commit/2287813c19a54b7edb7005d417c5f6a7b34cad1f)]:
  - @commercetools-frontend/constants@17.6.0
  - @commercetools-frontend/sentry@17.6.0

## 17.4.1

### Patch Changes

- [`ec9e10f`](https://github.com/commercetools/merchant-center-application-kit/commit/ec9e10fde15351cc7cb825aaebb53cdb6e00e0d9) [#1889](https://github.com/commercetools/merchant-center-application-kit/pull/1889) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

- Updated dependencies [[`ec9e10f`](https://github.com/commercetools/merchant-center-application-kit/commit/ec9e10fde15351cc7cb825aaebb53cdb6e00e0d9)]:
  - @commercetools-frontend/sentry@17.4.1

## 17.3.1

### Patch Changes

- [`89c4464`](https://github.com/commercetools/merchant-center-application-kit/commit/89c4464c334dd6c3922d031872286ad3bea8cf67) [#1872](https://github.com/commercetools/merchant-center-application-kit/pull/1872) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update all dependencies

- Updated dependencies [[`89c4464`](https://github.com/commercetools/merchant-center-application-kit/commit/89c4464c334dd6c3922d031872286ad3bea8cf67)]:
  - @commercetools-frontend/sentry@17.3.1

## 17.3.0

### Minor Changes

- [`cefef43`](https://github.com/commercetools/merchant-center-application-kit/commit/cefef435e646e7c91dcf41c0f8ff7b94b5a7f3c8) [#1869](https://github.com/commercetools/merchant-center-application-kit/pull/1869) Thanks [@fuchodeveloper](https://github.com/fuchodeveloper)! - add user business role custom dimension tracking

### Patch Changes

- [`71c9111`](https://github.com/commercetools/merchant-center-application-kit/commit/71c9111308832009d1a27e91e4f2d2da4c53367c) [#1866](https://github.com/commercetools/merchant-center-application-kit/pull/1866) Thanks [@emmenko](https://github.com/emmenko)! - Update to uikit v10.39.8

- Updated dependencies [[`71c9111`](https://github.com/commercetools/merchant-center-application-kit/commit/71c9111308832009d1a27e91e4f2d2da4c53367c)]:
  - @commercetools-frontend/constants@17.3.0
  - @commercetools-frontend/sentry@17.3.0

## 17.2.1

### Patch Changes

- [`310e98c`](https://github.com/commercetools/merchant-center-application-kit/commit/310e98c39c0b6479175b7685b3f29ea0a5baa22b) Thanks [@emmenko](https://github.com/emmenko)! - Update dependencies (https://github.com/commercetools/merchant-center-application-kit/pull/1857)

- Updated dependencies [[`310e98c`](https://github.com/commercetools/merchant-center-application-kit/commit/310e98c39c0b6479175b7685b3f29ea0a5baa22b)]:
  - @commercetools-frontend/constants@17.2.1
  - @commercetools-frontend/sentry@17.2.1

## 17.2.0

### Minor Changes

- [`5967db7`](https://github.com/commercetools/merchant-center-application-kit/commit/5967db7fe27c0b322de96067ae19de7225a9aaec) [#1850](https://github.com/commercetools/merchant-center-application-kit/pull/1850) Thanks [@adnasa](https://github.com/adnasa)! - expand `FetchProjectExtensionsNavbar` to query `installedApplications`

### Patch Changes

- [`e0ec004`](https://github.com/commercetools/merchant-center-application-kit/commit/e0ec004d611f93b24f015120d09f6f18389b219f) [#1854](https://github.com/commercetools/merchant-center-application-kit/pull/1854) Thanks [@emmenko](https://github.com/emmenko)! - chore: update deps

- Updated dependencies [[`e0ec004`](https://github.com/commercetools/merchant-center-application-kit/commit/e0ec004d611f93b24f015120d09f6f18389b219f), [`e519929`](https://github.com/commercetools/merchant-center-application-kit/commit/e519929415f225ff28731f068bebb8facad868f8)]:
  - @commercetools-frontend/constants@17.2.0
  - @commercetools-frontend/sentry@17.2.0

## 17.1.1

### Patch Changes

- [`bacc091`](https://github.com/commercetools/merchant-center-application-kit/commit/bacc091506dedb58fadaa4008fc93381a5e9b212) [#1836](https://github.com/commercetools/merchant-center-application-kit/pull/1836) Thanks [@emmenko](https://github.com/emmenko)! - Always infer MC API URL from origin when running behind the MC Proxy.

- Updated dependencies [[`bacc091`](https://github.com/commercetools/merchant-center-application-kit/commit/bacc091506dedb58fadaa4008fc93381a5e9b212)]:
  - @commercetools-frontend/constants@17.1.1
  - @commercetools-frontend/sentry@17.1.1

## 17.1.0

### Patch Changes

- Updated dependencies [[`5d9d5da`](https://github.com/commercetools/merchant-center-application-kit/commit/5d9d5da44364fe5590b67be21ac3630e177326e3), [`6059b9a`](https://github.com/commercetools/merchant-center-application-kit/commit/6059b9af35fbee646d008c393578c83795f10b4f)]:
  - @commercetools-frontend/sentry@17.1.0
  - @commercetools-frontend/constants@17.1.0

## 17.0.1

### Patch Changes

- [`71c5f78`](https://github.com/commercetools/merchant-center-application-kit/commit/71c5f7875c7476e34b65d37046d48ca47e96f12e) [#1795](https://github.com/commercetools/merchant-center-application-kit/pull/1795) Thanks [@renovate](https://github.com/apps/renovate)! - update dependencies

- Updated dependencies [[`f5125b8`](https://github.com/commercetools/merchant-center-application-kit/commit/f5125b8061cb624f950916909e4cb7b0f35594ad), [`71c5f78`](https://github.com/commercetools/merchant-center-application-kit/commit/71c5f7875c7476e34b65d37046d48ca47e96f12e)]:
  - @commercetools-frontend/sentry@17.0.1
  - @commercetools-frontend/constants@17.0.1

## 17.0.0

### Major Changes

- [`e706232`](https://github.com/commercetools/merchant-center-application-kit/commit/e706232c152f3fed9cf44c10a0c4f25b27448a16) [#1805](https://github.com/commercetools/merchant-center-application-kit/pull/1805) Thanks [@emmenko](https://github.com/emmenko)! - Remove `mc-scripts extract-intl` command in favor of the official `@formatjs/cli` package.
  We recommend to update your script to extract Intl messages to use the `formatjs extract` command.

  See full release notes: https://docs.commercetools.com/custom-applications/releases/2020-10-14-custom-applications-v17

* [`873048b`](https://github.com/commercetools/merchant-center-application-kit/commit/873048b1c288ca85a37cf26f7d5d2b10879cfd64) [#1805](https://github.com/commercetools/merchant-center-application-kit/pull/1805) Thanks [@emmenko](https://github.com/emmenko)! - Migrate Apollo dependencies to `@apollo/client` package.

  See full release notes: https://docs.commercetools.com/custom-applications/releases/2020-10-14-custom-applications-v17

- [`633d8c7`](https://github.com/commercetools/merchant-center-application-kit/commit/633d8c7b8ddc2f25128d8249579b7bb287a62e30) [#1805](https://github.com/commercetools/merchant-center-application-kit/pull/1805) Thanks [@emmenko](https://github.com/emmenko)! - Remove the CLI flag `--use-local-assets`. The default behavior of `mc-scripts compile-html` now is to compile the assets locally, which is the only reasonable thing to do.

  Furthermore, the `@commercetools-frontend/mc-http-server` package has been deprecated and won't be published anymore.
  With the `compile-html` command there is no need to have a pre-configured HTTP server anymore.

  When running the `mc-scripts compile-html` command, the `index.html` is compiled for production usage and it lives in the `public` folder, together with the other static assets. This is all you need to deploy your application.
  You can decide to [deploy the Custom Application statically to one of the popular cloud providers](https://docs.commercetools.com/custom-applications/deployment/compiling-a-custom-application#deployment), or serve the files on your own using a static server.

  For example, to run locally the Custom Application using the production bundles:

  ```console
  NODE_ENV=production MC_APP_ENV=development dotenv -- \
    mc-scripts compile-html \
    --transformer @commercetools-frontend/mc-dev-authentication/transformer-local.js

  mc-scripts serve
  ```

### Patch Changes

- Updated dependencies [[`d883e96`](https://github.com/commercetools/merchant-center-application-kit/commit/d883e96ffd076788256d33d833e7f69ffc39f3ac), [`633d8c7`](https://github.com/commercetools/merchant-center-application-kit/commit/633d8c7b8ddc2f25128d8249579b7bb287a62e30)]:
  - @commercetools-frontend/constants@17.0.0
  - @commercetools-frontend/sentry@17.0.0

## 16.18.0

### Minor Changes

- [`78418b9`](https://github.com/commercetools/merchant-center-application-kit/commit/78418b9db14014c7d9c03c8e754ee9d2adb7ffb7) [#1784](https://github.com/commercetools/merchant-center-application-kit/pull/1784) Thanks [@fuchodeveloper](https://github.com/fuchodeveloper)! - Expose `user.businessRole` to application context

### Patch Changes

- Updated dependencies [[`8cdb025`](https://github.com/commercetools/merchant-center-application-kit/commit/8cdb02591b718406c910a2c4128d4be3dfe24785)]:
  - @commercetools-frontend/sentry@16.18.0

## 16.17.0

### Patch Changes

- [`178ff31`](https://github.com/commercetools/merchant-center-application-kit/commit/178ff317426e0cfcfe1c0adf42a9eada3b134642) [#1734](https://github.com/commercetools/merchant-center-application-kit/pull/1734) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update all dependencies

- Updated dependencies [[`786c697`](https://github.com/commercetools/merchant-center-application-kit/commit/786c6978c1febf927db6b45c758498b72e8e48be), [`9bc8558`](https://github.com/commercetools/merchant-center-application-kit/commit/9bc85581d336c7d75fda5dc82a1c02f32f16c1fb)]:
  - @commercetools-frontend/sentry@16.17.0

## 16.16.4

### Patch Changes

- [`d8915a8`](https://github.com/commercetools/merchant-center-application-kit/commit/d8915a8b29ac940839720d5912a1ef0050b9ada5) [#1713](https://github.com/commercetools/merchant-center-application-kit/pull/1713) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update dependency @testing-library/react to v11

  Added support for both @testing-library/react to v11 and v10.

- Updated dependencies [[`4fff00c`](https://github.com/commercetools/merchant-center-application-kit/commit/4fff00c24bf74d853170400951cfb1892567f313)]:
  - @commercetools-frontend/sentry@16.16.4

## 16.16.1

### Patch Changes

- [`bc15ac2`](https://github.com/commercetools/merchant-center-application-kit/commit/bc15ac2f6d53d4c8e0d53ceb6c1a0e5ba0f5353e) [#1692](https://github.com/commercetools/merchant-center-application-kit/pull/1692) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update all dependencies

* [`f23655a`](https://github.com/commercetools/merchant-center-application-kit/commit/f23655a681fd54fca9757e0b62727c38aaa813ad) [#1552](https://github.com/commercetools/merchant-center-application-kit/pull/1552) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update dependency graphql-cli to v4

* Updated dependencies [[`bc15ac2`](https://github.com/commercetools/merchant-center-application-kit/commit/bc15ac2f6d53d4c8e0d53ceb6c1a0e5ba0f5353e)]:
  - @commercetools-frontend/sentry@16.16.1

## 16.16.0

### Patch Changes

- [`f144292`](https://github.com/commercetools/merchant-center-application-kit/commit/f1442921650ca4e6c9bf61ce31bda2b63e72038a) [#1673](https://github.com/commercetools/merchant-center-application-kit/pull/1673) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update all dependencies

- Updated dependencies [[`f144292`](https://github.com/commercetools/merchant-center-application-kit/commit/f1442921650ca4e6c9bf61ce31bda2b63e72038a)]:
  - @commercetools-frontend/constants@16.16.0
  - @commercetools-frontend/sentry@16.16.0

## 16.15.9

### Patch Changes

- Updated dependencies [[`564cd91`](https://github.com/commercetools/merchant-center-application-kit/commit/564cd9186d23ea34886d1c41718486e16d3ca90e)]:
  - @commercetools-frontend/constants@16.15.9
  - @commercetools-frontend/sentry@16.15.9

## 16.15.8

### Patch Changes

- [`bb95246`](https://github.com/commercetools/merchant-center-application-kit/commit/bb95246be446aa0431b3b7d3e48979159e5cbd5c) [#1665](https://github.com/commercetools/merchant-center-application-kit/pull/1665) Thanks [@emmenko](https://github.com/emmenko)! - Fix image regex settings connector to set `isLoading` to `false` by default. Additionally, you can now pass a `skip` option to the `<ProjectExtensionProviderForImageRegex>` component, to skip fetching the image regex settings.

- Updated dependencies [[`c62261f`](https://github.com/commercetools/merchant-center-application-kit/commit/c62261f80e17fb63467eed6328e41764d3e9a50e)]:
  - @commercetools-frontend/sentry@16.15.8

## 16.15.3

### Patch Changes

- [`6d98245`](https://github.com/commercetools/merchant-center-application-kit/commit/6d98245615ddb83e805e5cc2cc0620920b4a71c7) [#1643](https://github.com/commercetools/merchant-center-application-kit/pull/1643) Thanks [@emmenko](https://github.com/emmenko)! - Update copyright date to 2020 in LICENSE files

- Updated dependencies [[`6d98245`](https://github.com/commercetools/merchant-center-application-kit/commit/6d98245615ddb83e805e5cc2cc0620920b4a71c7)]:
  - @commercetools-frontend/constants@16.15.3
  - @commercetools-frontend/sentry@16.15.3

## 16.15.2

### Patch Changes

- [`0f3dcc3`](https://github.com/commercetools/merchant-center-application-kit/commit/0f3dcc38c81a5fb3c668faecce9a13057f66a66b) [#1638](https://github.com/commercetools/merchant-center-application-kit/pull/1638) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

- Updated dependencies [[`0f3dcc3`](https://github.com/commercetools/merchant-center-application-kit/commit/0f3dcc38c81a5fb3c668faecce9a13057f66a66b)]:
  - @commercetools-frontend/constants@16.15.2
  - @commercetools-frontend/sentry@16.15.2

## 16.15.0

### Patch Changes

- [`cc8b37b`](https://github.com/commercetools/merchant-center-application-kit/commit/cc8b37bf85d4683a605a6c3233100627e670ebe7) [#1627](https://github.com/commercetools/merchant-center-application-kit/pull/1627) Thanks [@renovate](https://github.com/apps/renovate)! - chore: update dependencies

* [`33baf25`](https://github.com/commercetools/merchant-center-application-kit/commit/33baf25a5990d7bb292e88e4040e11bff4669b2c) [#1634](https://github.com/commercetools/merchant-center-application-kit/pull/1634) Thanks [@emmenko](https://github.com/emmenko)! - Update description of schema properties of the application config

* Updated dependencies [[`cc8b37b`](https://github.com/commercetools/merchant-center-application-kit/commit/cc8b37bf85d4683a605a6c3233100627e670ebe7), [`33baf25`](https://github.com/commercetools/merchant-center-application-kit/commit/33baf25a5990d7bb292e88e4040e11bff4669b2c)]:
  - @commercetools-frontend/sentry@16.15.0
  - @commercetools-frontend/constants@16.15.0

## 16.14.0

### Patch Changes

- [`779100b`](https://github.com/commercetools/merchant-center-application-kit/commit/779100b432ad448eefec311f31f87891f35489f6) [#1608](https://github.com/commercetools/merchant-center-application-kit/pull/1608) Thanks [@renovate](https://github.com/apps/renovate)! - Update all dependencies

* [`4168061`](https://github.com/commercetools/merchant-center-application-kit/commit/41680612042d476422776e5eaa254450bf874581) [#1618](https://github.com/commercetools/merchant-center-application-kit/pull/1618) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

* Updated dependencies [[`779100b`](https://github.com/commercetools/merchant-center-application-kit/commit/779100b432ad448eefec311f31f87891f35489f6), [`387cab5`](https://github.com/commercetools/merchant-center-application-kit/commit/387cab543fd607b72256f759597f90efd10b64c8), [`4168061`](https://github.com/commercetools/merchant-center-application-kit/commit/41680612042d476422776e5eaa254450bf874581)]:
  - @commercetools-frontend/sentry@16.14.0
  - @commercetools-frontend/constants@16.14.0

## 16.12.0

### Patch Changes

- [`fa6386c`](https://github.com/commercetools/merchant-center-application-kit/commit/fa6386c347df0505235c199232353bc315a47c81) [#1587](https://github.com/commercetools/merchant-center-application-kit/pull/1587) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

- Updated dependencies [[`fa6386c`](https://github.com/commercetools/merchant-center-application-kit/commit/fa6386c347df0505235c199232353bc315a47c81)]:
  - @commercetools-frontend/constants@16.12.0
  - @commercetools-frontend/sentry@16.12.0

## 16.10.0

### Patch Changes

- Updated dependencies [[`f8f8609`](https://github.com/commercetools/merchant-center-application-kit/commit/f8f86098687c8cecaaec1b13debabe290b007b58)]:
  - @commercetools-frontend/sentry@16.10.0

## 16.9.1

### Patch Changes

- [`f92ec54`](https://github.com/commercetools/merchant-center-application-kit/commit/f92ec54e78edb668e8dff53342e8542e96d8c319) [#1551](https://github.com/commercetools/merchant-center-application-kit/pull/1551) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

* [`92b1637`](https://github.com/commercetools/merchant-center-application-kit/commit/92b16375d22e0395ae5278bcf874e5532ad8248c) [#1555](https://github.com/commercetools/merchant-center-application-kit/pull/1555) Thanks [@renovate](https://github.com/apps/renovate)! - Remove unnecessary `@types/moment-timezone` package.

* Updated dependencies [[`f92ec54`](https://github.com/commercetools/merchant-center-application-kit/commit/f92ec54e78edb668e8dff53342e8542e96d8c319)]:
  - @commercetools-frontend/constants@16.9.1
  - @commercetools-frontend/sentry@16.9.1

## 16.9.0

### Minor Changes

- [`b01419d`](https://github.com/commercetools/merchant-center-application-kit/commit/b01419d37881a8d5234ed977364e01c29b92e74b) [#1547](https://github.com/commercetools/merchant-center-application-kit/pull/1547) Thanks [@tdeekens](https://github.com/tdeekens)! - feat(app-shell): fetch organization name with owner

### Patch Changes

- [`ccbabfd`](https://github.com/commercetools/merchant-center-application-kit/commit/ccbabfdc75972aedcc12e833cc958b5585cb6d60) [#1549](https://github.com/commercetools/merchant-center-application-kit/pull/1549) Thanks [@tdeekens](https://github.com/tdeekens)! - chore: update deps to prepare for release

- Updated dependencies [[`ccbabfd`](https://github.com/commercetools/merchant-center-application-kit/commit/ccbabfdc75972aedcc12e833cc958b5585cb6d60)]:
  - @commercetools-frontend/sentry@16.9.0

## 16.8.8

### Patch Changes

- [`0925da6`](https://github.com/commercetools/merchant-center-application-kit/commit/0925da6f11e35cc712cc12337716f846a67c0e4c) [#1537](https://github.com/commercetools/merchant-center-application-kit/pull/1537) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

- Updated dependencies [[`0925da6`](https://github.com/commercetools/merchant-center-application-kit/commit/0925da6f11e35cc712cc12337716f846a67c0e4c)]:
  - @commercetools-frontend/constants@16.8.8
  - @commercetools-frontend/sentry@16.8.8

## 16.8.6

### Patch Changes

- [`9391762`](https://github.com/commercetools/merchant-center-application-kit/commit/939176298df3558970a267b6e6478051a355ffae) [#1530](https://github.com/commercetools/merchant-center-application-kit/pull/1530) Thanks [@emmenko](https://github.com/emmenko)! - Update `@commercetools-uikit/*` packages to `10.21.0`

- Updated dependencies [[`9391762`](https://github.com/commercetools/merchant-center-application-kit/commit/939176298df3558970a267b6e6478051a355ffae)]:
  - @commercetools-frontend/constants@16.8.6
  - @commercetools-frontend/sentry@16.8.6

## 16.8.5

### Patch Changes

- [`a66fb1f`](https://github.com/commercetools/merchant-center-application-kit/commit/a66fb1f37a06271b0fad0b2a3f6ea41c61455f0e) [#1518](https://github.com/commercetools/merchant-center-application-kit/pull/1518) Thanks [@tdeekens](https://github.com/tdeekens)! - Update remaining dependencies

## 16.8.4

### Patch Changes

- [`6ffe293`](https://github.com/commercetools/merchant-center-application-kit/commit/6ffe29312433e357ac6c57ce39e98cf9cba49ba5) [#1508](https://github.com/commercetools/merchant-center-application-kit/pull/1508) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

## 16.8.3

### Patch Changes

- Updated dependencies [[`10c9a89`](https://github.com/commercetools/merchant-center-application-kit/commit/10c9a89ce96c1748e84505e65266577fbea890e3)]:
  - @commercetools-frontend/constants@16.8.3
  - @commercetools-frontend/sentry@16.8.3
