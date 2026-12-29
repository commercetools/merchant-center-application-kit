# @commercetools-frontend/application-config

## 27.20.2

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@27.20.2

## 27.20.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@27.20.1

## 27.20.0

### Minor Changes

- [#4248](https://github.com/commercetools/merchant-center-application-kit/pull/4248) [`62fe08b`](https://github.com/commercetools/merchant-center-application-kit/commit/62fe08b8503e9f2fe704456c046f95a898d08915) Thanks [@ByronDWall](https://github.com/ByronDWall)! - Raise the minimum supported Node.js version to `^22.23.5 || ^24.22.3 || >=26.15.1`.

  Node.js 26 releases before 26.15.1 are affected by CVE-2026-143945, a remote code execution vulnerability in `JSON.parse`. Only the Node.js 26 minimum changes; the Node.js 22 and 24 minimums stay the same.

  This is released as a minor version as a security exception. If you run Custom Applications or Custom Views on Node.js 26, upgrade to Node.js 26.15.1 or newer and rebuild your images.

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@27.20.0

## 27.19.0

### Patch Changes

- Updated dependencies [[`55d62f4`](https://github.com/commercetools/merchant-center-application-kit/commit/55d62f4c246896ed4a7f6bc6f752d6c96dd47f97)]:
  - @commercetools-frontend/constants@27.19.0

## 27.18.0

### Minor Changes

- [#4233](https://github.com/commercetools/merchant-center-application-kit/pull/4233) [`8c8012d`](https://github.com/commercetools/merchant-center-application-kit/commit/8c8012d22b3996ba124ee497fe846c2c27f32fff) Thanks [@kark](https://github.com/kark)! - Add an `exports` map so the package resolves under native Node ESM.

  The package had no `exports` field, so `@commercetools-frontend/application-config/ssr` was a plain directory. Node's ESM loader refuses directory imports (`ERR_UNSUPPORTED_DIR_IMPORT`), which broke any consumer that runs or bundles the package without a bundler that resolves directories, such as `tsx` or `node dist/index.mjs`. Vite and other bundlers already handled it, so the problem only appeared in backend services.

  The map exposes the root entry and the `./ssr` entry with `types`, `node`, `import` and `require` conditions, pointing at the existing `dist` builds. A `./package.json` entry and a `./*` wildcard keep existing deep imports working.

  No code changes: the same files are served, only the resolution rules differ.

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@27.18.0

## 27.17.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@27.17.1

## 27.17.0

### Patch Changes

- [#4209](https://github.com/commercetools/merchant-center-application-kit/pull/4209) [`e9d468b`](https://github.com/commercetools/merchant-center-application-kit/commit/e9d468b08996834c54b0784487344efab5b81436) Thanks [@misama-ct](https://github.com/misama-ct)! - Raise the minimum version of dependency `dompurify` from `^3.0.0` to `^3.4.17`, so that installs no longer resolve a version affected by the DOMPurify security advisories fixed up to 3.4.17. The newest of them ([GHSA-55q2-fjhq-7xh7](https://github.com/advisories/GHSA-55q2-fjhq-7xh7), [GHSA-6688-9rhm-gjv2](https://github.com/advisories/GHSA-6688-9rhm-gjv2), [GHSA-mrv2-3pqr-j5jr](https://github.com/advisories/GHSA-mrv2-3pqr-j5jr), [GHSA-c6gr-qvv4-5v3f](https://github.com/advisories/GHSA-c6gr-qvv4-5v3f)) concern the `IN_PLACE` mode, hooks, and the `application/xhtml+xml` parser type, which the SVG sanitizer of `application-config` does not use.

- Updated dependencies []:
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

- Updated dependencies []:
  - @commercetools-frontend/constants@27.16.0

## 27.15.0

### Patch Changes

- Updated dependencies [[`b5c257f`](https://github.com/commercetools/merchant-center-application-kit/commit/b5c257f2e43fd5f129a77e708b64531a7861ecae), [`c8d0b8e`](https://github.com/commercetools/merchant-center-application-kit/commit/c8d0b8eca76a95bed0ddd4725a2b3f2b1013f6eb)]:
  - @commercetools-frontend/constants@27.15.0

## 27.14.0

### Patch Changes

- Updated dependencies [[`787b02c`](https://github.com/commercetools/merchant-center-application-kit/commit/787b02c52a2d8850ead2f28c1d0ede241dec8e81)]:
  - @commercetools-frontend/constants@27.14.0

## 27.13.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@27.13.0

## 27.12.0

### Patch Changes

- Updated dependencies [[`43ed645`](https://github.com/commercetools/merchant-center-application-kit/commit/43ed645d245a5479a55c49a48f5ddb759f1b54d1)]:
  - @commercetools-frontend/constants@27.12.0

## 27.11.4

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@27.11.4

## 27.11.3

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@27.11.3

## 27.11.2

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@27.11.2

## 27.11.1

### Patch Changes

- [#4165](https://github.com/commercetools/merchant-center-application-kit/pull/4165) [`0e20dd5`](https://github.com/commercetools/merchant-center-application-kit/commit/0e20dd5d1b9e1c839d5d4d3c331cf838f64507d7) Thanks [@emmenko](https://github.com/emmenko)! - Configure menu group for local development

- Updated dependencies [[`0e20dd5`](https://github.com/commercetools/merchant-center-application-kit/commit/0e20dd5d1b9e1c839d5d4d3c331cf838f64507d7)]:
  - @commercetools-frontend/constants@27.11.1

## 27.11.0

### Minor Changes

- [#4164](https://github.com/commercetools/merchant-center-application-kit/pull/4164) [`fc1906c`](https://github.com/commercetools/merchant-center-application-kit/commit/fc1906c9ef094eb2577d6fd1e47586b6c9bc1343) Thanks [@emmenko](https://github.com/emmenko)! - Support special entry points format with prefix

- [#4156](https://github.com/commercetools/merchant-center-application-kit/pull/4156) [`4684a40`](https://github.com/commercetools/merchant-center-application-kit/commit/4684a406fb63d0a9693525d95a4ec3ad3b5a0f82) Thanks [@emmenko](https://github.com/emmenko)! - Support routing for new top-level route

### Patch Changes

- Updated dependencies [[`fc1906c`](https://github.com/commercetools/merchant-center-application-kit/commit/fc1906c9ef094eb2577d6fd1e47586b6c9bc1343), [`4684a40`](https://github.com/commercetools/merchant-center-application-kit/commit/4684a406fb63d0a9693525d95a4ec3ad3b5a0f82)]:
  - @commercetools-frontend/constants@27.11.0

## 27.10.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@27.10.0

## 27.9.6

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@27.9.6

## 27.9.5

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@27.9.5

## 27.9.4

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@27.9.4

## 27.9.3

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@27.9.3

## 27.9.2

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@27.9.2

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

- Updated dependencies []:
  - @commercetools-frontend/constants@27.9.1

## 27.9.0

### Patch Changes

- Updated dependencies [[`1c22248`](https://github.com/commercetools/merchant-center-application-kit/commit/1c2224895cfbabf27670d0b5f4db8c5052705f28)]:
  - @commercetools-frontend/constants@27.9.0

## 27.8.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@27.8.0

## 27.7.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@27.7.1

## 27.7.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@27.7.0

## 27.6.3

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@27.6.3

## 27.6.2

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@27.6.2

## 27.6.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@27.6.1

## 27.6.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@27.6.0

## 27.5.4

### Patch Changes

- [#4009](https://github.com/commercetools/merchant-center-application-kit/pull/4009) [`fae9486`](https://github.com/commercetools/merchant-center-application-kit/commit/fae9486539443d6d66a053290ff70dcf482c7254) Thanks [@ByronDWall](https://github.com/ByronDWall)! - Scope the `rollup` pnpm override to `rollup@^4` so it only affects Rollup 4.x consumers.

  The unscoped `"rollup": "^4.59.0"` override introduced in 27.5.3 forced `@preconstruct/cli`'s `rollup@^2` dependency to resolve to Rollup 4.x. Rollup 4 no longer emits `Object.defineProperty(exports, '__esModule', { value: true })` in CJS output by default, which broke `jest.spyOn` on namespace imports (`import * as X from 'module'`) in downstream consumers.

- Updated dependencies [[`fae9486`](https://github.com/commercetools/merchant-center-application-kit/commit/fae9486539443d6d66a053290ff70dcf482c7254)]:
  - @commercetools-frontend/constants@27.5.4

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
  - @commercetools-frontend/constants@27.5.3

## 27.5.2

### Patch Changes

- [#3993](https://github.com/commercetools/merchant-center-application-kit/pull/3993) [`241d4b2`](https://github.com/commercetools/merchant-center-application-kit/commit/241d4b2ee47dcea78b436111b3dbc76213dcafca) Thanks [@abreu-ct](https://github.com/abreu-ct)! - Allow module resolution from outside of workspace.

- Updated dependencies []:
  - @commercetools-frontend/constants@27.5.2

## 27.5.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@27.5.1

## 27.5.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@27.5.0

## 27.4.2

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@27.4.2

## 27.4.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@27.4.1

## 27.4.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@27.4.0

## 27.3.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@27.3.0

## 27.2.0

### Patch Changes

- Updated dependencies [[`f9e80c7`](https://github.com/commercetools/merchant-center-application-kit/commit/f9e80c720718697ab5b11745a19c23617c6fe6be)]:
  - @commercetools-frontend/constants@27.2.0

## 27.1.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@27.1.0

## 27.0.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@27.0.0

## 26.1.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@26.1.0

## 26.0.2

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@26.0.2

## 26.0.1

### Patch Changes

- [#3941](https://github.com/commercetools/merchant-center-application-kit/pull/3941) [`65cc17a`](https://github.com/commercetools/merchant-center-application-kit/commit/65cc17a46dab1e4375b7e5d8e5454ff0aee7d5ff) Thanks [@ByronDWall](https://github.com/ByronDWall)! - fix(security): update `ajv` to 8.18.0 (ReDoS fix) and `@flopflip/*` to 15.1.7 (resolves transitive `lodash` prototype pollution via 4.17.23).

  The remaining reported vulnerabilities (`minimatch` via `serve-handler` and `inflight` via `react-dev-utils`) have no upstream fix available. Both are transitive dependencies of `mc-scripts` dev-only build tooling and pose negligible security risk as they are not included in production bundles.

- Updated dependencies []:
  - @commercetools-frontend/constants@26.0.1

## 26.0.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@26.0.0

## 25.2.0

### Patch Changes

- [#3923](https://github.com/commercetools/merchant-center-application-kit/pull/3923) [`3b47e62`](https://github.com/commercetools/merchant-center-application-kit/commit/3b47e62fc0d7f63ac9fbf05fba907e4ac5705f41) Thanks [@tylermorrisford](https://github.com/tylermorrisford)! - Adds overrides for two transient dependencies.

- [#3922](https://github.com/commercetools/merchant-center-application-kit/pull/3922) [`4d19484`](https://github.com/commercetools/merchant-center-application-kit/commit/4d19484452f0955c84ecd4d13f1949bdfbdeadbf) Thanks [@tylermorrisford](https://github.com/tylermorrisford)! - Adds override for transient dependency security issue.

- [#3918](https://github.com/commercetools/merchant-center-application-kit/pull/3918) [`08c578c`](https://github.com/commercetools/merchant-center-application-kit/commit/08c578c9e956392f5c4e1c0c3c6a7f6fee1806c0) Thanks [@tylermorrisford](https://github.com/tylermorrisford)! - Security fixes applied to application-config and react-notifications.

- [#3924](https://github.com/commercetools/merchant-center-application-kit/pull/3924) [`a19546c`](https://github.com/commercetools/merchant-center-application-kit/commit/a19546c7d145da501b8e6d922664c2adaafad524) Thanks [@tylermorrisford](https://github.com/tylermorrisford)! - Adds override for tar package version.

- [#3917](https://github.com/commercetools/merchant-center-application-kit/pull/3917) [`d817733`](https://github.com/commercetools/merchant-center-application-kit/commit/d8177335fb7d007e7bd798d9752becfb1cf3c055) Thanks [@tylermorrisford](https://github.com/tylermorrisford)! - Security fixes applied to application-config.

- Updated dependencies [[`3b47e62`](https://github.com/commercetools/merchant-center-application-kit/commit/3b47e62fc0d7f63ac9fbf05fba907e4ac5705f41), [`4d19484`](https://github.com/commercetools/merchant-center-application-kit/commit/4d19484452f0955c84ecd4d13f1949bdfbdeadbf), [`a19546c`](https://github.com/commercetools/merchant-center-application-kit/commit/a19546c7d145da501b8e6d922664c2adaafad524)]:
  - @commercetools-frontend/constants@25.2.0

## 25.1.0

### Patch Changes

- Updated dependencies [[`086d7e3`](https://github.com/commercetools/merchant-center-application-kit/commit/086d7e3ef99d692b342950f557bf9e7e72392f4f)]:
  - @commercetools-frontend/constants@25.1.0

## 25.0.0

### Patch Changes

- Updated dependencies [[`95dba14`](https://github.com/commercetools/merchant-center-application-kit/commit/95dba1403532fd8b871afab2d5bce13cf0707731)]:
  - @commercetools-frontend/constants@25.0.0

## 24.13.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@24.13.0

## 24.12.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@24.12.0

## 24.11.0

### Patch Changes

- Updated dependencies [[`9ca3b44`](https://github.com/commercetools/merchant-center-application-kit/commit/9ca3b44b82de969318fa5cf6d520bf08795047dd)]:
  - @commercetools-frontend/constants@24.11.0

## 24.10.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@24.10.0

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
  - @commercetools-frontend/constants@24.9.0

## 24.8.1

### Patch Changes

- [#3858](https://github.com/commercetools/merchant-center-application-kit/pull/3858) [`bc7aafe`](https://github.com/commercetools/merchant-center-application-kit/commit/bc7aafe0215a6bcf18042eb0c6700271a2391eed) Thanks [@emmenko](https://github.com/emmenko)! - Include cdn url in connect-src (CSP) to allow devtools to load source maps

- Updated dependencies []:
  - @commercetools-frontend/constants@24.8.1

## 24.8.0

### Patch Changes

- [#3639](https://github.com/commercetools/merchant-center-application-kit/pull/3639) [`f2d1596`](https://github.com/commercetools/merchant-center-application-kit/commit/f2d1596c3b8d88105b543e8c2a7c76062549f74a) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies to latest minor versions, see https://github.com/commercetools/merchant-center-application-kit/pull/3639 for details

- Updated dependencies []:
  - @commercetools-frontend/constants@24.8.0

## 24.7.2

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@24.7.2

## 24.7.1

### Patch Changes

- [#3841](https://github.com/commercetools/merchant-center-application-kit/pull/3841) [`bc07e1c`](https://github.com/commercetools/merchant-center-application-kit/commit/bc07e1cd4eb389251f12f3d77a8030fac02dd96a) Thanks [@ByronDWall](https://github.com/ByronDWall)! - Enable configuration of `media-src` content security policy in `headers.csp['media-src']` field of `custom-application-config.mjs` and `custom-view-config.mjs`

- Updated dependencies []:
  - @commercetools-frontend/constants@24.7.1

## 24.7.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@24.7.0

## 24.6.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@24.6.0

## 24.5.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@24.5.0

## 24.4.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@24.4.0

## 24.3.0

### Patch Changes

- Updated dependencies [[`81e9331`](https://github.com/commercetools/merchant-center-application-kit/commit/81e93311e89d898d881ceb82726d850faae931e9), [`77f85fc`](https://github.com/commercetools/merchant-center-application-kit/commit/77f85fced3ef6f7c95d505fa84f98d3f10a41b0e)]:
  - @commercetools-frontend/constants@24.3.0

## 24.2.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@24.2.1

## 24.2.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@24.2.0

## 24.1.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@24.1.0

## 24.0.0

### Major Changes

- [#3687](https://github.com/commercetools/merchant-center-application-kit/pull/3687) [`552de5e`](https://github.com/commercetools/merchant-center-application-kit/commit/552de5e6d40bd9d7f1b5d51ea4892ad1a2a448ae) Thanks [@kark](https://github.com/kark)! - Upgrade UI Kit to React 19.

  From this version onwards, this is the minimum version an application using this library should be depending on.

### Patch Changes

- Updated dependencies [[`552de5e`](https://github.com/commercetools/merchant-center-application-kit/commit/552de5e6d40bd9d7f1b5d51ea4892ad1a2a448ae)]:
  - @commercetools-frontend/constants@24.0.0

## 23.4.0

### Patch Changes

- Updated dependencies [[`96c7db1`](https://github.com/commercetools/merchant-center-application-kit/commit/96c7db1c8bf57adc1042efc7aacc696dfb102d0d)]:
  - @commercetools-frontend/constants@23.4.0

## 23.3.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@23.3.0

## 23.2.3

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@23.2.3

## 23.2.2

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@23.2.2

## 23.2.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@23.2.1

## 23.2.0

### Patch Changes

- [#3728](https://github.com/commercetools/merchant-center-application-kit/pull/3728) [`55bf796`](https://github.com/commercetools/merchant-center-application-kit/commit/55bf7965c817f43f3536cb87724d5600fda3fccf) Thanks [@renovate](https://github.com/apps/renovate)! - Upgrade `dompurify` to v3

- Updated dependencies []:
  - @commercetools-frontend/constants@23.2.0

## 23.1.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@23.1.0

## 23.0.0

### Major Changes

- [#3530](https://github.com/commercetools/merchant-center-application-kit/pull/3530) [`18ace8a`](https://github.com/commercetools/merchant-center-application-kit/commit/18ace8a93b90efe4c47ac18c6cc9b424372f6d65) Thanks [@emmenko](https://github.com/emmenko)! - Drop support for Node.js `v16`, which reached EOL. The minimal required version is `v18` but we recommend to use `v20` or `v22` if possible, as `v18` will also reach EOL mid of 2025.

- [#3530](https://github.com/commercetools/merchant-center-application-kit/pull/3530) [`18ace8a`](https://github.com/commercetools/merchant-center-application-kit/commit/18ace8a93b90efe4c47ac18c6cc9b424372f6d65) Thanks [@emmenko](https://github.com/emmenko)! - Migrate to Vite `v6`. If you have Vite enabled via `ENABLE_EXPERIMENTAL_VITE_BUNDLER` and you are using `vite` as a dependency, make sure you upgrade to `v6` (see [Migration from v4](https://v5.vite.dev/guide/migration.html) and [Migration from v5](https://vite.dev/guide/migration.html)).

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@23.0.0

## 22.42.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@22.42.1

## 22.42.0

### Minor Changes

- [#3722](https://github.com/commercetools/merchant-center-application-kit/pull/3722) [`f4607a3`](https://github.com/commercetools/merchant-center-application-kit/commit/f4607a38465855904d59f4ef5c03796b78c3a669) Thanks [@emmenko](https://github.com/emmenko)! - Packages are built using the `bundler` option for TypeScript's `moduleResolution`.
  This is the recommended option for libraries to have more optimized bundles and have better compatibility.

  This also helps solving a compatibility issue with Emotion's version `11.14.0`.

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@22.42.0

## 22.41.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@22.41.0

## 22.40.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@22.40.0

## 22.39.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@22.39.1

## 22.39.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@22.39.0

## 22.38.3

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@22.38.3

## 22.38.2

### Patch Changes

- Updated dependencies [[`f158094`](https://github.com/commercetools/merchant-center-application-kit/commit/f15809419de1cc278484ab07b542eacd99dbf499)]:
  - @commercetools-frontend/constants@22.38.2

## 22.38.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@22.38.1

## 22.38.0

### Patch Changes

- [#3684](https://github.com/commercetools/merchant-center-application-kit/pull/3684) [`455cccf`](https://github.com/commercetools/merchant-center-application-kit/commit/455cccfdbac803fd7f821c6127635c1b2e593f27) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

- [#3671](https://github.com/commercetools/merchant-center-application-kit/pull/3671) [`a435e7f`](https://github.com/commercetools/merchant-center-application-kit/commit/a435e7fda60f05557b740b27f8c14d3c5ce1060e) Thanks [@renovate](https://github.com/apps/renovate)! - Update UI Kit dependencies to v19.20.1

- [#3688](https://github.com/commercetools/merchant-center-application-kit/pull/3688) [`9fde2af`](https://github.com/commercetools/merchant-center-application-kit/commit/9fde2afe40616d728cef32d34d39f682a1bf4e31) Thanks [@emmenko](https://github.com/emmenko)! - Adjust links to docs in schema files. Mark `headers.strictTransportSecurity` as deprecated.

- Updated dependencies [[`9fde2af`](https://github.com/commercetools/merchant-center-application-kit/commit/9fde2afe40616d728cef32d34d39f682a1bf4e31)]:
  - @commercetools-frontend/constants@22.38.0

## 22.37.0

### Minor Changes

- [#3669](https://github.com/commercetools/merchant-center-application-kit/pull/3669) [`5583f0c`](https://github.com/commercetools/merchant-center-application-kit/commit/5583f0cbd9b09e7382a81c57df33dac80420cceb) Thanks [@emmenko](https://github.com/emmenko)! - Upgrade `consmiconfig` to `v9`.

  This is mostly an internal change to load the config using async/await and to use the `cosmiconfig-typescript-loader`.

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/constants@22.37.0

## 22.36.0

### Minor Changes

- [#3666](https://github.com/commercetools/merchant-center-application-kit/pull/3666) [`57ef01b`](https://github.com/commercetools/merchant-center-application-kit/commit/57ef01b81e27f1ae5e5a1f2c18ed27f1eb9cb1be) Thanks [@emmenko](https://github.com/emmenko)! - Remove unsupported cloud identifiers

- [#3636](https://github.com/commercetools/merchant-center-application-kit/pull/3636) [`1f67b19`](https://github.com/commercetools/merchant-center-application-kit/commit/1f67b1976ff0cb36409a4303523bae95c35e850f) Thanks [@mustafaasif2](https://github.com/mustafaasif2)! - Remove support for locale `zh-CN`

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@22.36.0
  - @commercetools-frontend/constants@22.36.0

## 22.35.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@22.35.1
  - @commercetools-frontend/constants@22.35.1

## 22.35.0

### Patch Changes

- [#3628](https://github.com/commercetools/merchant-center-application-kit/pull/3628) [`8e5b0cf`](https://github.com/commercetools/merchant-center-application-kit/commit/8e5b0cf6584b9205df39977745f29db0fdb13c44) Thanks [@emmenko](https://github.com/emmenko)! - The cloud identifiers for AWS regions have been renamed to `aws-eu` and `aws-us`.

  For backwards compatibility the value `aws-fra` and `aws-ohio` still work.

- Updated dependencies [[`be08ecc`](https://github.com/commercetools/merchant-center-application-kit/commit/be08ecc1607ef0a2eecb5d8272fc634d2c297a21)]:
  - @commercetools-frontend/constants@22.35.0
  - @commercetools-frontend/babel-preset-mc-app@22.35.0

## 22.34.0

### Patch Changes

- Updated dependencies [[`e27a447`](https://github.com/commercetools/merchant-center-application-kit/commit/e27a447ba610aa54290224e9a504d47a34149ea0)]:
  - @commercetools-frontend/constants@22.34.0
  - @commercetools-frontend/babel-preset-mc-app@22.34.0

## 22.33.0

### Minor Changes

- [#3610](https://github.com/commercetools/merchant-center-application-kit/pull/3610) [`c699f1b`](https://github.com/commercetools/merchant-center-application-kit/commit/c699f1bd797f52764944e18dc5e138f22f25a79b) Thanks [@mustafaasif2](https://github.com/mustafaasif2)! - Extends the cloudIdentifier configuration property enabling Custom Applications and Custom Views to use the Azure EU environment

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@22.33.0
  - @commercetools-frontend/constants@22.33.0

## 22.32.2

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@22.32.2
  - @commercetools-frontend/constants@22.32.2

## 22.32.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@22.32.1
  - @commercetools-frontend/constants@22.32.1

## 22.32.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@22.32.0
  - @commercetools-frontend/constants@22.32.0

## 22.31.0

### Patch Changes

- [#3584](https://github.com/commercetools/merchant-center-application-kit/pull/3584) [`2fe2e11`](https://github.com/commercetools/merchant-center-application-kit/commit/2fe2e119982c7fa347f70ac8e203eb1f1e1743b7) Thanks [@emmenko](https://github.com/emmenko)! - Keep JS comments in type declarations

- Updated dependencies [[`d4a26cd`](https://github.com/commercetools/merchant-center-application-kit/commit/d4a26cd4daba200567486a81b580749a17d648f5)]:
  - @commercetools-frontend/constants@22.31.0
  - @commercetools-frontend/babel-preset-mc-app@22.31.0

## 22.30.3

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@22.30.3
  - @commercetools-frontend/constants@22.30.3

## 22.30.2

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@22.30.2
  - @commercetools-frontend/constants@22.30.2

## 22.30.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@22.30.1
  - @commercetools-frontend/constants@22.30.1

## 22.30.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@22.30.0
  - @commercetools-frontend/constants@22.30.0

## 22.29.0

### Minor Changes

- [#3558](https://github.com/commercetools/merchant-center-application-kit/pull/3558) [`5363548`](https://github.com/commercetools/merchant-center-application-kit/commit/53635480ff4aef9dbc3960970d8d6bc0ba3991ef) Thanks [@CarlosCortizasCT](https://github.com/CarlosCortizasCT)! - Includes a new target for the [cloudIdentifier](https://docs.commercetools.com/merchant-center-customizations/api-reference/custom-application-config#cloudidentifier) configuration property so both Custom Applications and Custom Views can use the upcoming Azure US environment.

### Patch Changes

- [#3539](https://github.com/commercetools/merchant-center-application-kit/pull/3539) [`4bd0fb6`](https://github.com/commercetools/merchant-center-application-kit/commit/4bd0fb65319fde21dafdfee36b7e6c7b7c9a5a52) Thanks [@renovate](https://github.com/apps/renovate)! - Update all dependencies

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@22.29.0
  - @commercetools-frontend/constants@22.29.0

## 22.28.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@22.28.0
  - @commercetools-frontend/constants@22.28.0

## 22.27.0

### Patch Changes

- [#3468](https://github.com/commercetools/merchant-center-application-kit/pull/3468) [`4ab4bf6`](https://github.com/commercetools/merchant-center-application-kit/commit/4ab4bf6035d3c8b419fd439ca445c8f971ea2fc9) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

- Updated dependencies [[`4f00d48`](https://github.com/commercetools/merchant-center-application-kit/commit/4f00d488be6da8689d8cb50ce060250749130013)]:
  - @commercetools-frontend/constants@22.27.0
  - @commercetools-frontend/babel-preset-mc-app@22.27.0

## 22.26.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@22.26.0
  - @commercetools-frontend/constants@22.26.0

## 22.25.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@22.25.1
  - @commercetools-frontend/constants@22.25.1

## 22.25.0

### Patch Changes

- [#3502](https://github.com/commercetools/merchant-center-application-kit/pull/3502) [`b55d4e6`](https://github.com/commercetools/merchant-center-application-kit/commit/b55d4e606a07e5f5ac1522126b77213c67297a0c) Thanks [@Rombelirk](https://github.com/Rombelirk)! - Replace fs.exists with fs.access

- Updated dependencies [[`b5e797f`](https://github.com/commercetools/merchant-center-application-kit/commit/b5e797f4c8a3552b911a16759ee8dd77416cefb2)]:
  - @commercetools-frontend/constants@22.25.0
  - @commercetools-frontend/babel-preset-mc-app@22.25.0

## 22.24.0

### Patch Changes

- [#3491](https://github.com/commercetools/merchant-center-application-kit/pull/3491) [`c2bba1d`](https://github.com/commercetools/merchant-center-application-kit/commit/c2bba1d065b6fd7882e6feb9162d91538962d85d) Thanks [@emmenko](https://github.com/emmenko)! - Adjust links to new docs

- Updated dependencies [[`2431917`](https://github.com/commercetools/merchant-center-application-kit/commit/2431917db9ee4297e58717924779855f556e38cb), [`c2bba1d`](https://github.com/commercetools/merchant-center-application-kit/commit/c2bba1d065b6fd7882e6feb9162d91538962d85d)]:
  - @commercetools-frontend/constants@22.24.0
  - @commercetools-frontend/babel-preset-mc-app@22.24.0

## 22.23.3

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@22.23.3
  - @commercetools-frontend/constants@22.23.3

## 22.23.2

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@22.23.2
  - @commercetools-frontend/constants@22.23.2

## 22.23.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@22.23.1
  - @commercetools-frontend/constants@22.23.1

## 22.23.0

### Patch Changes

- [#3435](https://github.com/commercetools/merchant-center-application-kit/pull/3435) [`e7299e2`](https://github.com/commercetools/merchant-center-application-kit/commit/e7299e265ceb8579ed4901adddcb2fde791c62db) Thanks [@renovate](https://github.com/apps/renovate)! - Update all dependencies

- Updated dependencies [[`5fa5dd6`](https://github.com/commercetools/merchant-center-application-kit/commit/5fa5dd6d29f0974a97718f86259f6e717d5fdb5e), [`aa60c8e`](https://github.com/commercetools/merchant-center-application-kit/commit/aa60c8ed4d7e873485b6c7be80cc93ed988cca07)]:
  - @commercetools-frontend/constants@22.23.0
  - @commercetools-frontend/babel-preset-mc-app@22.23.0

## 22.22.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@22.22.0
  - @commercetools-frontend/constants@22.22.0

## 22.21.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@22.21.0
  - @commercetools-frontend/constants@22.21.0

## 22.20.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@22.20.0
  - @commercetools-frontend/constants@22.20.0

## 22.19.0

### Patch Changes

- Updated dependencies [[`dc2b492db`](https://github.com/commercetools/merchant-center-application-kit/commit/dc2b492db5e727d263017679a6fb4c5c61c1c01f), [`325224ea5`](https://github.com/commercetools/merchant-center-application-kit/commit/325224ea5de9517065cf1c6f70cfef8e28b6eb51)]:
  - @commercetools-frontend/constants@22.19.0
  - @commercetools-frontend/babel-preset-mc-app@22.19.0

## 22.18.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@22.18.0
  - @commercetools-frontend/constants@22.18.0

## 22.17.2

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@22.17.2
  - @commercetools-frontend/constants@22.17.2

## 22.17.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@22.17.1
  - @commercetools-frontend/constants@22.17.1

## 22.17.0

### Minor Changes

- [#3379](https://github.com/commercetools/merchant-center-application-kit/pull/3379) [`d2e3a2236`](https://github.com/commercetools/merchant-center-application-kit/commit/d2e3a22361140ee77b4aa7f624d7b2b71de35bab) Thanks [@tylermorrisford](https://github.com/tylermorrisford)! - Update all logos in `assets/logos/`, all logos in `assets/images/` and embedded logo in `application.html`.

### Patch Changes

- [#3387](https://github.com/commercetools/merchant-center-application-kit/pull/3387) [`047e44e01`](https://github.com/commercetools/merchant-center-application-kit/commit/047e44e0119032707f6a1feac8846f58d4d44f28) Thanks [@emmenko](https://github.com/emmenko)! - Include missing JSON schema files in package bundle.

- Updated dependencies [[`d2e3a2236`](https://github.com/commercetools/merchant-center-application-kit/commit/d2e3a22361140ee77b4aa7f624d7b2b71de35bab)]:
  - @commercetools-frontend/babel-preset-mc-app@22.17.0
  - @commercetools-frontend/constants@22.17.0

## 22.16.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@22.16.0
  - @commercetools-frontend/constants@22.16.0

## 22.15.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@22.15.1
  - @commercetools-frontend/constants@22.15.1

## 22.15.0

### Patch Changes

- [#3351](https://github.com/commercetools/merchant-center-application-kit/pull/3351) [`72ae1d305`](https://github.com/commercetools/merchant-center-application-kit/commit/72ae1d305ca209d23552d0062f96324e19e40679) Thanks [@emmenko](https://github.com/emmenko)! - Re-export regex for backwards compatibility

- Updated dependencies [[`48f11f9dd`](https://github.com/commercetools/merchant-center-application-kit/commit/48f11f9dd17e977c628206506d2f6af0cee1c269), [`72ae1d305`](https://github.com/commercetools/merchant-center-application-kit/commit/72ae1d305ca209d23552d0062f96324e19e40679)]:
  - @commercetools-frontend/constants@22.15.0
  - @commercetools-frontend/babel-preset-mc-app@22.15.0

## 22.14.3

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@22.14.3
  - @commercetools-frontend/constants@22.14.3

## 22.14.2

### Patch Changes

- Updated dependencies [[`483fae792`](https://github.com/commercetools/merchant-center-application-kit/commit/483fae792f1e85a20ba7959fe937d4e9faa30efd)]:
  - @commercetools-frontend/constants@22.14.2
  - @commercetools-frontend/babel-preset-mc-app@22.14.2

## 22.14.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@22.14.1
  - @commercetools-frontend/constants@22.14.1

## 22.14.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@22.14.0
  - @commercetools-frontend/constants@22.14.0

## 22.13.2

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@22.13.2
  - @commercetools-frontend/constants@22.13.2

## 22.13.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@22.13.1
  - @commercetools-frontend/constants@22.13.1

## 22.13.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@22.13.0
  - @commercetools-frontend/constants@22.13.0

## 22.12.0

### Minor Changes

- [#3292](https://github.com/commercetools/merchant-center-application-kit/pull/3292) [`5de8c88ed`](https://github.com/commercetools/merchant-center-application-kit/commit/5de8c88ed385215a88fcf366bf013bcc725bf87a) Thanks [@CarlosCortizasCT](https://github.com/CarlosCortizasCT)! - Add new helper functions `computeCustomViewPermissionsKeys` and `computeCustomViewResourceAccesses` to compute the permission names for Custom Views.

- [#3291](https://github.com/commercetools/merchant-center-application-kit/pull/3291) [`d3f4c91f1`](https://github.com/commercetools/merchant-center-application-kit/commit/d3f4c91f179a0f44801370e3d807b31e352a6ca2) Thanks [@kark](https://github.com/kark)! - Enhance the functionality of the `mc-scripts config:sync` command to support custom views.

### Patch Changes

- Updated dependencies [[`d3f4c91f1`](https://github.com/commercetools/merchant-center-application-kit/commit/d3f4c91f179a0f44801370e3d807b31e352a6ca2)]:
  - @commercetools-frontend/constants@22.12.0
  - @commercetools-frontend/babel-preset-mc-app@22.12.0

## 22.11.0

### Patch Changes

- Updated dependencies [[`0375328b1`](https://github.com/commercetools/merchant-center-application-kit/commit/0375328b1c84dd6065270b5fb991db134fa53016)]:
  - @commercetools-frontend/constants@22.11.0
  - @commercetools-frontend/babel-preset-mc-app@22.11.0

## 22.10.0

### Minor Changes

- [#3272](https://github.com/commercetools/merchant-center-application-kit/pull/3272) [`deed7bafc`](https://github.com/commercetools/merchant-center-application-kit/commit/deed7bafcb70b8ec2258d4c752f7e81b7eccf079) Thanks [@CarlosCortizasCT](https://github.com/CarlosCortizasCT)! - We refactored the formatter functions to transform entry points to resource access names so it uses simplified names only for Custom Views (upcoming feature).

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@22.10.0
  - @commercetools-frontend/constants@22.10.0

## 22.9.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@22.9.1
  - @commercetools-frontend/constants@22.9.1

## 22.9.0

### Patch Changes

- Updated dependencies [[`6023ff29e`](https://github.com/commercetools/merchant-center-application-kit/commit/6023ff29eb52ab322303065657c643100ecc4fa1)]:
  - @commercetools-frontend/constants@22.9.0
  - @commercetools-frontend/babel-preset-mc-app@22.9.0

## 22.8.4

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@22.8.4
  - @commercetools-frontend/constants@22.8.4

## 22.8.3

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@22.8.3
  - @commercetools-frontend/constants@22.8.3

## 22.8.2

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@22.8.2
  - @commercetools-frontend/constants@22.8.2

## 22.8.1

### Patch Changes

- [#3235](https://github.com/commercetools/merchant-center-application-kit/pull/3235) [`ec2c26677`](https://github.com/commercetools/merchant-center-application-kit/commit/ec2c26677f0aa6119d9f8eff247f620720a4d8ee) Thanks [@emmenko](https://github.com/emmenko)! - Fix regression when parsing links for the account applications

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@22.8.1
  - @commercetools-frontend/constants@22.8.1

## 22.8.0

### Minor Changes

- [#3175](https://github.com/commercetools/merchant-center-application-kit/pull/3175) [`bd9df94b5`](https://github.com/commercetools/merchant-center-application-kit/commit/bd9df94b565faf308f82bd39d6ca4ebf5892ed9f) Thanks [@CarlosCortizasCT](https://github.com/CarlosCortizasCT)! - Support loading and parsing of new config for Custom Views

### Patch Changes

- [#3082](https://github.com/commercetools/merchant-center-application-kit/pull/3082) [`e29ab64b6`](https://github.com/commercetools/merchant-center-application-kit/commit/e29ab64b6032ff42bdb2254ef4e57d16291a45db) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

- Updated dependencies [[`bd9df94b5`](https://github.com/commercetools/merchant-center-application-kit/commit/bd9df94b565faf308f82bd39d6ca4ebf5892ed9f), [`e29ab64b6`](https://github.com/commercetools/merchant-center-application-kit/commit/e29ab64b6032ff42bdb2254ef4e57d16291a45db), [`e29ab64b6`](https://github.com/commercetools/merchant-center-application-kit/commit/e29ab64b6032ff42bdb2254ef4e57d16291a45db)]:
  - @commercetools-frontend/constants@22.8.0
  - @commercetools-frontend/babel-preset-mc-app@22.8.0

## 22.7.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@22.7.1

## 22.7.0

### Minor Changes

- [#3181](https://github.com/commercetools/merchant-center-application-kit/pull/3181) [`69667013c`](https://github.com/commercetools/merchant-center-application-kit/commit/69667013c73636d0d0ce7ac97da3780a004ff7b6) Thanks [@emmenko](https://github.com/emmenko)! - Support new application locale `pt-BR`

### Patch Changes

- [#3181](https://github.com/commercetools/merchant-center-application-kit/pull/3181) [`69667013c`](https://github.com/commercetools/merchant-center-application-kit/commit/69667013c73636d0d0ce7ac97da3780a004ff7b6) Thanks [@emmenko](https://github.com/emmenko)! - Update UI Kit dependencies

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@22.7.0

## 22.6.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@22.6.0

## 22.5.0

### Minor Changes

- [#3143](https://github.com/commercetools/merchant-center-application-kit/pull/3143) [`6b6f15623`](https://github.com/commercetools/merchant-center-application-kit/commit/6b6f15623f06dc7a301bbdddee2757303dd223d9) Thanks [@kark](https://github.com/kark)! - Enable reading `applicationId` value from Custom Application config and sending it as a new `application_id` claim (when `team_id` claim is also provided)

### Patch Changes

- [#3147](https://github.com/commercetools/merchant-center-application-kit/pull/3147) [`bcfe23393`](https://github.com/commercetools/merchant-center-application-kit/commit/bcfe23393d3c9ed26fd2e1c36d3c610c359dec2e) Thanks [@kark](https://github.com/kark)! - Read `applicationId` from `env.production` rather than `env.development`

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@22.5.0

## 22.4.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@22.4.0

## 22.3.4

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@22.3.4

## 22.3.3

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@22.3.3

## 22.3.2

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@22.3.2

## 22.3.1

### Patch Changes

- [#3098](https://github.com/commercetools/merchant-center-application-kit/pull/3098) [`d8b48486a`](https://github.com/commercetools/merchant-center-application-kit/commit/d8b48486a46bc9638544ca88e1cac588c88e8be9) Thanks [@Rhotimee](https://github.com/Rhotimee)! - Add cloud identifier for CN prod

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@22.3.1

## 22.3.0

### Minor Changes

- [#2976](https://github.com/commercetools/merchant-center-application-kit/pull/2976) [`9add8f46b`](https://github.com/commercetools/merchant-center-application-kit/commit/9add8f46b668fb95b2c966a087bfb00c807ab55e) Thanks [@emmenko](https://github.com/emmenko)! - We migrate from Yarn to Pnpm as the package manager for the App Kit repository. As a result of it there were several packages that didn't specify all the needed dependencies. This is fixed now.

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@22.3.0

## 22.2.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@22.2.1

## 22.2.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@22.2.0

## 22.1.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@22.1.0

## 22.0.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@22.0.1

## 22.0.0

### Major Changes

- [#3026](https://github.com/commercetools/merchant-center-application-kit/pull/3026) [`968c3c4d2`](https://github.com/commercetools/merchant-center-application-kit/commit/968c3c4d21e0caeb98334f5d905213dbdd9b208d) Thanks [@emmenko](https://github.com/emmenko)! - Upgrade following dependencies to major versions:

  - `jest` to `v29.x`.
  - `jsdom` to `v21.x`.
  - `eslint-plugin-jest` to `v27.x`.

  # Migration

  The package `@commercetools-frontend/jest-preset-mc-app` contains most of the updates and migration changes.

  We don't expect any specific migration effort besides updating all Jest dependencies to their latest version (including possible Jest plugins being used).

  However, there are a couple of possible necessary updates to consider:

  - [Jest snapshots format changed a bit](https://jestjs.io/docs/upgrading-to-jest29#snapshot-format). You might need to update your snapshots by passing the option `-u` to the Jest command.
  - The ESLint plugin for Jest might yield some new errors due to its breaking changes. See [changelog](https://github.com/jest-community/eslint-plugin-jest/blob/main/CHANGELOG.md#2700-2022-08-28).

  For more detailed information about upgrading Jest, please refer to the official guides:

  - [From v27 to v28](https://jestjs.io/docs/28.x/upgrading-to-jest28)
  - [From v28 to v29](https://jestjs.io/docs/upgrading-to-jest29)

- [#3039](https://github.com/commercetools/merchant-center-application-kit/pull/3039) [`76ba54c16`](https://github.com/commercetools/merchant-center-application-kit/commit/76ba54c164dbac75ef3e3962292933b06f4843e7) Thanks [@emmenko](https://github.com/emmenko)! - Drop support for Node.js `v14`. Make sure you use Node.js `v16` or `>=v18`.

### Patch Changes

- Updated dependencies [[`76ba54c16`](https://github.com/commercetools/merchant-center-application-kit/commit/76ba54c164dbac75ef3e3962292933b06f4843e7)]:
  - @commercetools-frontend/babel-preset-mc-app@22.0.0

## 21.25.2

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@21.25.2

## 21.25.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@21.25.1

## 21.25.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@21.25.0

## 21.24.3

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@21.24.3

## 21.24.2

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@21.24.2

## 21.24.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@21.24.1

## 21.24.0

### Minor Changes

- [#3012](https://github.com/commercetools/merchant-center-application-kit/pull/3012) [`7074d035c`](https://github.com/commercetools/merchant-center-application-kit/commit/7074d035c1c540b330bd772355ed9e30d522a2c5) Thanks [@emmenko](https://github.com/emmenko)! - Support referencing Intl messages `${intl:}` that use [Transifex's Structured JSON format](https://help.transifex.com/en/articles/6220899-structured-json).

### Patch Changes

- [#2992](https://github.com/commercetools/merchant-center-application-kit/pull/2992) [`e42f8d903`](https://github.com/commercetools/merchant-center-application-kit/commit/e42f8d9037626d51abc2b5611ff5939c549cca73) Thanks [@emmenko](https://github.com/emmenko)! - Reorder imports

- [#2974](https://github.com/commercetools/merchant-center-application-kit/pull/2974) [`007cb8a04`](https://github.com/commercetools/merchant-center-application-kit/commit/007cb8a04d2d4813d6b1bd6001abd5e6b30c0de6) Thanks [@renovate](https://github.com/apps/renovate)! - Update all dependencies

- Updated dependencies [[`a78e9684d`](https://github.com/commercetools/merchant-center-application-kit/commit/a78e9684d038b0c708d52338fc052e9e6d8fe440)]:
  - @commercetools-frontend/babel-preset-mc-app@21.24.0

## 21.23.10

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@21.23.10

## 21.23.9

### Patch Changes

- [#2979](https://github.com/commercetools/merchant-center-application-kit/pull/2979) [`6dcd48525`](https://github.com/commercetools/merchant-center-application-kit/commit/6dcd48525a9943ea7348345f32ae218a5154867b) Thanks [@emmenko](https://github.com/emmenko)! - Refine engine version requirements for Nodejs to be `14.x || >=16.0.0`

- Updated dependencies [[`6dcd48525`](https://github.com/commercetools/merchant-center-application-kit/commit/6dcd48525a9943ea7348345f32ae218a5154867b)]:
  - @commercetools-frontend/babel-preset-mc-app@21.23.9

## 21.23.8

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@21.23.8

## 21.23.7

### Patch Changes

- [#2960](https://github.com/commercetools/merchant-center-application-kit/pull/2960) [`4377b3642`](https://github.com/commercetools/merchant-center-application-kit/commit/4377b3642c08fd9480016a287a18ada780191ad6) Thanks [@emmenko](https://github.com/emmenko)! - Update dependencies

- Updated dependencies [[`4377b3642`](https://github.com/commercetools/merchant-center-application-kit/commit/4377b3642c08fd9480016a287a18ada780191ad6)]:
  - @commercetools-frontend/babel-preset-mc-app@21.23.7

## 21.23.6

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@21.23.6

## 21.23.5

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@21.23.5

## 21.23.4

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@21.23.4

## 21.23.3

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@21.23.3

## 21.23.2

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@21.23.2

## 21.23.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@21.23.1

## 21.23.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@21.23.0

## 21.22.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@21.22.1

## 21.22.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@21.22.0

## 21.21.2

### Patch Changes

- [#2918](https://github.com/commercetools/merchant-center-application-kit/pull/2918) [`e52e8a782`](https://github.com/commercetools/merchant-center-application-kit/commit/e52e8a78228677cad28f1649bc4b1af473308a9a) Thanks [@emmenko](https://github.com/emmenko)! - Revert using `workspace:` protocol

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@21.21.2

## 21.21.1

### Patch Changes

- [#2914](https://github.com/commercetools/merchant-center-application-kit/pull/2914) [`63dc7cd5f`](https://github.com/commercetools/merchant-center-application-kit/commit/63dc7cd5f5231a6ae28bad2d64df40a158aa5aab) Thanks [@emmenko](https://github.com/emmenko)! - Remove deprecated and experimental support for `Feature-Policy` header

- [#2881](https://github.com/commercetools/merchant-center-application-kit/pull/2881) [`e3ffe6c11`](https://github.com/commercetools/merchant-center-application-kit/commit/e3ffe6c11ff993296028219ab8c45562dc294963) Thanks [@emmenko](https://github.com/emmenko)! - Use `workspace:` version syntax for link workspace packages

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@21.21.1

## 21.21.0

### Minor Changes

- [#2799](https://github.com/commercetools/merchant-center-application-kit/pull/2799) [`033d95e08`](https://github.com/commercetools/merchant-center-application-kit/commit/033d95e08143eec0ad36040f4989c744ba30302b) Thanks [@kark](https://github.com/kark)! - Enable configuring granular permissions in Custom Applications.

  Additional permissions are defined by adding permission groups in the Custom Application config. [See docs](https://docs.commercetools.com/custom-applications/concepts/oauth-scopes-and-user-permissions#permission-groups).

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@21.21.0

## 21.20.5

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@21.20.5

## 21.20.4

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@21.20.4

## 21.20.3

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@21.20.3

## 21.20.2

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@21.20.2

## 21.20.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@21.20.1

## 21.20.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@21.20.0

## 21.19.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@21.19.0

## 21.18.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@21.18.1

## 21.18.0

### Patch Changes

- [#2834](https://github.com/commercetools/merchant-center-application-kit/pull/2834) [`84c29cebe`](https://github.com/commercetools/merchant-center-application-kit/commit/84c29cebee389ff246fb1d48e2997c8c529a4750) Thanks [@kark](https://github.com/kark)! - Enable proper type inference in `entryPointUriPathToResourceAccesses` and `entryPointUriPathToPermissionKeys` functions

- [#2862](https://github.com/commercetools/merchant-center-application-kit/pull/2862) [`836c86aa1`](https://github.com/commercetools/merchant-center-application-kit/commit/836c86aa187125e0670b2248619a1cbaa094bec2) Thanks [@emmenko](https://github.com/emmenko)! - Sanitize SVG icon only when comparing diffs, as the icon is sanitized in the API. Expose the `sanitizeSvg` logic from the `@commercetools-frontend/application-config`.

- [#2860](https://github.com/commercetools/merchant-center-application-kit/pull/2860) [`53d2c287f`](https://github.com/commercetools/merchant-center-application-kit/commit/53d2c287f7572769b3038893469cde81ef987c39) Thanks [@CarlosCortizasCT](https://github.com/CarlosCortizasCT)! - Fix CSP headers processing at Custom Application build time when using a deployment URL without an ending backslash

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@21.18.0

## 21.17.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@21.17.0

## 21.16.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@21.16.0

## 21.15.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@21.15.0

## 21.14.3

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@21.14.3

## 21.14.2

### Patch Changes

- [#2776](https://github.com/commercetools/merchant-center-application-kit/pull/2776) [`00d9edcb4`](https://github.com/commercetools/merchant-center-application-kit/commit/00d9edcb49a144797ba3690db012e429e88a30fa) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

- Updated dependencies [[`00d9edcb4`](https://github.com/commercetools/merchant-center-application-kit/commit/00d9edcb49a144797ba3690db012e429e88a30fa)]:
  - @commercetools-frontend/babel-preset-mc-app@21.14.2

## 21.14.1

### Patch Changes

- [#2796](https://github.com/commercetools/merchant-center-application-kit/pull/2796) [`91c0da4f9`](https://github.com/commercetools/merchant-center-application-kit/commit/91c0da4f9afa92e44a22c8c3af38f545488d5e44) Thanks [@emmenko](https://github.com/emmenko)! - Allow to pass additional permission group names to the "entry point formatters". Additionally, refine the inferred types.

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@21.14.1

## 21.14.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@21.14.0

## 21.13.1

### Patch Changes

- [`482ad98ee`](https://github.com/commercetools/merchant-center-application-kit/commit/482ad98eeb4570a583d58d476a7902ffe6cc2a94) Thanks [@emmenko](https://github.com/emmenko)! - Nothing changed, the previous release `21.13.0` had an issue publishing to NPM so we're bumping versions to trigger a new release.

- Updated dependencies [[`482ad98ee`](https://github.com/commercetools/merchant-center-application-kit/commit/482ad98eeb4570a583d58d476a7902ffe6cc2a94)]:
  - @commercetools-frontend/babel-preset-mc-app@21.13.1

## 21.13.0

### Patch Changes

- [#2761](https://github.com/commercetools/merchant-center-application-kit/pull/2761) [`d012420e5`](https://github.com/commercetools/merchant-center-application-kit/commit/d012420e563b34a1678693f19905bdd79b2317e2) Thanks [@CarlosCortizasCT](https://github.com/CarlosCortizasCT)! - Update all dependencies

* [#2771](https://github.com/commercetools/merchant-center-application-kit/pull/2771) [`7d97b459e`](https://github.com/commercetools/merchant-center-application-kit/commit/7d97b459e69186cec1df9d837aa265923176e34e) Thanks [@emmenko](https://github.com/emmenko)! - Downgrade `jsdom` to `v16`, until we are able to upgrade to Jest `v28+`

* Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@21.13.0

## 21.12.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@21.12.0

## 21.11.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@21.11.0

## 21.10.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@21.10.0

## 21.9.0

### Patch Changes

- [#2701](https://github.com/commercetools/merchant-center-application-kit/pull/2701) [`22fcb200`](https://github.com/commercetools/merchant-center-application-kit/commit/22fcb2007879bd8b10b0a5b70d02490162554e57) Thanks [@emmenko](https://github.com/emmenko)! - Simplify JSON schema and move validation out of schema. Export some constant values.

* [#2702](https://github.com/commercetools/merchant-center-application-kit/pull/2702) [`69a1fe13`](https://github.com/commercetools/merchant-center-application-kit/commit/69a1fe13362188977c0a9df86754634fdc81a413) Thanks [@emmenko](https://github.com/emmenko)! - Update Babel dependencies

- [#2691](https://github.com/commercetools/merchant-center-application-kit/pull/2691) [`8367e1b7`](https://github.com/commercetools/merchant-center-application-kit/commit/8367e1b71777b29d328e037148439418a66c0a72) Thanks [@emmenko](https://github.com/emmenko)! - Add support in Vite config (experimental feature) to load `.react.svg` files as React components using the SVGR plugin.

- Updated dependencies [[`69a1fe13`](https://github.com/commercetools/merchant-center-application-kit/commit/69a1fe13362188977c0a9df86754634fdc81a413)]:
  - @commercetools-frontend/babel-preset-mc-app@21.9.0

## 21.8.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/babel-preset-mc-app@21.8.1

## 21.8.0

### Minor Changes

- [#2615](https://github.com/commercetools/merchant-center-application-kit/pull/2615) [`d6bfecf1`](https://github.com/commercetools/merchant-center-application-kit/commit/d6bfecf17c0a6a38330943cc5f195f1854248770) Thanks [@kark](https://github.com/kark)! - Provide better support for developing Custom Applications in TypeScript.

  A shared TSConfig file is now available to be used as a base config in your `tsconfig.json` file:

  ```json
  {
    "extends": "@commercetools-frontend/application-config/tsconfig-mc-app.json"
  }
  ```

  Furthermore, we provide a `client.d.ts` declaration file with some basic type shims for importing media assets:

  - `.mod.css` and `.module.css`
  - `.png`
  - `.svg`

  You can include this using the TypeScript triple-slash directives:

  ```ts
  /// <reference types="@commercetools-frontend/application-config/client" />
  ```

  > By default, this is included in the TypeScript starter template `src/index.tsx` entry point file.

  You can also include this in the `tsconfig.json` file in the `compilerOptions.types` field but we don't recommend
  to use that unless you are very familiar with the [implications of using the `types` field](https://www.typescriptlang.org/tsconfig#types).

### Patch Changes

- [#2661](https://github.com/commercetools/merchant-center-application-kit/pull/2661) [`43a9df21`](https://github.com/commercetools/merchant-center-application-kit/commit/43a9df2193000b49a0299c02d5218c50d71567ed) Thanks [@emmenko](https://github.com/emmenko)! - Drop the copyright year from the license files

- Updated dependencies [[`43a9df21`](https://github.com/commercetools/merchant-center-application-kit/commit/43a9df2193000b49a0299c02d5218c50d71567ed)]:
  - @commercetools-frontend/babel-preset-mc-app@21.8.0

## 21.7.0

### Minor Changes

- [#2628](https://github.com/commercetools/merchant-center-application-kit/pull/2628) [`0b3ea758`](https://github.com/commercetools/merchant-center-application-kit/commit/0b3ea7585116df5e981609fc219491dc279b3028) Thanks [@kark](https://github.com/kark)! - Expose a base `tsconfig-mc-app.json` file to be used in a Custom Application TypeScript project.

  In your `tsconfig.json` file, extend the base config from the `@commercetools-frontend/application-config` package:

  ```json
  {
    "extends": "@commercetools-frontend/application-config/tsconfig-mc-app.json"
  }
  ```

## 21.6.0

### Patch Changes

- [#2601](https://github.com/commercetools/merchant-center-application-kit/pull/2601) [`5d0a461d`](https://github.com/commercetools/merchant-center-application-kit/commit/5d0a461d73d23938d4c42d48f985d28b2722019c) Thanks [@ddouglasz](https://github.com/ddouglasz)! - validating entry point uri path should allow two characters

* [#2535](https://github.com/commercetools/merchant-center-application-kit/pull/2535) [`dc5b02eb`](https://github.com/commercetools/merchant-center-application-kit/commit/dc5b02eb6d18e5f8e3904ce609f67306ef5c514c) Thanks [@Rhotimee](https://github.com/Rhotimee)! - Sanitize Icon svg in application config

## 21.5.0

### Patch Changes

- [#2567](https://github.com/commercetools/merchant-center-application-kit/pull/2567) [`3094da2f`](https://github.com/commercetools/merchant-center-application-kit/commit/3094da2fbe03fd8d5731836fa822d609dfccc84e) Thanks [@Rhotimee](https://github.com/Rhotimee)! - Enforce uniqueness for `uriPath` of the submenu links.

* [#2578](https://github.com/commercetools/merchant-center-application-kit/pull/2578) [`3180de7f`](https://github.com/commercetools/merchant-center-application-kit/commit/3180de7fc6a4da6b1925311b9e38bc8aad897e98) Thanks [@emmenko](https://github.com/emmenko)! - Allow to extend the environment types of the `ApplicationRuntimeConfig`.
  This is useful if you want to have the `additionalEnv` properties typed.

  For example, given the following config:

  ```json
  {
    "additionalEnv": {
      "trackingSentry": "https://000@sentry.io/000"
    }
  }
  ```

  You can extend the type as following:

  ```ts
  import type { ApplicationRuntimeConfig } from '@commercetools-frontend/application-config';

  type TMyApplicationRuntimeConfig = ApplicationRuntimeConfig<{
    trackingSentry: string;
  }>;
  ```

## 21.3.4

### Patch Changes

- [#2546](https://github.com/commercetools/merchant-center-application-kit/pull/2546) [`dc76e5a9`](https://github.com/commercetools/merchant-center-application-kit/commit/dc76e5a9a7f875dadf2ed5a11c48a1ddff7b431c) Thanks [@renovate](https://github.com/apps/renovate)! - Upgrade dependencies

- Updated dependencies [[`dc76e5a9`](https://github.com/commercetools/merchant-center-application-kit/commit/dc76e5a9a7f875dadf2ed5a11c48a1ddff7b431c)]:
  - @commercetools-frontend/babel-preset-mc-app@21.3.4

## 21.3.3

### Patch Changes

- [#2540](https://github.com/commercetools/merchant-center-application-kit/pull/2540) [`602822c0`](https://github.com/commercetools/merchant-center-application-kit/commit/602822c03e7ee0bbefdf1385c6120ab3069efe80) Thanks [@emmenko](https://github.com/emmenko)! - Fix computing submenu link `uriPath` when parsing local Custom Application config.

## 21.3.2

### Patch Changes

- Updated dependencies [[`cc7c19d0`](https://github.com/commercetools/merchant-center-application-kit/commit/cc7c19d06e25002e0d35c072b6f9388dd61f87cb)]:
  - @commercetools-frontend/babel-preset-mc-app@21.3.2

## 21.3.0

### Minor Changes

- [#2524](https://github.com/commercetools/merchant-center-application-kit/pull/2524) [`ea1bee4c`](https://github.com/commercetools/merchant-center-application-kit/commit/ea1bee4c8ac0a5bba82dfc596935d4d166faa779) Thanks [@Rhotimee](https://github.com/Rhotimee)! - Expose a new function `getConfigPath` to return the absolute file path of the Custom Application config file.

### Patch Changes

- [#2522](https://github.com/commercetools/merchant-center-application-kit/pull/2522) [`bf57dc32`](https://github.com/commercetools/merchant-center-application-kit/commit/bf57dc3228438f5928e9312fdaa8250580bc6bf0) Thanks [@emmenko](https://github.com/emmenko)! - Parsing the application config now exposes a new field `data` that contains the mapped Custom Application data representation.

* [#2520](https://github.com/commercetools/merchant-center-application-kit/pull/2520) [`6f3a2083`](https://github.com/commercetools/merchant-center-application-kit/commit/6f3a2083efac387e9a2994fbaaeb18914e739aa8) Thanks [@renovate](https://github.com/apps/renovate)! - Upgrade dependencies

* Updated dependencies [[`6f3a2083`](https://github.com/commercetools/merchant-center-application-kit/commit/6f3a2083efac387e9a2994fbaaeb18914e739aa8)]:
  - @commercetools-frontend/babel-preset-mc-app@21.3.0

## 21.2.1

### Patch Changes

- [#2471](https://github.com/commercetools/merchant-center-application-kit/pull/2471) [`dc02733d`](https://github.com/commercetools/merchant-center-application-kit/commit/dc02733dfe14ce864e6efd36c6746892170ade3d) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

## 21.1.2

### Patch Changes

- [#2501](https://github.com/commercetools/merchant-center-application-kit/pull/2501) [`78ab6456`](https://github.com/commercetools/merchant-center-application-kit/commit/78ab6456bf855f8aef647c573e77e279023754d1) Thanks [@CarlosCortizasCT](https://github.com/CarlosCortizasCT)! - Fixed an issue when loading application config file in Windows OS

## 21.0.1

### Patch Changes

- [#2474](https://github.com/commercetools/merchant-center-application-kit/pull/2474) [`e4eeccb1`](https://github.com/commercetools/merchant-center-application-kit/commit/e4eeccb1d9090c4c922d53c897ae23a6467dac78) Thanks [@CarlosCortizasCT](https://github.com/CarlosCortizasCT)! - Allow to use environment variable placeholders for the `entryPointUriPath` field.

## 21.0.0

### Major Changes

- [#2430](https://github.com/commercetools/merchant-center-application-kit/pull/2430) [`bb1f7d75`](https://github.com/commercetools/merchant-center-application-kit/commit/bb1f7d75ff54f7fef05c4d2b3328b88e400b4867) Thanks [@emmenko](https://github.com/emmenko)! - Following breaking changes were introduced:

  - New required fields in the Custom Application config.
  - Menu links structure in Custom Application config changed a bit.
  - The `ENABLE_OIDC_FOR_DEVELOPMENT` is now the default behavior.
  - The deprecated `menu.json` file and the `DEV_ONLY_` props have been removed.

  Note that if you were testing your Custom Application with Cypress, you need to use the `@commercetools-frontend/cypress` package to be able to use the `cy.loginByOidc` command.

  For more information see [Release notes v21](https://docs.commercetools.com/custom-applications/releases/2022-01-31-custom-applications-v21).

* [#2430](https://github.com/commercetools/merchant-center-application-kit/pull/2430) [`bb1f7d75`](https://github.com/commercetools/merchant-center-application-kit/commit/bb1f7d75ff54f7fef05c4d2b3328b88e400b4867) Thanks [@emmenko](https://github.com/emmenko)! - Drop Node.js `v12`. Recommended min Node.js version is `v14` or `v16`.

### Patch Changes

- [#2450](https://github.com/commercetools/merchant-center-application-kit/pull/2450) [`eb8f5b2c`](https://github.com/commercetools/merchant-center-application-kit/commit/eb8f5b2c885a4c3ffc7857a61e50508b429bf964) Thanks [@emmenko](https://github.com/emmenko)! - Update dependencies

* [#2430](https://github.com/commercetools/merchant-center-application-kit/pull/2430) [`bb1f7d75`](https://github.com/commercetools/merchant-center-application-kit/commit/bb1f7d75ff54f7fef05c4d2b3328b88e400b4867) Thanks [@emmenko](https://github.com/emmenko)! - Unset `initialProjectKey` for `account` app.

- [#2430](https://github.com/commercetools/merchant-center-application-kit/pull/2430) [`bb1f7d75`](https://github.com/commercetools/merchant-center-application-kit/commit/bb1f7d75ff54f7fef05c4d2b3328b88e400b4867) Thanks [@emmenko](https://github.com/emmenko)! - Use version range for Babel packages.

- Updated dependencies [[`bb1f7d75`](https://github.com/commercetools/merchant-center-application-kit/commit/bb1f7d75ff54f7fef05c4d2b3328b88e400b4867), [`eb8f5b2c`](https://github.com/commercetools/merchant-center-application-kit/commit/eb8f5b2c885a4c3ffc7857a61e50508b429bf964), [`bb1f7d75`](https://github.com/commercetools/merchant-center-application-kit/commit/bb1f7d75ff54f7fef05c4d2b3328b88e400b4867), [`bb1f7d75`](https://github.com/commercetools/merchant-center-application-kit/commit/bb1f7d75ff54f7fef05c4d2b3328b88e400b4867)]:
  - @commercetools-frontend/babel-preset-mc-app@21.0.0

## 21.0.0-rc.7

### Patch Changes

- Updated dependencies [[`71171d65`](https://github.com/commercetools/merchant-center-application-kit/commit/71171d65c276801d499f9b39923674114dff360c)]:
  - @commercetools-frontend/babel-preset-mc-app@21.0.0-rc.7

## 21.0.0-rc.5

### Patch Changes

- Updated dependencies [[`8c189ad3`](https://github.com/commercetools/merchant-center-application-kit/commit/8c189ad3233b7bf7846e097539f2c47827c79b2b)]:
  - @commercetools-frontend/babel-preset-mc-app@21.0.0-rc.5

## 21.0.0-rc.4

### Patch Changes

- [#2430](https://github.com/commercetools/merchant-center-application-kit/pull/2430) [`5e3ee854`](https://github.com/commercetools/merchant-center-application-kit/commit/5e3ee854b77cb052be448afb5ecc6b2c62b0d712) Thanks [@emmenko](https://github.com/emmenko)! - Unset `initialProjectKey` for `account` app.

## 21.0.0-rc.1

### Patch Changes

- [#2430](https://github.com/commercetools/merchant-center-application-kit/pull/2430) [`5ea8baf1`](https://github.com/commercetools/merchant-center-application-kit/commit/5ea8baf1b2ca2661aac9a6a572d2c8e596ee0b2c) Thanks [@emmenko](https://github.com/emmenko)! - Use version range for Babel packages.

- Updated dependencies [[`5ea8baf1`](https://github.com/commercetools/merchant-center-application-kit/commit/5ea8baf1b2ca2661aac9a6a572d2c8e596ee0b2c)]:
  - @commercetools-frontend/babel-preset-mc-app@21.0.0-rc.1

## 21.0.0-rc.0

### Major Changes

- [#2430](https://github.com/commercetools/merchant-center-application-kit/pull/2430) [`b8fb4cbb`](https://github.com/commercetools/merchant-center-application-kit/commit/b8fb4cbbb8b78ff18af7edf8100703f7f9712187) Thanks [@emmenko](https://github.com/emmenko)! - Following breaking changes were introduced:

  - New required fields in the Custom Application config.
  - Menu links structure in Custom Application config changed a bit.
  - The `ENABLE_OIDC_FOR_DEVELOPMENT` is now the default behavior.
  - The deprecated `menu.json` file and the `DEV_ONLY_` props have been removed.

  Note that if you were testing your Custom Application with Cypress, you need to use the `@commercetools-frontend/cypress` package to be able to use the `cy.loginByOidc` command.

  For more information see [Release notes v21](https://docs.commercetools.com/custom-applications/releases/2022-01-31-custom-applications-v21).

* [#2430](https://github.com/commercetools/merchant-center-application-kit/pull/2430) [`1c363fad`](https://github.com/commercetools/merchant-center-application-kit/commit/1c363fad7ab770a739ac8080358e41ae4af42074) Thanks [@emmenko](https://github.com/emmenko)! - Drop Node.js `v12`. Recommended min Node.js version is `v14` or `v16`.

### Patch Changes

- [#2450](https://github.com/commercetools/merchant-center-application-kit/pull/2450) [`eb8f5b2c`](https://github.com/commercetools/merchant-center-application-kit/commit/eb8f5b2c885a4c3ffc7857a61e50508b429bf964) Thanks [@emmenko](https://github.com/emmenko)! - Update dependencies

- Updated dependencies [[`eb8f5b2c`](https://github.com/commercetools/merchant-center-application-kit/commit/eb8f5b2c885a4c3ffc7857a61e50508b429bf964)]:
  - @commercetools-frontend/babel-preset-mc-app@21.0.0-rc.0

## 20.12.3

### Patch Changes

- [#2434](https://github.com/commercetools/merchant-center-application-kit/pull/2434) [`630ee1b5`](https://github.com/commercetools/merchant-center-application-kit/commit/630ee1b5d0c70c05104eaf4712b1db662fe8f8f7) Thanks [@emmenko](https://github.com/emmenko)! - Lowercase application icons

* [#2433](https://github.com/commercetools/merchant-center-application-kit/pull/2433) [`d65e29e4`](https://github.com/commercetools/merchant-center-application-kit/commit/d65e29e4eea4d1809abaa8cc82cc246c681dfa27) Thanks [@emmenko](https://github.com/emmenko)! - Replace `ts-jest/utils` with `jest-mock`, for using the `mocked` function.

- [#2433](https://github.com/commercetools/merchant-center-application-kit/pull/2433) [`d65e29e4`](https://github.com/commercetools/merchant-center-application-kit/commit/d65e29e4eea4d1809abaa8cc82cc246c681dfa27) Thanks [@emmenko](https://github.com/emmenko)! - Update dependencies

- Updated dependencies [[`d65e29e4`](https://github.com/commercetools/merchant-center-application-kit/commit/d65e29e4eea4d1809abaa8cc82cc246c681dfa27), [`d65e29e4`](https://github.com/commercetools/merchant-center-application-kit/commit/d65e29e4eea4d1809abaa8cc82cc246c681dfa27)]:
  - @commercetools-frontend/babel-preset-mc-app@20.12.3

## 20.12.1

### Patch Changes

- [#2384](https://github.com/commercetools/merchant-center-application-kit/pull/2384) [`cf914004`](https://github.com/commercetools/merchant-center-application-kit/commit/cf9140043ade6edb3ee71a7558b757f5e19bee81) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

- Updated dependencies [[`cf914004`](https://github.com/commercetools/merchant-center-application-kit/commit/cf9140043ade6edb3ee71a7558b757f5e19bee81)]:
  - @commercetools-frontend/babel-preset-mc-app@20.12.1

## 20.12.0

### Minor Changes

- [#2416](https://github.com/commercetools/merchant-center-application-kit/pull/2416) [`f549637b`](https://github.com/commercetools/merchant-center-application-kit/commit/f549637b4a235ecc768ca77710784ddf63d1889b) Thanks [@emmenko](https://github.com/emmenko)! - Add new SVG icons for Custom Applications. Test icon colors with VRT.

## 20.11.0

### Minor Changes

- [#2403](https://github.com/commercetools/merchant-center-application-kit/pull/2403) [`59b72adf`](https://github.com/commercetools/merchant-center-application-kit/commit/59b72adff45d631d751a32541fa23d2d5d795b3f) Thanks [@Rhotimee](https://github.com/Rhotimee)! - Allow to use the "frame-src" directive for `headers.csp` in the Custom Application config.

## 20.10.6

### Patch Changes

- [#2386](https://github.com/commercetools/merchant-center-application-kit/pull/2386) [`d7fcf6fc`](https://github.com/commercetools/merchant-center-application-kit/commit/d7fcf6fc8495d4eae68e0a4f4c1f1b3e0e394454) Thanks [@emmenko](https://github.com/emmenko)! - Upgrade to Yarn v3

- Updated dependencies [[`d7fcf6fc`](https://github.com/commercetools/merchant-center-application-kit/commit/d7fcf6fc8495d4eae68e0a4f4c1f1b3e0e394454)]:
  - @commercetools-frontend/babel-preset-mc-app@20.10.6

## 20.10.4

### Patch Changes

- [#2380](https://github.com/commercetools/merchant-center-application-kit/pull/2380) [`7fa4d7d0`](https://github.com/commercetools/merchant-center-application-kit/commit/7fa4d7d0c560226eba69ccb73c4014879939e8da) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

- Updated dependencies [[`7fa4d7d0`](https://github.com/commercetools/merchant-center-application-kit/commit/7fa4d7d0c560226eba69ccb73c4014879939e8da)]:
  - @commercetools-frontend/babel-preset-mc-app@20.10.4

## 20.10.3

### Patch Changes

- [#2376](https://github.com/commercetools/merchant-center-application-kit/pull/2376) [`9d879503`](https://github.com/commercetools/merchant-center-application-kit/commit/9d879503f7af467729291d66a35625b6e7cbb385) Thanks [@emmenko](https://github.com/emmenko)! - > For commercetools only.

  Allow to use OIDC login when developing against a local running MC API.

* [#2362](https://github.com/commercetools/merchant-center-application-kit/pull/2362) [`f6b3ae02`](https://github.com/commercetools/merchant-center-application-kit/commit/f6b3ae02133927642976f976d2d2fd5eb675ce84) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

* Updated dependencies [[`f6b3ae02`](https://github.com/commercetools/merchant-center-application-kit/commit/f6b3ae02133927642976f976d2d2fd5eb675ce84)]:
  - @commercetools-frontend/babel-preset-mc-app@20.10.3

## 20.10.1

### Patch Changes

- [#2348](https://github.com/commercetools/merchant-center-application-kit/pull/2348) [`3247e604`](https://github.com/commercetools/merchant-center-application-kit/commit/3247e6048533a72c9f64cd316621dd51471cd1a8) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

* [#2342](https://github.com/commercetools/merchant-center-application-kit/pull/2342) [`91ba0910`](https://github.com/commercetools/merchant-center-application-kit/commit/91ba0910ce09ab7f3552fd381983724a63d7243d) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

- [#2356](https://github.com/commercetools/merchant-center-application-kit/pull/2356) [`e34fe076`](https://github.com/commercetools/merchant-center-application-kit/commit/e34fe076aab6681cdcc54622d84123f2c22020e6) Thanks [@ByronDWall](https://github.com/ByronDWall)! - set node version to 16.8 in nvmrc to avoid a bug in node/v8

- Updated dependencies [[`3247e604`](https://github.com/commercetools/merchant-center-application-kit/commit/3247e6048533a72c9f64cd316621dd51471cd1a8), [`91ba0910`](https://github.com/commercetools/merchant-center-application-kit/commit/91ba0910ce09ab7f3552fd381983724a63d7243d), [`e34fe076`](https://github.com/commercetools/merchant-center-application-kit/commit/e34fe076aab6681cdcc54622d84123f2c22020e6)]:
  - @commercetools-frontend/babel-preset-mc-app@20.10.1

## 20.9.4

### Patch Changes

- [#2333](https://github.com/commercetools/merchant-center-application-kit/pull/2333) [`d7b712e4`](https://github.com/commercetools/merchant-center-application-kit/commit/d7b712e44e0dbd7c3d477f08493e3e0004817d79) Thanks [@emmenko](https://github.com/emmenko)! - Localized label field of menu links is optional and defaults to empty array.

* [#2336](https://github.com/commercetools/merchant-center-application-kit/pull/2336) [`8c6c13a7`](https://github.com/commercetools/merchant-center-application-kit/commit/8c6c13a79f91ea9476983e12c48ae834ca4640c1) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

* Updated dependencies [[`8c6c13a7`](https://github.com/commercetools/merchant-center-application-kit/commit/8c6c13a79f91ea9476983e12c48ae834ca4640c1)]:
  - @commercetools-frontend/babel-preset-mc-app@20.9.4

## 20.9.3

### Patch Changes

- [#2318](https://github.com/commercetools/merchant-center-application-kit/pull/2318) [`83f2add2`](https://github.com/commercetools/merchant-center-application-kit/commit/83f2add2a56ba6696c51fd930a0a1dadbf36c134) Thanks [@renovate](https://github.com/apps/renovate)! - Update all dependencies

- Updated dependencies [[`83f2add2`](https://github.com/commercetools/merchant-center-application-kit/commit/83f2add2a56ba6696c51fd930a0a1dadbf36c134)]:
  - @commercetools-frontend/babel-preset-mc-app@20.9.3

## 20.9.2

### Patch Changes

- [#2329](https://github.com/commercetools/merchant-center-application-kit/pull/2329) [`9e6e31f4`](https://github.com/commercetools/merchant-center-application-kit/commit/9e6e31f4deddbbd1bb8a6cb67346af40fb6acbdd) Thanks [@emmenko](https://github.com/emmenko)! - Set babel env before loading babel preset.

## 20.9.1

### Patch Changes

- [#2327](https://github.com/commercetools/merchant-center-application-kit/pull/2327) [`b2d58de3`](https://github.com/commercetools/merchant-center-application-kit/commit/b2d58de3febf627296f7aa85e17dd7b74fc88174) Thanks [@emmenko](https://github.com/emmenko)! - Fix check when processing application config.

## 20.9.0

### Minor Changes

- [#2317](https://github.com/commercetools/merchant-center-application-kit/pull/2317) [`487fcca6`](https://github.com/commercetools/merchant-center-application-kit/commit/487fcca6bcc03a4df59830e5204ca89cc5395df4) Thanks [@emmenko](https://github.com/emmenko)! - Add support for defining the Custom Application config as JS files.

  Until now a Custom Application config file had to be defined as a JSON file with one of the following names:

  - `.custom-application-configrc`
  - `.custom-application-config.json`
  - `custom-application-config.json`

  On top of that, we built some "syntax features" to allow [variable placeholders](https://docs.commercetools.com/custom-applications/development/application-config#using-variable-placeholders) as a way to inject dynamic information into the static configuration file.

  However, there are still some use cases where the information you need to provide must be imported from another file, for example a constants file or something similar.

  To support such use cases, we now allow additional JS files to be used as a Custom Application config, specifically the following file extensions:

  - `.js`
  - `.cjs`
  - `.mjs`
  - `.ts`

  The file must obviously return the configuration object.

  > NOTE that you can still use variable placeholders.

  For example:

  ```js
  // constants.js
  const entryPointUriPath = 'test';
  module.exports = { entryPointUriPath };

  // custom-application-config.js
  const { entryPointUriPath } = require('./constants');

  const name = 'Test application';

  /**
   * @type {import('@commercetools-frontend/application-config').ConfigOptions}
   */
  const config = {
    name,
    cloudIdentifier: 'gcp-eu',
    entryPointUriPath,
    env: {
      production: {
        url: '${env:APP_URL}',
      },
    },
  };
  module.exports = config;
  ```

### Patch Changes

- Updated dependencies [[`487fcca6`](https://github.com/commercetools/merchant-center-application-kit/commit/487fcca6bcc03a4df59830e5204ca89cc5395df4)]:
  - @commercetools-frontend/babel-preset-mc-app@20.9.0

## 20.8.0

### Minor Changes

- [#2312](https://github.com/commercetools/merchant-center-application-kit/pull/2312) [`ca4e1441`](https://github.com/commercetools/merchant-center-application-kit/commit/ca4e14410537c2eadaccfb537431036fb8fae883) Thanks [@emmenko](https://github.com/emmenko)! - Introduce a new configuration option for defining menu links when developing a Custom Application.

  At the moment, menu links are expected to be defined in a `menu.json` file and loaded by the Custom Application using a special prop `DEV_ONLY__loadNavbarMenuConfig` passed to the `<ApplicationShell>`. Something like this:

  ```js
  <ApplicationShell
    // ...
    DEV_ONLY__loadNavbarMenuConfig={() =>
      import('../../../menu.json').then((data) => data.default || data)
    }
  />
  ```

  This poses some issues and confusion:

  - The prop `DEV_ONLY__loadNavbarMenuConfig` is confusing, and users have to explicitly load the `menu.json` with code splitting, to avoid having the content in the production bundles.
  - The content of the `menu.json` is not validated at all, relying on try-error approaches from the users.
  - The `menu.json` is not really documented.
  - Having an extra `menu.json` file besides the `custom-application-config.json` is not ideal.

  Now we support defining the menu links in the `custom-application-config.json` itself, which aims to solve all the issues mentioned before. It also comes with some additional improvements such as:

  - Less configuration fields.
  - Support for two new variable placeholders:
    - `intl`: Given that menu labels are translated, you can reference a translation using the following syntax: `${intl:<local>:<translation_key>}`, for example `${intl:en:Menu.Avengers}`.
    - `path`: Reference a file to load the its content and inline it. This is usually useful for SVG icons. The path can be relative to the application folder, for example `${path:./app.svg}`, or from a module, for example `${path:@commercetools-frontend/assets/application-icons/rocket.svg}`.

  > NOTE: This is an opt-in feature and is meant to replace the `menu.json` approach. For now it's fully backwards compatible.

  The menu links can be defined in the `custom-application-config.json` using the field `menuLinks`. You can check the JSON schema to inspect the supported fields.

  Example:

  ```json
  {
    // ...
    "menuLinks": {
      "icon": "${path:@commercetools-frontend/assets/application-icons/rocket.svg}",
      "defaultLabel": "${intl:en:Menu.StateMachines}",
      "labelAllLocales": [
        {
          "locale": "en",
          "value": "${intl:en:Menu.StateMachines}"
        },
        {
          "locale": "de",
          "value": "${intl:de:Menu.StateMachines}"
        }
      ],
      "submenuLinks": [
        {
          "uriPath": "echo-server",
          "defaultLabel": "${intl:en:Menu.EchoServer}",
          "labelAllLocales": [
            {
              "locale": "en",
              "value": "${intl:en:Menu.EchoServer}"
            },
            {
              "locale": "de",
              "value": "${intl:de:Menu.EchoServer}"
            }
          ]
        }
      ]
    }
  }
  ```

### Patch Changes

- [#2300](https://github.com/commercetools/merchant-center-application-kit/pull/2300) [`b3437eab`](https://github.com/commercetools/merchant-center-application-kit/commit/b3437eab6fd7b1529f5eac78eda658028474afa7) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update all dependencies

## 20.7.0

### Patch Changes

- [#2287](https://github.com/commercetools/merchant-center-application-kit/pull/2287) [`f5aa350a`](https://github.com/commercetools/merchant-center-application-kit/commit/f5aa350a29983383dd5933ac38c0beb56f0b9cf5) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

## 20.5.2

### Patch Changes

- [#2273](https://github.com/commercetools/merchant-center-application-kit/pull/2273) [`b96d4f3d`](https://github.com/commercetools/merchant-center-application-kit/commit/b96d4f3d6ab177da66bc8cab337172bf3a85b2c6) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update all dependencies

## 20.5.1

### Patch Changes

- [#2264](https://github.com/commercetools/merchant-center-application-kit/pull/2264) [`e0ea1333`](https://github.com/commercetools/merchant-center-application-kit/commit/e0ea1333218aa7a916ff0971a52ed8175be4d697) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

* [#2268](https://github.com/commercetools/merchant-center-application-kit/pull/2268) [`c370f242`](https://github.com/commercetools/merchant-center-application-kit/commit/c370f242bb85bc0041b4825bc4ebc877eaaa61e4) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update all dependencies

## 20.4.0

### Patch Changes

- [#2247](https://github.com/commercetools/merchant-center-application-kit/pull/2247) [`f8f759b6`](https://github.com/commercetools/merchant-center-application-kit/commit/f8f759b6f0f6d8cc677efd90fecbd19d103c6a4f) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update all dependencies

## 20.3.3

### Patch Changes

- [#2244](https://github.com/commercetools/merchant-center-application-kit/pull/2244) [`118efedd`](https://github.com/commercetools/merchant-center-application-kit/commit/118efeddf0c1349f18bc27a974bf88612a637004) Thanks [@tdeekens](https://github.com/tdeekens)! - Allow configuration of `Strict-Transport-Security` header through custom application config.

  Similar to the `Feature-Policies` header use the `strictTransportSecurity` property of the custom application config to add to the defaults.

  ```js
  headers: {
    strictTransportSecurity: ['includeSubDomains'];
  }
  ```

## 20.3.1

### Patch Changes

- [#2234](https://github.com/commercetools/merchant-center-application-kit/pull/2234) [`4dd3398a`](https://github.com/commercetools/merchant-center-application-kit/commit/4dd3398a6cd951a29237e6e468f8accc8632981e) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update all dependencies

## 20.3.0

### Patch Changes

- [#2223](https://github.com/commercetools/merchant-center-application-kit/pull/2223) [`6de28034`](https://github.com/commercetools/merchant-center-application-kit/commit/6de28034f51e53b3cd1f293eaa16b8f66d9ae9e0) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

* [#2212](https://github.com/commercetools/merchant-center-application-kit/pull/2212) [`5961c019`](https://github.com/commercetools/merchant-center-application-kit/commit/5961c019ab908bc1a5d58acd4511e7c579976797) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

## 20.1.2

### Patch Changes

- [#2199](https://github.com/commercetools/merchant-center-application-kit/pull/2199) [`0bfa1613`](https://github.com/commercetools/merchant-center-application-kit/commit/0bfa16134450fb0699018b2210e0da904f646140) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

## 20.0.1

### Patch Changes

- [#2178](https://github.com/commercetools/merchant-center-application-kit/pull/2178) [`26d4487a`](https://github.com/commercetools/merchant-center-application-kit/commit/26d4487a15dcee5c526de7b1f227e042e2711d3f) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

## 19.3.1

### Patch Changes

- [#2157](https://github.com/commercetools/merchant-center-application-kit/pull/2157) [`e757dd2b`](https://github.com/commercetools/merchant-center-application-kit/commit/e757dd2b114f0c751400eca6179700bddbb3aecc) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

## 19.1.0

### Minor Changes

- [#2143](https://github.com/commercetools/merchant-center-application-kit/pull/2143) [`53b27b0b`](https://github.com/commercetools/merchant-center-application-kit/commit/53b27b0b318b3d84f8f6828368b7c6a94008dcd3) Thanks [@tdeekens](https://github.com/tdeekens)! - Adds support for specifying the `Permissions-Policy` header supported in Chrome 90.

  Similar to the `Feature-Policies` header an application config now support a `permissionsPolicies` field.

  ```js
  headers: {
    permissionPolicies: {
      mircophone: '()';
    }
  }
  ```

  More information about supported permission policies can be found [here](https://github.com/w3c/webappsec-permissions-policy/blob/main/permissions-policy-explainer.md).

## 19.0.1

### Patch Changes

- [#2135](https://github.com/commercetools/merchant-center-application-kit/pull/2135) [`598d3bb5`](https://github.com/commercetools/merchant-center-application-kit/commit/598d3bb52a43b261f4ddf0393722927b76339870) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

## 19.0.0

### Major Changes

- [#2041](https://github.com/commercetools/merchant-center-application-kit/pull/2041) [`a240f657`](https://github.com/commercetools/merchant-center-application-kit/commit/a240f6574a9240a2ac82febb67b0f6c814db979f) Thanks [@emmenko](https://github.com/emmenko)! - Upgrade and migrate packages to use `ui-kit@v12`

* [#2041](https://github.com/commercetools/merchant-center-application-kit/pull/2041) [`a240f657`](https://github.com/commercetools/merchant-center-application-kit/commit/a240f6574a9240a2ac82febb67b0f6c814db979f) Thanks [@emmenko](https://github.com/emmenko)! - - Changes required Node.js engine version to `>=12 || >=14` in `package.json`.

## 18.7.0

### Patch Changes

- [#2125](https://github.com/commercetools/merchant-center-application-kit/pull/2125) [`8eed86e9`](https://github.com/commercetools/merchant-center-application-kit/commit/8eed86e977320aa00397b93e94c0cd29331d8c01) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update dependency ajv to v8

* [#2110](https://github.com/commercetools/merchant-center-application-kit/pull/2110) [`c850d6dc`](https://github.com/commercetools/merchant-center-application-kit/commit/c850d6dcf8edabb5eb9390e41def4b6b52879b7a) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

## 18.6.0

### Patch Changes

- [#2099](https://github.com/commercetools/merchant-center-application-kit/pull/2099) [`d09a154b`](https://github.com/commercetools/merchant-center-application-kit/commit/d09a154b9e74bc180da033acd8e74ac8ed32fc75) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

## 18.5.6

### Patch Changes

- [`ca4ea6eb`](https://github.com/commercetools/merchant-center-application-kit/commit/ca4ea6eb17c14bf015a8448248c58881e005ac99) [#2085](https://github.com/commercetools/merchant-center-application-kit/pull/2085) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

## 18.5.2

### Patch Changes

- [`7f26c54e`](https://github.com/commercetools/merchant-center-application-kit/commit/7f26c54e55eff8aeac786ec0d011d36e40b0d263) [#2066](https://github.com/commercetools/merchant-center-application-kit/pull/2066) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update all dependencies

## 18.5.1

### Patch Changes

- [`bb2ceac2`](https://github.com/commercetools/merchant-center-application-kit/commit/bb2ceac229b94836482dbed57824d679a9cbd5d6) [#2062](https://github.com/commercetools/merchant-center-application-kit/pull/2062) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

## 18.4.1

### Patch Changes

- [`074ec33d`](https://github.com/commercetools/merchant-center-application-kit/commit/074ec33d97282fc9750fd59ccceb33ff0430da41) [#2053](https://github.com/commercetools/merchant-center-application-kit/pull/2053) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

## 18.4.0

### Patch Changes

- [`eb2fbb22`](https://github.com/commercetools/merchant-center-application-kit/commit/eb2fbb2279eff99048c91da352a69e1883eb54af) [#2044](https://github.com/commercetools/merchant-center-application-kit/pull/2044) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

## 18.1.4

### Patch Changes

- [`c9589f5e`](https://github.com/commercetools/merchant-center-application-kit/commit/c9589f5e3d1fd18393c7bf501c3b23b8ec402804) [#2020](https://github.com/commercetools/merchant-center-application-kit/pull/2020) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update all dependencies

## 18.1.0

### Patch Changes

- [`3bf32993`](https://github.com/commercetools/merchant-center-application-kit/commit/3bf329935a109a73a7c33580fdf618e60fdbcc2c) [#1971](https://github.com/commercetools/merchant-center-application-kit/pull/1971) Thanks [@tdeekens](https://github.com/tdeekens)! - Add internal opt-in support for combining feature flag adapters.

## 17.10.1

### Patch Changes

- [`5557c5c`](https://github.com/commercetools/merchant-center-application-kit/commit/5557c5c5744bf34a981247d04dc2f1117c15767d) [#1976](https://github.com/commercetools/merchant-center-application-kit/pull/1976) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

## 17.10.0

### Minor Changes

- [`d86c2e8`](https://github.com/commercetools/merchant-center-application-kit/commit/d86c2e86179aca2729d92fa18545241e2bf36fca) [#1934](https://github.com/commercetools/merchant-center-application-kit/pull/1934) Thanks [@emmenko](https://github.com/emmenko)! - Introduce a new **experimental opt-in** feature to authenticate the application for local development, using an OIDC-like workflow.

  > Disclaimer: this is an opt-in experimental feature. Use it at your own risk.
  > We want to test this feature internally first. Until then, we discourage you to try it out.

  The feature can be enabled by setting the `ENABLE_OIDC_FOR_DEVELOPMENT=true` environment variable.

  In addition to that, we have a new package `@commercetools-frontend/cypress`, to include some useful commands for testing Custom Applications.

### Patch Changes

- [`2d6dbaa`](https://github.com/commercetools/merchant-center-application-kit/commit/2d6dbaa5b5d1b0f29dcb5c88222a2a6fc9161cec) [#1980](https://github.com/commercetools/merchant-center-application-kit/pull/1980) Thanks [@emmenko](https://github.com/emmenko)! - Use `MC_API_URL` env variable and allow passing empty strings to the application config.

## 17.9.0

### Minor Changes

- [`4f7e081`](https://github.com/commercetools/merchant-center-application-kit/commit/4f7e081c001e285e8f4c7771894f5d09509daf8e) [#1948](https://github.com/commercetools/merchant-center-application-kit/pull/1948) Thanks [@emmenko](https://github.com/emmenko)! - Allow to pass the application routes as `children` of `<ApplicationShell>`, instead of using the `render` prop.
  When doing so, the application entry point routes are automatically configured according to the `entryPointUriPath` defined in the `custom-application-config.json`.

  > Note that it's still possible to use the `render` prop. However, for most of the cases it should suffice to rely on the pre-configured routes.

  ```diff
  const AsyncApplicationRoutes = React.lazy(
    () => import('../../routes' /* webpackChunkName: "starter-routes" */)
  );

  -export const ApplicationStarter = () => (
  -  <Switch>
  -    {
  -      /* For development, it's useful to redirect to the actual
  -      application routes when you open the browser at http://localhost:3001 */
  -      process.env.NODE_ENV === 'production' ? null : (
  -        <Redirect
  -          exact={true}
  -          from="/:projectKey"
  -          to="/:projectKey/examples-starter"
  -        />
  -      )
  -    }
  -    <Route
  -      path="/:projectKey/examples-starter"
  -      component={AsyncApplicationRoutes}
  -    />
  -    {/* Catch-all route */}
  -    <RouteCatchAll />
  -  </Switch>
  -);
  -ApplicationStarter.displayName = 'ApplicationStarter';

  const EntryPoint = () => (
    <ApplicationShell
      environment={window.app}
      onRegisterErrorListeners={({ dispatch }) => {
        Sdk.Get.errorHandler = (error) =>
          globalActions.handleActionError(error, 'sdk')(dispatch);
      }}
      applicationMessages={loadMessages}
      DEV_ONLY__loadNavbarMenuConfig={() =>
        import('../../../menu.json').then((data) => data.default || data)
      }
      featureFlags={FEATURE_FLAGS}
  -    render={() => <ApplicationStarter />}
  -  />
  +  >
  +    <AsyncApplicationRoutes />
  +  </ApplicationShell>
  );
  ```

  Furthermore, the `test-utils` of the `@commercetools-frontend/application-shell` have now a new option to enable this opt-in behavior of rendering the application with pre-configured routes.
  To enable this option, pass the `disableAutomaticEntryPointRoutes: false` to the `renderApp` or `renderAppWithRedux` functions.

  > Note that you also need to provide the `environment.entryPointUriPath` in order for the routes to be correctly configured.

  ```diff
  -renderApp(<ApplicationStarter />, {
  +renderApp(<AsyncApplicationRoutes />, {
    route: '/my-project/examples-starter'
  +  environment: {
  +    entryPointUriPath: 'examples-starter',
  +  },
  +  disableAutomaticEntryPointRoutes: false,
  });
  ```

## 17.8.0

### Patch Changes

- [`48a9886`](https://github.com/commercetools/merchant-center-application-kit/commit/48a98861dcf4193041e02e8ac11eb2940826f5d0) [#1954](https://github.com/commercetools/merchant-center-application-kit/pull/1954) Thanks [@tdeekens](https://github.com/tdeekens)! - chore: update dependencies across packages

## 17.7.3

### Patch Changes

- [`9cbebcf`](https://github.com/commercetools/merchant-center-application-kit/commit/9cbebcf2fa5efd87451032b1e1fd4d86add6209d) [#1937](https://github.com/commercetools/merchant-center-application-kit/pull/1937) Thanks [@renovate](https://github.com/apps/renovate)! - Update `avj` dependency to v7

## 17.7.1

### Patch Changes

- [`f6f3c5e`](https://github.com/commercetools/merchant-center-application-kit/commit/f6f3c5ebd08226fd4eca22aec5c39791cf5c5d6a) [#1935](https://github.com/commercetools/merchant-center-application-kit/pull/1935) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

## 17.7.0

### Minor Changes

- [`d74addd`](https://github.com/commercetools/merchant-center-application-kit/commit/d74addd32a5f39d19d6bae1ee31cbf33a35fd04e) [#1914](https://github.com/commercetools/merchant-center-application-kit/pull/1914) Thanks [@adnasa](https://github.com/adnasa)! - add experimental application-components/product-picker, generate new types in application-config, application-shell

### Patch Changes

- [`1ec4379`](https://github.com/commercetools/merchant-center-application-kit/commit/1ec4379938b093d4444ec9e4079524c48afd4a42) [#1923](https://github.com/commercetools/merchant-center-application-kit/pull/1923) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

## 17.6.2

### Patch Changes

- [`1a96e83`](https://github.com/commercetools/merchant-center-application-kit/commit/1a96e831c94250e10de61dee40e682a77313445f) [#1905](https://github.com/commercetools/merchant-center-application-kit/pull/1905) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

* [`c7b321a`](https://github.com/commercetools/merchant-center-application-kit/commit/c7b321aa3eaae6aae803590999179b95b3da2b9a) [#1907](https://github.com/commercetools/merchant-center-application-kit/pull/1907) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update dependency json-schema-to-typescript to v10

## 17.6.0

### Patch Changes

- [`2287813`](https://github.com/commercetools/merchant-center-application-kit/commit/2287813c19a54b7edb7005d417c5f6a7b34cad1f) [#1871](https://github.com/commercetools/merchant-center-application-kit/pull/1871) Thanks [@emmenko](https://github.com/emmenko)! - Compile and bundle packages using [preconstruct](https://preconstruct.tools)

## 17.4.1

### Patch Changes

- [`ec9e10f`](https://github.com/commercetools/merchant-center-application-kit/commit/ec9e10fde15351cc7cb825aaebb53cdb6e00e0d9) [#1889](https://github.com/commercetools/merchant-center-application-kit/pull/1889) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

## 17.4.0

### Patch Changes

- [`09cc4b4`](https://github.com/commercetools/merchant-center-application-kit/commit/09cc4b410916f755be751533e566215d8df0e1cf) [#1880](https://github.com/commercetools/merchant-center-application-kit/pull/1880) Thanks [@emmenko](https://github.com/emmenko)! - Make the `applicationId` a combination of the Custom Application `id` and `entryPointUriPath`.

## 17.3.0

### Patch Changes

- [`71c9111`](https://github.com/commercetools/merchant-center-application-kit/commit/71c9111308832009d1a27e91e4f2d2da4c53367c) [#1866](https://github.com/commercetools/merchant-center-application-kit/pull/1866) Thanks [@emmenko](https://github.com/emmenko)! - Update to uikit v10.39.8

## 17.2.1

### Patch Changes

- [`310e98c`](https://github.com/commercetools/merchant-center-application-kit/commit/310e98c39c0b6479175b7685b3f29ea0a5baa22b) Thanks [@emmenko](https://github.com/emmenko)! - Update dependencies (https://github.com/commercetools/merchant-center-application-kit/pull/1857)

## 17.2.0

### Patch Changes

- [`e0ec004`](https://github.com/commercetools/merchant-center-application-kit/commit/e0ec004d611f93b24f015120d09f6f18389b219f) [#1854](https://github.com/commercetools/merchant-center-application-kit/pull/1854) Thanks [@emmenko](https://github.com/emmenko)! - chore: update deps

## 17.0.1

### Patch Changes

- [`71c5f78`](https://github.com/commercetools/merchant-center-application-kit/commit/71c5f7875c7476e34b65d37046d48ca47e96f12e) [#1795](https://github.com/commercetools/merchant-center-application-kit/pull/1795) Thanks [@renovate](https://github.com/apps/renovate)! - update dependencies

## 17.0.0

### Major Changes

- [`0e0efc6`](https://github.com/commercetools/merchant-center-application-kit/commit/0e0efc68e93621209f8ee84ebc920b79431c704a) [#1805](https://github.com/commercetools/merchant-center-application-kit/pull/1805) Thanks [@emmenko](https://github.com/emmenko)! - remove deprecated `compile-html` options

* [`e706232`](https://github.com/commercetools/merchant-center-application-kit/commit/e706232c152f3fed9cf44c10a0c4f25b27448a16) [#1805](https://github.com/commercetools/merchant-center-application-kit/pull/1805) Thanks [@emmenko](https://github.com/emmenko)! - Remove `mc-scripts extract-intl` command in favor of the official `@formatjs/cli` package.
  We recommend to update your script to extract Intl messages to use the `formatjs extract` command.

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

## 16.17.0

### Patch Changes

- [`178ff31`](https://github.com/commercetools/merchant-center-application-kit/commit/178ff317426e0cfcfe1c0adf42a9eada3b134642) [#1734](https://github.com/commercetools/merchant-center-application-kit/pull/1734) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update all dependencies

* [`9bc8558`](https://github.com/commercetools/merchant-center-application-kit/commit/9bc85581d336c7d75fda5dc82a1c02f32f16c1fb) [#1704](https://github.com/commercetools/merchant-center-application-kit/pull/1704) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

## 16.16.1

### Patch Changes

- [`bc15ac2`](https://github.com/commercetools/merchant-center-application-kit/commit/bc15ac2f6d53d4c8e0d53ceb6c1a0e5ba0f5353e) [#1692](https://github.com/commercetools/merchant-center-application-kit/pull/1692) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update all dependencies

## 16.16.0

### Patch Changes

- [`f144292`](https://github.com/commercetools/merchant-center-application-kit/commit/f1442921650ca4e6c9bf61ce31bda2b63e72038a) [#1673](https://github.com/commercetools/merchant-center-application-kit/pull/1673) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update all dependencies

## 16.15.8

### Patch Changes

- [`43fdb3d`](https://github.com/commercetools/merchant-center-application-kit/commit/43fdb3d6465911c99a3abcfedd8e96ea54b4941c) [#1663](https://github.com/commercetools/merchant-center-application-kit/pull/1663) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update dependency cosmiconfig to v7

## 16.15.4

### Patch Changes

- [`0182cd3`](https://github.com/commercetools/merchant-center-application-kit/commit/0182cd32f12a6ca8d1966bfaf260f4db256beca0) [#1645](https://github.com/commercetools/merchant-center-application-kit/pull/1645) Thanks [@emmenko](https://github.com/emmenko)! - refactor(application-config): be more strict on deriving the prod env based on the MC_APP_ENV.

  TL;DR: in case the `MC_APP_ENV` is defined, we consider that it's a production environment unless it's one of `development` or `test`. This allows to use for example the `staging` value, which from the application perspective is still considered a production environment.

## 16.15.2

### Patch Changes

- [`0f3dcc3`](https://github.com/commercetools/merchant-center-application-kit/commit/0f3dcc38c81a5fb3c668faecce9a13057f66a66b) [#1638](https://github.com/commercetools/merchant-center-application-kit/pull/1638) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

## 16.15.1

### Patch Changes

- [`96b3af7`](https://github.com/commercetools/merchant-center-application-kit/commit/96b3af7c3e8276e7a136e48c3d313fe6d504099d) [#1636](https://github.com/commercetools/merchant-center-application-kit/pull/1636) Thanks [@emmenko](https://github.com/emmenko)! - Fix parsing of application config to preserve full URLs when inferring CSP directives.
  Furthermore, every environment variable referenced within the application config that has an empty value will be parsed as-is and it will not be rejected. Additionally, the fields passed to the `additionalEnv` object that are empty will be removed from the resulting environment and `window.app`.

## 16.15.0

### Minor Changes

- [`728024c`](https://github.com/commercetools/merchant-center-application-kit/commit/728024c57666d67e997b7342df74cceba511d182) [#1626](https://github.com/commercetools/merchant-center-application-kit/pull/1626) Thanks [@emmenko](https://github.com/emmenko)! - This release introduces the usage of a new configuration file format and marks the deprecation of the `env.json` and `headers.json` files.

  For all the necessary information about migrating to the new configuration file, please [read the release notes](https://docs.commercetools.com/custom-applications/releases/2020-07-16-introducing-a-new-and-simpler-application-config).

### Patch Changes

- [`33baf25`](https://github.com/commercetools/merchant-center-application-kit/commit/33baf25a5990d7bb292e88e4040e11bff4669b2c) [#1634](https://github.com/commercetools/merchant-center-application-kit/pull/1634) Thanks [@emmenko](https://github.com/emmenko)! - Update description of schema properties of the application config

* [`394380d`](https://github.com/commercetools/merchant-center-application-kit/commit/394380dd25321c2f8f1e6b1e60b998620f2c1e02) [#1635](https://github.com/commercetools/merchant-center-application-kit/pull/1635) Thanks [@emmenko](https://github.com/emmenko)! - Get JSON schema from docs website URL
