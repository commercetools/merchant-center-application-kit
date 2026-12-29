# @commercetools-frontend/react-notifications

## 27.20.2

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@27.20.2
  - @commercetools-frontend/application-components@27.20.2
  - @commercetools-frontend/constants@27.20.2
  - @commercetools-frontend/notifications@27.20.2
  - @commercetools-frontend/sentry@27.20.2

## 27.20.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@27.20.1
  - @commercetools-frontend/application-components@27.20.1
  - @commercetools-frontend/constants@27.20.1
  - @commercetools-frontend/notifications@27.20.1
  - @commercetools-frontend/sentry@27.20.1

## 27.20.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@27.20.0
  - @commercetools-frontend/application-components@27.20.0
  - @commercetools-frontend/constants@27.20.0
  - @commercetools-frontend/notifications@27.20.0
  - @commercetools-frontend/sentry@27.20.0

## 27.19.0

### Patch Changes

- Updated dependencies [[`55d62f4`](https://github.com/commercetools/merchant-center-application-kit/commit/55d62f4c246896ed4a7f6bc6f752d6c96dd47f97)]:
  - @commercetools-frontend/constants@27.19.0
  - @commercetools-frontend/actions-global@27.19.0
  - @commercetools-frontend/application-components@27.19.0
  - @commercetools-frontend/notifications@27.19.0
  - @commercetools-frontend/sentry@27.19.0

## 27.18.0

### Patch Changes

- Updated dependencies [[`713d406`](https://github.com/commercetools/merchant-center-application-kit/commit/713d40690524e8446d6568ac45070c1a79dd9b39), [`e09a2b9`](https://github.com/commercetools/merchant-center-application-kit/commit/e09a2b9b3623b6445005d4c6447e8d4fa77aeed3)]:
  - @commercetools-frontend/application-components@27.18.0
  - @commercetools-frontend/sentry@27.18.0
  - @commercetools-frontend/actions-global@27.18.0
  - @commercetools-frontend/constants@27.18.0
  - @commercetools-frontend/notifications@27.18.0

## 27.17.1

### Patch Changes

- [#4177](https://github.com/commercetools/merchant-center-application-kit/pull/4177) [`8102769`](https://github.com/commercetools/merchant-center-application-kit/commit/8102769104e4e0f4f27d41ea8f3258751953da32) Thanks [@fparadelact](https://github.com/fparadelact)! - `ApiErrorMessage` now reads `errorByExtension` and `localizedMessage` from `error.extensions` as
  well as from the top level of the error. REST responses carry these fields at the top level,
  GraphQL responses nest them under `extensions`, and only the REST shape was handled — so an API
  Extension that rejected a create or update with a `localizedMessage` had its message dropped on
  every Merchant Center screen that uses GraphQL, replaced by the generic `InvalidInput` or
  `InvalidField` text.

  The locale lookup is unchanged: `localizedMessage[intl.locale]`, falling back to the error's plain
  `message` when the user's interface language is not among the translations supplied by the
  extension.

- Updated dependencies []:
  - @commercetools-frontend/actions-global@27.17.1
  - @commercetools-frontend/application-components@27.17.1
  - @commercetools-frontend/constants@27.17.1
  - @commercetools-frontend/notifications@27.17.1
  - @commercetools-frontend/sentry@27.17.1

## 27.17.0

### Patch Changes

- Updated dependencies [[`26efa84`](https://github.com/commercetools/merchant-center-application-kit/commit/26efa84f651763d524d12debc4c5827d77008777)]:
  - @commercetools-frontend/sentry@27.17.0
  - @commercetools-frontend/actions-global@27.17.0
  - @commercetools-frontend/application-components@27.17.0
  - @commercetools-frontend/constants@27.17.0
  - @commercetools-frontend/notifications@27.17.0

## 27.16.0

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

- Updated dependencies [[`187310c`](https://github.com/commercetools/merchant-center-application-kit/commit/187310cb53cac688a5b6244a381526a44038a4ab)]:
  - @commercetools-frontend/actions-global@27.16.0
  - @commercetools-frontend/application-components@27.16.0
  - @commercetools-frontend/notifications@27.16.0
  - @commercetools-frontend/sentry@27.16.0
  - @commercetools-frontend/constants@27.16.0

## 27.15.0

### Patch Changes

- Updated dependencies [[`b5c257f`](https://github.com/commercetools/merchant-center-application-kit/commit/b5c257f2e43fd5f129a77e708b64531a7861ecae), [`c8d0b8e`](https://github.com/commercetools/merchant-center-application-kit/commit/c8d0b8eca76a95bed0ddd4725a2b3f2b1013f6eb)]:
  - @commercetools-frontend/constants@27.15.0
  - @commercetools-frontend/actions-global@27.15.0
  - @commercetools-frontend/application-components@27.15.0
  - @commercetools-frontend/notifications@27.15.0
  - @commercetools-frontend/sentry@27.15.0

## 27.14.0

### Patch Changes

- Updated dependencies [[`787b02c`](https://github.com/commercetools/merchant-center-application-kit/commit/787b02c52a2d8850ead2f28c1d0ede241dec8e81)]:
  - @commercetools-frontend/constants@27.14.0
  - @commercetools-frontend/actions-global@27.14.0
  - @commercetools-frontend/application-components@27.14.0
  - @commercetools-frontend/notifications@27.14.0
  - @commercetools-frontend/sentry@27.14.0

## 27.13.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@27.13.0
  - @commercetools-frontend/application-components@27.13.0
  - @commercetools-frontend/constants@27.13.0
  - @commercetools-frontend/notifications@27.13.0
  - @commercetools-frontend/sentry@27.13.0

## 27.12.0

### Patch Changes

- Updated dependencies [[`43ed645`](https://github.com/commercetools/merchant-center-application-kit/commit/43ed645d245a5479a55c49a48f5ddb759f1b54d1)]:
  - @commercetools-frontend/constants@27.12.0
  - @commercetools-frontend/sentry@27.12.0
  - @commercetools-frontend/actions-global@27.12.0
  - @commercetools-frontend/application-components@27.12.0
  - @commercetools-frontend/notifications@27.12.0

## 27.11.4

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@27.11.4
  - @commercetools-frontend/application-components@27.11.4
  - @commercetools-frontend/constants@27.11.4
  - @commercetools-frontend/notifications@27.11.4
  - @commercetools-frontend/sentry@27.11.4

## 27.11.3

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@27.11.3
  - @commercetools-frontend/application-components@27.11.3
  - @commercetools-frontend/constants@27.11.3
  - @commercetools-frontend/notifications@27.11.3
  - @commercetools-frontend/sentry@27.11.3

## 27.11.2

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@27.11.2
  - @commercetools-frontend/application-components@27.11.2
  - @commercetools-frontend/constants@27.11.2
  - @commercetools-frontend/notifications@27.11.2
  - @commercetools-frontend/sentry@27.11.2

## 27.11.1

### Patch Changes

- Updated dependencies [[`0e20dd5`](https://github.com/commercetools/merchant-center-application-kit/commit/0e20dd5d1b9e1c839d5d4d3c331cf838f64507d7)]:
  - @commercetools-frontend/constants@27.11.1
  - @commercetools-frontend/actions-global@27.11.1
  - @commercetools-frontend/application-components@27.11.1
  - @commercetools-frontend/notifications@27.11.1
  - @commercetools-frontend/sentry@27.11.1

## 27.11.0

### Patch Changes

- Updated dependencies [[`fc1906c`](https://github.com/commercetools/merchant-center-application-kit/commit/fc1906c9ef094eb2577d6fd1e47586b6c9bc1343), [`4684a40`](https://github.com/commercetools/merchant-center-application-kit/commit/4684a406fb63d0a9693525d95a4ec3ad3b5a0f82)]:
  - @commercetools-frontend/constants@27.11.0
  - @commercetools-frontend/actions-global@27.11.0
  - @commercetools-frontend/application-components@27.11.0
  - @commercetools-frontend/notifications@27.11.0
  - @commercetools-frontend/sentry@27.11.0

## 27.10.0

### Patch Changes

- Updated dependencies [[`d3a87b2`](https://github.com/commercetools/merchant-center-application-kit/commit/d3a87b26150754d03555ed9dec7d6f2a0e3f6011)]:
  - @commercetools-frontend/sentry@27.10.0
  - @commercetools-frontend/actions-global@27.10.0
  - @commercetools-frontend/application-components@27.10.0
  - @commercetools-frontend/constants@27.10.0
  - @commercetools-frontend/notifications@27.10.0

## 27.9.6

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@27.9.6
  - @commercetools-frontend/application-components@27.9.6
  - @commercetools-frontend/constants@27.9.6
  - @commercetools-frontend/notifications@27.9.6
  - @commercetools-frontend/sentry@27.9.6

## 27.9.5

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@27.9.5
  - @commercetools-frontend/application-components@27.9.5
  - @commercetools-frontend/constants@27.9.5
  - @commercetools-frontend/notifications@27.9.5
  - @commercetools-frontend/sentry@27.9.5

## 27.9.4

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@27.9.4
  - @commercetools-frontend/application-components@27.9.4
  - @commercetools-frontend/constants@27.9.4
  - @commercetools-frontend/notifications@27.9.4
  - @commercetools-frontend/sentry@27.9.4

## 27.9.3

### Patch Changes

- Updated dependencies [[`021b05c`](https://github.com/commercetools/merchant-center-application-kit/commit/021b05c1a68ae31e6eb3cdf2ee1addf569c0b114)]:
  - @commercetools-frontend/application-components@27.9.3
  - @commercetools-frontend/actions-global@27.9.3
  - @commercetools-frontend/constants@27.9.3
  - @commercetools-frontend/notifications@27.9.3
  - @commercetools-frontend/sentry@27.9.3

## 27.9.2

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@27.9.2
  - @commercetools-frontend/application-components@27.9.2
  - @commercetools-frontend/constants@27.9.2
  - @commercetools-frontend/notifications@27.9.2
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

- [#4081](https://github.com/commercetools/merchant-center-application-kit/pull/4081) [`cf89841`](https://github.com/commercetools/merchant-center-application-kit/commit/cf898418eddf3dbde7275d44705cd751bdc87c37) Thanks [@ByronDWall](https://github.com/ByronDWall)! - Trivial ecosystem-churn dependency migrations pass: bumped several major-version dependencies whose API surface is either unchanged for our usage or only needed a mechanical import fix, verified via the full test/typecheck/build suite (see PR description for the per-dependency breakdown and the ones that were dropped after turning out not to be mechanical).

  - `glob` 10.x → 13.x (`mc-scripts`, `codemod`)
  - `dotenv` 16.x → 17.x (`mc-scripts`)
  - `fs-extra` 10.x → 11.x (`mc-scripts`)
  - `jwt-decode` 3.x → 4.x (`mc-scripts`, `application-shell`) — named export migration
  - `open` 10.x → 11.x (`mc-scripts`)
  - `webpackbar` 5.x → 7.x (`mc-scripts`)
  - `thread-loader` 3.x → 4.x (`mc-scripts`)
  - `svg-url-loader` 7.x → 8.x (`mc-scripts`)
  - `jscodeshift` 0.16.x → 17.x (`codemod`) — versioning-scheme renumbering, not a real breaking jump
  - `downshift` 6.x → 9.x (`application-shell`)
  - `fuse.js` 6.x → 7.x (`application-shell`)
  - `memoize-one` 5.x → 6.x (`application-shell`)
  - `qss` 2.x → 3.x (`application-shell`, `sdk`, `browser-history`)
  - `unfetch` 4.x → 5.x (`application-shell`, `sdk`, `jest-preset-mc-app`)
  - `reselect` 4.x → 5.x (`react-notifications`)
  - `@manypkg/get-packages` 1.x → 3.x (`cypress`)

- Updated dependencies [[`959d69e`](https://github.com/commercetools/merchant-center-application-kit/commit/959d69e609263f5a6486c1060954ec5a379f0cb5)]:
  - @commercetools-frontend/application-components@27.9.1
  - @commercetools-frontend/sentry@27.9.1
  - @commercetools-frontend/actions-global@27.9.1
  - @commercetools-frontend/constants@27.9.1
  - @commercetools-frontend/notifications@27.9.1

## 27.9.0

### Patch Changes

- Updated dependencies [[`1c22248`](https://github.com/commercetools/merchant-center-application-kit/commit/1c2224895cfbabf27670d0b5f4db8c5052705f28)]:
  - @commercetools-frontend/constants@27.9.0
  - @commercetools-frontend/actions-global@27.9.0
  - @commercetools-frontend/application-components@27.9.0
  - @commercetools-frontend/notifications@27.9.0
  - @commercetools-frontend/sentry@27.9.0

## 27.8.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@27.8.0
  - @commercetools-frontend/application-components@27.8.0
  - @commercetools-frontend/constants@27.8.0
  - @commercetools-frontend/notifications@27.8.0
  - @commercetools-frontend/sentry@27.8.0

## 27.7.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@27.7.1
  - @commercetools-frontend/application-components@27.7.1
  - @commercetools-frontend/constants@27.7.1
  - @commercetools-frontend/notifications@27.7.1
  - @commercetools-frontend/sentry@27.7.1

## 27.7.0

### Patch Changes

- Updated dependencies [[`e33d461`](https://github.com/commercetools/merchant-center-application-kit/commit/e33d4610327ff756ecee25112780428e155b57cc)]:
  - @commercetools-frontend/application-components@27.7.0
  - @commercetools-frontend/actions-global@27.7.0
  - @commercetools-frontend/constants@27.7.0
  - @commercetools-frontend/notifications@27.7.0
  - @commercetools-frontend/sentry@27.7.0

## 27.6.3

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@27.6.3
  - @commercetools-frontend/application-components@27.6.3
  - @commercetools-frontend/constants@27.6.3
  - @commercetools-frontend/notifications@27.6.3
  - @commercetools-frontend/sentry@27.6.3

## 27.6.2

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@27.6.2
  - @commercetools-frontend/application-components@27.6.2
  - @commercetools-frontend/constants@27.6.2
  - @commercetools-frontend/notifications@27.6.2
  - @commercetools-frontend/sentry@27.6.2

## 27.6.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-components@27.6.1
  - @commercetools-frontend/actions-global@27.6.1
  - @commercetools-frontend/constants@27.6.1
  - @commercetools-frontend/notifications@27.6.1
  - @commercetools-frontend/sentry@27.6.1

## 27.6.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@27.6.0
  - @commercetools-frontend/application-components@27.6.0
  - @commercetools-frontend/constants@27.6.0
  - @commercetools-frontend/notifications@27.6.0
  - @commercetools-frontend/sentry@27.6.0

## 27.5.4

### Patch Changes

- [#4009](https://github.com/commercetools/merchant-center-application-kit/pull/4009) [`fae9486`](https://github.com/commercetools/merchant-center-application-kit/commit/fae9486539443d6d66a053290ff70dcf482c7254) Thanks [@ByronDWall](https://github.com/ByronDWall)! - Scope the `rollup` pnpm override to `rollup@^4` so it only affects Rollup 4.x consumers.

  The unscoped `"rollup": "^4.59.0"` override introduced in 27.5.3 forced `@preconstruct/cli`'s `rollup@^2` dependency to resolve to Rollup 4.x. Rollup 4 no longer emits `Object.defineProperty(exports, '__esModule', { value: true })` in CJS output by default, which broke `jest.spyOn` on namespace imports (`import * as X from 'module'`) in downstream consumers.

- Updated dependencies [[`fae9486`](https://github.com/commercetools/merchant-center-application-kit/commit/fae9486539443d6d66a053290ff70dcf482c7254)]:
  - @commercetools-frontend/actions-global@27.5.4
  - @commercetools-frontend/application-components@27.5.4
  - @commercetools-frontend/constants@27.5.4
  - @commercetools-frontend/notifications@27.5.4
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
  - @commercetools-frontend/actions-global@27.5.3
  - @commercetools-frontend/application-components@27.5.3
  - @commercetools-frontend/constants@27.5.3
  - @commercetools-frontend/notifications@27.5.3
  - @commercetools-frontend/sentry@27.5.3

## 27.5.2

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-components@27.5.2
  - @commercetools-frontend/actions-global@27.5.2
  - @commercetools-frontend/constants@27.5.2
  - @commercetools-frontend/notifications@27.5.2
  - @commercetools-frontend/sentry@27.5.2

## 27.5.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@27.5.1
  - @commercetools-frontend/application-components@27.5.1
  - @commercetools-frontend/constants@27.5.1
  - @commercetools-frontend/notifications@27.5.1
  - @commercetools-frontend/sentry@27.5.1

## 27.5.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@27.5.0
  - @commercetools-frontend/application-components@27.5.0
  - @commercetools-frontend/constants@27.5.0
  - @commercetools-frontend/notifications@27.5.0
  - @commercetools-frontend/sentry@27.5.0

## 27.4.2

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@27.4.2
  - @commercetools-frontend/application-components@27.4.2
  - @commercetools-frontend/constants@27.4.2
  - @commercetools-frontend/notifications@27.4.2
  - @commercetools-frontend/sentry@27.4.2

## 27.4.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@27.4.1
  - @commercetools-frontend/application-components@27.4.1
  - @commercetools-frontend/constants@27.4.1
  - @commercetools-frontend/notifications@27.4.1
  - @commercetools-frontend/sentry@27.4.1

## 27.4.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@27.4.0
  - @commercetools-frontend/application-components@27.4.0
  - @commercetools-frontend/constants@27.4.0
  - @commercetools-frontend/notifications@27.4.0
  - @commercetools-frontend/sentry@27.4.0

## 27.3.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@27.3.0
  - @commercetools-frontend/application-components@27.3.0
  - @commercetools-frontend/constants@27.3.0
  - @commercetools-frontend/notifications@27.3.0
  - @commercetools-frontend/sentry@27.3.0

## 27.2.0

### Patch Changes

- Updated dependencies [[`f9e80c7`](https://github.com/commercetools/merchant-center-application-kit/commit/f9e80c720718697ab5b11745a19c23617c6fe6be)]:
  - @commercetools-frontend/constants@27.2.0
  - @commercetools-frontend/actions-global@27.2.0
  - @commercetools-frontend/application-components@27.2.0
  - @commercetools-frontend/sentry@27.2.0
  - @commercetools-frontend/notifications@27.2.0

## 27.1.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-components@27.1.0
  - @commercetools-frontend/actions-global@27.1.0
  - @commercetools-frontend/constants@27.1.0
  - @commercetools-frontend/notifications@27.1.0
  - @commercetools-frontend/sentry@27.1.0

## 27.0.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@27.0.0
  - @commercetools-frontend/application-components@27.0.0
  - @commercetools-frontend/constants@27.0.0
  - @commercetools-frontend/notifications@27.0.0
  - @commercetools-frontend/sentry@27.0.0

## 26.1.0

### Patch Changes

- [#3947](https://github.com/commercetools/merchant-center-application-kit/pull/3947) [`eb522b3`](https://github.com/commercetools/merchant-center-application-kit/commit/eb522b31b9aa8bcdd70bacf6606b75db1fa75a1e) Thanks [@ddouglasz](https://github.com/ddouglasz)! - update uikit to version `20.4.0`

- Updated dependencies [[`eb522b3`](https://github.com/commercetools/merchant-center-application-kit/commit/eb522b31b9aa8bcdd70bacf6606b75db1fa75a1e)]:
  - @commercetools-frontend/application-components@26.1.0
  - @commercetools-frontend/actions-global@26.1.0
  - @commercetools-frontend/constants@26.1.0
  - @commercetools-frontend/notifications@26.1.0
  - @commercetools-frontend/sentry@26.1.0

## 26.0.2

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-components@26.0.2
  - @commercetools-frontend/actions-global@26.0.2
  - @commercetools-frontend/constants@26.0.2
  - @commercetools-frontend/notifications@26.0.2
  - @commercetools-frontend/sentry@26.0.2

## 26.0.1

### Patch Changes

- Updated dependencies [[`65cc17a`](https://github.com/commercetools/merchant-center-application-kit/commit/65cc17a46dab1e4375b7e5d8e5454ff0aee7d5ff)]:
  - @commercetools-frontend/application-components@26.0.1
  - @commercetools-frontend/actions-global@26.0.1
  - @commercetools-frontend/constants@26.0.1
  - @commercetools-frontend/notifications@26.0.1
  - @commercetools-frontend/sentry@26.0.1

## 26.0.0

### Patch Changes

- [#3932](https://github.com/commercetools/merchant-center-application-kit/pull/3932) [`f4f5a73`](https://github.com/commercetools/merchant-center-application-kit/commit/f4f5a73c19af93aa4e2db48f09e422eda53bb35e) Thanks [@ByronDWall](https://github.com/ByronDWall)! - fix(security): update ui-kit packages to v20.3.1 to fix issue with lodash v4.17.21 transitive dependency

- Updated dependencies [[`f4f5a73`](https://github.com/commercetools/merchant-center-application-kit/commit/f4f5a73c19af93aa4e2db48f09e422eda53bb35e)]:
  - @commercetools-frontend/application-components@26.0.0
  - @commercetools-frontend/actions-global@26.0.0
  - @commercetools-frontend/constants@26.0.0
  - @commercetools-frontend/notifications@26.0.0
  - @commercetools-frontend/sentry@26.0.0

## 25.2.0

### Minor Changes

- [#3928](https://github.com/commercetools/merchant-center-application-kit/pull/3928) [`3e070aa`](https://github.com/commercetools/merchant-center-application-kit/commit/3e070aa7573d4a566f248741fe25d843b352e1f2) Thanks [@ragafus](https://github.com/ragafus)! - Allow `ReactNode` values in the text property of `TShowNotification` objects.

### Patch Changes

- [#3923](https://github.com/commercetools/merchant-center-application-kit/pull/3923) [`3b47e62`](https://github.com/commercetools/merchant-center-application-kit/commit/3b47e62fc0d7f63ac9fbf05fba907e4ac5705f41) Thanks [@tylermorrisford](https://github.com/tylermorrisford)! - Adds overrides for two transient dependencies.

- [#3922](https://github.com/commercetools/merchant-center-application-kit/pull/3922) [`4d19484`](https://github.com/commercetools/merchant-center-application-kit/commit/4d19484452f0955c84ecd4d13f1949bdfbdeadbf) Thanks [@tylermorrisford](https://github.com/tylermorrisford)! - Adds override for transient dependency security issue.

- [#3918](https://github.com/commercetools/merchant-center-application-kit/pull/3918) [`08c578c`](https://github.com/commercetools/merchant-center-application-kit/commit/08c578c9e956392f5c4e1c0c3c6a7f6fee1806c0) Thanks [@tylermorrisford](https://github.com/tylermorrisford)! - Security fixes applied to application-config and react-notifications.

- [#3924](https://github.com/commercetools/merchant-center-application-kit/pull/3924) [`a19546c`](https://github.com/commercetools/merchant-center-application-kit/commit/a19546c7d145da501b8e6d922664c2adaafad524) Thanks [@tylermorrisford](https://github.com/tylermorrisford)! - Adds override for tar package version.

- Updated dependencies [[`3b47e62`](https://github.com/commercetools/merchant-center-application-kit/commit/3b47e62fc0d7f63ac9fbf05fba907e4ac5705f41), [`3e070aa`](https://github.com/commercetools/merchant-center-application-kit/commit/3e070aa7573d4a566f248741fe25d843b352e1f2), [`4d19484`](https://github.com/commercetools/merchant-center-application-kit/commit/4d19484452f0955c84ecd4d13f1949bdfbdeadbf), [`a19546c`](https://github.com/commercetools/merchant-center-application-kit/commit/a19546c7d145da501b8e6d922664c2adaafad524)]:
  - @commercetools-frontend/actions-global@25.2.0
  - @commercetools-frontend/application-components@25.2.0
  - @commercetools-frontend/constants@25.2.0
  - @commercetools-frontend/notifications@25.2.0
  - @commercetools-frontend/sentry@25.2.0

## 25.1.0

### Patch Changes

- Updated dependencies [[`086d7e3`](https://github.com/commercetools/merchant-center-application-kit/commit/086d7e3ef99d692b342950f557bf9e7e72392f4f)]:
  - @commercetools-frontend/constants@25.1.0
  - @commercetools-frontend/actions-global@25.1.0
  - @commercetools-frontend/application-components@25.1.0
  - @commercetools-frontend/sentry@25.1.0
  - @commercetools-frontend/notifications@25.1.0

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

- [#3908](https://github.com/commercetools/merchant-center-application-kit/pull/3908) [`51a854a`](https://github.com/commercetools/merchant-center-application-kit/commit/51a854a2f22411213194f4a20b77603167e6e136) Thanks [@ragafus](https://github.com/ragafus)! - Remove unused `@types/react-redux` dependency

- Updated dependencies [[`95dba14`](https://github.com/commercetools/merchant-center-application-kit/commit/95dba1403532fd8b871afab2d5bce13cf0707731), [`1a8c379`](https://github.com/commercetools/merchant-center-application-kit/commit/1a8c379b4d0b0e47edac272aa4bdf6871cb3146c), [`51a854a`](https://github.com/commercetools/merchant-center-application-kit/commit/51a854a2f22411213194f4a20b77603167e6e136)]:
  - @commercetools-frontend/application-components@25.0.0
  - @commercetools-frontend/actions-global@25.0.0
  - @commercetools-frontend/constants@25.0.0
  - @commercetools-frontend/sentry@25.0.0
  - @commercetools-frontend/notifications@25.0.0

## 24.13.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-components@24.13.0
  - @commercetools-frontend/actions-global@24.13.0
  - @commercetools-frontend/constants@24.13.0
  - @commercetools-frontend/notifications@24.13.0
  - @commercetools-frontend/sentry@24.13.0

## 24.12.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-components@24.12.0
  - @commercetools-frontend/actions-global@24.12.0
  - @commercetools-frontend/constants@24.12.0
  - @commercetools-frontend/notifications@24.12.0
  - @commercetools-frontend/sentry@24.12.0

## 24.11.0

### Patch Changes

- Updated dependencies [[`9ca3b44`](https://github.com/commercetools/merchant-center-application-kit/commit/9ca3b44b82de969318fa5cf6d520bf08795047dd)]:
  - @commercetools-frontend/constants@24.11.0
  - @commercetools-frontend/application-components@24.11.0
  - @commercetools-frontend/actions-global@24.11.0
  - @commercetools-frontend/sentry@24.11.0
  - @commercetools-frontend/notifications@24.11.0

## 24.10.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@24.10.0
  - @commercetools-frontend/application-components@24.10.0
  - @commercetools-frontend/constants@24.10.0
  - @commercetools-frontend/notifications@24.10.0
  - @commercetools-frontend/sentry@24.10.0

## 24.9.0

### Patch Changes

- Updated dependencies [[`3c2049b`](https://github.com/commercetools/merchant-center-application-kit/commit/3c2049b83639d16a59e23fb91c03e9ae43c5a5d1)]:
  - @commercetools-frontend/constants@24.9.0
  - @commercetools-frontend/application-components@24.9.0
  - @commercetools-frontend/actions-global@24.9.0
  - @commercetools-frontend/sentry@24.9.0
  - @commercetools-frontend/notifications@24.9.0

## 24.8.1

### Patch Changes

- Updated dependencies [[`72e4c80`](https://github.com/commercetools/merchant-center-application-kit/commit/72e4c80f996b5a9958607455a5059dd88a3ee699)]:
  - @commercetools-frontend/application-components@24.8.1
  - @commercetools-frontend/actions-global@24.8.1
  - @commercetools-frontend/constants@24.8.1
  - @commercetools-frontend/notifications@24.8.1
  - @commercetools-frontend/sentry@24.8.1

## 24.8.0

### Minor Changes

- [#3851](https://github.com/commercetools/merchant-center-application-kit/pull/3851) [`ac4943c`](https://github.com/commercetools/merchant-center-application-kit/commit/ac4943cc0c5fb3c690f9d8a939a80c94391cd87c) Thanks [@ByronDWall](https://github.com/ByronDWall)! - Update UI Kit versions to `^20.2.3`. Update MSW to `1.3.5`.

### Patch Changes

- [#3639](https://github.com/commercetools/merchant-center-application-kit/pull/3639) [`f2d1596`](https://github.com/commercetools/merchant-center-application-kit/commit/f2d1596c3b8d88105b543e8c2a7c76062549f74a) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies to latest minor versions, see https://github.com/commercetools/merchant-center-application-kit/pull/3639 for details

- [#3852](https://github.com/commercetools/merchant-center-application-kit/pull/3852) [`4309403`](https://github.com/commercetools/merchant-center-application-kit/commit/430940370f709eadb6e202683772ddb1467bf212) Thanks [@jaikamat](https://github.com/jaikamat)! - Update redux dependencies

- Updated dependencies [[`ac4943c`](https://github.com/commercetools/merchant-center-application-kit/commit/ac4943cc0c5fb3c690f9d8a939a80c94391cd87c), [`f2d1596`](https://github.com/commercetools/merchant-center-application-kit/commit/f2d1596c3b8d88105b543e8c2a7c76062549f74a), [`4309403`](https://github.com/commercetools/merchant-center-application-kit/commit/430940370f709eadb6e202683772ddb1467bf212)]:
  - @commercetools-frontend/application-components@24.8.0
  - @commercetools-frontend/sentry@24.8.0
  - @commercetools-frontend/actions-global@24.8.0
  - @commercetools-frontend/notifications@24.8.0
  - @commercetools-frontend/constants@24.8.0

## 24.7.2

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@24.7.2
  - @commercetools-frontend/application-components@24.7.2
  - @commercetools-frontend/constants@24.7.2
  - @commercetools-frontend/notifications@24.7.2
  - @commercetools-frontend/sentry@24.7.2

## 24.7.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-components@24.7.1
  - @commercetools-frontend/actions-global@24.7.1
  - @commercetools-frontend/constants@24.7.1
  - @commercetools-frontend/notifications@24.7.1
  - @commercetools-frontend/sentry@24.7.1

## 24.7.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@24.7.0
  - @commercetools-frontend/application-components@24.7.0
  - @commercetools-frontend/constants@24.7.0
  - @commercetools-frontend/notifications@24.7.0
  - @commercetools-frontend/sentry@24.7.0

## 24.6.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@24.6.0
  - @commercetools-frontend/application-components@24.6.0
  - @commercetools-frontend/constants@24.6.0
  - @commercetools-frontend/notifications@24.6.0
  - @commercetools-frontend/sentry@24.6.0

## 24.5.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@24.5.0
  - @commercetools-frontend/application-components@24.5.0
  - @commercetools-frontend/constants@24.5.0
  - @commercetools-frontend/notifications@24.5.0
  - @commercetools-frontend/sentry@24.5.0

## 24.4.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@24.4.0
  - @commercetools-frontend/application-components@24.4.0
  - @commercetools-frontend/constants@24.4.0
  - @commercetools-frontend/notifications@24.4.0
  - @commercetools-frontend/sentry@24.4.0

## 24.3.0

### Patch Changes

- Updated dependencies [[`81978c4`](https://github.com/commercetools/merchant-center-application-kit/commit/81978c43382bfa016166f0b53559aff0edc17b86), [`81e9331`](https://github.com/commercetools/merchant-center-application-kit/commit/81e93311e89d898d881ceb82726d850faae931e9), [`77f85fc`](https://github.com/commercetools/merchant-center-application-kit/commit/77f85fced3ef6f7c95d505fa84f98d3f10a41b0e)]:
  - @commercetools-frontend/application-components@24.3.0
  - @commercetools-frontend/constants@24.3.0
  - @commercetools-frontend/actions-global@24.3.0
  - @commercetools-frontend/sentry@24.3.0
  - @commercetools-frontend/notifications@24.3.0

## 24.2.1

### Patch Changes

- [#3797](https://github.com/commercetools/merchant-center-application-kit/pull/3797) [`0692aee`](https://github.com/commercetools/merchant-center-application-kit/commit/0692aeea2a34263e1878f369ae3489d2125b7fe7) Thanks [@nima-ct](https://github.com/nima-ct)! - Update error messages to include 'recurrence policy' on duplicate prices scope

- Updated dependencies []:
  - @commercetools-frontend/application-components@24.2.1
  - @commercetools-frontend/actions-global@24.2.1
  - @commercetools-frontend/constants@24.2.1
  - @commercetools-frontend/notifications@24.2.1
  - @commercetools-frontend/sentry@24.2.1

## 24.2.0

### Patch Changes

- Updated dependencies [[`8e81d6c`](https://github.com/commercetools/merchant-center-application-kit/commit/8e81d6cf007dafb9538f4264203d44b1814837dd), [`dabb5fe`](https://github.com/commercetools/merchant-center-application-kit/commit/dabb5febfb445425d146d646a59c83a360294362)]:
  - @commercetools-frontend/application-components@24.2.0
  - @commercetools-frontend/actions-global@24.2.0
  - @commercetools-frontend/constants@24.2.0
  - @commercetools-frontend/notifications@24.2.0
  - @commercetools-frontend/sentry@24.2.0

## 24.1.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@24.1.0
  - @commercetools-frontend/application-components@24.1.0
  - @commercetools-frontend/constants@24.1.0
  - @commercetools-frontend/notifications@24.1.0
  - @commercetools-frontend/sentry@24.1.0

## 24.0.0

### Major Changes

- [#3687](https://github.com/commercetools/merchant-center-application-kit/pull/3687) [`552de5e`](https://github.com/commercetools/merchant-center-application-kit/commit/552de5e6d40bd9d7f1b5d51ea4892ad1a2a448ae) Thanks [@kark](https://github.com/kark)! - Upgrade UI Kit to React 19.

  From this version onwards, this is the minimum version an application using this library should be depending on.

### Patch Changes

- Updated dependencies [[`552de5e`](https://github.com/commercetools/merchant-center-application-kit/commit/552de5e6d40bd9d7f1b5d51ea4892ad1a2a448ae)]:
  - @commercetools-frontend/application-components@24.0.0
  - @commercetools-frontend/actions-global@24.0.0
  - @commercetools-frontend/sentry@24.0.0
  - @commercetools-frontend/constants@24.0.0
  - @commercetools-frontend/notifications@24.0.0

## 23.4.0

### Patch Changes

- Updated dependencies [[`96c7db1`](https://github.com/commercetools/merchant-center-application-kit/commit/96c7db1c8bf57adc1042efc7aacc696dfb102d0d)]:
  - @commercetools-frontend/constants@23.4.0
  - @commercetools-frontend/actions-global@23.4.0
  - @commercetools-frontend/application-components@23.4.0
  - @commercetools-frontend/sentry@23.4.0
  - @commercetools-frontend/notifications@23.4.0

## 23.3.0

### Patch Changes

- [#3765](https://github.com/commercetools/merchant-center-application-kit/pull/3765) [`6aedb11`](https://github.com/commercetools/merchant-center-application-kit/commit/6aedb11f59232070c5709a0d126895c7a32bb847) Thanks [@emmenko](https://github.com/emmenko)! - Upgrade UI Kit versions to `^19.24.0`

- Updated dependencies [[`6aedb11`](https://github.com/commercetools/merchant-center-application-kit/commit/6aedb11f59232070c5709a0d126895c7a32bb847)]:
  - @commercetools-frontend/application-components@23.3.0
  - @commercetools-frontend/actions-global@23.3.0
  - @commercetools-frontend/constants@23.3.0
  - @commercetools-frontend/notifications@23.3.0
  - @commercetools-frontend/sentry@23.3.0

## 23.2.3

### Patch Changes

- Updated dependencies [[`b6ea280`](https://github.com/commercetools/merchant-center-application-kit/commit/b6ea2802d38f2cc0c83b44c98f010d4c00fc3d83)]:
  - @commercetools-frontend/sentry@23.2.3
  - @commercetools-frontend/actions-global@23.2.3
  - @commercetools-frontend/application-components@23.2.3
  - @commercetools-frontend/constants@23.2.3
  - @commercetools-frontend/notifications@23.2.3

## 23.2.2

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@23.2.2
  - @commercetools-frontend/application-components@23.2.2
  - @commercetools-frontend/constants@23.2.2
  - @commercetools-frontend/notifications@23.2.2
  - @commercetools-frontend/sentry@23.2.2

## 23.2.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@23.2.1
  - @commercetools-frontend/application-components@23.2.1
  - @commercetools-frontend/constants@23.2.1
  - @commercetools-frontend/notifications@23.2.1
  - @commercetools-frontend/sentry@23.2.1

## 23.2.0

### Patch Changes

- Updated dependencies [[`ff395bd`](https://github.com/commercetools/merchant-center-application-kit/commit/ff395bd74fea80a4216469190f341705d4166ddc)]:
  - @commercetools-frontend/sentry@23.2.0
  - @commercetools-frontend/actions-global@23.2.0
  - @commercetools-frontend/application-components@23.2.0
  - @commercetools-frontend/constants@23.2.0
  - @commercetools-frontend/notifications@23.2.0

## 23.1.0

### Patch Changes

- Updated dependencies [[`b05672c`](https://github.com/commercetools/merchant-center-application-kit/commit/b05672c4990768d70a94b315ac27d27d80ef2844)]:
  - @commercetools-frontend/application-components@23.1.0
  - @commercetools-frontend/actions-global@23.1.0
  - @commercetools-frontend/constants@23.1.0
  - @commercetools-frontend/notifications@23.1.0
  - @commercetools-frontend/sentry@23.1.0

## 23.0.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-components@23.0.0
  - @commercetools-frontend/actions-global@23.0.0
  - @commercetools-frontend/constants@23.0.0
  - @commercetools-frontend/notifications@23.0.0
  - @commercetools-frontend/sentry@23.0.0

## 22.42.1

### Patch Changes

- Updated dependencies [[`adc828f`](https://github.com/commercetools/merchant-center-application-kit/commit/adc828f6459387590de415f00fd43b053d8d9e94)]:
  - @commercetools-frontend/application-components@22.42.1
  - @commercetools-frontend/actions-global@22.42.1
  - @commercetools-frontend/constants@22.42.1
  - @commercetools-frontend/notifications@22.42.1
  - @commercetools-frontend/sentry@22.42.1

## 22.42.0

### Minor Changes

- [#3722](https://github.com/commercetools/merchant-center-application-kit/pull/3722) [`f4607a3`](https://github.com/commercetools/merchant-center-application-kit/commit/f4607a38465855904d59f4ef5c03796b78c3a669) Thanks [@emmenko](https://github.com/emmenko)! - Packages are built using the `bundler` option for TypeScript's `moduleResolution`.
  This is the recommended option for libraries to have more optimized bundles and have better compatibility.

  This also helps solving a compatibility issue with Emotion's version `11.14.0`.

### Patch Changes

- Updated dependencies [[`f4607a3`](https://github.com/commercetools/merchant-center-application-kit/commit/f4607a38465855904d59f4ef5c03796b78c3a669)]:
  - @commercetools-frontend/application-components@22.42.0
  - @commercetools-frontend/sentry@22.42.0
  - @commercetools-frontend/actions-global@22.42.0
  - @commercetools-frontend/constants@22.42.0
  - @commercetools-frontend/notifications@22.42.0

## 22.41.0

### Patch Changes

- Updated dependencies [[`fa5488a`](https://github.com/commercetools/merchant-center-application-kit/commit/fa5488ab8f187c85690db122858a3f55e8f355ba)]:
  - @commercetools-frontend/application-components@22.41.0
  - @commercetools-frontend/actions-global@22.41.0
  - @commercetools-frontend/constants@22.41.0
  - @commercetools-frontend/notifications@22.41.0
  - @commercetools-frontend/sentry@22.41.0

## 22.40.0

### Patch Changes

- Updated dependencies [[`14e7ba3`](https://github.com/commercetools/merchant-center-application-kit/commit/14e7ba3cf3ddd088e4caea54b4a7fb015bd01f24)]:
  - @commercetools-frontend/application-components@22.40.0
  - @commercetools-frontend/actions-global@22.40.0
  - @commercetools-frontend/constants@22.40.0
  - @commercetools-frontend/notifications@22.40.0
  - @commercetools-frontend/sentry@22.40.0

## 22.39.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-components@22.39.1
  - @commercetools-frontend/actions-global@22.39.1
  - @commercetools-frontend/constants@22.39.1
  - @commercetools-frontend/notifications@22.39.1
  - @commercetools-frontend/sentry@22.39.1

## 22.39.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@22.39.0
  - @commercetools-frontend/application-components@22.39.0
  - @commercetools-frontend/constants@22.39.0
  - @commercetools-frontend/notifications@22.39.0
  - @commercetools-frontend/sentry@22.39.0

## 22.38.3

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@22.38.3
  - @commercetools-frontend/application-components@22.38.3
  - @commercetools-frontend/constants@22.38.3
  - @commercetools-frontend/notifications@22.38.3
  - @commercetools-frontend/sentry@22.38.3

## 22.38.2

### Patch Changes

- Updated dependencies [[`f158094`](https://github.com/commercetools/merchant-center-application-kit/commit/f15809419de1cc278484ab07b542eacd99dbf499)]:
  - @commercetools-frontend/constants@22.38.2
  - @commercetools-frontend/actions-global@22.38.2
  - @commercetools-frontend/application-components@22.38.2
  - @commercetools-frontend/sentry@22.38.2
  - @commercetools-frontend/notifications@22.38.2

## 22.38.1

### Patch Changes

- Updated dependencies [[`198f30c`](https://github.com/commercetools/merchant-center-application-kit/commit/198f30c30a7c293d08e512070bf1450971100f12)]:
  - @commercetools-frontend/application-components@22.38.1
  - @commercetools-frontend/actions-global@22.38.1
  - @commercetools-frontend/constants@22.38.1
  - @commercetools-frontend/notifications@22.38.1
  - @commercetools-frontend/sentry@22.38.1

## 22.38.0

### Patch Changes

- [#3676](https://github.com/commercetools/merchant-center-application-kit/pull/3676) [`9504631`](https://github.com/commercetools/merchant-center-application-kit/commit/9504631da837e78cf66c84286d5e7e98c2009148) Thanks [@CarlosCortizasCT](https://github.com/CarlosCortizasCT)! - As part of the preparations for the upcoming update to the newest React version, we have updated how we manage components default properties as our current implementation will no longer be supported ([reference](https://react.dev/blog/2024/04/25/react-19-upgrade-guide#removed-proptypes-and-defaultprops)).

  ```ts
  // BEFORE
  type TMyComponentProps = {
    message: string;
    size: string;
  }

  function MyComponent(props: TMyComponentProps) {
   ...
  }

  MyComponent.defaultProps = {
    size: 'big'
  }


  // AFTER
  type TMyComponentProps = {
    message: string;
    size?: string; // <--- Note this property is now defined as optional
  }

  function MyComponent({ size = 'big', ...props }: TMyComponentProps) {
   ...
  }
  ```

- [#3671](https://github.com/commercetools/merchant-center-application-kit/pull/3671) [`a435e7f`](https://github.com/commercetools/merchant-center-application-kit/commit/a435e7fda60f05557b740b27f8c14d3c5ce1060e) Thanks [@renovate](https://github.com/apps/renovate)! - Update UI Kit dependencies to v19.20.1

- Updated dependencies [[`9504631`](https://github.com/commercetools/merchant-center-application-kit/commit/9504631da837e78cf66c84286d5e7e98c2009148), [`9fde2af`](https://github.com/commercetools/merchant-center-application-kit/commit/9fde2afe40616d728cef32d34d39f682a1bf4e31), [`a435e7f`](https://github.com/commercetools/merchant-center-application-kit/commit/a435e7fda60f05557b740b27f8c14d3c5ce1060e)]:
  - @commercetools-frontend/application-components@22.38.0
  - @commercetools-frontend/constants@22.38.0
  - @commercetools-frontend/actions-global@22.38.0
  - @commercetools-frontend/sentry@22.38.0
  - @commercetools-frontend/notifications@22.38.0

## 22.37.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-components@22.37.0
  - @commercetools-frontend/actions-global@22.37.0
  - @commercetools-frontend/constants@22.37.0
  - @commercetools-frontend/notifications@22.37.0
  - @commercetools-frontend/sentry@22.37.0

## 22.36.0

### Patch Changes

- [#3627](https://github.com/commercetools/merchant-center-application-kit/pull/3627) [`d8e72de`](https://github.com/commercetools/merchant-center-application-kit/commit/d8e72de9dd28b1006a5078361bac6b3f4fe5eafc) Thanks [@renovate](https://github.com/apps/renovate)! - Update UI Kit dependencies to `v19.17`

- Updated dependencies [[`d8e72de`](https://github.com/commercetools/merchant-center-application-kit/commit/d8e72de9dd28b1006a5078361bac6b3f4fe5eafc)]:
  - @commercetools-frontend/application-components@22.36.0
  - @commercetools-frontend/actions-global@22.36.0
  - @commercetools-frontend/constants@22.36.0
  - @commercetools-frontend/notifications@22.36.0
  - @commercetools-frontend/sentry@22.36.0

## 22.35.1

### Patch Changes

- Updated dependencies [[`26a31c9`](https://github.com/commercetools/merchant-center-application-kit/commit/26a31c93eea4d3c16801268838395c73d73d9e2d)]:
  - @commercetools-frontend/application-components@22.35.1
  - @commercetools-frontend/actions-global@22.35.1
  - @commercetools-frontend/constants@22.35.1
  - @commercetools-frontend/notifications@22.35.1
  - @commercetools-frontend/sentry@22.35.1

## 22.35.0

### Patch Changes

- Updated dependencies [[`292719b`](https://github.com/commercetools/merchant-center-application-kit/commit/292719bcad34c04a5a242af48c0db5d533d0bca9), [`be08ecc`](https://github.com/commercetools/merchant-center-application-kit/commit/be08ecc1607ef0a2eecb5d8272fc634d2c297a21)]:
  - @commercetools-frontend/sentry@22.35.0
  - @commercetools-frontend/application-components@22.35.0
  - @commercetools-frontend/constants@22.35.0
  - @commercetools-frontend/actions-global@22.35.0
  - @commercetools-frontend/notifications@22.35.0

## 22.34.0

### Patch Changes

- Updated dependencies [[`e27a447`](https://github.com/commercetools/merchant-center-application-kit/commit/e27a447ba610aa54290224e9a504d47a34149ea0), [`545f22d`](https://github.com/commercetools/merchant-center-application-kit/commit/545f22de90be07244bbab73112e2a74662e9d231)]:
  - @commercetools-frontend/constants@22.34.0
  - @commercetools-frontend/sentry@22.34.0
  - @commercetools-frontend/actions-global@22.34.0
  - @commercetools-frontend/application-components@22.34.0
  - @commercetools-frontend/notifications@22.34.0

## 22.33.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-components@22.33.0
  - @commercetools-frontend/actions-global@22.33.0
  - @commercetools-frontend/constants@22.33.0
  - @commercetools-frontend/notifications@22.33.0
  - @commercetools-frontend/sentry@22.33.0

## 22.32.2

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@22.32.2
  - @commercetools-frontend/application-components@22.32.2
  - @commercetools-frontend/constants@22.32.2
  - @commercetools-frontend/notifications@22.32.2
  - @commercetools-frontend/sentry@22.32.2

## 22.32.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-components@22.32.1
  - @commercetools-frontend/actions-global@22.32.1
  - @commercetools-frontend/constants@22.32.1
  - @commercetools-frontend/notifications@22.32.1
  - @commercetools-frontend/sentry@22.32.1

## 22.32.0

### Patch Changes

- Updated dependencies [[`6fc21a8`](https://github.com/commercetools/merchant-center-application-kit/commit/6fc21a87b45da82e820c86601ceee5374d1eb299)]:
  - @commercetools-frontend/application-components@22.32.0
  - @commercetools-frontend/actions-global@22.32.0
  - @commercetools-frontend/constants@22.32.0
  - @commercetools-frontend/notifications@22.32.0
  - @commercetools-frontend/sentry@22.32.0

## 22.31.0

### Patch Changes

- Updated dependencies [[`d4a26cd`](https://github.com/commercetools/merchant-center-application-kit/commit/d4a26cd4daba200567486a81b580749a17d648f5), [`d37e74e`](https://github.com/commercetools/merchant-center-application-kit/commit/d37e74e500026766b1360c7db89798262c128898)]:
  - @commercetools-frontend/constants@22.31.0
  - @commercetools-frontend/application-components@22.31.0
  - @commercetools-frontend/actions-global@22.31.0
  - @commercetools-frontend/sentry@22.31.0
  - @commercetools-frontend/notifications@22.31.0

## 22.30.3

### Patch Changes

- [#3574](https://github.com/commercetools/merchant-center-application-kit/pull/3574) [`1f325ac`](https://github.com/commercetools/merchant-center-application-kit/commit/1f325ac5127a0fe1ff1e0304d32353f691cd097f) Thanks [@renovate](https://github.com/apps/renovate)! - Upgrade to UI Kit v19.9.0, migrate deprecated size props

- Updated dependencies [[`1f325ac`](https://github.com/commercetools/merchant-center-application-kit/commit/1f325ac5127a0fe1ff1e0304d32353f691cd097f)]:
  - @commercetools-frontend/application-components@22.30.3
  - @commercetools-frontend/actions-global@22.30.3
  - @commercetools-frontend/constants@22.30.3
  - @commercetools-frontend/notifications@22.30.3
  - @commercetools-frontend/sentry@22.30.3

## 22.30.2

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@22.30.2
  - @commercetools-frontend/application-components@22.30.2
  - @commercetools-frontend/constants@22.30.2
  - @commercetools-frontend/notifications@22.30.2
  - @commercetools-frontend/sentry@22.30.2

## 22.30.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@22.30.1
  - @commercetools-frontend/application-components@22.30.1
  - @commercetools-frontend/constants@22.30.1
  - @commercetools-frontend/notifications@22.30.1
  - @commercetools-frontend/sentry@22.30.1

## 22.30.0

### Patch Changes

- Updated dependencies [[`113bace`](https://github.com/commercetools/merchant-center-application-kit/commit/113baceee248d4c0fbbdb68f4c525f7cfcd87522)]:
  - @commercetools-frontend/application-components@22.30.0
  - @commercetools-frontend/actions-global@22.30.0
  - @commercetools-frontend/constants@22.30.0
  - @commercetools-frontend/notifications@22.30.0
  - @commercetools-frontend/sentry@22.30.0

## 22.29.0

### Patch Changes

- Updated dependencies [[`fcc8ce7`](https://github.com/commercetools/merchant-center-application-kit/commit/fcc8ce72bd1bed70551bf07907ca65c13ad13307), [`03ae4b2`](https://github.com/commercetools/merchant-center-application-kit/commit/03ae4b29ed78ee9d0fea6c5561125a56c5544945), [`4bd0fb6`](https://github.com/commercetools/merchant-center-application-kit/commit/4bd0fb65319fde21dafdfee36b7e6c7b7c9a5a52)]:
  - @commercetools-frontend/application-components@22.29.0
  - @commercetools-frontend/sentry@22.29.0
  - @commercetools-frontend/actions-global@22.29.0
  - @commercetools-frontend/constants@22.29.0
  - @commercetools-frontend/notifications@22.29.0

## 22.28.0

### Patch Changes

- [#3538](https://github.com/commercetools/merchant-center-application-kit/pull/3538) [`6eb78a4`](https://github.com/commercetools/merchant-center-application-kit/commit/6eb78a463adf848696e984bd0e999b4753676ece) Thanks [@renovate](https://github.com/apps/renovate)! - Update `ui-kit` dependencies

- Updated dependencies [[`6eb78a4`](https://github.com/commercetools/merchant-center-application-kit/commit/6eb78a463adf848696e984bd0e999b4753676ece), [`146cf67`](https://github.com/commercetools/merchant-center-application-kit/commit/146cf672eb15a7b4d858c54d6a01f92d0437a86f)]:
  - @commercetools-frontend/application-components@22.28.0
  - @commercetools-frontend/sentry@22.28.0
  - @commercetools-frontend/actions-global@22.28.0
  - @commercetools-frontend/constants@22.28.0
  - @commercetools-frontend/notifications@22.28.0

## 22.27.0

### Patch Changes

- [#3529](https://github.com/commercetools/merchant-center-application-kit/pull/3529) [`78d082e`](https://github.com/commercetools/merchant-center-application-kit/commit/78d082e81298847b3c1b274040bb677104892119) Thanks [@ragafus](https://github.com/ragafus)! - Fix default `OverlappingPriceValidity` and `OverlappingStandalonePriceValidity` error codes messages

- Updated dependencies [[`11eb32f`](https://github.com/commercetools/merchant-center-application-kit/commit/11eb32fa46461f7f68328130d881b3c8d8e0a0ee), [`4ab4bf6`](https://github.com/commercetools/merchant-center-application-kit/commit/4ab4bf6035d3c8b419fd439ca445c8f971ea2fc9), [`4f00d48`](https://github.com/commercetools/merchant-center-application-kit/commit/4f00d488be6da8689d8cb50ce060250749130013)]:
  - @commercetools-frontend/application-components@22.27.0
  - @commercetools-frontend/sentry@22.27.0
  - @commercetools-frontend/constants@22.27.0
  - @commercetools-frontend/actions-global@22.27.0
  - @commercetools-frontend/notifications@22.27.0

## 22.26.0

### Minor Changes

- [#3507](https://github.com/commercetools/merchant-center-application-kit/pull/3507) [`4870607`](https://github.com/commercetools/merchant-center-application-kit/commit/48706079972a32b3489dbc9eb59b8b0459b75784) Thanks [@ragafus](https://github.com/ragafus)! - Add message for `DuplicateStandalonePriceScope` error code

- [#3517](https://github.com/commercetools/merchant-center-application-kit/pull/3517) [`ec2410a`](https://github.com/commercetools/merchant-center-application-kit/commit/ec2410a5c238f4343371e246846f2bfdf5fcd720) Thanks [@ragafus](https://github.com/ragafus)! - Add messages for `OverlappingPriceValidity` and `OverlappingStandalonePriceValidity` error code

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-components@22.26.0
  - @commercetools-frontend/actions-global@22.26.0
  - @commercetools-frontend/constants@22.26.0
  - @commercetools-frontend/notifications@22.26.0
  - @commercetools-frontend/sentry@22.26.0

## 22.25.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@22.25.1
  - @commercetools-frontend/application-components@22.25.1
  - @commercetools-frontend/constants@22.25.1
  - @commercetools-frontend/notifications@22.25.1
  - @commercetools-frontend/sentry@22.25.1

## 22.25.0

### Patch Changes

- [#3497](https://github.com/commercetools/merchant-center-application-kit/pull/3497) [`a4cfaf1`](https://github.com/commercetools/merchant-center-application-kit/commit/a4cfaf11c700ae3634235281eacab39e325e5cc3) Thanks [@chloe0592](https://github.com/chloe0592)! - Remove the old theme from all App-Kit components and update UI-Kit dependencies to the newest version.

- Updated dependencies [[`b5e797f`](https://github.com/commercetools/merchant-center-application-kit/commit/b5e797f4c8a3552b911a16759ee8dd77416cefb2), [`a4cfaf1`](https://github.com/commercetools/merchant-center-application-kit/commit/a4cfaf11c700ae3634235281eacab39e325e5cc3)]:
  - @commercetools-frontend/constants@22.25.0
  - @commercetools-frontend/application-components@22.25.0
  - @commercetools-frontend/actions-global@22.25.0
  - @commercetools-frontend/sentry@22.25.0
  - @commercetools-frontend/notifications@22.25.0

## 22.24.0

### Patch Changes

- [#3486](https://github.com/commercetools/merchant-center-application-kit/pull/3486) [`79e0a78`](https://github.com/commercetools/merchant-center-application-kit/commit/79e0a783190adb438b69111967523414d469d84e) Thanks [@emmenko](https://github.com/emmenko)! - Refine regular expression for matching error message

- [#3491](https://github.com/commercetools/merchant-center-application-kit/pull/3491) [`c2bba1d`](https://github.com/commercetools/merchant-center-application-kit/commit/c2bba1d065b6fd7882e6feb9162d91538962d85d) Thanks [@emmenko](https://github.com/emmenko)! - Adjust links to new docs

- Updated dependencies [[`d16ebd9`](https://github.com/commercetools/merchant-center-application-kit/commit/d16ebd98c1b99a0c0c0e0f9a9df24cc8dcc0f542), [`d92d890`](https://github.com/commercetools/merchant-center-application-kit/commit/d92d8901913b29d45ae2c4df1d89f640e10bd257), [`2431917`](https://github.com/commercetools/merchant-center-application-kit/commit/2431917db9ee4297e58717924779855f556e38cb), [`c2bba1d`](https://github.com/commercetools/merchant-center-application-kit/commit/c2bba1d065b6fd7882e6feb9162d91538962d85d)]:
  - @commercetools-frontend/application-components@22.24.0
  - @commercetools-frontend/constants@22.24.0
  - @commercetools-frontend/actions-global@22.24.0
  - @commercetools-frontend/notifications@22.24.0
  - @commercetools-frontend/sentry@22.24.0

## 22.23.3

### Patch Changes

- Updated dependencies [[`f1144f9`](https://github.com/commercetools/merchant-center-application-kit/commit/f1144f9764d4ec366802e784e82f01697c0e0a2e)]:
  - @commercetools-frontend/application-components@22.23.3
  - @commercetools-frontend/actions-global@22.23.3
  - @commercetools-frontend/constants@22.23.3
  - @commercetools-frontend/notifications@22.23.3
  - @commercetools-frontend/sentry@22.23.3

## 22.23.2

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@22.23.2
  - @commercetools-frontend/application-components@22.23.2
  - @commercetools-frontend/constants@22.23.2
  - @commercetools-frontend/notifications@22.23.2
  - @commercetools-frontend/sentry@22.23.2

## 22.23.1

### Patch Changes

- Updated dependencies [[`f2cec38`](https://github.com/commercetools/merchant-center-application-kit/commit/f2cec3830a9e07c3fa6030b947ddd090f70a4d90)]:
  - @commercetools-frontend/application-components@22.23.1
  - @commercetools-frontend/actions-global@22.23.1
  - @commercetools-frontend/constants@22.23.1
  - @commercetools-frontend/notifications@22.23.1
  - @commercetools-frontend/sentry@22.23.1

## 22.23.0

### Patch Changes

- [#3435](https://github.com/commercetools/merchant-center-application-kit/pull/3435) [`e7299e2`](https://github.com/commercetools/merchant-center-application-kit/commit/e7299e265ceb8579ed4901adddcb2fde791c62db) Thanks [@renovate](https://github.com/apps/renovate)! - Update all dependencies

- Updated dependencies [[`e7299e2`](https://github.com/commercetools/merchant-center-application-kit/commit/e7299e265ceb8579ed4901adddcb2fde791c62db), [`5fa5dd6`](https://github.com/commercetools/merchant-center-application-kit/commit/5fa5dd6d29f0974a97718f86259f6e717d5fdb5e), [`aa60c8e`](https://github.com/commercetools/merchant-center-application-kit/commit/aa60c8ed4d7e873485b6c7be80cc93ed988cca07)]:
  - @commercetools-frontend/application-components@22.23.0
  - @commercetools-frontend/actions-global@22.23.0
  - @commercetools-frontend/sentry@22.23.0
  - @commercetools-frontend/constants@22.23.0
  - @commercetools-frontend/notifications@22.23.0

## 22.22.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-components@22.22.0
  - @commercetools-frontend/actions-global@22.22.0
  - @commercetools-frontend/constants@22.22.0
  - @commercetools-frontend/notifications@22.22.0
  - @commercetools-frontend/sentry@22.22.0

## 22.21.0

### Minor Changes

- [#3440](https://github.com/commercetools/merchant-center-application-kit/pull/3440) [`a3c5849ae`](https://github.com/commercetools/merchant-center-application-kit/commit/a3c5849aee5a60ab8115baec1147a94edc4ffe9d) Thanks [@ddouglasz](https://github.com/ddouglasz)! - Styling adjustments related to the upcoming new colours schema.

### Patch Changes

- Updated dependencies [[`a3c5849ae`](https://github.com/commercetools/merchant-center-application-kit/commit/a3c5849aee5a60ab8115baec1147a94edc4ffe9d), [`463a10122`](https://github.com/commercetools/merchant-center-application-kit/commit/463a101222d2a361de32a61839384b815efe2c50)]:
  - @commercetools-frontend/application-components@22.21.0
  - @commercetools-frontend/actions-global@22.21.0
  - @commercetools-frontend/constants@22.21.0
  - @commercetools-frontend/notifications@22.21.0
  - @commercetools-frontend/sentry@22.21.0

## 22.20.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-components@22.20.0
  - @commercetools-frontend/actions-global@22.20.0
  - @commercetools-frontend/constants@22.20.0
  - @commercetools-frontend/notifications@22.20.0
  - @commercetools-frontend/sentry@22.20.0

## 22.19.0

### Minor Changes

- [#3414](https://github.com/commercetools/merchant-center-application-kit/pull/3414) [`dc2b492db`](https://github.com/commercetools/merchant-center-application-kit/commit/dc2b492db5e727d263017679a6fb4c5c61c1c01f) Thanks [@kark](https://github.com/kark)! - Update all App-kit components to support the upcoming new colour scheme

### Patch Changes

- Updated dependencies [[`e076438da`](https://github.com/commercetools/merchant-center-application-kit/commit/e076438da68e8931b4d221ab9b5bde6fb0cdf565), [`dc2b492db`](https://github.com/commercetools/merchant-center-application-kit/commit/dc2b492db5e727d263017679a6fb4c5c61c1c01f), [`325224ea5`](https://github.com/commercetools/merchant-center-application-kit/commit/325224ea5de9517065cf1c6f70cfef8e28b6eb51)]:
  - @commercetools-frontend/application-components@22.19.0
  - @commercetools-frontend/constants@22.19.0
  - @commercetools-frontend/actions-global@22.19.0
  - @commercetools-frontend/sentry@22.19.0
  - @commercetools-frontend/notifications@22.19.0

## 22.18.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@22.18.0
  - @commercetools-frontend/constants@22.18.0
  - @commercetools-frontend/notifications@22.18.0
  - @commercetools-frontend/sentry@22.18.0

## 22.17.2

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@22.17.2
  - @commercetools-frontend/constants@22.17.2
  - @commercetools-frontend/notifications@22.17.2
  - @commercetools-frontend/sentry@22.17.2

## 22.17.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@22.17.1
  - @commercetools-frontend/constants@22.17.1
  - @commercetools-frontend/notifications@22.17.1
  - @commercetools-frontend/sentry@22.17.1

## 22.17.0

### Minor Changes

- [#3379](https://github.com/commercetools/merchant-center-application-kit/pull/3379) [`d2e3a2236`](https://github.com/commercetools/merchant-center-application-kit/commit/d2e3a22361140ee77b4aa7f624d7b2b71de35bab) Thanks [@tylermorrisford](https://github.com/tylermorrisford)! - Update all logos in `assets/logos/`, all logos in `assets/images/` and embedded logo in `application.html`.

### Patch Changes

- Updated dependencies [[`d2e3a2236`](https://github.com/commercetools/merchant-center-application-kit/commit/d2e3a22361140ee77b4aa7f624d7b2b71de35bab)]:
  - @commercetools-frontend/actions-global@22.17.0
  - @commercetools-frontend/notifications@22.17.0
  - @commercetools-frontend/constants@22.17.0
  - @commercetools-frontend/sentry@22.17.0

## 22.16.0

### Patch Changes

- [#3382](https://github.com/commercetools/merchant-center-application-kit/pull/3382) [`97d102879`](https://github.com/commercetools/merchant-center-application-kit/commit/97d10287980b95342f2bc06d6e172ac11097cb56) Thanks [@chloe0592](https://github.com/chloe0592)! - Update all ui-kit packages to v17.0.0

- Updated dependencies []:
  - @commercetools-frontend/actions-global@22.16.0
  - @commercetools-frontend/constants@22.16.0
  - @commercetools-frontend/notifications@22.16.0
  - @commercetools-frontend/sentry@22.16.0

## 22.15.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@22.15.1
  - @commercetools-frontend/constants@22.15.1
  - @commercetools-frontend/notifications@22.15.1
  - @commercetools-frontend/sentry@22.15.1

## 22.15.0

### Patch Changes

- Updated dependencies [[`48f11f9dd`](https://github.com/commercetools/merchant-center-application-kit/commit/48f11f9dd17e977c628206506d2f6af0cee1c269), [`30ecac441`](https://github.com/commercetools/merchant-center-application-kit/commit/30ecac4410a8ed2ba5393fa57054653111284e4e), [`72ae1d305`](https://github.com/commercetools/merchant-center-application-kit/commit/72ae1d305ca209d23552d0062f96324e19e40679)]:
  - @commercetools-frontend/constants@22.15.0
  - @commercetools-frontend/sentry@22.15.0
  - @commercetools-frontend/actions-global@22.15.0
  - @commercetools-frontend/notifications@22.15.0

## 22.14.3

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@22.14.3
  - @commercetools-frontend/constants@22.14.3
  - @commercetools-frontend/notifications@22.14.3
  - @commercetools-frontend/sentry@22.14.3

## 22.14.2

### Patch Changes

- Updated dependencies [[`483fae792`](https://github.com/commercetools/merchant-center-application-kit/commit/483fae792f1e85a20ba7959fe937d4e9faa30efd)]:
  - @commercetools-frontend/constants@22.14.2
  - @commercetools-frontend/actions-global@22.14.2
  - @commercetools-frontend/sentry@22.14.2
  - @commercetools-frontend/notifications@22.14.2

## 22.14.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@22.14.1
  - @commercetools-frontend/constants@22.14.1
  - @commercetools-frontend/notifications@22.14.1
  - @commercetools-frontend/sentry@22.14.1

## 22.14.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@22.14.0
  - @commercetools-frontend/constants@22.14.0
  - @commercetools-frontend/notifications@22.14.0
  - @commercetools-frontend/sentry@22.14.0

## 22.13.2

### Patch Changes

- [#3322](https://github.com/commercetools/merchant-center-application-kit/pull/3322) [`13aa6ae2f`](https://github.com/commercetools/merchant-center-application-kit/commit/13aa6ae2fc7c007d5b603d48a030597a4e323923) Thanks [@CarlosCortizasCT](https://github.com/CarlosCortizasCT)! - Updated `@emotion/react` dependency

- Updated dependencies [[`13aa6ae2f`](https://github.com/commercetools/merchant-center-application-kit/commit/13aa6ae2fc7c007d5b603d48a030597a4e323923)]:
  - @commercetools-frontend/sentry@22.13.2
  - @commercetools-frontend/actions-global@22.13.2
  - @commercetools-frontend/constants@22.13.2
  - @commercetools-frontend/notifications@22.13.2

## 22.13.1

### Patch Changes

- [#3305](https://github.com/commercetools/merchant-center-application-kit/pull/3305) [`44834670b`](https://github.com/commercetools/merchant-center-application-kit/commit/44834670bd2b640644819d483bca2bc2f13677ab) Thanks [@chloe0592](https://github.com/chloe0592)! - Updating UI-Kit dependencies to the `16.11.0` version.

- [#3315](https://github.com/commercetools/merchant-center-application-kit/pull/3315) [`e68b9f876`](https://github.com/commercetools/merchant-center-application-kit/commit/e68b9f8767e81e341266bfea19ec0dda452b775d) Thanks [@chloe0592](https://github.com/chloe0592)! - Update all ui-kit packages to v16.12.0

- Updated dependencies []:
  - @commercetools-frontend/actions-global@22.13.1
  - @commercetools-frontend/constants@22.13.1
  - @commercetools-frontend/notifications@22.13.1
  - @commercetools-frontend/sentry@22.13.1

## 22.13.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@22.13.0
  - @commercetools-frontend/constants@22.13.0
  - @commercetools-frontend/notifications@22.13.0
  - @commercetools-frontend/sentry@22.13.0

## 22.12.0

### Patch Changes

- Updated dependencies [[`d3f4c91f1`](https://github.com/commercetools/merchant-center-application-kit/commit/d3f4c91f179a0f44801370e3d807b31e352a6ca2)]:
  - @commercetools-frontend/constants@22.12.0
  - @commercetools-frontend/actions-global@22.12.0
  - @commercetools-frontend/sentry@22.12.0
  - @commercetools-frontend/notifications@22.12.0

## 22.11.0

### Patch Changes

- Updated dependencies [[`0375328b1`](https://github.com/commercetools/merchant-center-application-kit/commit/0375328b1c84dd6065270b5fb991db134fa53016)]:
  - @commercetools-frontend/constants@22.11.0
  - @commercetools-frontend/actions-global@22.11.0
  - @commercetools-frontend/sentry@22.11.0
  - @commercetools-frontend/notifications@22.11.0

## 22.10.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@22.10.0
  - @commercetools-frontend/constants@22.10.0
  - @commercetools-frontend/notifications@22.10.0
  - @commercetools-frontend/sentry@22.10.0

## 22.9.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@22.9.1
  - @commercetools-frontend/constants@22.9.1
  - @commercetools-frontend/notifications@22.9.1
  - @commercetools-frontend/sentry@22.9.1

## 22.9.0

### Patch Changes

- Updated dependencies [[`6023ff29e`](https://github.com/commercetools/merchant-center-application-kit/commit/6023ff29eb52ab322303065657c643100ecc4fa1)]:
  - @commercetools-frontend/constants@22.9.0
  - @commercetools-frontend/actions-global@22.9.0
  - @commercetools-frontend/sentry@22.9.0
  - @commercetools-frontend/notifications@22.9.0

## 22.8.4

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@22.8.4
  - @commercetools-frontend/constants@22.8.4
  - @commercetools-frontend/notifications@22.8.4
  - @commercetools-frontend/sentry@22.8.4

## 22.8.3

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@22.8.3
  - @commercetools-frontend/constants@22.8.3
  - @commercetools-frontend/notifications@22.8.3
  - @commercetools-frontend/sentry@22.8.3

## 22.8.2

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@22.8.2
  - @commercetools-frontend/constants@22.8.2
  - @commercetools-frontend/notifications@22.8.2
  - @commercetools-frontend/sentry@22.8.2

## 22.8.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@22.8.1
  - @commercetools-frontend/constants@22.8.1
  - @commercetools-frontend/notifications@22.8.1
  - @commercetools-frontend/sentry@22.8.1

## 22.8.0

### Patch Changes

- [#3205](https://github.com/commercetools/merchant-center-application-kit/pull/3205) [`cf560fbd4`](https://github.com/commercetools/merchant-center-application-kit/commit/cf560fbd47d284657e06fc27af9387b342557924) Thanks [@chloe0592](https://github.com/chloe0592)! - Updating Ui-Kit dependencies to v `16.7.3`

- [#3082](https://github.com/commercetools/merchant-center-application-kit/pull/3082) [`e29ab64b6`](https://github.com/commercetools/merchant-center-application-kit/commit/e29ab64b6032ff42bdb2254ef4e57d16291a45db) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

- Updated dependencies [[`bd9df94b5`](https://github.com/commercetools/merchant-center-application-kit/commit/bd9df94b565faf308f82bd39d6ca4ebf5892ed9f), [`e29ab64b6`](https://github.com/commercetools/merchant-center-application-kit/commit/e29ab64b6032ff42bdb2254ef4e57d16291a45db)]:
  - @commercetools-frontend/constants@22.8.0
  - @commercetools-frontend/actions-global@22.8.0
  - @commercetools-frontend/notifications@22.8.0
  - @commercetools-frontend/sentry@22.8.0

## 22.7.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@22.7.1
  - @commercetools-frontend/constants@22.7.1
  - @commercetools-frontend/notifications@22.7.1
  - @commercetools-frontend/sentry@22.7.1

## 22.7.0

### Patch Changes

- [#3186](https://github.com/commercetools/merchant-center-application-kit/pull/3186) [`c3a7893c0`](https://github.com/commercetools/merchant-center-application-kit/commit/c3a7893c07bde119a7874ac56337e3e7720b1b01) Thanks [@chloe0592](https://github.com/chloe0592)! - Updating Ui-Kit dependencies to v `16.7.0`

- [#3176](https://github.com/commercetools/merchant-center-application-kit/pull/3176) [`9224192b8`](https://github.com/commercetools/merchant-center-application-kit/commit/9224192b86e3c716d4f2374e011106af35462e84) Thanks [@chloe0592](https://github.com/chloe0592)! - Update `ui-kit` dependencies to version `16.6.1`

- [#3181](https://github.com/commercetools/merchant-center-application-kit/pull/3181) [`69667013c`](https://github.com/commercetools/merchant-center-application-kit/commit/69667013c73636d0d0ce7ac97da3780a004ff7b6) Thanks [@emmenko](https://github.com/emmenko)! - Update UI Kit dependencies

- Updated dependencies [[`69667013c`](https://github.com/commercetools/merchant-center-application-kit/commit/69667013c73636d0d0ce7ac97da3780a004ff7b6), [`f3a06a444`](https://github.com/commercetools/merchant-center-application-kit/commit/f3a06a44462768241d4df1cb44f60f294ab28699)]:
  - @commercetools-frontend/constants@22.7.0
  - @commercetools-frontend/sentry@22.7.0
  - @commercetools-frontend/actions-global@22.7.0
  - @commercetools-frontend/notifications@22.7.0

## 22.6.0

### Patch Changes

- Updated dependencies [[`2fef66247`](https://github.com/commercetools/merchant-center-application-kit/commit/2fef66247ff08f225dfa03f75f3aaf640659f32b)]:
  - @commercetools-frontend/constants@22.6.0
  - @commercetools-frontend/actions-global@22.6.0
  - @commercetools-frontend/sentry@22.6.0
  - @commercetools-frontend/notifications@22.6.0

## 22.5.0

### Patch Changes

- Updated dependencies [[`6b6f15623`](https://github.com/commercetools/merchant-center-application-kit/commit/6b6f15623f06dc7a301bbdddee2757303dd223d9)]:
  - @commercetools-frontend/constants@22.5.0
  - @commercetools-frontend/actions-global@22.5.0
  - @commercetools-frontend/sentry@22.5.0
  - @commercetools-frontend/notifications@22.5.0

## 22.4.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@22.4.0
  - @commercetools-frontend/constants@22.4.0
  - @commercetools-frontend/notifications@22.4.0
  - @commercetools-frontend/sentry@22.4.0

## 22.3.4

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@22.3.4
  - @commercetools-frontend/constants@22.3.4
  - @commercetools-frontend/notifications@22.3.4
  - @commercetools-frontend/sentry@22.3.4

## 22.3.3

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@22.3.3
  - @commercetools-frontend/constants@22.3.3
  - @commercetools-frontend/notifications@22.3.3
  - @commercetools-frontend/sentry@22.3.3

## 22.3.2

### Patch Changes

- [#3121](https://github.com/commercetools/merchant-center-application-kit/pull/3121) [`14f31aae4`](https://github.com/commercetools/merchant-center-application-kit/commit/14f31aae4aa55b30c3b46ac670ef711d13461d1e) Thanks [@chloe0592](https://github.com/chloe0592)! - Update `ui-kit` dependencies

- Updated dependencies []:
  - @commercetools-frontend/actions-global@22.3.2
  - @commercetools-frontend/constants@22.3.2
  - @commercetools-frontend/notifications@22.3.2
  - @commercetools-frontend/sentry@22.3.2

## 22.3.1

### Patch Changes

- [#3088](https://github.com/commercetools/merchant-center-application-kit/pull/3088) [`e21250f2a`](https://github.com/commercetools/merchant-center-application-kit/commit/e21250f2ae8973a290bc12a0ddb85f077a31f11e) Thanks [@CarlosCortizasCT](https://github.com/CarlosCortizasCT)! - Remove supporting code for look and feel migration.

- [#3094](https://github.com/commercetools/merchant-center-application-kit/pull/3094) [`8495d95a8`](https://github.com/commercetools/merchant-center-application-kit/commit/8495d95a8e8570528ac207840f17155c4dc71af8) Thanks [@ragafus](https://github.com/ragafus)! - Adds support for special formatted message for `InvalidField` errors from GraphQL

- Updated dependencies []:
  - @commercetools-frontend/actions-global@22.3.1
  - @commercetools-frontend/constants@22.3.1
  - @commercetools-frontend/notifications@22.3.1
  - @commercetools-frontend/sentry@22.3.1

## 22.3.0

### Minor Changes

- [#2976](https://github.com/commercetools/merchant-center-application-kit/pull/2976) [`9add8f46b`](https://github.com/commercetools/merchant-center-application-kit/commit/9add8f46b668fb95b2c966a087bfb00c807ab55e) Thanks [@emmenko](https://github.com/emmenko)! - We migrate from Yarn to Pnpm as the package manager for the App Kit repository. As a result of it there were several packages that didn't specify all the needed dependencies. This is fixed now.

### Patch Changes

- [#3061](https://github.com/commercetools/merchant-center-application-kit/pull/3061) [`448774957`](https://github.com/commercetools/merchant-center-application-kit/commit/44877495721371ae251e11f6b7d926344cfeae0b) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies.

- [#3089](https://github.com/commercetools/merchant-center-application-kit/pull/3089) [`08395905f`](https://github.com/commercetools/merchant-center-application-kit/commit/08395905f80fb908dfac1cb2c9873762a2c87f25) Thanks [@ragafus](https://github.com/ragafus)! - Adds support for special formatted message for `DuplicateField` errors from GraphQL

- Updated dependencies [[`448774957`](https://github.com/commercetools/merchant-center-application-kit/commit/44877495721371ae251e11f6b7d926344cfeae0b), [`9add8f46b`](https://github.com/commercetools/merchant-center-application-kit/commit/9add8f46b668fb95b2c966a087bfb00c807ab55e)]:
  - @commercetools-frontend/sentry@22.3.0
  - @commercetools-frontend/actions-global@22.3.0
  - @commercetools-frontend/constants@22.3.0
  - @commercetools-frontend/notifications@22.3.0

## 22.2.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@22.2.1
  - @commercetools-frontend/constants@22.2.1
  - @commercetools-frontend/notifications@22.2.1
  - @commercetools-frontend/sentry@22.2.1

## 22.2.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@22.2.0
  - @commercetools-frontend/constants@22.2.0
  - @commercetools-frontend/notifications@22.2.0
  - @commercetools-frontend/sentry@22.2.0

## 22.1.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@22.1.0
  - @commercetools-frontend/constants@22.1.0
  - @commercetools-frontend/notifications@22.1.0
  - @commercetools-frontend/sentry@22.1.0

## 22.0.1

### Patch Changes

- [#3033](https://github.com/commercetools/merchant-center-application-kit/pull/3033) [`6629d8470`](https://github.com/commercetools/merchant-center-application-kit/commit/6629d84708e94cae14df8d1ce3df1eb1f99e2023) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

- [#3059](https://github.com/commercetools/merchant-center-application-kit/pull/3059) [`6a4c6ab76`](https://github.com/commercetools/merchant-center-application-kit/commit/6a4c6ab76b481da60f25898910f8335b39ccc5bd) Thanks [@ragafus](https://github.com/ragafus)! - Adds special formatted message for `DuplicateField` errors

- Updated dependencies [[`6629d8470`](https://github.com/commercetools/merchant-center-application-kit/commit/6629d84708e94cae14df8d1ce3df1eb1f99e2023)]:
  - @commercetools-frontend/sentry@22.0.1
  - @commercetools-frontend/actions-global@22.0.1
  - @commercetools-frontend/constants@22.0.1
  - @commercetools-frontend/notifications@22.0.1

## 22.0.0

### Major Changes

- [#3029](https://github.com/commercetools/merchant-center-application-kit/pull/3029) [`2426a3849`](https://github.com/commercetools/merchant-center-application-kit/commit/2426a3849ac9f3e581e0d3e06df672391c5ce56e) Thanks [@emmenko](https://github.com/emmenko)! - Upgrade `react-intl` to `v6`.

  # Migration

  The peer dependency of `react-intl` should be updated to `v6`. No other migration steps are required.

- [#3036](https://github.com/commercetools/merchant-center-application-kit/pull/3036) [`1f64ec6bd`](https://github.com/commercetools/merchant-center-application-kit/commit/1f64ec6bd4ad43a1a014b4faca2b2fc118618b84) Thanks [@YahiaElTai](https://github.com/YahiaElTai)! - Remove Google Analytics tracking.
  We no longer support tracking events to be sent to Google Analytics in case the `trackingGtm` value was provided to the `additionalEnv` object of the Custom Application config.

  - The `GtmContext` and `GtmUserLogoutTracker` exports have been removed from `@commercetools-frontend/application-shell`.
  - The `trackingEventList` prop has been removed from the `<ApplicationShell>` component.
  - The `track` object has been removed from the `onMenuItemClick` prop function signature of the `<ApplicationShell>` component.
  - The `data-track-*` attributes are not longer supported. If you have been using them please remove them from your components.

### Minor Changes

- [#3029](https://github.com/commercetools/merchant-center-application-kit/pull/3029) [`2426a3849`](https://github.com/commercetools/merchant-center-application-kit/commit/2426a3849ac9f3e581e0d3e06df672391c5ce56e) Thanks [@emmenko](https://github.com/emmenko)! - Update UI Kit dependencies to v16

### Patch Changes

- Updated dependencies [[`1f64ec6bd`](https://github.com/commercetools/merchant-center-application-kit/commit/1f64ec6bd4ad43a1a014b4faca2b2fc118618b84)]:
  - @commercetools-frontend/constants@22.0.0
  - @commercetools-frontend/actions-global@22.0.0
  - @commercetools-frontend/sentry@22.0.0
  - @commercetools-frontend/notifications@22.0.0

## 21.25.2

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@21.25.2
  - @commercetools-frontend/constants@21.25.2
  - @commercetools-frontend/notifications@21.25.2
  - @commercetools-frontend/sentry@21.25.2

## 21.25.1

### Patch Changes

- [#3044](https://github.com/commercetools/merchant-center-application-kit/pull/3044) [`25e1410b4`](https://github.com/commercetools/merchant-center-application-kit/commit/25e1410b4e5e97fccea397f6eb098e4e991b545b) Thanks [@kark](https://github.com/kark)! - Update `ui-kit` dependencies

- Updated dependencies []:
  - @commercetools-frontend/actions-global@21.25.1
  - @commercetools-frontend/constants@21.25.1
  - @commercetools-frontend/notifications@21.25.1
  - @commercetools-frontend/sentry@21.25.1

## 21.25.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@21.25.0
  - @commercetools-frontend/constants@21.25.0
  - @commercetools-frontend/notifications@21.25.0
  - @commercetools-frontend/sentry@21.25.0

## 21.24.3

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@21.24.3
  - @commercetools-frontend/constants@21.24.3
  - @commercetools-frontend/notifications@21.24.3
  - @commercetools-frontend/sentry@21.24.3

## 21.24.2

### Patch Changes

- [#3020](https://github.com/commercetools/merchant-center-application-kit/pull/3020) [`b509a6b36`](https://github.com/commercetools/merchant-center-application-kit/commit/b509a6b360f9f6532d9716ae7ab0f06a1147df9e) Thanks [@kark](https://github.com/kark)! - Update `ui-kit` dependencies

- Updated dependencies []:
  - @commercetools-frontend/actions-global@21.24.2
  - @commercetools-frontend/constants@21.24.2
  - @commercetools-frontend/notifications@21.24.2
  - @commercetools-frontend/sentry@21.24.2

## 21.24.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@21.24.1
  - @commercetools-frontend/constants@21.24.1
  - @commercetools-frontend/notifications@21.24.1
  - @commercetools-frontend/sentry@21.24.1

## 21.24.0

### Patch Changes

- [#2992](https://github.com/commercetools/merchant-center-application-kit/pull/2992) [`e42f8d903`](https://github.com/commercetools/merchant-center-application-kit/commit/e42f8d9037626d51abc2b5611ff5939c549cca73) Thanks [@emmenko](https://github.com/emmenko)! - Reorder imports

- [#2974](https://github.com/commercetools/merchant-center-application-kit/pull/2974) [`007cb8a04`](https://github.com/commercetools/merchant-center-application-kit/commit/007cb8a04d2d4813d6b1bd6001abd5e6b30c0de6) Thanks [@renovate](https://github.com/apps/renovate)! - Update all dependencies

- Updated dependencies [[`e42f8d903`](https://github.com/commercetools/merchant-center-application-kit/commit/e42f8d9037626d51abc2b5611ff5939c549cca73), [`007cb8a04`](https://github.com/commercetools/merchant-center-application-kit/commit/007cb8a04d2d4813d6b1bd6001abd5e6b30c0de6), [`9b20f5c15`](https://github.com/commercetools/merchant-center-application-kit/commit/9b20f5c1520a85c2f84d700e591e414e98c427e9), [`975f3f505`](https://github.com/commercetools/merchant-center-application-kit/commit/975f3f505eb686d77b05e058dd9fea9ccd7f3e5e)]:
  - @commercetools-frontend/actions-global@21.24.0
  - @commercetools-frontend/notifications@21.24.0
  - @commercetools-frontend/sentry@21.24.0
  - @commercetools-frontend/constants@21.24.0

## 21.23.10

### Patch Changes

- [#2988](https://github.com/commercetools/merchant-center-application-kit/pull/2988) [`60d8dce37`](https://github.com/commercetools/merchant-center-application-kit/commit/60d8dce3715d19bc15d2083f3f4a9e736627274b) Thanks [@kark](https://github.com/kark)! - Update `ui-kit` dependencies

- Updated dependencies []:
  - @commercetools-frontend/actions-global@21.23.10
  - @commercetools-frontend/constants@21.23.10
  - @commercetools-frontend/notifications@21.23.10
  - @commercetools-frontend/sentry@21.23.10

## 21.23.9

### Patch Changes

- Updated dependencies [[`2b9d36a2d`](https://github.com/commercetools/merchant-center-application-kit/commit/2b9d36a2d6b9f6f54fd03a8d7ad13f58436805b5)]:
  - @commercetools-frontend/actions-global@21.23.9
  - @commercetools-frontend/sentry@21.23.9
  - @commercetools-frontend/constants@21.23.9
  - @commercetools-frontend/notifications@21.23.9

## 21.23.8

### Patch Changes

- Updated dependencies [[`78c6ad44c`](https://github.com/commercetools/merchant-center-application-kit/commit/78c6ad44cd37fd6076c2c0bdfc0e6ddd59465bbc)]:
  - @commercetools-frontend/constants@21.23.8
  - @commercetools-frontend/actions-global@21.23.8
  - @commercetools-frontend/sentry@21.23.8
  - @commercetools-frontend/notifications@21.23.8

## 21.23.7

### Patch Changes

- [#2960](https://github.com/commercetools/merchant-center-application-kit/pull/2960) [`4377b3642`](https://github.com/commercetools/merchant-center-application-kit/commit/4377b3642c08fd9480016a287a18ada780191ad6) Thanks [@emmenko](https://github.com/emmenko)! - Update dependencies

- Updated dependencies [[`4377b3642`](https://github.com/commercetools/merchant-center-application-kit/commit/4377b3642c08fd9480016a287a18ada780191ad6)]:
  - @commercetools-frontend/actions-global@21.23.7
  - @commercetools-frontend/notifications@21.23.7
  - @commercetools-frontend/constants@21.23.7
  - @commercetools-frontend/sentry@21.23.7

## 21.23.6

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@21.23.6
  - @commercetools-frontend/constants@21.23.6
  - @commercetools-frontend/notifications@21.23.6
  - @commercetools-frontend/sentry@21.23.6

## 21.23.5

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@21.23.5
  - @commercetools-frontend/constants@21.23.5
  - @commercetools-frontend/notifications@21.23.5
  - @commercetools-frontend/sentry@21.23.5

## 21.23.4

### Patch Changes

- [#2948](https://github.com/commercetools/merchant-center-application-kit/pull/2948) [`b66401b22`](https://github.com/commercetools/merchant-center-application-kit/commit/b66401b22d87e5455578ab9cf1160614502e6b4b) Thanks [@CarlosCortizasCT](https://github.com/CarlosCortizasCT)! - Refactor notifications ui for the new theme

- [#2952](https://github.com/commercetools/merchant-center-application-kit/pull/2952) [`2e805309c`](https://github.com/commercetools/merchant-center-application-kit/commit/2e805309c526d98e4822757f062a553987d71547) Thanks [@CarlosCortizasCT](https://github.com/CarlosCortizasCT)! - Update `ui-kit` and `react-select` dependencies

- Updated dependencies []:
  - @commercetools-frontend/actions-global@21.23.4
  - @commercetools-frontend/constants@21.23.4
  - @commercetools-frontend/notifications@21.23.4
  - @commercetools-frontend/sentry@21.23.4

## 21.23.3

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@21.23.3
  - @commercetools-frontend/constants@21.23.3
  - @commercetools-frontend/notifications@21.23.3
  - @commercetools-frontend/sentry@21.23.3

## 21.23.2

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@21.23.2
  - @commercetools-frontend/constants@21.23.2
  - @commercetools-frontend/notifications@21.23.2
  - @commercetools-frontend/sentry@21.23.2

## 21.23.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@21.23.1
  - @commercetools-frontend/constants@21.23.1
  - @commercetools-frontend/notifications@21.23.1
  - @commercetools-frontend/sentry@21.23.1

## 21.23.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@21.23.0
  - @commercetools-frontend/constants@21.23.0
  - @commercetools-frontend/notifications@21.23.0
  - @commercetools-frontend/sentry@21.23.0

## 21.22.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@21.22.1
  - @commercetools-frontend/constants@21.22.1
  - @commercetools-frontend/notifications@21.22.1
  - @commercetools-frontend/sentry@21.22.1

## 21.22.0

### Patch Changes

- [#2929](https://github.com/commercetools/merchant-center-application-kit/pull/2929) [`18449d560`](https://github.com/commercetools/merchant-center-application-kit/commit/18449d560df08cc98aba4115f21d3fd478e246fc) Thanks [@CarlosCortizasCT](https://github.com/CarlosCortizasCT)! - Update `ui-kit` dependencies

- Updated dependencies []:
  - @commercetools-frontend/actions-global@21.22.0
  - @commercetools-frontend/constants@21.22.0
  - @commercetools-frontend/notifications@21.22.0
  - @commercetools-frontend/sentry@21.22.0

## 21.21.2

### Patch Changes

- [#2918](https://github.com/commercetools/merchant-center-application-kit/pull/2918) [`e52e8a782`](https://github.com/commercetools/merchant-center-application-kit/commit/e52e8a78228677cad28f1649bc4b1af473308a9a) Thanks [@emmenko](https://github.com/emmenko)! - Revert using `workspace:` protocol

- Updated dependencies [[`e52e8a782`](https://github.com/commercetools/merchant-center-application-kit/commit/e52e8a78228677cad28f1649bc4b1af473308a9a)]:
  - @commercetools-frontend/actions-global@21.21.2
  - @commercetools-frontend/sentry@21.21.2
  - @commercetools-frontend/constants@21.21.2
  - @commercetools-frontend/notifications@21.21.2

## 21.21.1

### Patch Changes

- [#2881](https://github.com/commercetools/merchant-center-application-kit/pull/2881) [`e3ffe6c11`](https://github.com/commercetools/merchant-center-application-kit/commit/e3ffe6c11ff993296028219ab8c45562dc294963) Thanks [@emmenko](https://github.com/emmenko)! - Use `workspace:` version syntax for link workspace packages

- Updated dependencies [[`e3ffe6c11`](https://github.com/commercetools/merchant-center-application-kit/commit/e3ffe6c11ff993296028219ab8c45562dc294963)]:
  - @commercetools-frontend/actions-global@21.21.1
  - @commercetools-frontend/sentry@21.21.1
  - @commercetools-frontend/constants@21.21.1
  - @commercetools-frontend/notifications@21.21.1

## 21.21.0

### Patch Changes

- Updated dependencies [[`033d95e08`](https://github.com/commercetools/merchant-center-application-kit/commit/033d95e08143eec0ad36040f4989c744ba30302b)]:
  - @commercetools-frontend/constants@21.21.0
  - @commercetools-frontend/actions-global@21.21.0
  - @commercetools-frontend/sentry@21.21.0
  - @commercetools-frontend/notifications@21.21.0

## 21.20.5

### Patch Changes

- [#2905](https://github.com/commercetools/merchant-center-application-kit/pull/2905) [`bba0f8437`](https://github.com/commercetools/merchant-center-application-kit/commit/bba0f8437cf25b022509a651df8a2288bcc9914b) Thanks [@CarlosCortizasCT](https://github.com/CarlosCortizasCT)! - Refactor page layout components (`FormModalPage`, `InfoDetailPage`,...) to set them up for the upcoming new theme.

- Updated dependencies []:
  - @commercetools-frontend/actions-global@21.20.5
  - @commercetools-frontend/constants@21.20.5
  - @commercetools-frontend/notifications@21.20.5
  - @commercetools-frontend/sentry@21.20.5

## 21.20.4

### Patch Changes

- Updated dependencies [[`6cd82e332`](https://github.com/commercetools/merchant-center-application-kit/commit/6cd82e332b21efba21d5ac86399729786e8bbcc6)]:
  - @commercetools-frontend/sentry@21.20.4
  - @commercetools-frontend/actions-global@21.20.4
  - @commercetools-frontend/constants@21.20.4
  - @commercetools-frontend/notifications@21.20.4

## 21.20.3

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@21.20.3
  - @commercetools-frontend/constants@21.20.3
  - @commercetools-frontend/notifications@21.20.3
  - @commercetools-frontend/sentry@21.20.3

## 21.20.2

### Patch Changes

- [#2870](https://github.com/commercetools/merchant-center-application-kit/pull/2870) [`7e3a810c7`](https://github.com/commercetools/merchant-center-application-kit/commit/7e3a810c7faf014abf7434d4e20519f3ffbf995d) Thanks [@CarlosCortizasCT](https://github.com/CarlosCortizasCT)! - Updates `ui-kit` dependencies.

- Updated dependencies []:
  - @commercetools-frontend/actions-global@21.20.2
  - @commercetools-frontend/constants@21.20.2
  - @commercetools-frontend/notifications@21.20.2
  - @commercetools-frontend/sentry@21.20.2

## 21.20.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@21.20.1
  - @commercetools-frontend/constants@21.20.1
  - @commercetools-frontend/notifications@21.20.1
  - @commercetools-frontend/sentry@21.20.1

## 21.20.0

### Minor Changes

- [#2886](https://github.com/commercetools/merchant-center-application-kit/pull/2886) [`68e1998b4`](https://github.com/commercetools/merchant-center-application-kit/commit/68e1998b4021121fff23e4b549615d506b795226) Thanks [@CarlosCortizasCT](https://github.com/CarlosCortizasCT)! - Update `ui-kit` dependencies.

### Patch Changes

- Updated dependencies [[`530c97d1f`](https://github.com/commercetools/merchant-center-application-kit/commit/530c97d1f9006559cde3514ffa53165ae74d0b3a)]:
  - @commercetools-frontend/sentry@21.20.0
  - @commercetools-frontend/actions-global@21.20.0
  - @commercetools-frontend/constants@21.20.0
  - @commercetools-frontend/notifications@21.20.0

## 21.19.0

### Patch Changes

- Updated dependencies [[`671436ba3`](https://github.com/commercetools/merchant-center-application-kit/commit/671436ba322ccbbed3301f54e73c0d669d026e0b)]:
  - @commercetools-frontend/sentry@21.19.0
  - @commercetools-frontend/actions-global@21.19.0
  - @commercetools-frontend/constants@21.19.0
  - @commercetools-frontend/notifications@21.19.0

## 21.18.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@21.18.1
  - @commercetools-frontend/constants@21.18.1
  - @commercetools-frontend/notifications@21.18.1
  - @commercetools-frontend/sentry@21.18.1

## 21.18.0

### Patch Changes

- [#2837](https://github.com/commercetools/merchant-center-application-kit/pull/2837) [`3959ed2a0`](https://github.com/commercetools/merchant-center-application-kit/commit/3959ed2a0012077b6366c3a22c749fe7d6e74784) Thanks [@renovate](https://github.com/apps/renovate)! - Update all dependencies

- Updated dependencies [[`3959ed2a0`](https://github.com/commercetools/merchant-center-application-kit/commit/3959ed2a0012077b6366c3a22c749fe7d6e74784)]:
  - @commercetools-frontend/sentry@21.18.0
  - @commercetools-frontend/actions-global@21.18.0
  - @commercetools-frontend/constants@21.18.0
  - @commercetools-frontend/notifications@21.18.0

## 21.17.0

### Patch Changes

- [#2839](https://github.com/commercetools/merchant-center-application-kit/pull/2839) [`f5eb8d77c`](https://github.com/commercetools/merchant-center-application-kit/commit/f5eb8d77c606e624e6cfc2cfad3da1eaeff5fdd6) Thanks [@CarlosCortizasCT](https://github.com/CarlosCortizasCT)! - Update `ui-kit` dependencies

- Updated dependencies []:
  - @commercetools-frontend/actions-global@21.17.0
  - @commercetools-frontend/constants@21.17.0
  - @commercetools-frontend/notifications@21.17.0
  - @commercetools-frontend/sentry@21.17.0

## 21.16.0

### Patch Changes

- [#2580](https://github.com/commercetools/merchant-center-application-kit/pull/2580) [`1c40c40c9`](https://github.com/commercetools/merchant-center-application-kit/commit/1c40c40c947574ba24b411c9376640bb18c489ac) Thanks [@renovate](https://github.com/apps/renovate)! - Update `@testing-library/react-hooks` package to version `8.0.0`.

- [#2826](https://github.com/commercetools/merchant-center-application-kit/pull/2826) [`11192ad4b`](https://github.com/commercetools/merchant-center-application-kit/commit/11192ad4bf186ff529255c68e95193a362308620) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

- Updated dependencies [[`1c40c40c9`](https://github.com/commercetools/merchant-center-application-kit/commit/1c40c40c947574ba24b411c9376640bb18c489ac), [`11192ad4b`](https://github.com/commercetools/merchant-center-application-kit/commit/11192ad4bf186ff529255c68e95193a362308620)]:
  - @commercetools-frontend/actions-global@21.16.0
  - @commercetools-frontend/notifications@21.16.0
  - @commercetools-frontend/sentry@21.16.0
  - @commercetools-frontend/constants@21.16.0

## 21.15.0

### Patch Changes

- Updated dependencies [[`0e49a78f8`](https://github.com/commercetools/merchant-center-application-kit/commit/0e49a78f8e3b228a9b0bb3d90781aa8e940de4bc)]:
  - @commercetools-frontend/sentry@21.15.0
  - @commercetools-frontend/actions-global@21.15.0
  - @commercetools-frontend/constants@21.15.0
  - @commercetools-frontend/notifications@21.15.0

## 21.14.3

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@21.14.3
  - @commercetools-frontend/constants@21.14.3
  - @commercetools-frontend/notifications@21.14.3
  - @commercetools-frontend/sentry@21.14.3

## 21.14.2

### Patch Changes

- [#2776](https://github.com/commercetools/merchant-center-application-kit/pull/2776) [`00d9edcb4`](https://github.com/commercetools/merchant-center-application-kit/commit/00d9edcb49a144797ba3690db012e429e88a30fa) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

- Updated dependencies [[`00d9edcb4`](https://github.com/commercetools/merchant-center-application-kit/commit/00d9edcb49a144797ba3690db012e429e88a30fa)]:
  - @commercetools-frontend/actions-global@21.14.2
  - @commercetools-frontend/constants@21.14.2
  - @commercetools-frontend/notifications@21.14.2
  - @commercetools-frontend/sentry@21.14.2

## 21.14.1

### Patch Changes

- [#2791](https://github.com/commercetools/merchant-center-application-kit/pull/2791) [`ea9d188bf`](https://github.com/commercetools/merchant-center-application-kit/commit/ea9d188bf301366e7738e6d18b5bc99e7783dda2) Thanks [@dependabot](https://github.com/apps/dependabot)! - Security patch of `moment-timezone`

- Updated dependencies []:
  - @commercetools-frontend/actions-global@21.14.1
  - @commercetools-frontend/constants@21.14.1
  - @commercetools-frontend/notifications@21.14.1
  - @commercetools-frontend/sentry@21.14.1

## 21.14.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@21.14.0
  - @commercetools-frontend/constants@21.14.0
  - @commercetools-frontend/notifications@21.14.0
  - @commercetools-frontend/sentry@21.14.0

## 21.13.1

### Patch Changes

- [`482ad98ee`](https://github.com/commercetools/merchant-center-application-kit/commit/482ad98eeb4570a583d58d476a7902ffe6cc2a94) Thanks [@emmenko](https://github.com/emmenko)! - Nothing changed, the previous release `21.13.0` had an issue publishing to NPM so we're bumping versions to trigger a new release.

- Updated dependencies [[`482ad98ee`](https://github.com/commercetools/merchant-center-application-kit/commit/482ad98eeb4570a583d58d476a7902ffe6cc2a94)]:
  - @commercetools-frontend/actions-global@21.13.1
  - @commercetools-frontend/constants@21.13.1
  - @commercetools-frontend/notifications@21.13.1
  - @commercetools-frontend/sentry@21.13.1

## 21.13.0

### Patch Changes

- [#2761](https://github.com/commercetools/merchant-center-application-kit/pull/2761) [`d012420e5`](https://github.com/commercetools/merchant-center-application-kit/commit/d012420e563b34a1678693f19905bdd79b2317e2) Thanks [@CarlosCortizasCT](https://github.com/CarlosCortizasCT)! - Update all dependencies

- Updated dependencies [[`d012420e5`](https://github.com/commercetools/merchant-center-application-kit/commit/d012420e563b34a1678693f19905bdd79b2317e2)]:
  - @commercetools-frontend/sentry@21.13.0
  - @commercetools-frontend/actions-global@21.13.0
  - @commercetools-frontend/constants@21.13.0
  - @commercetools-frontend/notifications@21.13.0

## 21.12.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@21.12.0
  - @commercetools-frontend/constants@21.12.0
  - @commercetools-frontend/notifications@21.12.0
  - @commercetools-frontend/sentry@21.12.0

## 21.11.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@21.11.0
  - @commercetools-frontend/constants@21.11.0
  - @commercetools-frontend/notifications@21.11.0
  - @commercetools-frontend/sentry@21.11.0

## 21.10.0

### Patch Changes

- Updated dependencies [[`73977f3f`](https://github.com/commercetools/merchant-center-application-kit/commit/73977f3fcc52acd6195b698c37b8a9a80547670d)]:
  - @commercetools-frontend/constants@21.10.0
  - @commercetools-frontend/actions-global@21.10.0
  - @commercetools-frontend/sentry@21.10.0
  - @commercetools-frontend/notifications@21.10.0

## 21.9.0

### Patch Changes

- [#2705](https://github.com/commercetools/merchant-center-application-kit/pull/2705) [`abe2c475`](https://github.com/commercetools/merchant-center-application-kit/commit/abe2c475be2aff3781ac6151178aede1e0801f77) Thanks [@emmenko](https://github.com/emmenko)! - Update typescript dependencies

* [#2703](https://github.com/commercetools/merchant-center-application-kit/pull/2703) [`8cd781a6`](https://github.com/commercetools/merchant-center-application-kit/commit/8cd781a6f2d626fd564e6e1fd0be30991c27b4ea) Thanks [@emmenko](https://github.com/emmenko)! - Update Emotion dependencies to `v11.9.3`

- [#2709](https://github.com/commercetools/merchant-center-application-kit/pull/2709) [`d0618b0a`](https://github.com/commercetools/merchant-center-application-kit/commit/d0618b0a61490ddb1d8f0b1aa26b5d03da7da38c) Thanks [@emmenko](https://github.com/emmenko)! - Update `moment` and `react-intl` dependencies

* [#2702](https://github.com/commercetools/merchant-center-application-kit/pull/2702) [`69a1fe13`](https://github.com/commercetools/merchant-center-application-kit/commit/69a1fe13362188977c0a9df86754634fdc81a413) Thanks [@emmenko](https://github.com/emmenko)! - Update Babel dependencies

- [#2700](https://github.com/commercetools/merchant-center-application-kit/pull/2700) [`21d98709`](https://github.com/commercetools/merchant-center-application-kit/commit/21d98709f12696f2f7bfd22d5d1c18cee40a4845) Thanks [@emmenko](https://github.com/emmenko)! - Update UI Kit dependencies to `v15.1.0`.

- Updated dependencies [[`abe2c475`](https://github.com/commercetools/merchant-center-application-kit/commit/abe2c475be2aff3781ac6151178aede1e0801f77), [`69a1fe13`](https://github.com/commercetools/merchant-center-application-kit/commit/69a1fe13362188977c0a9df86754634fdc81a413), [`8ab624e5`](https://github.com/commercetools/merchant-center-application-kit/commit/8ab624e593d6f9e56efe5d1f8562788bf93a3a62)]:
  - @commercetools-frontend/actions-global@21.9.0
  - @commercetools-frontend/sentry@21.9.0
  - @commercetools-frontend/constants@21.9.0
  - @commercetools-frontend/notifications@21.9.0

## 21.8.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/actions-global@21.8.1
  - @commercetools-frontend/constants@21.8.1
  - @commercetools-frontend/notifications@21.8.1
  - @commercetools-frontend/sentry@21.8.1

## 21.8.0

### Patch Changes

- [#2661](https://github.com/commercetools/merchant-center-application-kit/pull/2661) [`43a9df21`](https://github.com/commercetools/merchant-center-application-kit/commit/43a9df2193000b49a0299c02d5218c50d71567ed) Thanks [@emmenko](https://github.com/emmenko)! - Drop the copyright year from the license files

- Updated dependencies [[`43a9df21`](https://github.com/commercetools/merchant-center-application-kit/commit/43a9df2193000b49a0299c02d5218c50d71567ed)]:
  - @commercetools-frontend/actions-global@21.8.0
  - @commercetools-frontend/constants@21.8.0
  - @commercetools-frontend/notifications@21.8.0
  - @commercetools-frontend/sentry@21.8.0

## 21.6.0

### Patch Changes

- [#2555](https://github.com/commercetools/merchant-center-application-kit/pull/2555) [`0b7a3743`](https://github.com/commercetools/merchant-center-application-kit/commit/0b7a3743207172ace7f2b6893b9c7d61c351967b) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

- Updated dependencies [[`0b7a3743`](https://github.com/commercetools/merchant-center-application-kit/commit/0b7a3743207172ace7f2b6893b9c7d61c351967b)]:
  - @commercetools-frontend/actions-global@21.6.0
  - @commercetools-frontend/notifications@21.6.0
  - @commercetools-frontend/sentry@21.6.0

## 21.4.0

### Minor Changes

- [#2572](https://github.com/commercetools/merchant-center-application-kit/pull/2572) [`5b06e97a`](https://github.com/commercetools/merchant-center-application-kit/commit/5b06e97a65b48255d45f4d66acb6d52548025cc4) Thanks [@emmenko](https://github.com/emmenko)! - Bump uikit packages to v15.

### Patch Changes

- [#2563](https://github.com/commercetools/merchant-center-application-kit/pull/2563) [`238bd34a`](https://github.com/commercetools/merchant-center-application-kit/commit/238bd34a6045fd4cda443585b714ac0689ecd335) Thanks [@kark](https://github.com/kark)! - Update `react-intl` to version `^5.25.0`

## 21.3.5

### Patch Changes

- [#2554](https://github.com/commercetools/merchant-center-application-kit/pull/2554) [`8e170c65`](https://github.com/commercetools/merchant-center-application-kit/commit/8e170c6574e8d52738b3a00022fedc8df03ce048) Thanks [@emmenko](https://github.com/emmenko)! - Fix offset calculation for modal pages when notifications are opened.

## 21.3.4

### Patch Changes

- [#2546](https://github.com/commercetools/merchant-center-application-kit/pull/2546) [`dc76e5a9`](https://github.com/commercetools/merchant-center-application-kit/commit/dc76e5a9a7f875dadf2ed5a11c48a1ddff7b431c) Thanks [@renovate](https://github.com/apps/renovate)! - Upgrade dependencies

- Updated dependencies [[`dc76e5a9`](https://github.com/commercetools/merchant-center-application-kit/commit/dc76e5a9a7f875dadf2ed5a11c48a1ddff7b431c)]:
  - @commercetools-frontend/actions-global@21.3.4
  - @commercetools-frontend/constants@21.3.4
  - @commercetools-frontend/notifications@21.3.4
  - @commercetools-frontend/sentry@21.3.4

## 21.3.0

### Minor Changes

- [#2530](https://github.com/commercetools/merchant-center-application-kit/pull/2530) [`766f3df1`](https://github.com/commercetools/merchant-center-application-kit/commit/766f3df18979a1a14d9985c1c8cb6b323cc56e52) Thanks [@CarlosCortizasCT](https://github.com/CarlosCortizasCT)! - `Notification` component has been updated to use the `alertdialog` aria role and `aria-describedby` attribute to improve its accessibility.

### Patch Changes

- [#2520](https://github.com/commercetools/merchant-center-application-kit/pull/2520) [`6f3a2083`](https://github.com/commercetools/merchant-center-application-kit/commit/6f3a2083efac387e9a2994fbaaeb18914e739aa8) Thanks [@renovate](https://github.com/apps/renovate)! - Upgrade dependencies

* [#2528](https://github.com/commercetools/merchant-center-application-kit/pull/2528) [`9235a721`](https://github.com/commercetools/merchant-center-application-kit/commit/9235a721df2be2ca5753994cd11312d577d0b293) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

* Updated dependencies [[`6f3a2083`](https://github.com/commercetools/merchant-center-application-kit/commit/6f3a2083efac387e9a2994fbaaeb18914e739aa8), [`9235a721`](https://github.com/commercetools/merchant-center-application-kit/commit/9235a721df2be2ca5753994cd11312d577d0b293)]:
  - @commercetools-frontend/actions-global@21.3.0
  - @commercetools-frontend/constants@21.3.0
  - @commercetools-frontend/notifications@21.3.0
  - @commercetools-frontend/sentry@21.3.0

## 21.2.1

### Patch Changes

- [#2471](https://github.com/commercetools/merchant-center-application-kit/pull/2471) [`dc02733d`](https://github.com/commercetools/merchant-center-application-kit/commit/dc02733dfe14ce864e6efd36c6746892170ade3d) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

* [#2508](https://github.com/commercetools/merchant-center-application-kit/pull/2508) [`b4907bbe`](https://github.com/commercetools/merchant-center-application-kit/commit/b4907bbee3b0a0a3015220427cfc1ffa196964ad) Thanks [@emmenko](https://github.com/emmenko)! - Refine notification types.

* Updated dependencies [[`dc02733d`](https://github.com/commercetools/merchant-center-application-kit/commit/dc02733dfe14ce864e6efd36c6746892170ade3d), [`b4907bbe`](https://github.com/commercetools/merchant-center-application-kit/commit/b4907bbee3b0a0a3015220427cfc1ffa196964ad)]:
  - @commercetools-frontend/sentry@21.2.1
  - @commercetools-frontend/actions-global@21.2.1
  - @commercetools-frontend/notifications@21.2.1

## 21.2.0

### Minor Changes

- [#2504](https://github.com/commercetools/merchant-center-application-kit/pull/2504) [`732e846e`](https://github.com/commercetools/merchant-center-application-kit/commit/732e846eaa5a353d5aa067206d2626d1366ba79a) Thanks [@emmenko](https://github.com/emmenko)! - Update uikit packages to v14

## 21.1.0

### Patch Changes

- [#2482](https://github.com/commercetools/merchant-center-application-kit/pull/2482) [`2172e53e`](https://github.com/commercetools/merchant-center-application-kit/commit/2172e53e36add3849e61977fad8f521650236bf5) Thanks [@renovate](https://github.com/apps/renovate)! - Updated ui-kit to its latest version

## 21.0.0

### Patch Changes

- [#2450](https://github.com/commercetools/merchant-center-application-kit/pull/2450) [`eb8f5b2c`](https://github.com/commercetools/merchant-center-application-kit/commit/eb8f5b2c885a4c3ffc7857a61e50508b429bf964) Thanks [@emmenko](https://github.com/emmenko)! - Update dependencies

* [#2430](https://github.com/commercetools/merchant-center-application-kit/pull/2430) [`bb1f7d75`](https://github.com/commercetools/merchant-center-application-kit/commit/bb1f7d75ff54f7fef05c4d2b3328b88e400b4867) Thanks [@emmenko](https://github.com/emmenko)! - Use version range for Babel packages.

* Updated dependencies [[`eb8f5b2c`](https://github.com/commercetools/merchant-center-application-kit/commit/eb8f5b2c885a4c3ffc7857a61e50508b429bf964), [`bb1f7d75`](https://github.com/commercetools/merchant-center-application-kit/commit/bb1f7d75ff54f7fef05c4d2b3328b88e400b4867), [`bb1f7d75`](https://github.com/commercetools/merchant-center-application-kit/commit/bb1f7d75ff54f7fef05c4d2b3328b88e400b4867)]:
  - @commercetools-frontend/actions-global@21.0.0
  - @commercetools-frontend/constants@21.0.0
  - @commercetools-frontend/notifications@21.0.0
  - @commercetools-frontend/sentry@21.0.0

## 21.0.0-rc.3

### Patch Changes

- Updated dependencies [[`e6051a9d`](https://github.com/commercetools/merchant-center-application-kit/commit/e6051a9dde8fd77a1e949fe34393b4c7a61dee55)]:
  - @commercetools-frontend/constants@21.0.0-rc.3
  - @commercetools-frontend/actions-global@21.0.0-rc.3
  - @commercetools-frontend/sentry@21.0.0-rc.3

## 21.0.0-rc.1

### Patch Changes

- [#2430](https://github.com/commercetools/merchant-center-application-kit/pull/2430) [`5ea8baf1`](https://github.com/commercetools/merchant-center-application-kit/commit/5ea8baf1b2ca2661aac9a6a572d2c8e596ee0b2c) Thanks [@emmenko](https://github.com/emmenko)! - Use version range for Babel packages.

- Updated dependencies [[`5ea8baf1`](https://github.com/commercetools/merchant-center-application-kit/commit/5ea8baf1b2ca2661aac9a6a572d2c8e596ee0b2c)]:
  - @commercetools-frontend/actions-global@21.0.0-rc.1
  - @commercetools-frontend/constants@21.0.0-rc.1
  - @commercetools-frontend/notifications@21.0.0-rc.1
  - @commercetools-frontend/sentry@21.0.0-rc.1

## 21.0.0-rc.0

### Patch Changes

- [#2450](https://github.com/commercetools/merchant-center-application-kit/pull/2450) [`eb8f5b2c`](https://github.com/commercetools/merchant-center-application-kit/commit/eb8f5b2c885a4c3ffc7857a61e50508b429bf964) Thanks [@emmenko](https://github.com/emmenko)! - Update dependencies

- Updated dependencies [[`eb8f5b2c`](https://github.com/commercetools/merchant-center-application-kit/commit/eb8f5b2c885a4c3ffc7857a61e50508b429bf964)]:
  - @commercetools-frontend/actions-global@21.0.0-rc.0
  - @commercetools-frontend/constants@21.0.0-rc.0
  - @commercetools-frontend/notifications@21.0.0-rc.0
  - @commercetools-frontend/sentry@21.0.0-rc.0

## 20.12.3

### Patch Changes

- [#2433](https://github.com/commercetools/merchant-center-application-kit/pull/2433) [`d65e29e4`](https://github.com/commercetools/merchant-center-application-kit/commit/d65e29e4eea4d1809abaa8cc82cc246c681dfa27) Thanks [@emmenko](https://github.com/emmenko)! - Replace `ts-jest/utils` with `jest-mock`, for using the `mocked` function.

* [#2433](https://github.com/commercetools/merchant-center-application-kit/pull/2433) [`d65e29e4`](https://github.com/commercetools/merchant-center-application-kit/commit/d65e29e4eea4d1809abaa8cc82cc246c681dfa27) Thanks [@emmenko](https://github.com/emmenko)! - Update dependencies

* Updated dependencies [[`d65e29e4`](https://github.com/commercetools/merchant-center-application-kit/commit/d65e29e4eea4d1809abaa8cc82cc246c681dfa27), [`d65e29e4`](https://github.com/commercetools/merchant-center-application-kit/commit/d65e29e4eea4d1809abaa8cc82cc246c681dfa27)]:
  - @commercetools-frontend/actions-global@20.12.3
  - @commercetools-frontend/constants@20.12.3
  - @commercetools-frontend/notifications@20.12.3
  - @commercetools-frontend/sentry@20.12.3

## 20.12.1

### Patch Changes

- [#2384](https://github.com/commercetools/merchant-center-application-kit/pull/2384) [`cf914004`](https://github.com/commercetools/merchant-center-application-kit/commit/cf9140043ade6edb3ee71a7558b757f5e19bee81) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

- Updated dependencies [[`cf914004`](https://github.com/commercetools/merchant-center-application-kit/commit/cf9140043ade6edb3ee71a7558b757f5e19bee81)]:
  - @commercetools-frontend/actions-global@20.12.1
  - @commercetools-frontend/constants@20.12.1
  - @commercetools-frontend/notifications@20.12.1
  - @commercetools-frontend/sentry@20.12.1

## 20.12.0

### Patch Changes

- [#2415](https://github.com/commercetools/merchant-center-application-kit/pull/2415) [`fc8a3546`](https://github.com/commercetools/merchant-center-application-kit/commit/fc8a3546eb402cb58eea8ad1ff1169f6ed697a5e) Thanks [@jaikamat](https://github.com/jaikamat)! - Support GraphQL `error.extensions.code` and deprecate `error.code`.

- Updated dependencies [[`f549637b`](https://github.com/commercetools/merchant-center-application-kit/commit/f549637b4a235ecc768ca77710784ddf63d1889b), [`fc8a3546`](https://github.com/commercetools/merchant-center-application-kit/commit/fc8a3546eb402cb58eea8ad1ff1169f6ed697a5e)]:
  - @commercetools-frontend/constants@20.12.0
  - @commercetools-frontend/actions-global@20.12.0
  - @commercetools-frontend/sentry@20.12.0

## 20.11.0

### Patch Changes

- Updated dependencies [[`fc7f62ba`](https://github.com/commercetools/merchant-center-application-kit/commit/fc7f62bad0bad3d432bb52438e3bbf0660130bf4)]:
  - @commercetools-frontend/constants@20.11.0
  - @commercetools-frontend/actions-global@20.11.0
  - @commercetools-frontend/sentry@20.11.0

## 20.10.6

### Patch Changes

- [#2386](https://github.com/commercetools/merchant-center-application-kit/pull/2386) [`d7fcf6fc`](https://github.com/commercetools/merchant-center-application-kit/commit/d7fcf6fc8495d4eae68e0a4f4c1f1b3e0e394454) Thanks [@emmenko](https://github.com/emmenko)! - Upgrade to Yarn v3

- Updated dependencies [[`d7fcf6fc`](https://github.com/commercetools/merchant-center-application-kit/commit/d7fcf6fc8495d4eae68e0a4f4c1f1b3e0e394454)]:
  - @commercetools-frontend/actions-global@20.10.6
  - @commercetools-frontend/constants@20.10.6
  - @commercetools-frontend/notifications@20.10.6
  - @commercetools-frontend/sentry@20.10.6

## 20.10.4

### Patch Changes

- [#2380](https://github.com/commercetools/merchant-center-application-kit/pull/2380) [`7fa4d7d0`](https://github.com/commercetools/merchant-center-application-kit/commit/7fa4d7d0c560226eba69ccb73c4014879939e8da) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

- Updated dependencies [[`7fa4d7d0`](https://github.com/commercetools/merchant-center-application-kit/commit/7fa4d7d0c560226eba69ccb73c4014879939e8da)]:
  - @commercetools-frontend/actions-global@20.10.4
  - @commercetools-frontend/sentry@20.10.4

## 20.10.3

### Patch Changes

- [#2362](https://github.com/commercetools/merchant-center-application-kit/pull/2362) [`f6b3ae02`](https://github.com/commercetools/merchant-center-application-kit/commit/f6b3ae02133927642976f976d2d2fd5eb675ce84) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

- Updated dependencies [[`f6b3ae02`](https://github.com/commercetools/merchant-center-application-kit/commit/f6b3ae02133927642976f976d2d2fd5eb675ce84)]:
  - @commercetools-frontend/sentry@20.10.3
  - @commercetools-frontend/actions-global@20.10.3

## 20.10.1

### Patch Changes

- [#2348](https://github.com/commercetools/merchant-center-application-kit/pull/2348) [`3247e604`](https://github.com/commercetools/merchant-center-application-kit/commit/3247e6048533a72c9f64cd316621dd51471cd1a8) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

* [#2342](https://github.com/commercetools/merchant-center-application-kit/pull/2342) [`91ba0910`](https://github.com/commercetools/merchant-center-application-kit/commit/91ba0910ce09ab7f3552fd381983724a63d7243d) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

- [#2356](https://github.com/commercetools/merchant-center-application-kit/pull/2356) [`e34fe076`](https://github.com/commercetools/merchant-center-application-kit/commit/e34fe076aab6681cdcc54622d84123f2c22020e6) Thanks [@ByronDWall](https://github.com/ByronDWall)! - set node version to 16.8 in nvmrc to avoid a bug in node/v8

- Updated dependencies [[`3247e604`](https://github.com/commercetools/merchant-center-application-kit/commit/3247e6048533a72c9f64cd316621dd51471cd1a8), [`91ba0910`](https://github.com/commercetools/merchant-center-application-kit/commit/91ba0910ce09ab7f3552fd381983724a63d7243d), [`e34fe076`](https://github.com/commercetools/merchant-center-application-kit/commit/e34fe076aab6681cdcc54622d84123f2c22020e6)]:
  - @commercetools-frontend/actions-global@20.10.1
  - @commercetools-frontend/constants@20.10.1
  - @commercetools-frontend/notifications@20.10.1
  - @commercetools-frontend/sentry@20.10.1

## 20.9.4

### Patch Changes

- [#2336](https://github.com/commercetools/merchant-center-application-kit/pull/2336) [`8c6c13a7`](https://github.com/commercetools/merchant-center-application-kit/commit/8c6c13a79f91ea9476983e12c48ae834ca4640c1) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

- Updated dependencies [[`8c6c13a7`](https://github.com/commercetools/merchant-center-application-kit/commit/8c6c13a79f91ea9476983e12c48ae834ca4640c1)]:
  - @commercetools-frontend/actions-global@20.9.4
  - @commercetools-frontend/sentry@20.9.4

## 20.9.3

### Patch Changes

- [#2318](https://github.com/commercetools/merchant-center-application-kit/pull/2318) [`83f2add2`](https://github.com/commercetools/merchant-center-application-kit/commit/83f2add2a56ba6696c51fd930a0a1dadbf36c134) Thanks [@renovate](https://github.com/apps/renovate)! - Update all dependencies

- Updated dependencies [[`83f2add2`](https://github.com/commercetools/merchant-center-application-kit/commit/83f2add2a56ba6696c51fd930a0a1dadbf36c134)]:
  - @commercetools-frontend/actions-global@20.9.3
  - @commercetools-frontend/constants@20.9.3
  - @commercetools-frontend/notifications@20.9.3
  - @commercetools-frontend/sentry@20.9.3

## 20.9.0

### Patch Changes

- [#2323](https://github.com/commercetools/merchant-center-application-kit/pull/2323) [`a0e1cd72`](https://github.com/commercetools/merchant-center-application-kit/commit/a0e1cd72847cccb80f0d3436fbf44cada6d86bd0) Thanks [@emmenko](https://github.com/emmenko)! - Move exported types into a separate file, to avoid having type imports/exports in the package entry point.

  > This change is only useful in development in the merchant-center-application-kit repository.

- Updated dependencies [[`a0e1cd72`](https://github.com/commercetools/merchant-center-application-kit/commit/a0e1cd72847cccb80f0d3436fbf44cada6d86bd0), [`a04f5d02`](https://github.com/commercetools/merchant-center-application-kit/commit/a04f5d021b8620b059cd90442f91501ff538679c)]:
  - @commercetools-frontend/actions-global@20.9.0

## 20.8.0

### Patch Changes

- [#2316](https://github.com/commercetools/merchant-center-application-kit/pull/2316) [`3acfa94b`](https://github.com/commercetools/merchant-center-application-kit/commit/3acfa94bb1e67de9a144237d4f32cb94c6a2f26b) Thanks [@emmenko](https://github.com/emmenko)! - Upgrade to uikit `v12.2.2`.

* [#2313](https://github.com/commercetools/merchant-center-application-kit/pull/2313) [`9826a605`](https://github.com/commercetools/merchant-center-application-kit/commit/9826a605cd7b84c433383b02c1b94985c8173cda) Thanks [@emmenko](https://github.com/emmenko)! - Use new TS compiler options `jsx: react-jsx` and `jsxImportSource: @emotion/react`. All unused React imports then have been removed or migrated to destructured named imports.

- [#2300](https://github.com/commercetools/merchant-center-application-kit/pull/2300) [`b3437eab`](https://github.com/commercetools/merchant-center-application-kit/commit/b3437eab6fd7b1529f5eac78eda658028474afa7) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update all dependencies

- Updated dependencies [[`9826a605`](https://github.com/commercetools/merchant-center-application-kit/commit/9826a605cd7b84c433383b02c1b94985c8173cda), [`ca4e1441`](https://github.com/commercetools/merchant-center-application-kit/commit/ca4e14410537c2eadaccfb537431036fb8fae883), [`b3437eab`](https://github.com/commercetools/merchant-center-application-kit/commit/b3437eab6fd7b1529f5eac78eda658028474afa7)]:
  - @commercetools-frontend/actions-global@20.8.0
  - @commercetools-frontend/sentry@20.8.0
  - @commercetools-frontend/constants@20.8.0
  - @commercetools-frontend/notifications@20.8.0

## 20.7.0

### Minor Changes

- [#2292](https://github.com/commercetools/merchant-center-application-kit/pull/2292) [`cd381943`](https://github.com/commercetools/merchant-center-application-kit/commit/cd38194393e052ae2d10714c2693bb72a1bc8719) Thanks [@emmenko](https://github.com/emmenko)! - Support rendering menu icons using `<InlineSvg>` component.

### Patch Changes

- [#2293](https://github.com/commercetools/merchant-center-application-kit/pull/2293) [`c7325b0d`](https://github.com/commercetools/merchant-center-application-kit/commit/c7325b0d4e45132ff0c9a5243132537057dfa406) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

- Updated dependencies [[`f5aa350a`](https://github.com/commercetools/merchant-center-application-kit/commit/f5aa350a29983383dd5933ac38c0beb56f0b9cf5)]:
  - @commercetools-frontend/sentry@20.7.0
  - @commercetools-frontend/actions-global@20.7.0

## 20.5.2

### Patch Changes

- [#2271](https://github.com/commercetools/merchant-center-application-kit/pull/2271) [`b8f46017`](https://github.com/commercetools/merchant-center-application-kit/commit/b8f46017ca02c01bd606a0b27d2c7e568e6e3ed7) Thanks [@pa3](https://github.com/pa3)! - Removing logging API errors to `console.error` in test environments. Now logging only in development.

  Prevent <ApiErrorNotification /> component from polluting console with the `console.error` messages in both `test` and `production` environments.

* [#2274](https://github.com/commercetools/merchant-center-application-kit/pull/2274) [`374659f3`](https://github.com/commercetools/merchant-center-application-kit/commit/374659f3a06f61a2c9a0218d298ba5ee0de0c9c4) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update dependency @testing-library/react to v12

- [#2273](https://github.com/commercetools/merchant-center-application-kit/pull/2273) [`b96d4f3d`](https://github.com/commercetools/merchant-center-application-kit/commit/b96d4f3d6ab177da66bc8cab337172bf3a85b2c6) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update all dependencies

- Updated dependencies [[`b96d4f3d`](https://github.com/commercetools/merchant-center-application-kit/commit/b96d4f3d6ab177da66bc8cab337172bf3a85b2c6)]:
  - @commercetools-frontend/actions-global@20.5.2
  - @commercetools-frontend/constants@20.5.2
  - @commercetools-frontend/notifications@20.5.2
  - @commercetools-frontend/sentry@20.5.2

## 20.5.1

### Patch Changes

- [#2264](https://github.com/commercetools/merchant-center-application-kit/pull/2264) [`e0ea1333`](https://github.com/commercetools/merchant-center-application-kit/commit/e0ea1333218aa7a916ff0971a52ed8175be4d697) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

* [#2268](https://github.com/commercetools/merchant-center-application-kit/pull/2268) [`c370f242`](https://github.com/commercetools/merchant-center-application-kit/commit/c370f242bb85bc0041b4825bc4ebc877eaaa61e4) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update all dependencies

* Updated dependencies [[`e0ea1333`](https://github.com/commercetools/merchant-center-application-kit/commit/e0ea1333218aa7a916ff0971a52ed8175be4d697), [`c370f242`](https://github.com/commercetools/merchant-center-application-kit/commit/c370f242bb85bc0041b4825bc4ebc877eaaa61e4)]:
  - @commercetools-frontend/actions-global@20.5.1
  - @commercetools-frontend/constants@20.5.1
  - @commercetools-frontend/notifications@20.5.1
  - @commercetools-frontend/sentry@20.5.1

## 20.5.0

### Patch Changes

- Updated dependencies [[`b9196aa7`](https://github.com/commercetools/merchant-center-application-kit/commit/b9196aa7097dae058d46f335e6332a5ee014a9d1)]:
  - @commercetools-frontend/constants@20.5.0
  - @commercetools-frontend/actions-global@20.5.0
  - @commercetools-frontend/sentry@20.5.0

## 20.4.0

### Patch Changes

- [#2247](https://github.com/commercetools/merchant-center-application-kit/pull/2247) [`f8f759b6`](https://github.com/commercetools/merchant-center-application-kit/commit/f8f759b6f0f6d8cc677efd90fecbd19d103c6a4f) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update all dependencies

- Updated dependencies [[`f8f759b6`](https://github.com/commercetools/merchant-center-application-kit/commit/f8f759b6f0f6d8cc677efd90fecbd19d103c6a4f)]:
  - @commercetools-frontend/sentry@20.4.0
  - @commercetools-frontend/actions-global@20.4.0

## 20.3.1

### Patch Changes

- [#2230](https://github.com/commercetools/merchant-center-application-kit/pull/2230) [`035ec444`](https://github.com/commercetools/merchant-center-application-kit/commit/035ec444c928d6b13f299012cfcdd0dec0e68af8) Thanks [@tdeekens](https://github.com/tdeekens)! - fix: update left behind dependencies

- Updated dependencies [[`035ec444`](https://github.com/commercetools/merchant-center-application-kit/commit/035ec444c928d6b13f299012cfcdd0dec0e68af8)]:
  - @commercetools-frontend/actions-global@20.3.1
  - @commercetools-frontend/sentry@20.3.1

## 20.3.0

### Patch Changes

- [#2223](https://github.com/commercetools/merchant-center-application-kit/pull/2223) [`6de28034`](https://github.com/commercetools/merchant-center-application-kit/commit/6de28034f51e53b3cd1f293eaa16b8f66d9ae9e0) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

* [#2212](https://github.com/commercetools/merchant-center-application-kit/pull/2212) [`5961c019`](https://github.com/commercetools/merchant-center-application-kit/commit/5961c019ab908bc1a5d58acd4511e7c579976797) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

* Updated dependencies [[`6de28034`](https://github.com/commercetools/merchant-center-application-kit/commit/6de28034f51e53b3cd1f293eaa16b8f66d9ae9e0), [`11a6c70d`](https://github.com/commercetools/merchant-center-application-kit/commit/11a6c70d9b76f595933d399f5688d7e85c805c66), [`5961c019`](https://github.com/commercetools/merchant-center-application-kit/commit/5961c019ab908bc1a5d58acd4511e7c579976797)]:
  - @commercetools-frontend/sentry@20.3.0
  - @commercetools-frontend/constants@20.3.0
  - @commercetools-frontend/actions-global@20.3.0

## 20.2.1

### Patch Changes

- Updated dependencies [[`f8b4acc1`](https://github.com/commercetools/merchant-center-application-kit/commit/f8b4acc1acd175b8dc6a65c6aead2162771fd748)]:
  - @commercetools-frontend/sentry@20.2.1
  - @commercetools-frontend/actions-global@20.2.1

## 20.1.2

### Patch Changes

- [#2193](https://github.com/commercetools/merchant-center-application-kit/pull/2193) [`2c159ca3`](https://github.com/commercetools/merchant-center-application-kit/commit/2c159ca3a861a4321ecfb8c6ea382bea9a9cdd65) Thanks [@adnasa](https://github.com/adnasa)! - Bump to latest ui-kit

- Updated dependencies [[`0bfa1613`](https://github.com/commercetools/merchant-center-application-kit/commit/0bfa16134450fb0699018b2210e0da904f646140)]:
  - @commercetools-frontend/actions-global@20.1.2

## 20.0.1

### Patch Changes

- [#2178](https://github.com/commercetools/merchant-center-application-kit/pull/2178) [`26d4487a`](https://github.com/commercetools/merchant-center-application-kit/commit/26d4487a15dcee5c526de7b1f227e042e2711d3f) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

- Updated dependencies [[`26d4487a`](https://github.com/commercetools/merchant-center-application-kit/commit/26d4487a15dcee5c526de7b1f227e042e2711d3f)]:
  - @commercetools-frontend/actions-global@20.0.1
  - @commercetools-frontend/constants@20.0.1
  - @commercetools-frontend/notifications@20.0.1
  - @commercetools-frontend/sentry@20.0.1

## 19.3.1

### Patch Changes

- [#2157](https://github.com/commercetools/merchant-center-application-kit/pull/2157) [`e757dd2b`](https://github.com/commercetools/merchant-center-application-kit/commit/e757dd2b114f0c751400eca6179700bddbb3aecc) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

- Updated dependencies [[`e757dd2b`](https://github.com/commercetools/merchant-center-application-kit/commit/e757dd2b114f0c751400eca6179700bddbb3aecc)]:
  - @commercetools-frontend/actions-global@19.3.1
  - @commercetools-frontend/constants@19.3.1
  - @commercetools-frontend/notifications@19.3.1
  - @commercetools-frontend/sentry@19.3.1

## 19.0.1

### Patch Changes

- [#2135](https://github.com/commercetools/merchant-center-application-kit/pull/2135) [`598d3bb5`](https://github.com/commercetools/merchant-center-application-kit/commit/598d3bb52a43b261f4ddf0393722927b76339870) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

## 19.0.0

### Major Changes

- [#2041](https://github.com/commercetools/merchant-center-application-kit/pull/2041) [`a240f657`](https://github.com/commercetools/merchant-center-application-kit/commit/a240f6574a9240a2ac82febb67b0f6c814db979f) Thanks [@emmenko](https://github.com/emmenko)! - - Requires a peer dependency of `react@17`, `react-dom@17`.
  - The `@types/react*` peer dependencies have been removed and included as normal dependencies with a minor range version.
  - The peer dependency `react-intl` now only requires version `>=5`.

* [#2041](https://github.com/commercetools/merchant-center-application-kit/pull/2041) [`a240f657`](https://github.com/commercetools/merchant-center-application-kit/commit/a240f6574a9240a2ac82febb67b0f6c814db979f) Thanks [@emmenko](https://github.com/emmenko)! - Upgrade and migrate packages to use `ui-kit@v12`

### Patch Changes

- Updated dependencies [[`a240f657`](https://github.com/commercetools/merchant-center-application-kit/commit/a240f6574a9240a2ac82febb67b0f6c814db979f), [`a240f657`](https://github.com/commercetools/merchant-center-application-kit/commit/a240f6574a9240a2ac82febb67b0f6c814db979f), [`a240f657`](https://github.com/commercetools/merchant-center-application-kit/commit/a240f6574a9240a2ac82febb67b0f6c814db979f)]:
  - @commercetools-frontend/actions-global@19.0.0
  - @commercetools-frontend/sentry@19.0.0

## 18.7.0

### Patch Changes

- [#2122](https://github.com/commercetools/merchant-center-application-kit/pull/2122) [`c3ba44a6`](https://github.com/commercetools/merchant-center-application-kit/commit/c3ba44a6a124ddfbe6322436a260b93ff29ec4e9) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update all dependencies

* [#2110](https://github.com/commercetools/merchant-center-application-kit/pull/2110) [`c850d6dc`](https://github.com/commercetools/merchant-center-application-kit/commit/c850d6dcf8edabb5eb9390e41def4b6b52879b7a) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

* Updated dependencies [[`c850d6dc`](https://github.com/commercetools/merchant-center-application-kit/commit/c850d6dcf8edabb5eb9390e41def4b6b52879b7a)]:
  - @commercetools-frontend/actions-global@18.7.0

## 18.6.0

### Patch Changes

- [#2099](https://github.com/commercetools/merchant-center-application-kit/pull/2099) [`d09a154b`](https://github.com/commercetools/merchant-center-application-kit/commit/d09a154b9e74bc180da033acd8e74ac8ed32fc75) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

- Updated dependencies [[`d09a154b`](https://github.com/commercetools/merchant-center-application-kit/commit/d09a154b9e74bc180da033acd8e74ac8ed32fc75)]:
  - @commercetools-frontend/actions-global@18.6.0
  - @commercetools-frontend/constants@18.6.0
  - @commercetools-frontend/notifications@18.6.0
  - @commercetools-frontend/sentry@18.6.0

## 18.5.6

### Patch Changes

- [`ca4ea6eb`](https://github.com/commercetools/merchant-center-application-kit/commit/ca4ea6eb17c14bf015a8448248c58881e005ac99) [#2085](https://github.com/commercetools/merchant-center-application-kit/pull/2085) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

- Updated dependencies [[`ca4ea6eb`](https://github.com/commercetools/merchant-center-application-kit/commit/ca4ea6eb17c14bf015a8448248c58881e005ac99)]:
  - @commercetools-frontend/actions-global@18.5.6
  - @commercetools-frontend/constants@18.5.6
  - @commercetools-frontend/notifications@18.5.6
  - @commercetools-frontend/sentry@18.5.6

## 18.5.2

### Patch Changes

- [`5892c888`](https://github.com/commercetools/merchant-center-application-kit/commit/5892c88879bea4b5cb11b9da39d080005da6b045) [#2067](https://github.com/commercetools/merchant-center-application-kit/pull/2067) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all ui-kit packages to v11 (major)

* [`7f26c54e`](https://github.com/commercetools/merchant-center-application-kit/commit/7f26c54e55eff8aeac786ec0d011d36e40b0d263) [#2066](https://github.com/commercetools/merchant-center-application-kit/pull/2066) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update all dependencies

* Updated dependencies [[`7f26c54e`](https://github.com/commercetools/merchant-center-application-kit/commit/7f26c54e55eff8aeac786ec0d011d36e40b0d263)]:
  - @commercetools-frontend/actions-global@18.5.2
  - @commercetools-frontend/constants@18.5.2
  - @commercetools-frontend/notifications@18.5.2
  - @commercetools-frontend/sentry@18.5.2

## 18.5.1

### Patch Changes

- [`bb2ceac2`](https://github.com/commercetools/merchant-center-application-kit/commit/bb2ceac229b94836482dbed57824d679a9cbd5d6) [#2062](https://github.com/commercetools/merchant-center-application-kit/pull/2062) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

- Updated dependencies [[`bb2ceac2`](https://github.com/commercetools/merchant-center-application-kit/commit/bb2ceac229b94836482dbed57824d679a9cbd5d6)]:
  - @commercetools-frontend/actions-global@18.5.1
  - @commercetools-frontend/constants@18.5.1
  - @commercetools-frontend/notifications@18.5.1
  - @commercetools-frontend/sentry@18.5.1

## 18.4.1

### Patch Changes

- [`074ec33d`](https://github.com/commercetools/merchant-center-application-kit/commit/074ec33d97282fc9750fd59ccceb33ff0430da41) [#2053](https://github.com/commercetools/merchant-center-application-kit/pull/2053) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

- Updated dependencies [[`074ec33d`](https://github.com/commercetools/merchant-center-application-kit/commit/074ec33d97282fc9750fd59ccceb33ff0430da41)]:
  - @commercetools-frontend/actions-global@18.4.1
  - @commercetools-frontend/sentry@18.4.1

## 18.4.0

### Patch Changes

- [`63d9c424`](https://github.com/commercetools/merchant-center-application-kit/commit/63d9c42463be04bad32ee32be1c84535086de755) [#2049](https://github.com/commercetools/merchant-center-application-kit/pull/2049) Thanks [@emmenko](https://github.com/emmenko)! - Bump uikit versions, use `@manypkg/cli upgrade` instead of `bulk-update-versions`.

* [`eb2fbb22`](https://github.com/commercetools/merchant-center-application-kit/commit/eb2fbb2279eff99048c91da352a69e1883eb54af) [#2044](https://github.com/commercetools/merchant-center-application-kit/pull/2044) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

* Updated dependencies [[`eb2fbb22`](https://github.com/commercetools/merchant-center-application-kit/commit/eb2fbb2279eff99048c91da352a69e1883eb54af)]:
  - @commercetools-frontend/actions-global@18.4.0
  - @commercetools-frontend/constants@18.4.0
  - @commercetools-frontend/notifications@18.4.0
  - @commercetools-frontend/sentry@18.4.0

## 18.2.2

### Patch Changes

- Updated dependencies [[`27b6690c`](https://github.com/commercetools/merchant-center-application-kit/commit/27b6690c75c9b83bb11ffcf83251b039a6f06cf0)]:
  - @commercetools-frontend/constants@18.2.2
  - @commercetools-frontend/actions-global@18.2.2
  - @commercetools-frontend/sentry@18.2.2

## 18.1.5

### Patch Changes

- [`aa6f642a`](https://github.com/commercetools/merchant-center-application-kit/commit/aa6f642a7d28dec7f34f8e6147ed9c7fee0ebd13) [#2026](https://github.com/commercetools/merchant-center-application-kit/pull/2026) Thanks [@emmenko](https://github.com/emmenko)! - Update uikit and docs-kit dependencies to fix some underlying emotion and react-select version resolution.

## 18.1.4

### Patch Changes

- [`c9589f5e`](https://github.com/commercetools/merchant-center-application-kit/commit/c9589f5e3d1fd18393c7bf501c3b23b8ec402804) [#2020](https://github.com/commercetools/merchant-center-application-kit/pull/2020) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update all dependencies

- Updated dependencies [[`c9589f5e`](https://github.com/commercetools/merchant-center-application-kit/commit/c9589f5e3d1fd18393c7bf501c3b23b8ec402804)]:
  - @commercetools-frontend/sentry@18.1.4
  - @commercetools-frontend/actions-global@18.1.4

## 18.1.0

### Patch Changes

- [`3bf32993`](https://github.com/commercetools/merchant-center-application-kit/commit/3bf329935a109a73a7c33580fdf618e60fdbcc2c) [#1971](https://github.com/commercetools/merchant-center-application-kit/pull/1971) Thanks [@tdeekens](https://github.com/tdeekens)! - Add internal opt-in support for combining feature flag adapters.

- Updated dependencies [[`3bf32993`](https://github.com/commercetools/merchant-center-application-kit/commit/3bf329935a109a73a7c33580fdf618e60fdbcc2c)]:
  - @commercetools-frontend/actions-global@18.1.0
  - @commercetools-frontend/constants@18.1.0
  - @commercetools-frontend/notifications@18.1.0
  - @commercetools-frontend/sentry@18.1.0

## 18.0.2

### Patch Changes

- [`b38cb57f`](https://github.com/commercetools/merchant-center-application-kit/commit/b38cb57f678e79a862f1b97df2d1c753838ffbb7) [#1991](https://github.com/commercetools/merchant-center-application-kit/pull/1991) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update all dependencies

- Updated dependencies [[`b38cb57f`](https://github.com/commercetools/merchant-center-application-kit/commit/b38cb57f678e79a862f1b97df2d1c753838ffbb7)]:
  - @commercetools-frontend/actions-global@18.0.2

## 17.10.2

### Patch Changes

- [`0ef6a6a`](https://github.com/commercetools/merchant-center-application-kit/commit/0ef6a6a3099ce7210b8db8cc5a21a5e40a050d36) [#1989](https://github.com/commercetools/merchant-center-application-kit/pull/1989) Thanks [@emmenko](https://github.com/emmenko)! - Update uikit packages to `10.44`

## 17.10.1

### Patch Changes

- [`5557c5c`](https://github.com/commercetools/merchant-center-application-kit/commit/5557c5c5744bf34a981247d04dc2f1117c15767d) [#1976](https://github.com/commercetools/merchant-center-application-kit/pull/1976) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

- Updated dependencies [[`5557c5c`](https://github.com/commercetools/merchant-center-application-kit/commit/5557c5c5744bf34a981247d04dc2f1117c15767d)]:
  - @commercetools-frontend/actions-global@17.10.1
  - @commercetools-frontend/constants@17.10.1
  - @commercetools-frontend/sentry@17.10.1

## 17.10.0

### Patch Changes

- Updated dependencies [[`d86c2e8`](https://github.com/commercetools/merchant-center-application-kit/commit/d86c2e86179aca2729d92fa18545241e2bf36fca)]:
  - @commercetools-frontend/constants@17.10.0
  - @commercetools-frontend/actions-global@17.10.0
  - @commercetools-frontend/sentry@17.10.0

## 17.9.0

### Patch Changes

- Updated dependencies [[`4f7e081`](https://github.com/commercetools/merchant-center-application-kit/commit/4f7e081c001e285e8f4c7771894f5d09509daf8e)]:
  - @commercetools-frontend/constants@17.9.0
  - @commercetools-frontend/actions-global@17.9.0
  - @commercetools-frontend/sentry@17.9.0

## 17.8.0

### Patch Changes

- [`48a9886`](https://github.com/commercetools/merchant-center-application-kit/commit/48a98861dcf4193041e02e8ac11eb2940826f5d0) [#1954](https://github.com/commercetools/merchant-center-application-kit/pull/1954) Thanks [@tdeekens](https://github.com/tdeekens)! - chore: update dependencies across packages

* [`4971a78`](https://github.com/commercetools/merchant-center-application-kit/commit/4971a78438fb4d2ca5487764192a0bb1ffc3b18e) [#1952](https://github.com/commercetools/merchant-center-application-kit/pull/1952) Thanks [@tdeekens](https://github.com/tdeekens)! - chore: add and apply fixes via manypkg for automatic mono-repo validation

* Updated dependencies [[`48a9886`](https://github.com/commercetools/merchant-center-application-kit/commit/48a98861dcf4193041e02e8ac11eb2940826f5d0), [`4971a78`](https://github.com/commercetools/merchant-center-application-kit/commit/4971a78438fb4d2ca5487764192a0bb1ffc3b18e)]:
  - @commercetools-frontend/actions-global@17.8.0
  - @commercetools-frontend/sentry@17.8.0

## 17.7.1

### Patch Changes

- [`f6f3c5e`](https://github.com/commercetools/merchant-center-application-kit/commit/f6f3c5ebd08226fd4eca22aec5c39791cf5c5d6a) [#1935](https://github.com/commercetools/merchant-center-application-kit/pull/1935) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

- Updated dependencies [[`f6f3c5e`](https://github.com/commercetools/merchant-center-application-kit/commit/f6f3c5ebd08226fd4eca22aec5c39791cf5c5d6a)]:
  - @commercetools-frontend/sentry@17.7.1
  - @commercetools-frontend/actions-global@17.7.1

## 17.6.2

### Patch Changes

- [`6819edc`](https://github.com/commercetools/merchant-center-application-kit/commit/6819edc25ef7f4a4d8a30c0c27db93ee4dae187a) [#1915](https://github.com/commercetools/merchant-center-application-kit/pull/1915) Thanks [@emmenko](https://github.com/emmenko)! - Fix prop-types removal regression from production bundles.

* [`1a96e83`](https://github.com/commercetools/merchant-center-application-kit/commit/1a96e831c94250e10de61dee40e682a77313445f) [#1905](https://github.com/commercetools/merchant-center-application-kit/pull/1905) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

* Updated dependencies [[`1a96e83`](https://github.com/commercetools/merchant-center-application-kit/commit/1a96e831c94250e10de61dee40e682a77313445f)]:
  - @commercetools-frontend/sentry@17.6.2
  - @commercetools-frontend/actions-global@17.6.2

## 17.6.0

### Patch Changes

- [`2287813`](https://github.com/commercetools/merchant-center-application-kit/commit/2287813c19a54b7edb7005d417c5f6a7b34cad1f) [#1871](https://github.com/commercetools/merchant-center-application-kit/pull/1871) Thanks [@emmenko](https://github.com/emmenko)! - Compile and bundle packages using [preconstruct](https://preconstruct.tools)

- Updated dependencies [[`2287813`](https://github.com/commercetools/merchant-center-application-kit/commit/2287813c19a54b7edb7005d417c5f6a7b34cad1f)]:
  - @commercetools-frontend/actions-global@17.6.0
  - @commercetools-frontend/constants@17.6.0
  - @commercetools-frontend/notifications@17.6.0
  - @commercetools-frontend/sentry@17.6.0

## 17.5.0

### Patch Changes

- [`bf5f71e`](https://github.com/commercetools/merchant-center-application-kit/commit/bf5f71e663a91d68d777d26ed3145bc96bbf2aa4) [#1896](https://github.com/commercetools/merchant-center-application-kit/pull/1896) Thanks [@emmenko](https://github.com/emmenko)! - Update docs-kit dependencies to v11, which supports emotion v11. As a result, the appkit bundles are using the correct emotion dependencies.

## 17.4.1

### Patch Changes

- [`636fc45`](https://github.com/commercetools/merchant-center-application-kit/commit/636fc45c0d53544a90b0977b2212ec3a8aec8b94) [#1887](https://github.com/commercetools/merchant-center-application-kit/pull/1887) Thanks [@adnasa](https://github.com/adnasa)! - upgrade ui-kit, which includes the new [horizontal constraint changes](https://github.com/commercetools/ui-kit/pull/1632).

* [`d832bd4`](https://github.com/commercetools/merchant-center-application-kit/commit/d832bd44c354aaf2374c0c75c9050c673998ff32) [#1876](https://github.com/commercetools/merchant-center-application-kit/pull/1876) Thanks [@renovate](https://github.com/apps/renovate)! - Migrate to emotion v11. https://emotion.sh/docs/emotion-11

- [`ec9e10f`](https://github.com/commercetools/merchant-center-application-kit/commit/ec9e10fde15351cc7cb825aaebb53cdb6e00e0d9) [#1889](https://github.com/commercetools/merchant-center-application-kit/pull/1889) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

- Updated dependencies [[`ec9e10f`](https://github.com/commercetools/merchant-center-application-kit/commit/ec9e10fde15351cc7cb825aaebb53cdb6e00e0d9)]:
  - @commercetools-frontend/sentry@17.4.1

## 17.3.1

### Patch Changes

- [`89c4464`](https://github.com/commercetools/merchant-center-application-kit/commit/89c4464c334dd6c3922d031872286ad3bea8cf67) [#1872](https://github.com/commercetools/merchant-center-application-kit/pull/1872) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update all dependencies

- Updated dependencies [[`bb492fd`](https://github.com/commercetools/merchant-center-application-kit/commit/bb492fd5e79642d6ddf2501b8f62dd3e3f09a538), [`89c4464`](https://github.com/commercetools/merchant-center-application-kit/commit/89c4464c334dd6c3922d031872286ad3bea8cf67)]:
  - @commercetools-frontend/actions-global@17.3.1
  - @commercetools-frontend/sentry@17.3.1

## 17.3.0

### Patch Changes

- [`71c9111`](https://github.com/commercetools/merchant-center-application-kit/commit/71c9111308832009d1a27e91e4f2d2da4c53367c) [#1866](https://github.com/commercetools/merchant-center-application-kit/pull/1866) Thanks [@emmenko](https://github.com/emmenko)! - Update to uikit v10.39.8

- Updated dependencies [[`71c9111`](https://github.com/commercetools/merchant-center-application-kit/commit/71c9111308832009d1a27e91e4f2d2da4c53367c)]:
  - @commercetools-frontend/actions-global@17.3.0
  - @commercetools-frontend/constants@17.3.0
  - @commercetools-frontend/notifications@17.3.0
  - @commercetools-frontend/sentry@17.3.0

## 17.2.1

### Patch Changes

- [`310e98c`](https://github.com/commercetools/merchant-center-application-kit/commit/310e98c39c0b6479175b7685b3f29ea0a5baa22b) Thanks [@emmenko](https://github.com/emmenko)! - Update dependencies (https://github.com/commercetools/merchant-center-application-kit/pull/1857)

- Updated dependencies [[`310e98c`](https://github.com/commercetools/merchant-center-application-kit/commit/310e98c39c0b6479175b7685b3f29ea0a5baa22b)]:
  - @commercetools-frontend/actions-global@17.2.1
  - @commercetools-frontend/constants@17.2.1
  - @commercetools-frontend/notifications@17.2.1
  - @commercetools-frontend/sentry@17.2.1

## 17.2.0

### Patch Changes

- [`e0ec004`](https://github.com/commercetools/merchant-center-application-kit/commit/e0ec004d611f93b24f015120d09f6f18389b219f) [#1854](https://github.com/commercetools/merchant-center-application-kit/pull/1854) Thanks [@emmenko](https://github.com/emmenko)! - chore: update deps

- Updated dependencies [[`e0ec004`](https://github.com/commercetools/merchant-center-application-kit/commit/e0ec004d611f93b24f015120d09f6f18389b219f), [`e519929`](https://github.com/commercetools/merchant-center-application-kit/commit/e519929415f225ff28731f068bebb8facad868f8)]:
  - @commercetools-frontend/actions-global@17.2.0
  - @commercetools-frontend/constants@17.2.0
  - @commercetools-frontend/notifications@17.2.0
  - @commercetools-frontend/sentry@17.2.0

## 17.1.1

### Patch Changes

- Updated dependencies [[`bacc091`](https://github.com/commercetools/merchant-center-application-kit/commit/bacc091506dedb58fadaa4008fc93381a5e9b212)]:
  - @commercetools-frontend/constants@17.1.1
  - @commercetools-frontend/actions-global@17.1.1
  - @commercetools-frontend/sentry@17.1.1

## 17.1.0

### Patch Changes

- Updated dependencies [[`5d9d5da`](https://github.com/commercetools/merchant-center-application-kit/commit/5d9d5da44364fe5590b67be21ac3630e177326e3), [`6059b9a`](https://github.com/commercetools/merchant-center-application-kit/commit/6059b9af35fbee646d008c393578c83795f10b4f)]:
  - @commercetools-frontend/sentry@17.1.0
  - @commercetools-frontend/constants@17.1.0
  - @commercetools-frontend/actions-global@17.1.0

## 17.0.1

### Patch Changes

- [`71c5f78`](https://github.com/commercetools/merchant-center-application-kit/commit/71c5f7875c7476e34b65d37046d48ca47e96f12e) [#1795](https://github.com/commercetools/merchant-center-application-kit/pull/1795) Thanks [@renovate](https://github.com/apps/renovate)! - update dependencies

- Updated dependencies [[`f5125b8`](https://github.com/commercetools/merchant-center-application-kit/commit/f5125b8061cb624f950916909e4cb7b0f35594ad), [`71c5f78`](https://github.com/commercetools/merchant-center-application-kit/commit/71c5f7875c7476e34b65d37046d48ca47e96f12e)]:
  - @commercetools-frontend/sentry@17.0.1
  - @commercetools-frontend/actions-global@17.0.1
  - @commercetools-frontend/constants@17.0.1
  - @commercetools-frontend/notifications@17.0.1

## 17.0.0

### Patch Changes

- [`633d8c7`](https://github.com/commercetools/merchant-center-application-kit/commit/633d8c7b8ddc2f25128d8249579b7bb287a62e30) [#1805](https://github.com/commercetools/merchant-center-application-kit/pull/1805) Thanks [@emmenko](https://github.com/emmenko)! - update deps

- Updated dependencies [[`d883e96`](https://github.com/commercetools/merchant-center-application-kit/commit/d883e96ffd076788256d33d833e7f69ffc39f3ac), [`633d8c7`](https://github.com/commercetools/merchant-center-application-kit/commit/633d8c7b8ddc2f25128d8249579b7bb287a62e30)]:
  - @commercetools-frontend/constants@17.0.0
  - @commercetools-frontend/sentry@17.0.0
  - @commercetools-frontend/actions-global@17.0.0

## 16.18.0

### Patch Changes

- [`8cdb025`](https://github.com/commercetools/merchant-center-application-kit/commit/8cdb02591b718406c910a2c4128d4be3dfe24785) [#1776](https://github.com/commercetools/merchant-center-application-kit/pull/1776) Thanks [@renovate](https://github.com/apps/renovate)! - update deps

- Updated dependencies [[`8cdb025`](https://github.com/commercetools/merchant-center-application-kit/commit/8cdb02591b718406c910a2c4128d4be3dfe24785)]:
  - @commercetools-frontend/sentry@16.18.0

## 16.17.2

### Patch Changes

- [`0c4d950`](https://github.com/commercetools/merchant-center-application-kit/commit/0c4d95061a09a8cb5f8b4cf7b1b0276e4cc5c50c) [#1767](https://github.com/commercetools/merchant-center-application-kit/pull/1767) Thanks [@adnasa](https://github.com/adnasa)! - update ui-kit to 10.35.1

* [`9752622`](https://github.com/commercetools/merchant-center-application-kit/commit/9752622b7422e821bb62d61af360a01f6994dc6b) [#1758](https://github.com/commercetools/merchant-center-application-kit/pull/1758) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

## 16.17.0

### Patch Changes

- [`786c697`](https://github.com/commercetools/merchant-center-application-kit/commit/786c6978c1febf927db6b45c758498b72e8e48be) [#1745](https://github.com/commercetools/merchant-center-application-kit/pull/1745) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update all dependencies

* [`178ff31`](https://github.com/commercetools/merchant-center-application-kit/commit/178ff317426e0cfcfe1c0adf42a9eada3b134642) [#1734](https://github.com/commercetools/merchant-center-application-kit/pull/1734) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update all dependencies

- [`9bc8558`](https://github.com/commercetools/merchant-center-application-kit/commit/9bc85581d336c7d75fda5dc82a1c02f32f16c1fb) [#1704](https://github.com/commercetools/merchant-center-application-kit/pull/1704) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

- Updated dependencies [[`786c697`](https://github.com/commercetools/merchant-center-application-kit/commit/786c6978c1febf927db6b45c758498b72e8e48be), [`9bc8558`](https://github.com/commercetools/merchant-center-application-kit/commit/9bc85581d336c7d75fda5dc82a1c02f32f16c1fb)]:
  - @commercetools-frontend/sentry@16.17.0

## 16.16.5

### Patch Changes

- [`3d38e5e`](https://github.com/commercetools/merchant-center-application-kit/commit/3d38e5e536b2ef410f796752b6f9926479cd7017) [#1723](https://github.com/commercetools/merchant-center-application-kit/pull/1723) Thanks [@islam3zzat](https://github.com/islam3zzat)! - Align **close** button, do not override link color

## 16.16.4

### Patch Changes

- [`d8915a8`](https://github.com/commercetools/merchant-center-application-kit/commit/d8915a8b29ac940839720d5912a1ef0050b9ada5) [#1713](https://github.com/commercetools/merchant-center-application-kit/pull/1713) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update dependency @testing-library/react to v11

  Added support for both @testing-library/react to v11 and v10.

- Updated dependencies [[`4fff00c`](https://github.com/commercetools/merchant-center-application-kit/commit/4fff00c24bf74d853170400951cfb1892567f313)]:
  - @commercetools-frontend/sentry@16.16.4

## 16.16.1

### Patch Changes

- [`bc15ac2`](https://github.com/commercetools/merchant-center-application-kit/commit/bc15ac2f6d53d4c8e0d53ceb6c1a0e5ba0f5353e) [#1692](https://github.com/commercetools/merchant-center-application-kit/pull/1692) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update all dependencies

- Updated dependencies [[`bc15ac2`](https://github.com/commercetools/merchant-center-application-kit/commit/bc15ac2f6d53d4c8e0d53ceb6c1a0e5ba0f5353e)]:
  - @commercetools-frontend/sentry@16.16.1

## 16.16.0

### Minor Changes

- [`4216b92`](https://github.com/commercetools/merchant-center-application-kit/commit/4216b922fbb39e74ce35f8647d1c4e9ae77909c8) [#1685](https://github.com/commercetools/merchant-center-application-kit/pull/1685) Thanks [@emmenko](https://github.com/emmenko)! - Refactor i18n package to consume compiled data from ui-kit translation messages. Furthermore, the `@commercetools-frontend/i18n` now exposes a `compiled-data` folder as well: `@commercetools-frontend/i18n/compiled-data`.
  This can be used the load pre-compiled messages and thus improving the runtime performance.

  Furthermore, the `mc-scripts extract-intl` command has been deprecated in favor of the more official message extraction with the `@formatjs/cli`: https://formatjs.io/docs/getting-started/message-extraction.

### Patch Changes

- [`f144292`](https://github.com/commercetools/merchant-center-application-kit/commit/f1442921650ca4e6c9bf61ce31bda2b63e72038a) [#1673](https://github.com/commercetools/merchant-center-application-kit/pull/1673) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update all dependencies

* [`211ab69`](https://github.com/commercetools/merchant-center-application-kit/commit/211ab6969a78af5c592c1cc3c3e3ace3199e95cb) [#1689](https://github.com/commercetools/merchant-center-application-kit/pull/1689) Thanks [@emmenko](https://github.com/emmenko)! - Remove emotion dependencies resolutions

* Updated dependencies [[`f144292`](https://github.com/commercetools/merchant-center-application-kit/commit/f1442921650ca4e6c9bf61ce31bda2b63e72038a)]:
  - @commercetools-frontend/actions-global@16.16.0
  - @commercetools-frontend/constants@16.16.0
  - @commercetools-frontend/notifications@16.16.0
  - @commercetools-frontend/sentry@16.16.0

## 16.15.9

### Patch Changes

- [`a0ae954`](https://github.com/commercetools/merchant-center-application-kit/commit/a0ae9543c139bfa4cde619153082b400d953dfa5) [#1672](https://github.com/commercetools/merchant-center-application-kit/pull/1672) Thanks [@tdeekens](https://github.com/tdeekens)! - feat(react-notifications) add max resource limit exceeded error translation

- Updated dependencies [[`564cd91`](https://github.com/commercetools/merchant-center-application-kit/commit/564cd9186d23ea34886d1c41718486e16d3ca90e)]:
  - @commercetools-frontend/constants@16.15.9
  - @commercetools-frontend/actions-global@16.15.9
  - @commercetools-frontend/sentry@16.15.9

## 16.15.8

### Patch Changes

- [`c62261f`](https://github.com/commercetools/merchant-center-application-kit/commit/c62261f80e17fb63467eed6328e41764d3e9a50e) [#1653](https://github.com/commercetools/merchant-center-application-kit/pull/1653) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies and regenerate l10n data based on CLDR v37

- Updated dependencies [[`c62261f`](https://github.com/commercetools/merchant-center-application-kit/commit/c62261f80e17fb63467eed6328e41764d3e9a50e)]:
  - @commercetools-frontend/actions-global@16.15.8
  - @commercetools-frontend/sentry@16.15.8

## 16.15.3

### Patch Changes

- [`6d98245`](https://github.com/commercetools/merchant-center-application-kit/commit/6d98245615ddb83e805e5cc2cc0620920b4a71c7) [#1643](https://github.com/commercetools/merchant-center-application-kit/pull/1643) Thanks [@emmenko](https://github.com/emmenko)! - Update copyright date to 2020 in LICENSE files

- Updated dependencies [[`6d98245`](https://github.com/commercetools/merchant-center-application-kit/commit/6d98245615ddb83e805e5cc2cc0620920b4a71c7)]:
  - @commercetools-frontend/actions-global@16.15.3
  - @commercetools-frontend/constants@16.15.3
  - @commercetools-frontend/notifications@16.15.3
  - @commercetools-frontend/sentry@16.15.3

## 16.15.2

### Patch Changes

- [`0f3dcc3`](https://github.com/commercetools/merchant-center-application-kit/commit/0f3dcc38c81a5fb3c668faecce9a13057f66a66b) [#1638](https://github.com/commercetools/merchant-center-application-kit/pull/1638) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

- Updated dependencies [[`0f3dcc3`](https://github.com/commercetools/merchant-center-application-kit/commit/0f3dcc38c81a5fb3c668faecce9a13057f66a66b)]:
  - @commercetools-frontend/actions-global@16.15.2
  - @commercetools-frontend/constants@16.15.2
  - @commercetools-frontend/notifications@16.15.2
  - @commercetools-frontend/sentry@16.15.2

## 16.15.0

### Patch Changes

- [`cc8b37b`](https://github.com/commercetools/merchant-center-application-kit/commit/cc8b37bf85d4683a605a6c3233100627e670ebe7) [#1627](https://github.com/commercetools/merchant-center-application-kit/pull/1627) Thanks [@renovate](https://github.com/apps/renovate)! - chore: update dependencies

- Updated dependencies [[`cc8b37b`](https://github.com/commercetools/merchant-center-application-kit/commit/cc8b37bf85d4683a605a6c3233100627e670ebe7), [`33baf25`](https://github.com/commercetools/merchant-center-application-kit/commit/33baf25a5990d7bb292e88e4040e11bff4669b2c)]:
  - @commercetools-frontend/actions-global@16.15.0
  - @commercetools-frontend/sentry@16.15.0
  - @commercetools-frontend/constants@16.15.0

## 16.14.0

### Minor Changes

- [`364e711`](https://github.com/commercetools/merchant-center-application-kit/commit/364e71195f9886d30f907b29f8b03eb650df71e5) [#1621](https://github.com/commercetools/merchant-center-application-kit/pull/1621) Thanks [@renovate](https://github.com/apps/renovate)! - feat(deps: add support for react-intl v5 through peer dependencies
  fix(deps): update dependency react-intl to v5

### Patch Changes

- [`779100b`](https://github.com/commercetools/merchant-center-application-kit/commit/779100b432ad448eefec311f31f87891f35489f6) [#1608](https://github.com/commercetools/merchant-center-application-kit/pull/1608) Thanks [@renovate](https://github.com/apps/renovate)! - Update all dependencies

* [`4168061`](https://github.com/commercetools/merchant-center-application-kit/commit/41680612042d476422776e5eaa254450bf874581) [#1618](https://github.com/commercetools/merchant-center-application-kit/pull/1618) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

* Updated dependencies [[`779100b`](https://github.com/commercetools/merchant-center-application-kit/commit/779100b432ad448eefec311f31f87891f35489f6), [`387cab5`](https://github.com/commercetools/merchant-center-application-kit/commit/387cab543fd607b72256f759597f90efd10b64c8), [`4168061`](https://github.com/commercetools/merchant-center-application-kit/commit/41680612042d476422776e5eaa254450bf874581)]:
  - @commercetools-frontend/sentry@16.14.0
  - @commercetools-frontend/actions-global@16.14.0
  - @commercetools-frontend/constants@16.14.0
  - @commercetools-frontend/notifications@16.14.0

## 16.12.0

### Patch Changes

- [`fa6386c`](https://github.com/commercetools/merchant-center-application-kit/commit/fa6386c347df0505235c199232353bc315a47c81) [#1587](https://github.com/commercetools/merchant-center-application-kit/pull/1587) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

- Updated dependencies [[`fa6386c`](https://github.com/commercetools/merchant-center-application-kit/commit/fa6386c347df0505235c199232353bc315a47c81)]:
  - @commercetools-frontend/actions-global@16.12.0
  - @commercetools-frontend/constants@16.12.0
  - @commercetools-frontend/notifications@16.12.0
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
  - @commercetools-frontend/actions-global@16.9.1
  - @commercetools-frontend/constants@16.9.1
  - @commercetools-frontend/notifications@16.9.1
  - @commercetools-frontend/sentry@16.9.1

## 16.9.0

### Minor Changes

- [`96ab311`](https://github.com/commercetools/merchant-center-application-kit/commit/96ab3114a4c00b192763feaeedb68c1e3e804c3e) [#1533](https://github.com/commercetools/merchant-center-application-kit/pull/1533) Thanks [@emmenko](https://github.com/emmenko)! - Upgrade to `react-intl` v4. See also https://formatjs.io/docs/react-intl/upgrade-guide-4x

  We updated the peer dependency range to support both `v3` and `v4`.

### Patch Changes

- [`ccbabfd`](https://github.com/commercetools/merchant-center-application-kit/commit/ccbabfdc75972aedcc12e833cc958b5585cb6d60) [#1549](https://github.com/commercetools/merchant-center-application-kit/pull/1549) Thanks [@tdeekens](https://github.com/tdeekens)! - chore: update deps to prepare for release

- Updated dependencies [[`ccbabfd`](https://github.com/commercetools/merchant-center-application-kit/commit/ccbabfdc75972aedcc12e833cc958b5585cb6d60)]:
  - @commercetools-frontend/actions-global@16.9.0
  - @commercetools-frontend/sentry@16.9.0

## 16.8.8

### Patch Changes

- [`0925da6`](https://github.com/commercetools/merchant-center-application-kit/commit/0925da6f11e35cc712cc12337716f846a67c0e4c) [#1537](https://github.com/commercetools/merchant-center-application-kit/pull/1537) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

- Updated dependencies [[`0925da6`](https://github.com/commercetools/merchant-center-application-kit/commit/0925da6f11e35cc712cc12337716f846a67c0e4c)]:
  - @commercetools-frontend/actions-global@16.8.8
  - @commercetools-frontend/constants@16.8.8
  - @commercetools-frontend/notifications@16.8.8
  - @commercetools-frontend/sentry@16.8.8

## 16.8.6

### Patch Changes

- [`9391762`](https://github.com/commercetools/merchant-center-application-kit/commit/939176298df3558970a267b6e6478051a355ffae) [#1530](https://github.com/commercetools/merchant-center-application-kit/pull/1530) Thanks [@emmenko](https://github.com/emmenko)! - Update `@commercetools-uikit/*` packages to `10.21.0`

- Updated dependencies [[`9391762`](https://github.com/commercetools/merchant-center-application-kit/commit/939176298df3558970a267b6e6478051a355ffae)]:
  - @commercetools-frontend/actions-global@16.8.6
  - @commercetools-frontend/constants@16.8.6
  - @commercetools-frontend/notifications@16.8.6
  - @commercetools-frontend/sentry@16.8.6

## 16.8.5

### Patch Changes

- [`a66fb1f`](https://github.com/commercetools/merchant-center-application-kit/commit/a66fb1f37a06271b0fad0b2a3f6ea41c61455f0e) [#1518](https://github.com/commercetools/merchant-center-application-kit/pull/1518) Thanks [@tdeekens](https://github.com/tdeekens)! - Update remaining dependencies

- Updated dependencies [[`a66fb1f`](https://github.com/commercetools/merchant-center-application-kit/commit/a66fb1f37a06271b0fad0b2a3f6ea41c61455f0e)]:
  - @commercetools-frontend/actions-global@16.8.5

## 16.8.4

### Patch Changes

- [`6ffe293`](https://github.com/commercetools/merchant-center-application-kit/commit/6ffe29312433e357ac6c57ce39e98cf9cba49ba5) [#1508](https://github.com/commercetools/merchant-center-application-kit/pull/1508) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

## 16.8.3

### Patch Changes

- Updated dependencies [[`10c9a89`](https://github.com/commercetools/merchant-center-application-kit/commit/10c9a89ce96c1748e84505e65266577fbea890e3)]:
  - @commercetools-frontend/constants@16.8.3
  - @commercetools-frontend/actions-global@16.8.3
  - @commercetools-frontend/sentry@16.8.3
