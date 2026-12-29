# @commercetools-frontend/mc-scripts

## 27.20.2

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-components@27.20.2
  - @commercetools-frontend/application-config@27.20.2
  - @commercetools-frontend/assets@27.20.2
  - @commercetools-frontend/babel-preset-mc-app@27.20.2
  - @commercetools-frontend/constants@27.20.2
  - @commercetools-frontend/mc-dev-authentication@27.20.2
  - @commercetools-frontend/mc-html-template@27.20.2

## 27.20.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-components@27.20.1
  - @commercetools-frontend/application-config@27.20.1
  - @commercetools-frontend/assets@27.20.1
  - @commercetools-frontend/babel-preset-mc-app@27.20.1
  - @commercetools-frontend/constants@27.20.1
  - @commercetools-frontend/mc-dev-authentication@27.20.1
  - @commercetools-frontend/mc-html-template@27.20.1

## 27.20.0

### Minor Changes

- [#4248](https://github.com/commercetools/merchant-center-application-kit/pull/4248) [`62fe08b`](https://github.com/commercetools/merchant-center-application-kit/commit/62fe08b8503e9f2fe704456c046f95a898d08915) Thanks [@ByronDWall](https://github.com/ByronDWall)! - Raise the minimum supported Node.js version to `^22.23.5 || ^24.22.3 || >=26.15.1`.

  Node.js 26 releases before 26.15.1 are affected by CVE-2026-143945, a remote code execution vulnerability in `JSON.parse`. Only the Node.js 26 minimum changes; the Node.js 22 and 24 minimums stay the same.

  This is released as a minor version as a security exception. If you run Custom Applications or Custom Views on Node.js 26, upgrade to Node.js 26.15.1 or newer and rebuild your images.

### Patch Changes

- Updated dependencies [[`62fe08b`](https://github.com/commercetools/merchant-center-application-kit/commit/62fe08b8503e9f2fe704456c046f95a898d08915)]:
  - @commercetools-frontend/application-config@27.20.0
  - @commercetools-frontend/babel-preset-mc-app@27.20.0
  - @commercetools-frontend/mc-dev-authentication@27.20.0
  - @commercetools-frontend/mc-html-template@27.20.0
  - @commercetools-frontend/application-components@27.20.0
  - @commercetools-frontend/assets@27.20.0
  - @commercetools-frontend/constants@27.20.0

## 27.19.0

### Patch Changes

- [#4238](https://github.com/commercetools/merchant-center-application-kit/pull/4238) [`1809b34`](https://github.com/commercetools/merchant-center-application-kit/commit/1809b348959473834031cfba1e6b96a01267f90f) Thanks [@ByronDWall](https://github.com/ByronDWall)! - Fix production and development builds failing with webpack 5.110.0 or later when `@commercetools/nimbus` is not installed (`export 'Splitter' (imported as 'Splitter') was not found in '@commercetools/nimbus'`). The Nimbus stub no longer exports an object literal, which webpack now analyzes statically.

- Updated dependencies [[`55d62f4`](https://github.com/commercetools/merchant-center-application-kit/commit/55d62f4c246896ed4a7f6bc6f752d6c96dd47f97)]:
  - @commercetools-frontend/constants@27.19.0
  - @commercetools-frontend/mc-html-template@27.19.0
  - @commercetools-frontend/application-components@27.19.0
  - @commercetools-frontend/application-config@27.19.0
  - @commercetools-frontend/assets@27.19.0
  - @commercetools-frontend/babel-preset-mc-app@27.19.0
  - @commercetools-frontend/mc-dev-authentication@27.19.0

## 27.18.0

### Patch Changes

- Updated dependencies [[`713d406`](https://github.com/commercetools/merchant-center-application-kit/commit/713d40690524e8446d6568ac45070c1a79dd9b39), [`8c8012d`](https://github.com/commercetools/merchant-center-application-kit/commit/8c8012d22b3996ba124ee497fe846c2c27f32fff)]:
  - @commercetools-frontend/application-components@27.18.0
  - @commercetools-frontend/application-config@27.18.0
  - @commercetools-frontend/assets@27.18.0
  - @commercetools-frontend/babel-preset-mc-app@27.18.0
  - @commercetools-frontend/constants@27.18.0
  - @commercetools-frontend/mc-dev-authentication@27.18.0
  - @commercetools-frontend/mc-html-template@27.18.0

## 27.17.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-components@27.17.1
  - @commercetools-frontend/application-config@27.17.1
  - @commercetools-frontend/assets@27.17.1
  - @commercetools-frontend/babel-preset-mc-app@27.17.1
  - @commercetools-frontend/constants@27.17.1
  - @commercetools-frontend/mc-dev-authentication@27.17.1
  - @commercetools-frontend/mc-html-template@27.17.1

## 27.17.0

### Patch Changes

- Updated dependencies [[`e9d468b`](https://github.com/commercetools/merchant-center-application-kit/commit/e9d468b08996834c54b0784487344efab5b81436), [`e9d468b`](https://github.com/commercetools/merchant-center-application-kit/commit/e9d468b08996834c54b0784487344efab5b81436)]:
  - @commercetools-frontend/mc-html-template@27.17.0
  - @commercetools-frontend/application-config@27.17.0
  - @commercetools-frontend/application-components@27.17.0
  - @commercetools-frontend/assets@27.17.0
  - @commercetools-frontend/babel-preset-mc-app@27.17.0
  - @commercetools-frontend/constants@27.17.0
  - @commercetools-frontend/mc-dev-authentication@27.17.0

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
  - @commercetools-frontend/application-components@27.16.0
  - @commercetools-frontend/application-config@27.16.0
  - @commercetools-frontend/mc-html-template@27.16.0
  - @commercetools-frontend/babel-preset-mc-app@27.16.0
  - @commercetools-frontend/mc-dev-authentication@27.16.0
  - @commercetools-frontend/assets@27.16.0
  - @commercetools-frontend/constants@27.16.0

## 27.15.0

### Patch Changes

- Updated dependencies [[`b5c257f`](https://github.com/commercetools/merchant-center-application-kit/commit/b5c257f2e43fd5f129a77e708b64531a7861ecae), [`c8d0b8e`](https://github.com/commercetools/merchant-center-application-kit/commit/c8d0b8eca76a95bed0ddd4725a2b3f2b1013f6eb), [`03ea150`](https://github.com/commercetools/merchant-center-application-kit/commit/03ea15071e297f81c3dc7d72cd988070aa11cf84), [`08dc225`](https://github.com/commercetools/merchant-center-application-kit/commit/08dc225d1741dc95d0c54824a4a17aef5f14b4b2)]:
  - @commercetools-frontend/constants@27.15.0
  - @commercetools-frontend/mc-html-template@27.15.0
  - @commercetools-frontend/application-components@27.15.0
  - @commercetools-frontend/application-config@27.15.0
  - @commercetools-frontend/assets@27.15.0
  - @commercetools-frontend/babel-preset-mc-app@27.15.0
  - @commercetools-frontend/mc-dev-authentication@27.15.0

## 27.14.0

### Patch Changes

- Updated dependencies [[`9764bf3`](https://github.com/commercetools/merchant-center-application-kit/commit/9764bf3d2468549fadac9bc9edca86b358e57165), [`787b02c`](https://github.com/commercetools/merchant-center-application-kit/commit/787b02c52a2d8850ead2f28c1d0ede241dec8e81)]:
  - @commercetools-frontend/mc-html-template@27.14.0
  - @commercetools-frontend/constants@27.14.0
  - @commercetools-frontend/application-components@27.14.0
  - @commercetools-frontend/application-config@27.14.0
  - @commercetools-frontend/assets@27.14.0
  - @commercetools-frontend/babel-preset-mc-app@27.14.0
  - @commercetools-frontend/mc-dev-authentication@27.14.0

## 27.13.0

### Minor Changes

- [#4145](https://github.com/commercetools/merchant-center-application-kit/pull/4145) [`0478ce7`](https://github.com/commercetools/merchant-center-application-kit/commit/0478ce7986658e97bc8c4c3320611812f979122e) Thanks [@ismaelocaramelo](https://github.com/ismaelocaramelo)! - Emit `<link rel="modulepreload">` for the authenticated shell chunks in the
  built `index.html`, so they are fetched alongside the entry instead of waiting
  for it to execute and discover them. Measured on a Vite-built Merchant Center
  app, the shell chunks finished 455ms after the boot locale chunks, which is the
  delay this targets. The after measurement is still to come.

  Vite's `build.modulePreload` was already enabled by default, but it only
  preloads the entry's _static_ cross-chunk imports and our entry has none, so no
  tags were emitted. This resolves a small set of shell chunk-name prefixes plus
  their transitive static imports and injects them through
  `modulePreload.resolveDependencies`.

  `application-shell-splitter` is deliberately excluded even though it belongs to
  the same wave: it alone is ~1.2MB and pulls a further ~172KB, which would put
  ~1.5MB of high-priority preload in parallel with the 2.3MB entry that is the
  real critical path. Including it needs a throttled measurement first. With it
  out, the preload set is ~128KB.

  Custom Views skip this entirely. They import from the same package, so their
  builds emit these chunks too, but `CustomViewShell` never renders the navbar or
  project container — the hints would be ~128KB of preload for modules the page
  does not use. The build decides from which configuration file is present, so
  nothing is needed on your side.

  If a shell chunk is renamed or de-lazied so that only _some_ prefixes resolve,
  the build logs a warning and continues with a smaller preload set. Those
  modules then load a round trip later, as they did before this change — nothing
  breaks at runtime.

### Patch Changes

- [#4181](https://github.com/commercetools/merchant-center-application-kit/pull/4181) [`2349e54`](https://github.com/commercetools/merchant-center-application-kit/commit/2349e545deac80ebce7ce0a64a72f8c5f2bc5791) Thanks [@ismaelocaramelo](https://github.com/ismaelocaramelo)! - Fix the Content-Security-Policy hash for the injected application environment
  script on the local dev server. The plugin hashed the app config's own `env`
  while injecting a copy overridden from `MC_API_URL`, so `script-src` listed a
  hash for a script that was never served and the browser blocked the only script
  that defines `window.app`.

  Only reachable when the dev server runs outside `env: 'development'` — where
  the CSP carries real hashes rather than `'unsafe-inline'` — so in practice the
  prod-local dev server with `MC_API_URL` set.

- Updated dependencies [[`cb74ea4`](https://github.com/commercetools/merchant-center-application-kit/commit/cb74ea4573ec203b92a429847ae50307cab385bd)]:
  - @commercetools-frontend/mc-html-template@27.13.0
  - @commercetools-frontend/application-components@27.13.0
  - @commercetools-frontend/application-config@27.13.0
  - @commercetools-frontend/assets@27.13.0
  - @commercetools-frontend/babel-preset-mc-app@27.13.0
  - @commercetools-frontend/constants@27.13.0
  - @commercetools-frontend/mc-dev-authentication@27.13.0

## 27.12.0

### Patch Changes

- Updated dependencies [[`43ed645`](https://github.com/commercetools/merchant-center-application-kit/commit/43ed645d245a5479a55c49a48f5ddb759f1b54d1)]:
  - @commercetools-frontend/constants@27.12.0
  - @commercetools-frontend/application-components@27.12.0
  - @commercetools-frontend/application-config@27.12.0
  - @commercetools-frontend/assets@27.12.0
  - @commercetools-frontend/babel-preset-mc-app@27.12.0
  - @commercetools-frontend/mc-dev-authentication@27.12.0
  - @commercetools-frontend/mc-html-template@27.12.0

## 27.11.4

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-components@27.11.4
  - @commercetools-frontend/application-config@27.11.4
  - @commercetools-frontend/assets@27.11.4
  - @commercetools-frontend/babel-preset-mc-app@27.11.4
  - @commercetools-frontend/constants@27.11.4
  - @commercetools-frontend/mc-dev-authentication@27.11.4
  - @commercetools-frontend/mc-html-template@27.11.4

## 27.11.3

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-components@27.11.3
  - @commercetools-frontend/application-config@27.11.3
  - @commercetools-frontend/assets@27.11.3
  - @commercetools-frontend/babel-preset-mc-app@27.11.3
  - @commercetools-frontend/constants@27.11.3
  - @commercetools-frontend/mc-dev-authentication@27.11.3
  - @commercetools-frontend/mc-html-template@27.11.3

## 27.11.2

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-components@27.11.2
  - @commercetools-frontend/application-config@27.11.2
  - @commercetools-frontend/assets@27.11.2
  - @commercetools-frontend/babel-preset-mc-app@27.11.2
  - @commercetools-frontend/constants@27.11.2
  - @commercetools-frontend/mc-dev-authentication@27.11.2
  - @commercetools-frontend/mc-html-template@27.11.2

## 27.11.1

### Patch Changes

- Updated dependencies [[`0e20dd5`](https://github.com/commercetools/merchant-center-application-kit/commit/0e20dd5d1b9e1c839d5d4d3c331cf838f64507d7)]:
  - @commercetools-frontend/application-config@27.11.1
  - @commercetools-frontend/constants@27.11.1
  - @commercetools-frontend/application-components@27.11.1
  - @commercetools-frontend/assets@27.11.1
  - @commercetools-frontend/babel-preset-mc-app@27.11.1
  - @commercetools-frontend/mc-dev-authentication@27.11.1
  - @commercetools-frontend/mc-html-template@27.11.1

## 27.11.0

### Minor Changes

- [#4156](https://github.com/commercetools/merchant-center-application-kit/pull/4156) [`4684a40`](https://github.com/commercetools/merchant-center-application-kit/commit/4684a406fb63d0a9693525d95a4ec3ad3b5a0f82) Thanks [@emmenko](https://github.com/emmenko)! - Support routing for new top-level route

### Patch Changes

- Updated dependencies [[`fc1906c`](https://github.com/commercetools/merchant-center-application-kit/commit/fc1906c9ef094eb2577d6fd1e47586b6c9bc1343), [`4684a40`](https://github.com/commercetools/merchant-center-application-kit/commit/4684a406fb63d0a9693525d95a4ec3ad3b5a0f82)]:
  - @commercetools-frontend/application-config@27.11.0
  - @commercetools-frontend/constants@27.11.0
  - @commercetools-frontend/mc-html-template@27.11.0
  - @commercetools-frontend/application-components@27.11.0
  - @commercetools-frontend/assets@27.11.0
  - @commercetools-frontend/babel-preset-mc-app@27.11.0
  - @commercetools-frontend/mc-dev-authentication@27.11.0

## 27.10.0

### Minor Changes

- [#4138](https://github.com/commercetools/merchant-center-application-kit/pull/4138) [`c7143c7`](https://github.com/commercetools/merchant-center-application-kit/commit/c7143c7c6e3bc29b147d9ecb251ea223d0695005) Thanks [@ismaelocaramelo](https://github.com/ismaelocaramelo)! - Show an application-chrome skeleton while the Merchant Center loads, instead of a bare spinner on a blank page.

  Authenticated users now see the real chrome layout — header bar, dark sidebar and content area — from first paint, with no 250ms delay. The skeleton is sized from the same constants the React chrome uses, and honours the persisted pinned-menu state, so nothing shifts when React mounts. Unauthenticated users keep the existing spinner unchanged.

  Neither webfont is render-blocking any more, and nor is the application's own CSS on either build. They are loaded as preloads and upgraded once ready, from the loading-screen script rather than an inline `onload` attribute, which the Merchant Center's Content Security Policy does not allow. Because the loading screen's own script no longer waits behind a blocking stylesheet, the skeleton appears considerably earlier on a cold cache. The application is never revealed before its own stylesheets have applied, and never held back by a stylesheet that fails or stalls.

  Cross-app navigation opts in to cross-document view transitions where the browser supports them, so it crossfades instead of flashing a blank page. Users who prefer reduced motion keep the benefit without the animation.

  Two notes for anyone upgrading. `window.onAppLoaded()` no longer removes the
  loading element synchronously in every case: when the application's own
  stylesheets are still loading it defers removal until they resolve, bounded by a
  two-second deadline after which the application is revealed regardless. Callers
  that assumed the element was gone the moment the call returned should check that
  assumption. And the two packages now share a build-time marker attribute, so they
  are expected to be upgraded together — the repository already versions them in
  lockstep, but a project pinning them independently should keep them aligned.

  If your application renders `NimbusProvider` itself, pass `loadFonts={false}` so it does not add a second Inter stylesheet — the document now owns font loading, and the `data-nimbus-fonts` marker is kept on the link for that purpose. Leaving it on the default is harmless: the URL is identical, so the extra link resolves from the already-warm request rather than blocking anything.

- [#4141](https://github.com/commercetools/merchant-center-application-kit/pull/4141) [`1743846`](https://github.com/commercetools/merchant-center-application-kit/commit/1743846454818ad4784a3d573c36a75c6377ab03) Thanks [@kterry1](https://github.com/kterry1)! - Add `ANALYZE_BUNDLE_OUTPUT=<path>` to write the bundle analysis to a JSON file
  instead of opening the browser report. Setting it implies `ANALYZE_BUNDLE=true`,
  so it can be used on its own. Leaving it unset keeps the existing behaviour.

### Patch Changes

- Updated dependencies [[`c7143c7`](https://github.com/commercetools/merchant-center-application-kit/commit/c7143c7c6e3bc29b147d9ecb251ea223d0695005)]:
  - @commercetools-frontend/mc-html-template@27.10.0
  - @commercetools-frontend/application-components@27.10.0
  - @commercetools-frontend/application-config@27.10.0
  - @commercetools-frontend/assets@27.10.0
  - @commercetools-frontend/babel-preset-mc-app@27.10.0
  - @commercetools-frontend/constants@27.10.0
  - @commercetools-frontend/mc-dev-authentication@27.10.0

## 27.9.6

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-components@27.9.6
  - @commercetools-frontend/application-config@27.9.6
  - @commercetools-frontend/assets@27.9.6
  - @commercetools-frontend/babel-preset-mc-app@27.9.6
  - @commercetools-frontend/constants@27.9.6
  - @commercetools-frontend/mc-dev-authentication@27.9.6
  - @commercetools-frontend/mc-html-template@27.9.6

## 27.9.5

### Patch Changes

- [#4127](https://github.com/commercetools/merchant-center-application-kit/pull/4127) [`7d9240e`](https://github.com/commercetools/merchant-center-application-kit/commit/7d9240eb34fdf710697cd8c08cdc19374808ca16) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependency `@commercetools/nimbus` to `3.5.1`.

- Updated dependencies []:
  - @commercetools-frontend/application-components@27.9.5
  - @commercetools-frontend/application-config@27.9.5
  - @commercetools-frontend/assets@27.9.5
  - @commercetools-frontend/babel-preset-mc-app@27.9.5
  - @commercetools-frontend/constants@27.9.5
  - @commercetools-frontend/mc-dev-authentication@27.9.5
  - @commercetools-frontend/mc-html-template@27.9.5

## 27.9.4

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-components@27.9.4
  - @commercetools-frontend/application-config@27.9.4
  - @commercetools-frontend/assets@27.9.4
  - @commercetools-frontend/babel-preset-mc-app@27.9.4
  - @commercetools-frontend/constants@27.9.4
  - @commercetools-frontend/mc-dev-authentication@27.9.4
  - @commercetools-frontend/mc-html-template@27.9.4

## 27.9.3

### Patch Changes

- Updated dependencies [[`021b05c`](https://github.com/commercetools/merchant-center-application-kit/commit/021b05c1a68ae31e6eb3cdf2ee1addf569c0b114)]:
  - @commercetools-frontend/application-components@27.9.3
  - @commercetools-frontend/application-config@27.9.3
  - @commercetools-frontend/assets@27.9.3
  - @commercetools-frontend/babel-preset-mc-app@27.9.3
  - @commercetools-frontend/constants@27.9.3
  - @commercetools-frontend/mc-dev-authentication@27.9.3
  - @commercetools-frontend/mc-html-template@27.9.3

## 27.9.2

### Patch Changes

- Updated dependencies [[`cea3fe3`](https://github.com/commercetools/merchant-center-application-kit/commit/cea3fe3f76e8189204c912cb5596cbce9304dbbc), [`dfc3f1c`](https://github.com/commercetools/merchant-center-application-kit/commit/dfc3f1cf4773f6e2b4c667bb4544d0dc5614c826)]:
  - @commercetools-frontend/mc-html-template@27.9.2
  - @commercetools-frontend/application-components@27.9.2
  - @commercetools-frontend/application-config@27.9.2
  - @commercetools-frontend/assets@27.9.2
  - @commercetools-frontend/babel-preset-mc-app@27.9.2
  - @commercetools-frontend/constants@27.9.2
  - @commercetools-frontend/mc-dev-authentication@27.9.2

## 27.9.1

### Patch Changes

- [#4082](https://github.com/commercetools/merchant-center-application-kit/pull/4082) [`838216b`](https://github.com/commercetools/merchant-center-application-kit/commit/838216b10c3ac5161a82e3bcacc284afcff0d7ee) Thanks [@ByronDWall](https://github.com/ByronDWall)! - Replaced `webpackbar` with webpack's own built-in `ProgressPlugin` progress bar (`progressBar: 'auto'`) in the development webpack config. `webpackbar` is unmaintained and was the reason `webpack` had been held back at 5.105.1 (see the "Held back" note this changeset previously replaced): webpack 5.109.x defers `ProgressPlugin` option-schema validation from the constructor to a later `compiler.hooks.validate` tap, and `webpackbar@5.0.2` overwrites `this.options` with its own non-schema `name`/`color`/`reporters`/`reporter` keys after calling `super()`, which that deferred validation now rejects. Dropping `webpackbar` removes the incompatibility, so `webpack` is bumped back to 5.109.2.

  No default-path behavior change (`mc-scripts start`/`build` still show progress while compiling), but note for anyone who imports `createWebpackConfigForDevelopment` from `@commercetools-frontend/mc-scripts/webpack` directly and inspects/replaces the `WebpackBar` plugin instance in the returned `Configuration.plugins` array: that plugin is now a `webpack.ProgressPlugin` instance instead.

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

- [#4064](https://github.com/commercetools/merchant-center-application-kit/pull/4064) [`3386d86`](https://github.com/commercetools/merchant-center-application-kit/commit/3386d861ac755ee239d4b1a210946df5bb964ee6) Thanks [@tylermorrisford](https://github.com/tylermorrisford)! - Security and dependency maintenance pass (Phase 1).

  Patched several medium-severity CVEs: `postcss`, `vite`, `@babel/core`, `yaml`, `js-yaml`, `qs`, `sharp`, and `webpack-dev-server`. Upgraded `webpack-dev-server` from v4 to v5, which required removing the deprecated `https: false` option (HTTP is the v5 default) and updating the shutdown handler from the removed `close()` to `stop()`. Also updated `@commercetools-uikit/*` to `^20.6.7` and replaced `@tsconfig/node22` with `@tsconfig/node24`.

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
  - @commercetools-frontend/mc-html-template@27.9.1
  - @commercetools-frontend/application-config@27.9.1
  - @commercetools-frontend/assets@27.9.1
  - @commercetools-frontend/babel-preset-mc-app@27.9.1
  - @commercetools-frontend/constants@27.9.1
  - @commercetools-frontend/mc-dev-authentication@27.9.1

## 27.9.0

### Patch Changes

- Updated dependencies [[`1c22248`](https://github.com/commercetools/merchant-center-application-kit/commit/1c2224895cfbabf27670d0b5f4db8c5052705f28)]:
  - @commercetools-frontend/constants@27.9.0
  - @commercetools-frontend/application-components@27.9.0
  - @commercetools-frontend/application-config@27.9.0
  - @commercetools-frontend/assets@27.9.0
  - @commercetools-frontend/babel-preset-mc-app@27.9.0
  - @commercetools-frontend/mc-dev-authentication@27.9.0
  - @commercetools-frontend/mc-html-template@27.9.0

## 27.8.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-components@27.8.0
  - @commercetools-frontend/application-config@27.8.0
  - @commercetools-frontend/assets@27.8.0
  - @commercetools-frontend/babel-preset-mc-app@27.8.0
  - @commercetools-frontend/constants@27.8.0
  - @commercetools-frontend/mc-dev-authentication@27.8.0
  - @commercetools-frontend/mc-html-template@27.8.0

## 27.7.1

### Patch Changes

- [#4031](https://github.com/commercetools/merchant-center-application-kit/pull/4031) [`c45469c`](https://github.com/commercetools/merchant-center-application-kit/commit/c45469c3a8de9a59615c9a893a40ca1ba5396ec8) Thanks [@misama-ct](https://github.com/misama-ct)! - Fix Custom Application builds failing with
  `Module not found: Can't resolve '@commercetools/nimbus'` when
  `@commercetools/nimbus` is not installed (e.g. a fresh
  `create-mc-app --template=starter-typescript` project).

  `@commercetools/nimbus` is an optional dependency of the application shell.
  Previously the build only stayed unaffected when the app already had Nimbus
  installed, because the stubbing plugin was loaded from Nimbus itself and could
  not run when Nimbus was absent. `mc-scripts` now ships its own build-time
  fallback that stubs Nimbus imports when the package is not installed, and the
  shell splitter degrades to a passthrough at runtime when Nimbus is absent — so
  Nimbus stays genuinely optional for both webpack and Vite builds.

- Updated dependencies []:
  - @commercetools-frontend/application-components@27.7.1
  - @commercetools-frontend/application-config@27.7.1
  - @commercetools-frontend/assets@27.7.1
  - @commercetools-frontend/babel-preset-mc-app@27.7.1
  - @commercetools-frontend/constants@27.7.1
  - @commercetools-frontend/mc-dev-authentication@27.7.1
  - @commercetools-frontend/mc-html-template@27.7.1

## 27.7.0

### Minor Changes

- [#4025](https://github.com/commercetools/merchant-center-application-kit/pull/4025) [`e33d461`](https://github.com/commercetools/merchant-center-application-kit/commit/e33d4610327ff756ecee25112780428e155b57cc) Thanks [@ByronDWall](https://github.com/ByronDWall)! - Automatically detect and load `@commercetools/nimbus` bundler plugins
  during Vite and webpack builds. If you add `@commercetools/nimbus` as a
  dependency in your project, Nimbus plugins and dependencies are picked up with no
  additional configuration. If `@commercetools/nimbus` is not installed,
  builds are unaffected.

### Patch Changes

- Updated dependencies [[`e33d461`](https://github.com/commercetools/merchant-center-application-kit/commit/e33d4610327ff756ecee25112780428e155b57cc)]:
  - @commercetools-frontend/application-components@27.7.0
  - @commercetools-frontend/application-config@27.7.0
  - @commercetools-frontend/assets@27.7.0
  - @commercetools-frontend/babel-preset-mc-app@27.7.0
  - @commercetools-frontend/constants@27.7.0
  - @commercetools-frontend/mc-dev-authentication@27.7.0
  - @commercetools-frontend/mc-html-template@27.7.0

## 27.6.3

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-components@27.6.3
  - @commercetools-frontend/application-config@27.6.3
  - @commercetools-frontend/assets@27.6.3
  - @commercetools-frontend/babel-preset-mc-app@27.6.3
  - @commercetools-frontend/constants@27.6.3
  - @commercetools-frontend/mc-dev-authentication@27.6.3
  - @commercetools-frontend/mc-html-template@27.6.3

## 27.6.2

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-components@27.6.2
  - @commercetools-frontend/application-config@27.6.2
  - @commercetools-frontend/assets@27.6.2
  - @commercetools-frontend/babel-preset-mc-app@27.6.2
  - @commercetools-frontend/constants@27.6.2
  - @commercetools-frontend/mc-dev-authentication@27.6.2
  - @commercetools-frontend/mc-html-template@27.6.2

## 27.6.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-components@27.6.1
  - @commercetools-frontend/application-config@27.6.1
  - @commercetools-frontend/assets@27.6.1
  - @commercetools-frontend/babel-preset-mc-app@27.6.1
  - @commercetools-frontend/constants@27.6.1
  - @commercetools-frontend/mc-dev-authentication@27.6.1
  - @commercetools-frontend/mc-html-template@27.6.1

## 27.6.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-components@27.6.0
  - @commercetools-frontend/application-config@27.6.0
  - @commercetools-frontend/assets@27.6.0
  - @commercetools-frontend/babel-preset-mc-app@27.6.0
  - @commercetools-frontend/constants@27.6.0
  - @commercetools-frontend/mc-dev-authentication@27.6.0
  - @commercetools-frontend/mc-html-template@27.6.0

## 27.5.4

### Patch Changes

- [#4009](https://github.com/commercetools/merchant-center-application-kit/pull/4009) [`fae9486`](https://github.com/commercetools/merchant-center-application-kit/commit/fae9486539443d6d66a053290ff70dcf482c7254) Thanks [@ByronDWall](https://github.com/ByronDWall)! - Scope the `rollup` pnpm override to `rollup@^4` so it only affects Rollup 4.x consumers.

  The unscoped `"rollup": "^4.59.0"` override introduced in 27.5.3 forced `@preconstruct/cli`'s `rollup@^2` dependency to resolve to Rollup 4.x. Rollup 4 no longer emits `Object.defineProperty(exports, '__esModule', { value: true })` in CJS output by default, which broke `jest.spyOn` on namespace imports (`import * as X from 'module'`) in downstream consumers.

- Updated dependencies [[`fae9486`](https://github.com/commercetools/merchant-center-application-kit/commit/fae9486539443d6d66a053290ff70dcf482c7254)]:
  - @commercetools-frontend/application-components@27.5.4
  - @commercetools-frontend/application-config@27.5.4
  - @commercetools-frontend/constants@27.5.4
  - @commercetools-frontend/mc-html-template@27.5.4
  - @commercetools-frontend/mc-dev-authentication@27.5.4
  - @commercetools-frontend/assets@27.5.4
  - @commercetools-frontend/babel-preset-mc-app@27.5.4

## 27.5.3

### Patch Changes

- [#4003](https://github.com/commercetools/merchant-center-application-kit/pull/4003) [`deb26fc`](https://github.com/commercetools/merchant-center-application-kit/commit/deb26fcee7b8db4b78f5dbe26a5adaf919dc8ab6) Thanks [@emmenko](https://github.com/emmenko)! - Use relative URLs for assets referenced from CSS files.

  If a package has a CSS file that references a URL, we need to make sure it can resolve it correctly as does not inject the `runtime: "window.__toCdnUrl()"` part.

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
  - @commercetools-frontend/application-components@27.5.3
  - @commercetools-frontend/application-config@27.5.3
  - @commercetools-frontend/assets@27.5.3
  - @commercetools-frontend/babel-preset-mc-app@27.5.3
  - @commercetools-frontend/constants@27.5.3
  - @commercetools-frontend/mc-dev-authentication@27.5.3
  - @commercetools-frontend/mc-html-template@27.5.3

## 27.5.2

### Patch Changes

- Updated dependencies [[`241d4b2`](https://github.com/commercetools/merchant-center-application-kit/commit/241d4b2ee47dcea78b436111b3dbc76213dcafca)]:
  - @commercetools-frontend/application-config@27.5.2
  - @commercetools-frontend/application-components@27.5.2
  - @commercetools-frontend/mc-dev-authentication@27.5.2
  - @commercetools-frontend/mc-html-template@27.5.2
  - @commercetools-frontend/assets@27.5.2
  - @commercetools-frontend/babel-preset-mc-app@27.5.2
  - @commercetools-frontend/constants@27.5.2

## 27.5.1

### Patch Changes

- [#3990](https://github.com/commercetools/merchant-center-application-kit/pull/3990) [`a8de735`](https://github.com/commercetools/merchant-center-application-kit/commit/a8de7350821ad80177b7b1c4be80682a4f8cfac0) Thanks [@misama-ct](https://github.com/misama-ct)! - `mc-scripts serve` now skips loading the application config when invoked with `--handle-auth-routes=false`. The application config is consumed only by the built-in `/login*` / `/logout*` handlers, so disabling those handlers also makes `processConfig()` (and the dotenv files / `${env:...}` substitutions it requires) unnecessary. Consumers that own the auth routes themselves (e.g. `application-authentication`) can now run `mc-scripts serve --handle-auth-routes=false` as a pure static file server with no environment wiring.

  Internally, the decision lives in `cli.ts`: the `serve` action now calls `processConfig()` only when `handleAuthRoutes` is on, and passes the resulting `applicationConfig` (or `undefined`) into the `serve` command. `serve.ts` itself no longer imports `processConfig`; its `applicationConfig` option stays optional and the auth-route branch is gated on it being present.

- Updated dependencies []:
  - @commercetools-frontend/application-components@27.5.1
  - @commercetools-frontend/application-config@27.5.1
  - @commercetools-frontend/assets@27.5.1
  - @commercetools-frontend/babel-preset-mc-app@27.5.1
  - @commercetools-frontend/constants@27.5.1
  - @commercetools-frontend/mc-dev-authentication@27.5.1
  - @commercetools-frontend/mc-html-template@27.5.1

## 27.5.0

### Minor Changes

- [#3986](https://github.com/commercetools/merchant-center-application-kit/pull/3986) [`6fc29f1`](https://github.com/commercetools/merchant-center-application-kit/commit/6fc29f11ea65ead944760edf20c7c5adfd871359) Thanks [@misama-ct](https://github.com/misama-ct)! - fix(security): bump `terser-webpack-plugin` to `^5.5.0` and `css-minimizer-webpack-plugin` to `^8.0.0` to remove transitive `serialize-javascript@6.0.2` (GHSA-5c6j-r48x-rmvq) from the dependency graph. `terser-webpack-plugin` 5.4.0+ no longer depends on `serialize-javascript` at all, and `css-minimizer-webpack-plugin` 8 requires `serialize-javascript@^7.0.3`. Also bumps `postcss` to `^8.5.12` to satisfy the new `cssnano@7` peer dependency.

  BREAKING: minimum supported Node.js is now `20.x` (was `18.x || 20.x || >=22.0.0`), to match `css-minimizer-webpack-plugin@8`'s `>= 20.9` engine requirement.

### Patch Changes

- [#3985](https://github.com/commercetools/merchant-center-application-kit/pull/3985) [`f68a57f`](https://github.com/commercetools/merchant-center-application-kit/commit/f68a57f604326e7bd80e87f65ae2e19537a5a97f) Thanks [@misama-ct](https://github.com/misama-ct)! - Add a `--handle-auth-routes <enabled>` option to `mc-scripts serve` (default `true`). Pass `--handle-auth-routes false` to let `/login*` and `/logout*` requests fall through to the SPA fallback instead of being intercepted by the built-in localhost-redirect / clear-session-text / 404 handlers. Use this for applications that own those routes themselves (e.g. `application-authentication`). Default behavior is unchanged.

- Updated dependencies []:
  - @commercetools-frontend/application-components@27.5.0
  - @commercetools-frontend/application-config@27.5.0
  - @commercetools-frontend/assets@27.5.0
  - @commercetools-frontend/babel-preset-mc-app@27.5.0
  - @commercetools-frontend/constants@27.5.0
  - @commercetools-frontend/mc-dev-authentication@27.5.0
  - @commercetools-frontend/mc-html-template@27.5.0

## 27.4.2

### Patch Changes

- [#3979](https://github.com/commercetools/merchant-center-application-kit/pull/3979) [`35a222d`](https://github.com/commercetools/merchant-center-application-kit/commit/35a222d8e0581d82cf9691fb26abb6c1b4182bc3) Thanks [@misama-ct](https://github.com/misama-ct)! - Drop the `serve-handler` dependency from `mc-scripts serve` to close the CVE-2026-26996 ReDoS in `minimatch@3.x` (pulled in transitively, no upstream fix available). Replaced with `sirv`. No change to the command's observable behavior.

- [#3981](https://github.com/commercetools/merchant-center-application-kit/pull/3981) [`9920424`](https://github.com/commercetools/merchant-center-application-kit/commit/992042409613149995261796d042a14d6280bb5e) Thanks [@ByronDWall](https://github.com/ByronDWall)! - Fix Vite production build crashing at startup with a TDZ `TypeError` (e.g. `"aM is undefined"`) in `@commercetools-uikit/icons` caused by a chunk-level cycle between the `icons` and `app-shell` chunks.

  The Vite build no longer passes `output.manualChunks` to Rollup — the declarative form did not claim transitive deps, so shared packages (`@babel/runtime-corejs3`, `@emotion/react`, uikit internals) could land in one chunk that was also imported back from another, producing a runtime cycle on first evaluation. Rollup's default chunking handles co-location correctly. The Webpack build is unchanged.

  Adds `vite-plugin-chunk-cycle-check`, a build-time regression guard that fails the build if the emitted chunk graph contains circular imports.

- Updated dependencies []:
  - @commercetools-frontend/application-components@27.4.2
  - @commercetools-frontend/application-config@27.4.2
  - @commercetools-frontend/assets@27.4.2
  - @commercetools-frontend/babel-preset-mc-app@27.4.2
  - @commercetools-frontend/constants@27.4.2
  - @commercetools-frontend/mc-dev-authentication@27.4.2
  - @commercetools-frontend/mc-html-template@27.4.2

## 27.4.1

### Patch Changes

- [#3969](https://github.com/commercetools/merchant-center-application-kit/pull/3969) [`6e0598e`](https://github.com/commercetools/merchant-center-application-kit/commit/6e0598ed932eb26f1af8d9309ee4d4dfc0d21031) Thanks [@ByronDWall](https://github.com/ByronDWall)! - Fix `setToken` silently discarding credentials when `MC_ACCESS_TOKEN` environment variable is set. Previously, running `mc-scripts login --force` with the env var set would complete successfully but not persist the token. The env var guard is now removed from `setToken`, and file creation logic is extracted so `setToken` works regardless of whether the credentials file already exists.

- Updated dependencies []:
  - @commercetools-frontend/application-components@27.4.1
  - @commercetools-frontend/application-config@27.4.1
  - @commercetools-frontend/assets@27.4.1
  - @commercetools-frontend/babel-preset-mc-app@27.4.1
  - @commercetools-frontend/constants@27.4.1
  - @commercetools-frontend/mc-dev-authentication@27.4.1
  - @commercetools-frontend/mc-html-template@27.4.1

## 27.4.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-components@27.4.0
  - @commercetools-frontend/application-config@27.4.0
  - @commercetools-frontend/assets@27.4.0
  - @commercetools-frontend/babel-preset-mc-app@27.4.0
  - @commercetools-frontend/constants@27.4.0
  - @commercetools-frontend/mc-dev-authentication@27.4.0
  - @commercetools-frontend/mc-html-template@27.4.0

## 27.3.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-components@27.3.0
  - @commercetools-frontend/application-config@27.3.0
  - @commercetools-frontend/assets@27.3.0
  - @commercetools-frontend/babel-preset-mc-app@27.3.0
  - @commercetools-frontend/constants@27.3.0
  - @commercetools-frontend/mc-dev-authentication@27.3.0
  - @commercetools-frontend/mc-html-template@27.3.0

## 27.2.0

### Patch Changes

- Updated dependencies [[`f9e80c7`](https://github.com/commercetools/merchant-center-application-kit/commit/f9e80c720718697ab5b11745a19c23617c6fe6be)]:
  - @commercetools-frontend/constants@27.2.0
  - @commercetools-frontend/application-components@27.2.0
  - @commercetools-frontend/application-config@27.2.0
  - @commercetools-frontend/mc-html-template@27.2.0
  - @commercetools-frontend/mc-dev-authentication@27.2.0
  - @commercetools-frontend/assets@27.2.0
  - @commercetools-frontend/babel-preset-mc-app@27.2.0

## 27.1.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-components@27.1.0
  - @commercetools-frontend/application-config@27.1.0
  - @commercetools-frontend/assets@27.1.0
  - @commercetools-frontend/babel-preset-mc-app@27.1.0
  - @commercetools-frontend/constants@27.1.0
  - @commercetools-frontend/mc-dev-authentication@27.1.0
  - @commercetools-frontend/mc-html-template@27.1.0

## 27.0.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-components@27.0.0
  - @commercetools-frontend/application-config@27.0.0
  - @commercetools-frontend/assets@27.0.0
  - @commercetools-frontend/babel-preset-mc-app@27.0.0
  - @commercetools-frontend/constants@27.0.0
  - @commercetools-frontend/mc-dev-authentication@27.0.0
  - @commercetools-frontend/mc-html-template@27.0.0

## 26.1.0

### Patch Changes

- Updated dependencies [[`32868c3`](https://github.com/commercetools/merchant-center-application-kit/commit/32868c31a652afeaf9998f3f41be641c7e4805ff), [`eb522b3`](https://github.com/commercetools/merchant-center-application-kit/commit/eb522b31b9aa8bcdd70bacf6606b75db1fa75a1e)]:
  - @commercetools-frontend/mc-html-template@26.1.0
  - @commercetools-frontend/application-components@26.1.0
  - @commercetools-frontend/application-config@26.1.0
  - @commercetools-frontend/assets@26.1.0
  - @commercetools-frontend/babel-preset-mc-app@26.1.0
  - @commercetools-frontend/constants@26.1.0
  - @commercetools-frontend/mc-dev-authentication@26.1.0

## 26.0.2

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-components@26.0.2
  - @commercetools-frontend/application-config@26.0.2
  - @commercetools-frontend/assets@26.0.2
  - @commercetools-frontend/babel-preset-mc-app@26.0.2
  - @commercetools-frontend/constants@26.0.2
  - @commercetools-frontend/mc-dev-authentication@26.0.2
  - @commercetools-frontend/mc-html-template@26.0.2

## 26.0.1

### Patch Changes

- Updated dependencies [[`65cc17a`](https://github.com/commercetools/merchant-center-application-kit/commit/65cc17a46dab1e4375b7e5d8e5454ff0aee7d5ff)]:
  - @commercetools-frontend/application-config@26.0.1
  - @commercetools-frontend/application-components@26.0.1
  - @commercetools-frontend/mc-dev-authentication@26.0.1
  - @commercetools-frontend/mc-html-template@26.0.1
  - @commercetools-frontend/assets@26.0.1
  - @commercetools-frontend/babel-preset-mc-app@26.0.1
  - @commercetools-frontend/constants@26.0.1

## 26.0.0

### Patch Changes

- [#3933](https://github.com/commercetools/merchant-center-application-kit/pull/3933) [`b63d291`](https://github.com/commercetools/merchant-center-application-kit/commit/b63d291b390fa69bd37c65edaf0775a1bba43840) Thanks [@ByronDWall](https://github.com/ByronDWall)! - fix(security): update webpack to version 5.105.1

- Updated dependencies [[`f4f5a73`](https://github.com/commercetools/merchant-center-application-kit/commit/f4f5a73c19af93aa4e2db48f09e422eda53bb35e), [`b63d291`](https://github.com/commercetools/merchant-center-application-kit/commit/b63d291b390fa69bd37c65edaf0775a1bba43840), [`6c91a27`](https://github.com/commercetools/merchant-center-application-kit/commit/6c91a27d2b59e1d329e21cfb1d4c18f6cd205186)]:
  - @commercetools-frontend/application-components@26.0.0
  - @commercetools-frontend/mc-html-template@26.0.0
  - @commercetools-frontend/babel-preset-mc-app@26.0.0
  - @commercetools-frontend/application-config@26.0.0
  - @commercetools-frontend/assets@26.0.0
  - @commercetools-frontend/constants@26.0.0
  - @commercetools-frontend/mc-dev-authentication@26.0.0

## 25.2.0

### Minor Changes

- [#3913](https://github.com/commercetools/merchant-center-application-kit/pull/3913) [`1f3a346`](https://github.com/commercetools/merchant-center-application-kit/commit/1f3a3460753396a83d7990a47d8523d4bc767cf3) Thanks [@ragafus](https://github.com/ragafus)! - Make babel-plugin-react-compiler plugin opt-in via ENABLE_BABEL_REACT_COMPILER env variable

### Patch Changes

- [#3923](https://github.com/commercetools/merchant-center-application-kit/pull/3923) [`3b47e62`](https://github.com/commercetools/merchant-center-application-kit/commit/3b47e62fc0d7f63ac9fbf05fba907e4ac5705f41) Thanks [@tylermorrisford](https://github.com/tylermorrisford)! - Adds overrides for two transient dependencies.

- [#3927](https://github.com/commercetools/merchant-center-application-kit/pull/3927) [`246ba28`](https://github.com/commercetools/merchant-center-application-kit/commit/246ba28620cea5b3ce14567e7ec721cc87401fb0) Thanks [@misama-ct](https://github.com/misama-ct)! - Fix SNYK-JS-INFLIGHT-6095116 vulnerability by removing dependencies on the deprecated `inflight` package.

- [#3922](https://github.com/commercetools/merchant-center-application-kit/pull/3922) [`4d19484`](https://github.com/commercetools/merchant-center-application-kit/commit/4d19484452f0955c84ecd4d13f1949bdfbdeadbf) Thanks [@tylermorrisford](https://github.com/tylermorrisford)! - Adds override for transient dependency security issue.

- [#3924](https://github.com/commercetools/merchant-center-application-kit/pull/3924) [`a19546c`](https://github.com/commercetools/merchant-center-application-kit/commit/a19546c7d145da501b8e6d922664c2adaafad524) Thanks [@tylermorrisford](https://github.com/tylermorrisford)! - Adds override for tar package version.

- Updated dependencies [[`3b47e62`](https://github.com/commercetools/merchant-center-application-kit/commit/3b47e62fc0d7f63ac9fbf05fba907e4ac5705f41), [`246ba28`](https://github.com/commercetools/merchant-center-application-kit/commit/246ba28620cea5b3ce14567e7ec721cc87401fb0), [`4d19484`](https://github.com/commercetools/merchant-center-application-kit/commit/4d19484452f0955c84ecd4d13f1949bdfbdeadbf), [`08c578c`](https://github.com/commercetools/merchant-center-application-kit/commit/08c578c9e956392f5c4e1c0c3c6a7f6fee1806c0), [`a19546c`](https://github.com/commercetools/merchant-center-application-kit/commit/a19546c7d145da501b8e6d922664c2adaafad524), [`d817733`](https://github.com/commercetools/merchant-center-application-kit/commit/d8177335fb7d007e7bd798d9752becfb1cf3c055)]:
  - @commercetools-frontend/application-components@25.2.0
  - @commercetools-frontend/application-config@25.2.0
  - @commercetools-frontend/assets@25.2.0
  - @commercetools-frontend/babel-preset-mc-app@25.2.0
  - @commercetools-frontend/constants@25.2.0
  - @commercetools-frontend/mc-dev-authentication@25.2.0
  - @commercetools-frontend/mc-html-template@25.2.0

## 25.1.0

### Patch Changes

- Updated dependencies [[`086d7e3`](https://github.com/commercetools/merchant-center-application-kit/commit/086d7e3ef99d692b342950f557bf9e7e72392f4f)]:
  - @commercetools-frontend/constants@25.1.0
  - @commercetools-frontend/application-components@25.1.0
  - @commercetools-frontend/application-config@25.1.0
  - @commercetools-frontend/mc-html-template@25.1.0
  - @commercetools-frontend/mc-dev-authentication@25.1.0
  - @commercetools-frontend/assets@25.1.0
  - @commercetools-frontend/babel-preset-mc-app@25.1.0

## 25.0.0

### Patch Changes

- Updated dependencies [[`95dba14`](https://github.com/commercetools/merchant-center-application-kit/commit/95dba1403532fd8b871afab2d5bce13cf0707731)]:
  - @commercetools-frontend/application-components@25.0.0
  - @commercetools-frontend/constants@25.0.0
  - @commercetools-frontend/application-config@25.0.0
  - @commercetools-frontend/mc-html-template@25.0.0
  - @commercetools-frontend/mc-dev-authentication@25.0.0
  - @commercetools-frontend/assets@25.0.0
  - @commercetools-frontend/babel-preset-mc-app@25.0.0

## 24.13.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-components@24.13.0
  - @commercetools-frontend/application-config@24.13.0
  - @commercetools-frontend/assets@24.13.0
  - @commercetools-frontend/babel-preset-mc-app@24.13.0
  - @commercetools-frontend/constants@24.13.0
  - @commercetools-frontend/mc-dev-authentication@24.13.0
  - @commercetools-frontend/mc-html-template@24.13.0

## 24.12.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-components@24.12.0
  - @commercetools-frontend/application-config@24.12.0
  - @commercetools-frontend/assets@24.12.0
  - @commercetools-frontend/babel-preset-mc-app@24.12.0
  - @commercetools-frontend/constants@24.12.0
  - @commercetools-frontend/mc-dev-authentication@24.12.0
  - @commercetools-frontend/mc-html-template@24.12.0

## 24.11.0

### Patch Changes

- Updated dependencies [[`9ca3b44`](https://github.com/commercetools/merchant-center-application-kit/commit/9ca3b44b82de969318fa5cf6d520bf08795047dd)]:
  - @commercetools-frontend/constants@24.11.0
  - @commercetools-frontend/application-components@24.11.0
  - @commercetools-frontend/application-config@24.11.0
  - @commercetools-frontend/mc-html-template@24.11.0
  - @commercetools-frontend/mc-dev-authentication@24.11.0
  - @commercetools-frontend/assets@24.11.0
  - @commercetools-frontend/babel-preset-mc-app@24.11.0

## 24.10.0

### Minor Changes

- [#3869](https://github.com/commercetools/merchant-center-application-kit/pull/3869) [`8425492`](https://github.com/commercetools/merchant-center-application-kit/commit/8425492eb84ee76b48d81616cfbcf144741aaa50) Thanks [@emmenko](https://github.com/emmenko)! - The CLI `mc-scripts login` command now performs the authentication via Identity. The opt-in flag `ENABLE_EXPERIMENTAL_IDENTITY_AUTH_FLOW` is not needed anymore.

  Additionally, the `login` command accepts the following new CLI options to allow it to be executed from any directory.
  Previously, the command required to be executed within a project workspace with a Merchant Center Customization configuration file.

  - `--mc-api-url <url>`: The URL of the Merchant Center API. If not provided, the command will try to read it from the environment variable `MC_API_URL` or the Merchant Center Customization configuration file. In this case, the command needs to be executed from the folder where the Merchant Center Customization configuration file is located.
  - `--project-key <key>`: The project key to issue an API access token for. If not provided, the command will try to read it from the environment variable `CTP_PROJECT_KEY` or the Merchant Center Customization configuration file. In this case, the command needs to be executed from the folder where the Merchant Center Customization configuration file is located.
  - `--oauth-scope <scope...>`: The OAuth Scope to request when generating an API access token. Multiple flags are allowed. If not provided, the command will try to read it from the environment variable `CTP_OAUTH_SCOPES` (comma-separated list) or the Merchant Center Customization configuration file. In this case, the command needs to be executed from the folder where the Merchant Center Customization configuration file is located.

  Example usage:

  ```
  npx mc-scripts login
  npx mc-scripts login --mc-api-url=https://mc-api.europe-west1.gcp.commercetools.com
  npx mc-scripts login --mc-api-url=https://mc-api.europe-west1.gcp.commercetools.com --project-key=my-project --oauth-scope=view_products
  ```

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-components@24.10.0
  - @commercetools-frontend/application-config@24.10.0
  - @commercetools-frontend/assets@24.10.0
  - @commercetools-frontend/babel-preset-mc-app@24.10.0
  - @commercetools-frontend/constants@24.10.0
  - @commercetools-frontend/mc-dev-authentication@24.10.0
  - @commercetools-frontend/mc-html-template@24.10.0

## 24.9.0

### Patch Changes

- Updated dependencies [[`3c2049b`](https://github.com/commercetools/merchant-center-application-kit/commit/3c2049b83639d16a59e23fb91c03e9ae43c5a5d1)]:
  - @commercetools-frontend/application-config@24.9.0
  - @commercetools-frontend/constants@24.9.0
  - @commercetools-frontend/application-components@24.9.0
  - @commercetools-frontend/mc-dev-authentication@24.9.0
  - @commercetools-frontend/mc-html-template@24.9.0
  - @commercetools-frontend/assets@24.9.0
  - @commercetools-frontend/babel-preset-mc-app@24.9.0

## 24.8.1

### Patch Changes

- Updated dependencies [[`72e4c80`](https://github.com/commercetools/merchant-center-application-kit/commit/72e4c80f996b5a9958607455a5059dd88a3ee699), [`bc7aafe`](https://github.com/commercetools/merchant-center-application-kit/commit/bc7aafe0215a6bcf18042eb0c6700271a2391eed)]:
  - @commercetools-frontend/application-components@24.8.1
  - @commercetools-frontend/application-config@24.8.1
  - @commercetools-frontend/mc-dev-authentication@24.8.1
  - @commercetools-frontend/mc-html-template@24.8.1
  - @commercetools-frontend/assets@24.8.1
  - @commercetools-frontend/babel-preset-mc-app@24.8.1
  - @commercetools-frontend/constants@24.8.1

## 24.8.0

### Minor Changes

- [#3851](https://github.com/commercetools/merchant-center-application-kit/pull/3851) [`ac4943c`](https://github.com/commercetools/merchant-center-application-kit/commit/ac4943cc0c5fb3c690f9d8a939a80c94391cd87c) Thanks [@ByronDWall](https://github.com/ByronDWall)! - Update UI Kit versions to `^20.2.3`. Update MSW to `1.3.5`.

### Patch Changes

- [#3848](https://github.com/commercetools/merchant-center-application-kit/pull/3848) [`4e2364d`](https://github.com/commercetools/merchant-center-application-kit/commit/4e2364d85ce294a799d83f47c67c8eb40b8aa234) Thanks [@emmenko](https://github.com/emmenko)! - Do not start login cli server if address is already in use

- [#3639](https://github.com/commercetools/merchant-center-application-kit/pull/3639) [`f2d1596`](https://github.com/commercetools/merchant-center-application-kit/commit/f2d1596c3b8d88105b543e8c2a7c76062549f74a) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies to latest minor versions, see https://github.com/commercetools/merchant-center-application-kit/pull/3639 for details

- Updated dependencies [[`ac4943c`](https://github.com/commercetools/merchant-center-application-kit/commit/ac4943cc0c5fb3c690f9d8a939a80c94391cd87c), [`f2d1596`](https://github.com/commercetools/merchant-center-application-kit/commit/f2d1596c3b8d88105b543e8c2a7c76062549f74a)]:
  - @commercetools-frontend/application-components@24.8.0
  - @commercetools-frontend/application-config@24.8.0
  - @commercetools-frontend/mc-html-template@24.8.0
  - @commercetools-frontend/mc-dev-authentication@24.8.0
  - @commercetools-frontend/assets@24.8.0
  - @commercetools-frontend/babel-preset-mc-app@24.8.0
  - @commercetools-frontend/constants@24.8.0

## 24.7.2

### Patch Changes

- Updated dependencies [[`d81f5d5`](https://github.com/commercetools/merchant-center-application-kit/commit/d81f5d5bf0fd51f9454571066b556fdfa7e31145)]:
  - @commercetools-frontend/mc-dev-authentication@24.7.2
  - @commercetools-frontend/application-components@24.7.2
  - @commercetools-frontend/application-config@24.7.2
  - @commercetools-frontend/assets@24.7.2
  - @commercetools-frontend/babel-preset-mc-app@24.7.2
  - @commercetools-frontend/constants@24.7.2
  - @commercetools-frontend/mc-html-template@24.7.2

## 24.7.1

### Patch Changes

- Updated dependencies [[`bc07e1c`](https://github.com/commercetools/merchant-center-application-kit/commit/bc07e1cd4eb389251f12f3d77a8030fac02dd96a)]:
  - @commercetools-frontend/application-config@24.7.1
  - @commercetools-frontend/application-components@24.7.1
  - @commercetools-frontend/mc-dev-authentication@24.7.1
  - @commercetools-frontend/mc-html-template@24.7.1
  - @commercetools-frontend/assets@24.7.1
  - @commercetools-frontend/babel-preset-mc-app@24.7.1
  - @commercetools-frontend/constants@24.7.1

## 24.7.0

### Minor Changes

- [#3837](https://github.com/commercetools/merchant-center-application-kit/pull/3837) [`a9068f6`](https://github.com/commercetools/merchant-center-application-kit/commit/a9068f69d8feae5226bc10697a5c9c544c1e35ba) Thanks [@CarlosCortizasCT](https://github.com/CarlosCortizasCT)! - Allow the `login` command to read the optional `projectKey` from an env variable (`CTP_PROJECT_KEY`).

  This is an internal experimental feature that might be removed in the future without notice.

### Patch Changes

- [#3840](https://github.com/commercetools/merchant-center-application-kit/pull/3840) [`3250152`](https://github.com/commercetools/merchant-center-application-kit/commit/3250152cb59557f45973cfc4b04f806550e7e8d5) Thanks [@CarlosCortizasCT](https://github.com/CarlosCortizasCT)! - Extend the `login` command to add an extra oauth scope when generating a token bound to a project.

  This is an internal experimental feature that might be removed in the future without notice.

- [#3838](https://github.com/commercetools/merchant-center-application-kit/pull/3838) [`48beb10`](https://github.com/commercetools/merchant-center-application-kit/commit/48beb10a050ad667a1b72d00919bcd089e0a9b28) Thanks [@emmenko](https://github.com/emmenko)! - Minor improvements to login command

- Updated dependencies []:
  - @commercetools-frontend/application-components@24.7.0
  - @commercetools-frontend/application-config@24.7.0
  - @commercetools-frontend/assets@24.7.0
  - @commercetools-frontend/babel-preset-mc-app@24.7.0
  - @commercetools-frontend/constants@24.7.0
  - @commercetools-frontend/mc-dev-authentication@24.7.0
  - @commercetools-frontend/mc-html-template@24.7.0

## 24.6.0

### Minor Changes

- [#3835](https://github.com/commercetools/merchant-center-application-kit/pull/3835) [`8b1d8fc`](https://github.com/commercetools/merchant-center-application-kit/commit/8b1d8fcc95c1b6e5503ab4fafbfd80c06645e50a) Thanks [@CarlosCortizasCT](https://github.com/CarlosCortizasCT)! - Allow the `login` command to read the `mcApiUrl` from an env variable (`MC_API_URL`).

  This is an internal experimental feature that might be removed in the future without notice.

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-components@24.6.0
  - @commercetools-frontend/application-config@24.6.0
  - @commercetools-frontend/assets@24.6.0
  - @commercetools-frontend/babel-preset-mc-app@24.6.0
  - @commercetools-frontend/constants@24.6.0
  - @commercetools-frontend/mc-dev-authentication@24.6.0
  - @commercetools-frontend/mc-html-template@24.6.0

## 24.5.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-components@24.5.0
  - @commercetools-frontend/application-config@24.5.0
  - @commercetools-frontend/assets@24.5.0
  - @commercetools-frontend/babel-preset-mc-app@24.5.0
  - @commercetools-frontend/constants@24.5.0
  - @commercetools-frontend/mc-dev-authentication@24.5.0
  - @commercetools-frontend/mc-html-template@24.5.0

## 24.4.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-components@24.4.0
  - @commercetools-frontend/application-config@24.4.0
  - @commercetools-frontend/assets@24.4.0
  - @commercetools-frontend/babel-preset-mc-app@24.4.0
  - @commercetools-frontend/constants@24.4.0
  - @commercetools-frontend/mc-dev-authentication@24.4.0
  - @commercetools-frontend/mc-html-template@24.4.0

## 24.3.0

### Patch Changes

- Updated dependencies [[`81978c4`](https://github.com/commercetools/merchant-center-application-kit/commit/81978c43382bfa016166f0b53559aff0edc17b86), [`81e9331`](https://github.com/commercetools/merchant-center-application-kit/commit/81e93311e89d898d881ceb82726d850faae931e9), [`77f85fc`](https://github.com/commercetools/merchant-center-application-kit/commit/77f85fced3ef6f7c95d505fa84f98d3f10a41b0e)]:
  - @commercetools-frontend/application-components@24.3.0
  - @commercetools-frontend/constants@24.3.0
  - @commercetools-frontend/application-config@24.3.0
  - @commercetools-frontend/mc-html-template@24.3.0
  - @commercetools-frontend/mc-dev-authentication@24.3.0
  - @commercetools-frontend/assets@24.3.0
  - @commercetools-frontend/babel-preset-mc-app@24.3.0

## 24.2.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-components@24.2.1
  - @commercetools-frontend/application-config@24.2.1
  - @commercetools-frontend/assets@24.2.1
  - @commercetools-frontend/babel-preset-mc-app@24.2.1
  - @commercetools-frontend/constants@24.2.1
  - @commercetools-frontend/mc-dev-authentication@24.2.1
  - @commercetools-frontend/mc-html-template@24.2.1

## 24.2.0

### Patch Changes

- Updated dependencies [[`8e81d6c`](https://github.com/commercetools/merchant-center-application-kit/commit/8e81d6cf007dafb9538f4264203d44b1814837dd), [`dabb5fe`](https://github.com/commercetools/merchant-center-application-kit/commit/dabb5febfb445425d146d646a59c83a360294362)]:
  - @commercetools-frontend/application-components@24.2.0
  - @commercetools-frontend/application-config@24.2.0
  - @commercetools-frontend/assets@24.2.0
  - @commercetools-frontend/babel-preset-mc-app@24.2.0
  - @commercetools-frontend/constants@24.2.0
  - @commercetools-frontend/mc-dev-authentication@24.2.0
  - @commercetools-frontend/mc-html-template@24.2.0

## 24.1.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-components@24.1.0
  - @commercetools-frontend/application-config@24.1.0
  - @commercetools-frontend/assets@24.1.0
  - @commercetools-frontend/babel-preset-mc-app@24.1.0
  - @commercetools-frontend/constants@24.1.0
  - @commercetools-frontend/mc-dev-authentication@24.1.0
  - @commercetools-frontend/mc-html-template@24.1.0

## 24.0.0

### Major Changes

- [#3687](https://github.com/commercetools/merchant-center-application-kit/pull/3687) [`552de5e`](https://github.com/commercetools/merchant-center-application-kit/commit/552de5e6d40bd9d7f1b5d51ea4892ad1a2a448ae) Thanks [@kark](https://github.com/kark)! - Upgrade UI Kit to React 19.

  From this version onwards, this is the minimum version an application using this library should be depending on.

### Patch Changes

- Updated dependencies [[`552de5e`](https://github.com/commercetools/merchant-center-application-kit/commit/552de5e6d40bd9d7f1b5d51ea4892ad1a2a448ae)]:
  - @commercetools-frontend/application-components@24.0.0
  - @commercetools-frontend/application-config@24.0.0
  - @commercetools-frontend/assets@24.0.0
  - @commercetools-frontend/babel-preset-mc-app@24.0.0
  - @commercetools-frontend/constants@24.0.0
  - @commercetools-frontend/mc-dev-authentication@24.0.0
  - @commercetools-frontend/mc-html-template@24.0.0

## 23.4.0

### Minor Changes

- [#3772](https://github.com/commercetools/merchant-center-application-kit/pull/3772) [`e5401d8`](https://github.com/commercetools/merchant-center-application-kit/commit/e5401d82ce6d20828dbd99f1156b54538d4ab86f) Thanks [@emmenko](https://github.com/emmenko)! - Updates to the starter templates: migrate test data packages `@commercetools-test-data/*` to new standalone package `@commercetools/composable-commerce-test-data`.

  The packages `@commercetools-test-data/*` are considered deprecated and won't be published anymore.
  We now have a single package `@commercetools/composable-commerce-test-data` that contains all the test data models.

  The package is configured to be consumed using named entry points to be compatible with the previous individual packages and to help keeping the bundle size for consumers to a minimum.

  For example:

  ```ts
  // Before
  import { ChannelGraphql } from '@commercetools-test-data/channel';

  // After
  import { ChannelGraphql } from '@commercetools/composable-commerce-test-data/channel';
  ```

  To facilitate the migration, we provide a codemod script [transform-imports.mjs](https://github.com/commercetools/test-data/blob/main/scripts/transform-imports.mjs) to be executed in your repository that you need to migrate.

  You can use the following command:

  ```
  curl -sSL https://raw.githubusercontent.com/commercetools/test-data/main/scripts/transform-imports.mjs | node -
  ```

  Alternatively, copy the script content and create a new script file in your repository. Then execute the script with `node`.
  See JSDoc inside the script for more information.

### Patch Changes

- [#3770](https://github.com/commercetools/merchant-center-application-kit/pull/3770) [`c5ef4aa`](https://github.com/commercetools/merchant-center-application-kit/commit/c5ef4aa09143e45b5499afcd1a1863e18ace5619) Thanks [@tylermorrisford](https://github.com/tylermorrisford)! - Adds experimental png optimization option.

- Updated dependencies [[`96c7db1`](https://github.com/commercetools/merchant-center-application-kit/commit/96c7db1c8bf57adc1042efc7aacc696dfb102d0d)]:
  - @commercetools-frontend/constants@23.4.0
  - @commercetools-frontend/application-components@23.4.0
  - @commercetools-frontend/application-config@23.4.0
  - @commercetools-frontend/mc-html-template@23.4.0
  - @commercetools-frontend/mc-dev-authentication@23.4.0
  - @commercetools-frontend/assets@23.4.0
  - @commercetools-frontend/babel-preset-mc-app@23.4.0

## 23.3.0

### Patch Changes

- Updated dependencies [[`6aedb11`](https://github.com/commercetools/merchant-center-application-kit/commit/6aedb11f59232070c5709a0d126895c7a32bb847)]:
  - @commercetools-frontend/application-components@23.3.0
  - @commercetools-frontend/application-config@23.3.0
  - @commercetools-frontend/assets@23.3.0
  - @commercetools-frontend/babel-preset-mc-app@23.3.0
  - @commercetools-frontend/constants@23.3.0
  - @commercetools-frontend/mc-dev-authentication@23.3.0
  - @commercetools-frontend/mc-html-template@23.3.0

## 23.2.3

### Patch Changes

- [#3754](https://github.com/commercetools/merchant-center-application-kit/pull/3754) [`9888b5e`](https://github.com/commercetools/merchant-center-application-kit/commit/9888b5e485fad03416cd346261baa4bb19fa4a39) Thanks [@emmenko](https://github.com/emmenko)! - Use `moduleResolution: bundler` to be compatible with ESM packages.

- [#3751](https://github.com/commercetools/merchant-center-application-kit/pull/3751) [`6e1fb48`](https://github.com/commercetools/merchant-center-application-kit/commit/6e1fb48d22eb84463cc0698b76b4ec7a9e1a59a8) Thanks [@emmenko](https://github.com/emmenko)! - Add option `-e` as short flag for `--env`.

  Note that when using the global option `--env` (one or multiple times) before a command, you need to declare it as following:

  - Separating the global options from the command with `--`, otherwise the command is considered an option of `--env`:

  ```
  mc-scripts --env .env.local -- start
  ```

  - Using the `=` separator for each `--env` option:

  ```
  mc-scripts --env=.env.local --env=.env.defaults start
  ```

- [#3753](https://github.com/commercetools/merchant-center-application-kit/pull/3753) [`122126a`](https://github.com/commercetools/merchant-center-application-kit/commit/122126a294187519027961e02631afe9e736e81a) Thanks [@emmenko](https://github.com/emmenko)! - Support experimental auth flow with identity for `login` command.

- Updated dependencies []:
  - @commercetools-frontend/application-components@23.2.3
  - @commercetools-frontend/application-config@23.2.3
  - @commercetools-frontend/assets@23.2.3
  - @commercetools-frontend/babel-preset-mc-app@23.2.3
  - @commercetools-frontend/constants@23.2.3
  - @commercetools-frontend/mc-dev-authentication@23.2.3
  - @commercetools-frontend/mc-html-template@23.2.3

## 23.2.2

### Patch Changes

- [#3749](https://github.com/commercetools/merchant-center-application-kit/pull/3749) [`e9cd323`](https://github.com/commercetools/merchant-center-application-kit/commit/e9cd3235c235304809bf3cfe336c3e3e3ab85468) Thanks [@emmenko](https://github.com/emmenko)! - Fix parsing of CLI arguments

- Updated dependencies []:
  - @commercetools-frontend/application-components@23.2.2
  - @commercetools-frontend/application-config@23.2.2
  - @commercetools-frontend/assets@23.2.2
  - @commercetools-frontend/babel-preset-mc-app@23.2.2
  - @commercetools-frontend/constants@23.2.2
  - @commercetools-frontend/mc-dev-authentication@23.2.2
  - @commercetools-frontend/mc-html-template@23.2.2

## 23.2.1

### Patch Changes

- [#3746](https://github.com/commercetools/merchant-center-application-kit/pull/3746) [`7bd5904`](https://github.com/commercetools/merchant-center-application-kit/commit/7bd5904b8b23e8cdf7fa5f864c2ef563893fd7d1) Thanks [@CarlosCortizasCT](https://github.com/CarlosCortizasCT)! - Updated the [vite-plugin-react-swc](vite-plugin-react-swc) `vite` plugin (we use it to run applications locally) configuration to use the `@emotion/react` `jsx` import instead of the `react` [default one](https://github.com/vitejs/vite-plugin-react-swc?tab=readme-ov-file#jsximportsource) as we use `emotion` is some of our consumer applications.

- [#3739](https://github.com/commercetools/merchant-center-application-kit/pull/3739) [`9dba306`](https://github.com/commercetools/merchant-center-application-kit/commit/9dba306fd920a53a027e1a4ded112c1a09eaefc3) Thanks [@emmenko](https://github.com/emmenko)! - Migrate CLI program to `commander`.

- Updated dependencies []:
  - @commercetools-frontend/application-components@23.2.1
  - @commercetools-frontend/application-config@23.2.1
  - @commercetools-frontend/assets@23.2.1
  - @commercetools-frontend/babel-preset-mc-app@23.2.1
  - @commercetools-frontend/constants@23.2.1
  - @commercetools-frontend/mc-dev-authentication@23.2.1
  - @commercetools-frontend/mc-html-template@23.2.1

## 23.2.0

### Patch Changes

- [#3734](https://github.com/commercetools/merchant-center-application-kit/pull/3734) [`e3c226a`](https://github.com/commercetools/merchant-center-application-kit/commit/e3c226ad1e0fb42c4f0e4df4ab5df5b06073f8f7) Thanks [@emmenko](https://github.com/emmenko)! - Adjust auth routes for local dev

- [#3741](https://github.com/commercetools/merchant-center-application-kit/pull/3741) [`20362f8`](https://github.com/commercetools/merchant-center-application-kit/commit/20362f877dc616da9ce0dd84dda55ef0e4995673) Thanks [@CarlosCortizasCT](https://github.com/CarlosCortizasCT)! - `Vite` configuration has been updated to automatically open a browser with the application when running it locally to match the behaviour we currently have when using `webpack`.

- Updated dependencies [[`55bf796`](https://github.com/commercetools/merchant-center-application-kit/commit/55bf7965c817f43f3536cb87724d5600fda3fccf), [`e3c226a`](https://github.com/commercetools/merchant-center-application-kit/commit/e3c226ad1e0fb42c4f0e4df4ab5df5b06073f8f7)]:
  - @commercetools-frontend/application-config@23.2.0
  - @commercetools-frontend/mc-dev-authentication@23.2.0
  - @commercetools-frontend/application-components@23.2.0
  - @commercetools-frontend/mc-html-template@23.2.0
  - @commercetools-frontend/assets@23.2.0
  - @commercetools-frontend/babel-preset-mc-app@23.2.0
  - @commercetools-frontend/constants@23.2.0

## 23.1.0

### Patch Changes

- Updated dependencies [[`b05672c`](https://github.com/commercetools/merchant-center-application-kit/commit/b05672c4990768d70a94b315ac27d27d80ef2844)]:
  - @commercetools-frontend/application-components@23.1.0
  - @commercetools-frontend/application-config@23.1.0
  - @commercetools-frontend/assets@23.1.0
  - @commercetools-frontend/babel-preset-mc-app@23.1.0
  - @commercetools-frontend/constants@23.1.0
  - @commercetools-frontend/mc-dev-authentication@23.1.0
  - @commercetools-frontend/mc-html-template@23.1.0

## 23.0.0

### Major Changes

- [#3530](https://github.com/commercetools/merchant-center-application-kit/pull/3530) [`18ace8a`](https://github.com/commercetools/merchant-center-application-kit/commit/18ace8a93b90efe4c47ac18c6cc9b424372f6d65) Thanks [@emmenko](https://github.com/emmenko)! - Drop support for Node.js `v16`, which reached EOL. The minimal required version is `v18` but we recommend to use `v20` or `v22` if possible, as `v18` will also reach EOL mid of 2025.

- [#3530](https://github.com/commercetools/merchant-center-application-kit/pull/3530) [`18ace8a`](https://github.com/commercetools/merchant-center-application-kit/commit/18ace8a93b90efe4c47ac18c6cc9b424372f6d65) Thanks [@emmenko](https://github.com/emmenko)! - Migrate to Vite `v6`. If you have Vite enabled via `ENABLE_EXPERIMENTAL_VITE_BUNDLER` and you are using `vite` as a dependency, make sure you upgrade to `v6` (see [Migration from v4](https://v5.vite.dev/guide/migration.html) and [Migration from v5](https://vite.dev/guide/migration.html)).

### Patch Changes

- Updated dependencies [[`18ace8a`](https://github.com/commercetools/merchant-center-application-kit/commit/18ace8a93b90efe4c47ac18c6cc9b424372f6d65), [`18ace8a`](https://github.com/commercetools/merchant-center-application-kit/commit/18ace8a93b90efe4c47ac18c6cc9b424372f6d65)]:
  - @commercetools-frontend/mc-dev-authentication@23.0.0
  - @commercetools-frontend/babel-preset-mc-app@23.0.0
  - @commercetools-frontend/application-config@23.0.0
  - @commercetools-frontend/mc-html-template@23.0.0
  - @commercetools-frontend/application-components@23.0.0
  - @commercetools-frontend/assets@23.0.0
  - @commercetools-frontend/constants@23.0.0

## 22.42.1

### Patch Changes

- Updated dependencies [[`adc828f`](https://github.com/commercetools/merchant-center-application-kit/commit/adc828f6459387590de415f00fd43b053d8d9e94)]:
  - @commercetools-frontend/application-components@22.42.1
  - @commercetools-frontend/application-config@22.42.1
  - @commercetools-frontend/assets@22.42.1
  - @commercetools-frontend/babel-preset-mc-app@22.42.1
  - @commercetools-frontend/constants@22.42.1
  - @commercetools-frontend/mc-dev-authentication@22.42.1
  - @commercetools-frontend/mc-html-template@22.42.1

## 22.42.0

### Minor Changes

- [#3722](https://github.com/commercetools/merchant-center-application-kit/pull/3722) [`f4607a3`](https://github.com/commercetools/merchant-center-application-kit/commit/f4607a38465855904d59f4ef5c03796b78c3a669) Thanks [@emmenko](https://github.com/emmenko)! - Packages are built using the `bundler` option for TypeScript's `moduleResolution`.
  This is the recommended option for libraries to have more optimized bundles and have better compatibility.

  This also helps solving a compatibility issue with Emotion's version `11.14.0`.

### Patch Changes

- Updated dependencies [[`f4607a3`](https://github.com/commercetools/merchant-center-application-kit/commit/f4607a38465855904d59f4ef5c03796b78c3a669)]:
  - @commercetools-frontend/application-components@22.42.0
  - @commercetools-frontend/babel-preset-mc-app@22.42.0
  - @commercetools-frontend/application-config@22.42.0
  - @commercetools-frontend/mc-dev-authentication@22.42.0
  - @commercetools-frontend/mc-html-template@22.42.0
  - @commercetools-frontend/assets@22.42.0
  - @commercetools-frontend/constants@22.42.0

## 22.41.0

### Patch Changes

- Updated dependencies [[`fa5488a`](https://github.com/commercetools/merchant-center-application-kit/commit/fa5488ab8f187c85690db122858a3f55e8f355ba)]:
  - @commercetools-frontend/application-components@22.41.0
  - @commercetools-frontend/application-config@22.41.0
  - @commercetools-frontend/assets@22.41.0
  - @commercetools-frontend/babel-preset-mc-app@22.41.0
  - @commercetools-frontend/constants@22.41.0
  - @commercetools-frontend/mc-dev-authentication@22.41.0
  - @commercetools-frontend/mc-html-template@22.41.0

## 22.40.0

### Patch Changes

- Updated dependencies [[`14e7ba3`](https://github.com/commercetools/merchant-center-application-kit/commit/14e7ba3cf3ddd088e4caea54b4a7fb015bd01f24)]:
  - @commercetools-frontend/application-components@22.40.0
  - @commercetools-frontend/application-config@22.40.0
  - @commercetools-frontend/assets@22.40.0
  - @commercetools-frontend/babel-preset-mc-app@22.40.0
  - @commercetools-frontend/constants@22.40.0
  - @commercetools-frontend/mc-dev-authentication@22.40.0
  - @commercetools-frontend/mc-html-template@22.40.0

## 22.39.1

### Patch Changes

- [#3707](https://github.com/commercetools/merchant-center-application-kit/pull/3707) [`09a4e2a`](https://github.com/commercetools/merchant-center-application-kit/commit/09a4e2a461dbe08c042394d4ca006b188d889f2d) Thanks [@emmenko](https://github.com/emmenko)! - Make `babel-plugin-formatjs` opt-in via environment variable `ENABLE_BABEL_PLUGIN_FORMATJS`.

- Updated dependencies [[`09a4e2a`](https://github.com/commercetools/merchant-center-application-kit/commit/09a4e2a461dbe08c042394d4ca006b188d889f2d)]:
  - @commercetools-frontend/babel-preset-mc-app@22.39.1
  - @commercetools-frontend/application-components@22.39.1
  - @commercetools-frontend/application-config@22.39.1
  - @commercetools-frontend/assets@22.39.1
  - @commercetools-frontend/constants@22.39.1
  - @commercetools-frontend/mc-dev-authentication@22.39.1
  - @commercetools-frontend/mc-html-template@22.39.1

## 22.39.0

### Minor Changes

- [#3689](https://github.com/commercetools/merchant-center-application-kit/pull/3689) [`f6827aa`](https://github.com/commercetools/merchant-center-application-kit/commit/f6827aa49d6849ece358f17f1b0525fe78c4cbcf) Thanks [@mustafaasif2](https://github.com/mustafaasif2)! - Update the `mc-scripts config:sync` command to synchronize submenu item order from the configuration file to the database.

- [#3705](https://github.com/commercetools/merchant-center-application-kit/pull/3705) [`8678e5e`](https://github.com/commercetools/merchant-center-application-kit/commit/8678e5e340d59e6b2983a5248720467e1669a36f) Thanks [@valoriecarli](https://github.com/valoriecarli)! - Update build-vite script to output build files directly under the public folder

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-components@22.39.0
  - @commercetools-frontend/application-config@22.39.0
  - @commercetools-frontend/assets@22.39.0
  - @commercetools-frontend/babel-preset-mc-app@22.39.0
  - @commercetools-frontend/constants@22.39.0
  - @commercetools-frontend/mc-dev-authentication@22.39.0
  - @commercetools-frontend/mc-html-template@22.39.0

## 22.38.3

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-components@22.38.3
  - @commercetools-frontend/application-config@22.38.3
  - @commercetools-frontend/assets@22.38.3
  - @commercetools-frontend/babel-preset-mc-app@22.38.3
  - @commercetools-frontend/constants@22.38.3
  - @commercetools-frontend/mc-dev-authentication@22.38.3
  - @commercetools-frontend/mc-html-template@22.38.3

## 22.38.2

### Patch Changes

- [#3696](https://github.com/commercetools/merchant-center-application-kit/pull/3696) [`f158094`](https://github.com/commercetools/merchant-center-application-kit/commit/f15809419de1cc278484ab07b542eacd99dbf499) Thanks [@emmenko](https://github.com/emmenko)! - Ensure security headers are set for Vite dev server

- Updated dependencies [[`f158094`](https://github.com/commercetools/merchant-center-application-kit/commit/f15809419de1cc278484ab07b542eacd99dbf499), [`f158094`](https://github.com/commercetools/merchant-center-application-kit/commit/f15809419de1cc278484ab07b542eacd99dbf499)]:
  - @commercetools-frontend/mc-html-template@22.38.2
  - @commercetools-frontend/constants@22.38.2
  - @commercetools-frontend/application-components@22.38.2
  - @commercetools-frontend/application-config@22.38.2
  - @commercetools-frontend/mc-dev-authentication@22.38.2
  - @commercetools-frontend/assets@22.38.2
  - @commercetools-frontend/babel-preset-mc-app@22.38.2

## 22.38.1

### Patch Changes

- Updated dependencies [[`198f30c`](https://github.com/commercetools/merchant-center-application-kit/commit/198f30c30a7c293d08e512070bf1450971100f12)]:
  - @commercetools-frontend/application-components@22.38.1
  - @commercetools-frontend/application-config@22.38.1
  - @commercetools-frontend/assets@22.38.1
  - @commercetools-frontend/babel-preset-mc-app@22.38.1
  - @commercetools-frontend/constants@22.38.1
  - @commercetools-frontend/mc-dev-authentication@22.38.1
  - @commercetools-frontend/mc-html-template@22.38.1

## 22.38.0

### Minor Changes

- [#3672](https://github.com/commercetools/merchant-center-application-kit/pull/3672) [`5c33a40`](https://github.com/commercetools/merchant-center-application-kit/commit/5c33a40910d1f46d3d28080f666150fe1d002757) Thanks [@ragafus](https://github.com/ragafus)! - Add `babel-plugin-formatjs` to avoid bloating bundles with useless data from `formatjs` messages (`description`, `defaultMessage` props). Opt-in flags:

  - i18nAst: pre-parse defaultMessage into AST for faster runtime perf
  - i18nRemoveDefaultMessage: remove defaultMessage field in generated js after extraction

### Patch Changes

- [#3684](https://github.com/commercetools/merchant-center-application-kit/pull/3684) [`455cccf`](https://github.com/commercetools/merchant-center-application-kit/commit/455cccfdbac803fd7f821c6127635c1b2e593f27) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

- Updated dependencies [[`455cccf`](https://github.com/commercetools/merchant-center-application-kit/commit/455cccfdbac803fd7f821c6127635c1b2e593f27), [`9504631`](https://github.com/commercetools/merchant-center-application-kit/commit/9504631da837e78cf66c84286d5e7e98c2009148), [`9fde2af`](https://github.com/commercetools/merchant-center-application-kit/commit/9fde2afe40616d728cef32d34d39f682a1bf4e31), [`9fde2af`](https://github.com/commercetools/merchant-center-application-kit/commit/9fde2afe40616d728cef32d34d39f682a1bf4e31), [`a435e7f`](https://github.com/commercetools/merchant-center-application-kit/commit/a435e7fda60f05557b740b27f8c14d3c5ce1060e), [`5c33a40`](https://github.com/commercetools/merchant-center-application-kit/commit/5c33a40910d1f46d3d28080f666150fe1d002757), [`9fde2af`](https://github.com/commercetools/merchant-center-application-kit/commit/9fde2afe40616d728cef32d34d39f682a1bf4e31)]:
  - @commercetools-frontend/application-config@22.38.0
  - @commercetools-frontend/application-components@22.38.0
  - @commercetools-frontend/constants@22.38.0
  - @commercetools-frontend/mc-html-template@22.38.0
  - @commercetools-frontend/babel-preset-mc-app@22.38.0
  - @commercetools-frontend/mc-dev-authentication@22.38.0
  - @commercetools-frontend/assets@22.38.0

## 22.37.0

### Minor Changes

- [#3669](https://github.com/commercetools/merchant-center-application-kit/pull/3669) [`5583f0c`](https://github.com/commercetools/merchant-center-application-kit/commit/5583f0cbd9b09e7382a81c57df33dac80420cceb) Thanks [@emmenko](https://github.com/emmenko)! - Upgrade `consmiconfig` to `v9`.

  This is mostly an internal change to load the config using async/await and to use the `cosmiconfig-typescript-loader`.

### Patch Changes

- Updated dependencies [[`5583f0c`](https://github.com/commercetools/merchant-center-application-kit/commit/5583f0cbd9b09e7382a81c57df33dac80420cceb)]:
  - @commercetools-frontend/application-config@22.37.0
  - @commercetools-frontend/mc-html-template@22.37.0
  - @commercetools-frontend/application-components@22.37.0
  - @commercetools-frontend/mc-dev-authentication@22.37.0
  - @commercetools-frontend/assets@22.37.0
  - @commercetools-frontend/babel-preset-mc-app@22.37.0
  - @commercetools-frontend/constants@22.37.0

## 22.36.0

### Patch Changes

- Updated dependencies [[`57ef01b`](https://github.com/commercetools/merchant-center-application-kit/commit/57ef01b81e27f1ae5e5a1f2c18ed27f1eb9cb1be), [`d8e72de`](https://github.com/commercetools/merchant-center-application-kit/commit/d8e72de9dd28b1006a5078361bac6b3f4fe5eafc), [`3767c25`](https://github.com/commercetools/merchant-center-application-kit/commit/3767c25cf78bb53d50ff8ab9bbb1b37c92e51b6c), [`1f67b19`](https://github.com/commercetools/merchant-center-application-kit/commit/1f67b1976ff0cb36409a4303523bae95c35e850f)]:
  - @commercetools-frontend/application-config@22.36.0
  - @commercetools-frontend/application-components@22.36.0
  - @commercetools-frontend/mc-html-template@22.36.0
  - @commercetools-frontend/mc-dev-authentication@22.36.0
  - @commercetools-frontend/assets@22.36.0
  - @commercetools-frontend/babel-preset-mc-app@22.36.0
  - @commercetools-frontend/constants@22.36.0

## 22.35.1

### Patch Changes

- Updated dependencies [[`26a31c9`](https://github.com/commercetools/merchant-center-application-kit/commit/26a31c93eea4d3c16801268838395c73d73d9e2d)]:
  - @commercetools-frontend/application-components@22.35.1
  - @commercetools-frontend/application-config@22.35.1
  - @commercetools-frontend/assets@22.35.1
  - @commercetools-frontend/babel-preset-mc-app@22.35.1
  - @commercetools-frontend/constants@22.35.1
  - @commercetools-frontend/mc-dev-authentication@22.35.1
  - @commercetools-frontend/mc-html-template@22.35.1

## 22.35.0

### Minor Changes

- [#3615](https://github.com/commercetools/merchant-center-application-kit/pull/3615) [`f234d49`](https://github.com/commercetools/merchant-center-application-kit/commit/f234d49f64274bfd9c71a6863f70b58a0f0f5613) Thanks [@tylermorrisford](https://github.com/tylermorrisford)! - We're introducing a change the way `build` command works in terms of bundles generation.
  We've updated the configuration in order to reduce the size of the application's entry point bundle in favor of three four smaller bundles (which can be downloaded in parallel by the browser).

  This change has been applied to the build process no matter if you use `webpack` or `vite`.
  Remember `webpack` is used by default and you can opt-in to `vite` by using this environment variable:

  ```bash
  ENABLE_EXPERIMENTAL_VITE_BUNDLER=true
  ```

  Also, if you are using `vite`, we've also added a couple of plugins you can use to analyze the built bundle sizes:

  - [vite-bundle-analyzer](https://github.com/KusStar/vite-bundle-visualizer)
  - [rollup-plugin-visualizer](https://github.com/btd/rollup-plugin-visualizer) (tree visualization)

  You can use them by setting this environment variables:

  ```bash
  # vite-bundle-analyzer
  ANALYZE_BUNDLE=true
  # rollup-plugin-visualizer
  ANALYZE_BUNDLE_TREE=true
  ```

### Patch Changes

- Updated dependencies [[`be08ecc`](https://github.com/commercetools/merchant-center-application-kit/commit/be08ecc1607ef0a2eecb5d8272fc634d2c297a21), [`8e5b0cf`](https://github.com/commercetools/merchant-center-application-kit/commit/8e5b0cf6584b9205df39977745f29db0fdb13c44)]:
  - @commercetools-frontend/application-components@22.35.0
  - @commercetools-frontend/constants@22.35.0
  - @commercetools-frontend/application-config@22.35.0
  - @commercetools-frontend/mc-html-template@22.35.0
  - @commercetools-frontend/mc-dev-authentication@22.35.0
  - @commercetools-frontend/assets@22.35.0
  - @commercetools-frontend/babel-preset-mc-app@22.35.0

## 22.34.0

### Patch Changes

- [#3619](https://github.com/commercetools/merchant-center-application-kit/pull/3619) [`5d55a50`](https://github.com/commercetools/merchant-center-application-kit/commit/5d55a5033e01ca86da879ad58701b4737439bc45) Thanks [@ragafus](https://github.com/ragafus)! - Use `defer` when loading main application JavaScript chunks.

- Updated dependencies [[`e27a447`](https://github.com/commercetools/merchant-center-application-kit/commit/e27a447ba610aa54290224e9a504d47a34149ea0), [`5d55a50`](https://github.com/commercetools/merchant-center-application-kit/commit/5d55a5033e01ca86da879ad58701b4737439bc45)]:
  - @commercetools-frontend/constants@22.34.0
  - @commercetools-frontend/mc-html-template@22.34.0
  - @commercetools-frontend/application-components@22.34.0
  - @commercetools-frontend/application-config@22.34.0
  - @commercetools-frontend/mc-dev-authentication@22.34.0
  - @commercetools-frontend/assets@22.34.0
  - @commercetools-frontend/babel-preset-mc-app@22.34.0

## 22.33.0

### Patch Changes

- Updated dependencies [[`c699f1b`](https://github.com/commercetools/merchant-center-application-kit/commit/c699f1bd797f52764944e18dc5e138f22f25a79b)]:
  - @commercetools-frontend/application-config@22.33.0
  - @commercetools-frontend/application-components@22.33.0
  - @commercetools-frontend/mc-dev-authentication@22.33.0
  - @commercetools-frontend/mc-html-template@22.33.0
  - @commercetools-frontend/assets@22.33.0
  - @commercetools-frontend/babel-preset-mc-app@22.33.0
  - @commercetools-frontend/constants@22.33.0

## 22.32.2

### Patch Changes

- [#3598](https://github.com/commercetools/merchant-center-application-kit/pull/3598) [`c9d0d03`](https://github.com/commercetools/merchant-center-application-kit/commit/c9d0d03b4b83eca89221f0922cd448a7b1d9442f) Thanks [@renovate](https://github.com/apps/renovate)! - Bump security dependencies

- Updated dependencies [[`c9d0d03`](https://github.com/commercetools/merchant-center-application-kit/commit/c9d0d03b4b83eca89221f0922cd448a7b1d9442f)]:
  - @commercetools-frontend/mc-html-template@22.32.2
  - @commercetools-frontend/application-components@22.32.2
  - @commercetools-frontend/application-config@22.32.2
  - @commercetools-frontend/assets@22.32.2
  - @commercetools-frontend/babel-preset-mc-app@22.32.2
  - @commercetools-frontend/constants@22.32.2
  - @commercetools-frontend/mc-dev-authentication@22.32.2

## 22.32.1

### Patch Changes

- Updated dependencies [[`eb756ff`](https://github.com/commercetools/merchant-center-application-kit/commit/eb756ff6a0333209ab27d01d5fa5ad335c8b892d)]:
  - @commercetools-frontend/assets@22.32.1
  - @commercetools-frontend/application-components@22.32.1
  - @commercetools-frontend/application-config@22.32.1
  - @commercetools-frontend/babel-preset-mc-app@22.32.1
  - @commercetools-frontend/constants@22.32.1
  - @commercetools-frontend/mc-dev-authentication@22.32.1
  - @commercetools-frontend/mc-html-template@22.32.1

## 22.32.0

### Patch Changes

- Updated dependencies [[`6fc21a8`](https://github.com/commercetools/merchant-center-application-kit/commit/6fc21a87b45da82e820c86601ceee5374d1eb299)]:
  - @commercetools-frontend/application-components@22.32.0
  - @commercetools-frontend/assets@22.32.0
  - @commercetools-frontend/application-config@22.32.0
  - @commercetools-frontend/babel-preset-mc-app@22.32.0
  - @commercetools-frontend/constants@22.32.0
  - @commercetools-frontend/mc-dev-authentication@22.32.0
  - @commercetools-frontend/mc-html-template@22.32.0

## 22.31.0

### Patch Changes

- Updated dependencies [[`2fe2e11`](https://github.com/commercetools/merchant-center-application-kit/commit/2fe2e119982c7fa347f70ac8e203eb1f1e1743b7), [`d4a26cd`](https://github.com/commercetools/merchant-center-application-kit/commit/d4a26cd4daba200567486a81b580749a17d648f5), [`d37e74e`](https://github.com/commercetools/merchant-center-application-kit/commit/d37e74e500026766b1360c7db89798262c128898)]:
  - @commercetools-frontend/application-config@22.31.0
  - @commercetools-frontend/constants@22.31.0
  - @commercetools-frontend/application-components@22.31.0
  - @commercetools-frontend/mc-dev-authentication@22.31.0
  - @commercetools-frontend/mc-html-template@22.31.0
  - @commercetools-frontend/assets@22.31.0
  - @commercetools-frontend/babel-preset-mc-app@22.31.0

## 22.30.3

### Patch Changes

- Updated dependencies [[`1f325ac`](https://github.com/commercetools/merchant-center-application-kit/commit/1f325ac5127a0fe1ff1e0304d32353f691cd097f)]:
  - @commercetools-frontend/application-components@22.30.3
  - @commercetools-frontend/application-config@22.30.3
  - @commercetools-frontend/assets@22.30.3
  - @commercetools-frontend/babel-preset-mc-app@22.30.3
  - @commercetools-frontend/constants@22.30.3
  - @commercetools-frontend/mc-dev-authentication@22.30.3
  - @commercetools-frontend/mc-html-template@22.30.3

## 22.30.2

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-components@22.30.2
  - @commercetools-frontend/application-config@22.30.2
  - @commercetools-frontend/assets@22.30.2
  - @commercetools-frontend/babel-preset-mc-app@22.30.2
  - @commercetools-frontend/constants@22.30.2
  - @commercetools-frontend/mc-dev-authentication@22.30.2
  - @commercetools-frontend/mc-html-template@22.30.2

## 22.30.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-components@22.30.1
  - @commercetools-frontend/application-config@22.30.1
  - @commercetools-frontend/assets@22.30.1
  - @commercetools-frontend/babel-preset-mc-app@22.30.1
  - @commercetools-frontend/constants@22.30.1
  - @commercetools-frontend/mc-dev-authentication@22.30.1
  - @commercetools-frontend/mc-html-template@22.30.1

## 22.30.0

### Patch Changes

- Updated dependencies [[`113bace`](https://github.com/commercetools/merchant-center-application-kit/commit/113baceee248d4c0fbbdb68f4c525f7cfcd87522)]:
  - @commercetools-frontend/application-components@22.30.0
  - @commercetools-frontend/application-config@22.30.0
  - @commercetools-frontend/assets@22.30.0
  - @commercetools-frontend/babel-preset-mc-app@22.30.0
  - @commercetools-frontend/constants@22.30.0
  - @commercetools-frontend/mc-dev-authentication@22.30.0
  - @commercetools-frontend/mc-html-template@22.30.0

## 22.29.0

### Minor Changes

- [#3541](https://github.com/commercetools/merchant-center-application-kit/pull/3541) [`df253eb`](https://github.com/commercetools/merchant-center-application-kit/commit/df253eb721fa33ba82eec939f05b7e3a6c491644) Thanks [@CarlosCortizasCT](https://github.com/CarlosCortizasCT)! - Included a new command (`deployment-previews:set`) which allows to create [deployment previews](https://docs.commercetools.com/merchant-center-customizations/concepts/deployment-previews) for Custom Applications.

- [#3556](https://github.com/commercetools/merchant-center-application-kit/pull/3556) [`c63fd6a`](https://github.com/commercetools/merchant-center-application-kit/commit/c63fd6ae02e4818267f0f133136bd823c5bb51d1) Thanks [@dogayuksel](https://github.com/dogayuksel)! - `ENABLE_I18N_MESSAGE_COMPILATION` has been renamed to `DISABLE_I18N_MESSAGE_COMPILATION`. With this change, the build command will now attempt to compile translation files located in the `/i18n/data` directory by default. If an error occurs during this process, the original files will be used for the bundle instead. Additionally, a warning message will be displayed in non-CI environments.

### Patch Changes

- [#3539](https://github.com/commercetools/merchant-center-application-kit/pull/3539) [`4bd0fb6`](https://github.com/commercetools/merchant-center-application-kit/commit/4bd0fb65319fde21dafdfee36b7e6c7b7c9a5a52) Thanks [@renovate](https://github.com/apps/renovate)! - Update all dependencies

- Updated dependencies [[`fcc8ce7`](https://github.com/commercetools/merchant-center-application-kit/commit/fcc8ce72bd1bed70551bf07907ca65c13ad13307), [`03ae4b2`](https://github.com/commercetools/merchant-center-application-kit/commit/03ae4b29ed78ee9d0fea6c5561125a56c5544945), [`4bd0fb6`](https://github.com/commercetools/merchant-center-application-kit/commit/4bd0fb65319fde21dafdfee36b7e6c7b7c9a5a52), [`5363548`](https://github.com/commercetools/merchant-center-application-kit/commit/53635480ff4aef9dbc3960970d8d6bc0ba3991ef)]:
  - @commercetools-frontend/application-components@22.29.0
  - @commercetools-frontend/application-config@22.29.0
  - @commercetools-frontend/mc-html-template@22.29.0
  - @commercetools-frontend/mc-dev-authentication@22.29.0
  - @commercetools-frontend/assets@22.29.0
  - @commercetools-frontend/babel-preset-mc-app@22.29.0
  - @commercetools-frontend/constants@22.29.0

## 22.28.0

### Minor Changes

- [#3520](https://github.com/commercetools/merchant-center-application-kit/pull/3520) [`67cdb03`](https://github.com/commercetools/merchant-center-application-kit/commit/67cdb03ff30cff307bef496a2c5b8484b09c004c) Thanks [@renovate](https://github.com/apps/renovate)! - Update `commercetools-test-data/*` dependencies.

### Patch Changes

- [#3533](https://github.com/commercetools/merchant-center-application-kit/pull/3533) [`146cf67`](https://github.com/commercetools/merchant-center-application-kit/commit/146cf672eb15a7b4d858c54d6a01f92d0437a86f) Thanks [@renovate](https://github.com/apps/renovate)! - Update all dependencies

- Updated dependencies [[`6eb78a4`](https://github.com/commercetools/merchant-center-application-kit/commit/6eb78a463adf848696e984bd0e999b4753676ece)]:
  - @commercetools-frontend/application-components@22.28.0
  - @commercetools-frontend/application-config@22.28.0
  - @commercetools-frontend/assets@22.28.0
  - @commercetools-frontend/babel-preset-mc-app@22.28.0
  - @commercetools-frontend/constants@22.28.0
  - @commercetools-frontend/mc-dev-authentication@22.28.0
  - @commercetools-frontend/mc-html-template@22.28.0

## 22.27.0

### Minor Changes

- [#3511](https://github.com/commercetools/merchant-center-application-kit/pull/3511) [`bcdd553`](https://github.com/commercetools/merchant-center-application-kit/commit/bcdd5532992f61d95e05755d41b438fffcc6020a) Thanks [@dogayuksel](https://github.com/dogayuksel)! - Adds a `vite` plugin to compile i18n messages when building

  When both `ENABLE_EXPERIMENTAL_VITE_BUNDLER` and `ENABLE_I18N_MESSAGE_COMPILATION` are set to `true` on the `process.env`, `vite-plugin-i18n-message-compilation` will transform any file matching `**/i18n/data/*.json` using the `compile` function from `@formatjs/cli-lib` when building.

  Previously added `ENABLE_WEBPACK_LOADER_I18N_MESSAGE_COMPILATION` has been renamed to `ENABLE_I18N_MESSAGE_COMPILATION` for consistency.

### Patch Changes

- [#3468](https://github.com/commercetools/merchant-center-application-kit/pull/3468) [`4ab4bf6`](https://github.com/commercetools/merchant-center-application-kit/commit/4ab4bf6035d3c8b419fd439ca445c8f971ea2fc9) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

- Updated dependencies [[`11eb32f`](https://github.com/commercetools/merchant-center-application-kit/commit/11eb32fa46461f7f68328130d881b3c8d8e0a0ee), [`4ab4bf6`](https://github.com/commercetools/merchant-center-application-kit/commit/4ab4bf6035d3c8b419fd439ca445c8f971ea2fc9), [`4f00d48`](https://github.com/commercetools/merchant-center-application-kit/commit/4f00d488be6da8689d8cb50ce060250749130013)]:
  - @commercetools-frontend/application-components@22.27.0
  - @commercetools-frontend/application-config@22.27.0
  - @commercetools-frontend/constants@22.27.0
  - @commercetools-frontend/mc-dev-authentication@22.27.0
  - @commercetools-frontend/mc-html-template@22.27.0
  - @commercetools-frontend/assets@22.27.0
  - @commercetools-frontend/babel-preset-mc-app@22.27.0

## 22.26.0

### Patch Changes

- Updated dependencies [[`179da9a`](https://github.com/commercetools/merchant-center-application-kit/commit/179da9a4fdc73ade7717b50bc1e5c106382bf9eb)]:
  - @commercetools-frontend/assets@22.26.0
  - @commercetools-frontend/application-components@22.26.0
  - @commercetools-frontend/application-config@22.26.0
  - @commercetools-frontend/babel-preset-mc-app@22.26.0
  - @commercetools-frontend/constants@22.26.0
  - @commercetools-frontend/mc-dev-authentication@22.26.0
  - @commercetools-frontend/mc-html-template@22.26.0

## 22.25.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-components@22.25.1
  - @commercetools-frontend/application-config@22.25.1
  - @commercetools-frontend/assets@22.25.1
  - @commercetools-frontend/babel-preset-mc-app@22.25.1
  - @commercetools-frontend/constants@22.25.1
  - @commercetools-frontend/mc-dev-authentication@22.25.1
  - @commercetools-frontend/mc-html-template@22.25.1

## 22.25.0

### Minor Changes

- [#3496](https://github.com/commercetools/merchant-center-application-kit/pull/3496) [`4b5b680`](https://github.com/commercetools/merchant-center-application-kit/commit/4b5b6806b3e710ad2aa71c499d22216210ae1e49) Thanks [@dogayuksel](https://github.com/dogayuksel)! - Adds a `webpack` loader to compile i18n messages when building

  When setting `ENABLE_WEBPACK_LOADER_I18N_MESSAGE_COMPILATION` to `true` on the `process.env` a `i18n-message-compilation-loader` will transform any file matching `/i18n\/data\/.*\.json$/` using the `compile` function from `@formatjs/cli-lib` when building.

### Patch Changes

- [#3502](https://github.com/commercetools/merchant-center-application-kit/pull/3502) [`b55d4e6`](https://github.com/commercetools/merchant-center-application-kit/commit/b55d4e606a07e5f5ac1522126b77213c67297a0c) Thanks [@Rombelirk](https://github.com/Rombelirk)! - Replace fs.exists with fs.access

- Updated dependencies [[`b5e797f`](https://github.com/commercetools/merchant-center-application-kit/commit/b5e797f4c8a3552b911a16759ee8dd77416cefb2), [`b55d4e6`](https://github.com/commercetools/merchant-center-application-kit/commit/b55d4e606a07e5f5ac1522126b77213c67297a0c), [`a4cfaf1`](https://github.com/commercetools/merchant-center-application-kit/commit/a4cfaf11c700ae3634235281eacab39e325e5cc3)]:
  - @commercetools-frontend/constants@22.25.0
  - @commercetools-frontend/application-config@22.25.0
  - @commercetools-frontend/application-components@22.25.0
  - @commercetools-frontend/assets@22.25.0
  - @commercetools-frontend/mc-html-template@22.25.0
  - @commercetools-frontend/mc-dev-authentication@22.25.0
  - @commercetools-frontend/babel-preset-mc-app@22.25.0

## 22.24.0

### Patch Changes

- [#3491](https://github.com/commercetools/merchant-center-application-kit/pull/3491) [`c2bba1d`](https://github.com/commercetools/merchant-center-application-kit/commit/c2bba1d065b6fd7882e6feb9162d91538962d85d) Thanks [@emmenko](https://github.com/emmenko)! - Adjust links to new docs

- Updated dependencies [[`d16ebd9`](https://github.com/commercetools/merchant-center-application-kit/commit/d16ebd98c1b99a0c0c0e0f9a9df24cc8dcc0f542), [`d92d890`](https://github.com/commercetools/merchant-center-application-kit/commit/d92d8901913b29d45ae2c4df1d89f640e10bd257), [`6a7900d`](https://github.com/commercetools/merchant-center-application-kit/commit/6a7900dd39cd66d85247a6b079e2ed16a877b10e), [`2431917`](https://github.com/commercetools/merchant-center-application-kit/commit/2431917db9ee4297e58717924779855f556e38cb), [`c2bba1d`](https://github.com/commercetools/merchant-center-application-kit/commit/c2bba1d065b6fd7882e6feb9162d91538962d85d)]:
  - @commercetools-frontend/application-components@22.24.0
  - @commercetools-frontend/mc-html-template@22.24.0
  - @commercetools-frontend/constants@22.24.0
  - @commercetools-frontend/mc-dev-authentication@22.24.0
  - @commercetools-frontend/babel-preset-mc-app@22.24.0
  - @commercetools-frontend/application-config@22.24.0
  - @commercetools-frontend/assets@22.24.0

## 22.23.3

### Patch Changes

- Updated dependencies [[`f1144f9`](https://github.com/commercetools/merchant-center-application-kit/commit/f1144f9764d4ec366802e784e82f01697c0e0a2e)]:
  - @commercetools-frontend/application-components@22.23.3
  - @commercetools-frontend/application-config@22.23.3
  - @commercetools-frontend/assets@22.23.3
  - @commercetools-frontend/babel-preset-mc-app@22.23.3
  - @commercetools-frontend/constants@22.23.3
  - @commercetools-frontend/mc-dev-authentication@22.23.3
  - @commercetools-frontend/mc-html-template@22.23.3

## 22.23.2

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-components@22.23.2
  - @commercetools-frontend/application-config@22.23.2
  - @commercetools-frontend/assets@22.23.2
  - @commercetools-frontend/babel-preset-mc-app@22.23.2
  - @commercetools-frontend/constants@22.23.2
  - @commercetools-frontend/mc-dev-authentication@22.23.2
  - @commercetools-frontend/mc-html-template@22.23.2

## 22.23.1

### Patch Changes

- Updated dependencies [[`f2cec38`](https://github.com/commercetools/merchant-center-application-kit/commit/f2cec3830a9e07c3fa6030b947ddd090f70a4d90)]:
  - @commercetools-frontend/application-components@22.23.1
  - @commercetools-frontend/application-config@22.23.1
  - @commercetools-frontend/assets@22.23.1
  - @commercetools-frontend/babel-preset-mc-app@22.23.1
  - @commercetools-frontend/constants@22.23.1
  - @commercetools-frontend/mc-dev-authentication@22.23.1
  - @commercetools-frontend/mc-html-template@22.23.1

## 22.23.0

### Patch Changes

- [#3473](https://github.com/commercetools/merchant-center-application-kit/pull/3473) [`4708993`](https://github.com/commercetools/merchant-center-application-kit/commit/4708993cf3f45addcbc0102686c92e12c9fc46bb) Thanks [@renovate](https://github.com/apps/renovate)! - Update vite dependency.

  Fixes [this vulnerability](https://github.com/vitejs/vite/security/advisories/GHSA-8jhw-289h-jh2g).

- [#3435](https://github.com/commercetools/merchant-center-application-kit/pull/3435) [`e7299e2`](https://github.com/commercetools/merchant-center-application-kit/commit/e7299e265ceb8579ed4901adddcb2fde791c62db) Thanks [@renovate](https://github.com/apps/renovate)! - Update all dependencies

- Updated dependencies [[`e7299e2`](https://github.com/commercetools/merchant-center-application-kit/commit/e7299e265ceb8579ed4901adddcb2fde791c62db), [`5fa5dd6`](https://github.com/commercetools/merchant-center-application-kit/commit/5fa5dd6d29f0974a97718f86259f6e717d5fdb5e), [`aa60c8e`](https://github.com/commercetools/merchant-center-application-kit/commit/aa60c8ed4d7e873485b6c7be80cc93ed988cca07)]:
  - @commercetools-frontend/application-components@22.23.0
  - @commercetools-frontend/application-config@22.23.0
  - @commercetools-frontend/mc-html-template@22.23.0
  - @commercetools-frontend/constants@22.23.0
  - @commercetools-frontend/mc-dev-authentication@22.23.0
  - @commercetools-frontend/assets@22.23.0
  - @commercetools-frontend/babel-preset-mc-app@22.23.0

## 22.22.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-components@22.22.0
  - @commercetools-frontend/application-config@22.22.0
  - @commercetools-frontend/assets@22.22.0
  - @commercetools-frontend/babel-preset-mc-app@22.22.0
  - @commercetools-frontend/constants@22.22.0
  - @commercetools-frontend/mc-dev-authentication@22.22.0
  - @commercetools-frontend/mc-html-template@22.22.0

## 22.21.0

### Patch Changes

- Updated dependencies [[`a3c5849ae`](https://github.com/commercetools/merchant-center-application-kit/commit/a3c5849aee5a60ab8115baec1147a94edc4ffe9d), [`463a10122`](https://github.com/commercetools/merchant-center-application-kit/commit/463a101222d2a361de32a61839384b815efe2c50), [`9c817efc4`](https://github.com/commercetools/merchant-center-application-kit/commit/9c817efc4f55000570c5b8ce44bdf463bfe112f7)]:
  - @commercetools-frontend/application-components@22.21.0
  - @commercetools-frontend/assets@22.21.0
  - @commercetools-frontend/application-config@22.21.0
  - @commercetools-frontend/babel-preset-mc-app@22.21.0
  - @commercetools-frontend/constants@22.21.0
  - @commercetools-frontend/mc-dev-authentication@22.21.0
  - @commercetools-frontend/mc-html-template@22.21.0

## 22.20.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-components@22.20.0
  - @commercetools-frontend/application-config@22.20.0
  - @commercetools-frontend/assets@22.20.0
  - @commercetools-frontend/babel-preset-mc-app@22.20.0
  - @commercetools-frontend/constants@22.20.0
  - @commercetools-frontend/mc-dev-authentication@22.20.0
  - @commercetools-frontend/mc-html-template@22.20.0

## 22.19.0

### Patch Changes

- Updated dependencies [[`e076438da`](https://github.com/commercetools/merchant-center-application-kit/commit/e076438da68e8931b4d221ab9b5bde6fb0cdf565), [`dc2b492db`](https://github.com/commercetools/merchant-center-application-kit/commit/dc2b492db5e727d263017679a6fb4c5c61c1c01f), [`325224ea5`](https://github.com/commercetools/merchant-center-application-kit/commit/325224ea5de9517065cf1c6f70cfef8e28b6eb51)]:
  - @commercetools-frontend/application-components@22.19.0
  - @commercetools-frontend/assets@22.19.0
  - @commercetools-frontend/constants@22.19.0
  - @commercetools-frontend/application-config@22.19.0
  - @commercetools-frontend/mc-html-template@22.19.0
  - @commercetools-frontend/mc-dev-authentication@22.19.0
  - @commercetools-frontend/babel-preset-mc-app@22.19.0

## 22.18.0

### Patch Changes

- Updated dependencies [[`16de26adb`](https://github.com/commercetools/merchant-center-application-kit/commit/16de26adb0c77e580e5bf64de2ff0ad805672d7c), [`d575e8402`](https://github.com/commercetools/merchant-center-application-kit/commit/d575e8402d480b6efa513db4cb856aee9e0a1fa2)]:
  - @commercetools-frontend/application-components@22.18.0
  - @commercetools-frontend/application-config@22.18.0
  - @commercetools-frontend/assets@22.18.0
  - @commercetools-frontend/babel-preset-mc-app@22.18.0
  - @commercetools-frontend/constants@22.18.0
  - @commercetools-frontend/mc-dev-authentication@22.18.0
  - @commercetools-frontend/mc-html-template@22.18.0

## 22.17.2

### Patch Changes

- Updated dependencies [[`17c246a84`](https://github.com/commercetools/merchant-center-application-kit/commit/17c246a84e51516ecf8d157ac9b6b9235a57a5e3)]:
  - @commercetools-frontend/application-components@22.17.2
  - @commercetools-frontend/application-config@22.17.2
  - @commercetools-frontend/assets@22.17.2
  - @commercetools-frontend/babel-preset-mc-app@22.17.2
  - @commercetools-frontend/constants@22.17.2
  - @commercetools-frontend/mc-dev-authentication@22.17.2
  - @commercetools-frontend/mc-html-template@22.17.2

## 22.17.1

### Patch Changes

- Updated dependencies [[`8ad52e2c9`](https://github.com/commercetools/merchant-center-application-kit/commit/8ad52e2c9460744d3f49af929db47562830c9639)]:
  - @commercetools-frontend/assets@22.17.1
  - @commercetools-frontend/application-components@22.17.1
  - @commercetools-frontend/application-config@22.17.1
  - @commercetools-frontend/babel-preset-mc-app@22.17.1
  - @commercetools-frontend/constants@22.17.1
  - @commercetools-frontend/mc-dev-authentication@22.17.1
  - @commercetools-frontend/mc-html-template@22.17.1

## 22.17.0

### Minor Changes

- [#3379](https://github.com/commercetools/merchant-center-application-kit/pull/3379) [`d2e3a2236`](https://github.com/commercetools/merchant-center-application-kit/commit/d2e3a22361140ee77b4aa7f624d7b2b71de35bab) Thanks [@tylermorrisford](https://github.com/tylermorrisford)! - Update all logos in `assets/logos/`, all logos in `assets/images/` and embedded logo in `application.html`.

### Patch Changes

- [#3381](https://github.com/commercetools/merchant-center-application-kit/pull/3381) [`628b81086`](https://github.com/commercetools/merchant-center-application-kit/commit/628b810867520022c719abb0133953d4a24c1fc3) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update dependency vite to v4.5.2 [security]

- Updated dependencies [[`047e44e01`](https://github.com/commercetools/merchant-center-application-kit/commit/047e44e0119032707f6a1feac8846f58d4d44f28), [`d2e3a2236`](https://github.com/commercetools/merchant-center-application-kit/commit/d2e3a22361140ee77b4aa7f624d7b2b71de35bab), [`fe6314779`](https://github.com/commercetools/merchant-center-application-kit/commit/fe63147792caaea41be1c96ce17dbee57cd7209e)]:
  - @commercetools-frontend/application-config@22.17.0
  - @commercetools-frontend/application-components@22.17.0
  - @commercetools-frontend/mc-dev-authentication@22.17.0
  - @commercetools-frontend/babel-preset-mc-app@22.17.0
  - @commercetools-frontend/mc-html-template@22.17.0
  - @commercetools-frontend/constants@22.17.0
  - @commercetools-frontend/assets@22.17.0

## 22.16.0

### Patch Changes

- Updated dependencies [[`97d102879`](https://github.com/commercetools/merchant-center-application-kit/commit/97d10287980b95342f2bc06d6e172ac11097cb56), [`05dfdefd5`](https://github.com/commercetools/merchant-center-application-kit/commit/05dfdefd5a4827621e8aa583484af43f57c8d367)]:
  - @commercetools-frontend/application-components@22.16.0
  - @commercetools-frontend/application-config@22.16.0
  - @commercetools-frontend/assets@22.16.0
  - @commercetools-frontend/babel-preset-mc-app@22.16.0
  - @commercetools-frontend/constants@22.16.0
  - @commercetools-frontend/mc-dev-authentication@22.16.0
  - @commercetools-frontend/mc-html-template@22.16.0

## 22.15.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-components@22.15.1
  - @commercetools-frontend/application-config@22.15.1
  - @commercetools-frontend/assets@22.15.1
  - @commercetools-frontend/babel-preset-mc-app@22.15.1
  - @commercetools-frontend/constants@22.15.1
  - @commercetools-frontend/mc-dev-authentication@22.15.1
  - @commercetools-frontend/mc-html-template@22.15.1

## 22.15.0

### Patch Changes

- Updated dependencies [[`48f11f9dd`](https://github.com/commercetools/merchant-center-application-kit/commit/48f11f9dd17e977c628206506d2f6af0cee1c269), [`48f11f9dd`](https://github.com/commercetools/merchant-center-application-kit/commit/48f11f9dd17e977c628206506d2f6af0cee1c269), [`72ae1d305`](https://github.com/commercetools/merchant-center-application-kit/commit/72ae1d305ca209d23552d0062f96324e19e40679), [`72ae1d305`](https://github.com/commercetools/merchant-center-application-kit/commit/72ae1d305ca209d23552d0062f96324e19e40679)]:
  - @commercetools-frontend/application-components@22.15.0
  - @commercetools-frontend/constants@22.15.0
  - @commercetools-frontend/application-config@22.15.0
  - @commercetools-frontend/mc-html-template@22.15.0
  - @commercetools-frontend/mc-dev-authentication@22.15.0
  - @commercetools-frontend/assets@22.15.0
  - @commercetools-frontend/babel-preset-mc-app@22.15.0

## 22.14.3

### Patch Changes

- Updated dependencies [[`96a050a18`](https://github.com/commercetools/merchant-center-application-kit/commit/96a050a18818243b38866541dd2f3498d46db447)]:
  - @commercetools-frontend/application-components@22.14.3
  - @commercetools-frontend/application-config@22.14.3
  - @commercetools-frontend/assets@22.14.3
  - @commercetools-frontend/babel-preset-mc-app@22.14.3
  - @commercetools-frontend/constants@22.14.3
  - @commercetools-frontend/mc-dev-authentication@22.14.3
  - @commercetools-frontend/mc-html-template@22.14.3

## 22.14.2

### Patch Changes

- [#3342](https://github.com/commercetools/merchant-center-application-kit/pull/3342) [`5314f169e`](https://github.com/commercetools/merchant-center-application-kit/commit/5314f169e8af0ffcc820b57b818ac5495b92c45a) Thanks [@ByronDWall](https://github.com/ByronDWall)! - Avoid implementing 2 separate ID's for ID's that are declared and consumed in the same SVG file in webpack's SVGR loader and Vite SVGR plugin.

  More information about the approach can be found [here](https://github.com/svg/svgo/issues/913#issuecomment-369373572).

- Updated dependencies [[`483fae792`](https://github.com/commercetools/merchant-center-application-kit/commit/483fae792f1e85a20ba7959fe937d4e9faa30efd), [`483fae792`](https://github.com/commercetools/merchant-center-application-kit/commit/483fae792f1e85a20ba7959fe937d4e9faa30efd), [`e7b84b1fb`](https://github.com/commercetools/merchant-center-application-kit/commit/e7b84b1fb1eb8de233468dd045d0842d3260e438)]:
  - @commercetools-frontend/application-components@22.14.2
  - @commercetools-frontend/constants@22.14.2
  - @commercetools-frontend/application-config@22.14.2
  - @commercetools-frontend/mc-html-template@22.14.2
  - @commercetools-frontend/mc-dev-authentication@22.14.2
  - @commercetools-frontend/assets@22.14.2
  - @commercetools-frontend/babel-preset-mc-app@22.14.2

## 22.14.1

### Patch Changes

- [#3334](https://github.com/commercetools/merchant-center-application-kit/pull/3334) [`225c110b4`](https://github.com/commercetools/merchant-center-application-kit/commit/225c110b46208519b4cd7c4bb26320ba32d8baf4) Thanks [@emmenko](https://github.com/emmenko)! - Avoid collisions of SVG IDs in webpack's SVGR loader and Vite SVGR plugin.

  More information about the approach can be found [here](https://github.com/svg/svgo/issues/1746#issuecomment-1803600573).

- [#3327](https://github.com/commercetools/merchant-center-application-kit/pull/3327) [`0d0b5330d`](https://github.com/commercetools/merchant-center-application-kit/commit/0d0b5330d2ebe86b5e10166d138db89735a78574) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update dependency vite to v4.4.12 [security]

- Updated dependencies [[`7e62ee10c`](https://github.com/commercetools/merchant-center-application-kit/commit/7e62ee10c1e3cb6f3e366e8d0685c720ff5efd03)]:
  - @commercetools-frontend/application-components@22.14.1
  - @commercetools-frontend/application-config@22.14.1
  - @commercetools-frontend/assets@22.14.1
  - @commercetools-frontend/babel-preset-mc-app@22.14.1
  - @commercetools-frontend/constants@22.14.1
  - @commercetools-frontend/mc-dev-authentication@22.14.1
  - @commercetools-frontend/mc-html-template@22.14.1

## 22.14.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-components@22.14.0
  - @commercetools-frontend/application-config@22.14.0
  - @commercetools-frontend/assets@22.14.0
  - @commercetools-frontend/babel-preset-mc-app@22.14.0
  - @commercetools-frontend/constants@22.14.0
  - @commercetools-frontend/mc-dev-authentication@22.14.0
  - @commercetools-frontend/mc-html-template@22.14.0

## 22.13.2

### Patch Changes

- Updated dependencies [[`13aa6ae2f`](https://github.com/commercetools/merchant-center-application-kit/commit/13aa6ae2fc7c007d5b603d48a030597a4e323923), [`13aa6ae2f`](https://github.com/commercetools/merchant-center-application-kit/commit/13aa6ae2fc7c007d5b603d48a030597a4e323923)]:
  - @commercetools-frontend/application-components@22.13.2
  - @commercetools-frontend/application-config@22.13.2
  - @commercetools-frontend/assets@22.13.2
  - @commercetools-frontend/babel-preset-mc-app@22.13.2
  - @commercetools-frontend/constants@22.13.2
  - @commercetools-frontend/mc-dev-authentication@22.13.2
  - @commercetools-frontend/mc-html-template@22.13.2

## 22.13.1

### Patch Changes

- Updated dependencies [[`44834670b`](https://github.com/commercetools/merchant-center-application-kit/commit/44834670bd2b640644819d483bca2bc2f13677ab), [`e68b9f876`](https://github.com/commercetools/merchant-center-application-kit/commit/e68b9f8767e81e341266bfea19ec0dda452b775d), [`4662db514`](https://github.com/commercetools/merchant-center-application-kit/commit/4662db514b6c5e79cee906fc9bfb364398cb5e49), [`4662db514`](https://github.com/commercetools/merchant-center-application-kit/commit/4662db514b6c5e79cee906fc9bfb364398cb5e49), [`a567e137c`](https://github.com/commercetools/merchant-center-application-kit/commit/a567e137c0e20ece0e3b5081ee954ccd9896d156), [`ceb1b741f`](https://github.com/commercetools/merchant-center-application-kit/commit/ceb1b741f592ce59ea917b98524b59024d969e4f)]:
  - @commercetools-frontend/application-components@22.13.1
  - @commercetools-frontend/mc-html-template@22.13.1
  - @commercetools-frontend/application-config@22.13.1
  - @commercetools-frontend/assets@22.13.1
  - @commercetools-frontend/babel-preset-mc-app@22.13.1
  - @commercetools-frontend/constants@22.13.1
  - @commercetools-frontend/mc-dev-authentication@22.13.1

## 22.13.0

### Patch Changes

- Updated dependencies [[`db6e172ce`](https://github.com/commercetools/merchant-center-application-kit/commit/db6e172ce4d679a66fc6030e4f67c4fb5661d065)]:
  - @commercetools-frontend/application-components@22.13.0
  - @commercetools-frontend/application-config@22.13.0
  - @commercetools-frontend/assets@22.13.0
  - @commercetools-frontend/babel-preset-mc-app@22.13.0
  - @commercetools-frontend/constants@22.13.0
  - @commercetools-frontend/mc-dev-authentication@22.13.0
  - @commercetools-frontend/mc-html-template@22.13.0

## 22.12.0

### Minor Changes

- [#3291](https://github.com/commercetools/merchant-center-application-kit/pull/3291) [`d3f4c91f1`](https://github.com/commercetools/merchant-center-application-kit/commit/d3f4c91f179a0f44801370e3d807b31e352a6ca2) Thanks [@kark](https://github.com/kark)! - Enhance the functionality of the `mc-scripts config:sync` command to support custom views.

### Patch Changes

- Updated dependencies [[`5de8c88ed`](https://github.com/commercetools/merchant-center-application-kit/commit/5de8c88ed385215a88fcf366bf013bcc725bf87a), [`f49adc33b`](https://github.com/commercetools/merchant-center-application-kit/commit/f49adc33b83504f6498131ee41525287110f079a), [`41b15c7cb`](https://github.com/commercetools/merchant-center-application-kit/commit/41b15c7cb6773f92a83a1a16f5d8462fccd09da2), [`d3f4c91f1`](https://github.com/commercetools/merchant-center-application-kit/commit/d3f4c91f179a0f44801370e3d807b31e352a6ca2)]:
  - @commercetools-frontend/application-config@22.12.0
  - @commercetools-frontend/application-components@22.12.0
  - @commercetools-frontend/constants@22.12.0
  - @commercetools-frontend/mc-dev-authentication@22.12.0
  - @commercetools-frontend/mc-html-template@22.12.0
  - @commercetools-frontend/assets@22.12.0
  - @commercetools-frontend/babel-preset-mc-app@22.12.0

## 22.11.0

### Patch Changes

- Updated dependencies [[`0c4936402`](https://github.com/commercetools/merchant-center-application-kit/commit/0c493640240fde1f7300070b6c19c67d5f203e8e), [`0375328b1`](https://github.com/commercetools/merchant-center-application-kit/commit/0375328b1c84dd6065270b5fb991db134fa53016), [`0375328b1`](https://github.com/commercetools/merchant-center-application-kit/commit/0375328b1c84dd6065270b5fb991db134fa53016)]:
  - @commercetools-frontend/application-components@22.11.0
  - @commercetools-frontend/constants@22.11.0
  - @commercetools-frontend/application-config@22.11.0
  - @commercetools-frontend/mc-html-template@22.11.0
  - @commercetools-frontend/mc-dev-authentication@22.11.0
  - @commercetools-frontend/assets@22.11.0
  - @commercetools-frontend/babel-preset-mc-app@22.11.0

## 22.10.0

### Patch Changes

- Updated dependencies [[`deed7bafc`](https://github.com/commercetools/merchant-center-application-kit/commit/deed7bafcb70b8ec2258d4c752f7e81b7eccf079), [`669a46bf7`](https://github.com/commercetools/merchant-center-application-kit/commit/669a46bf718e2d6eb50bed5813463ed8a2c8dae3)]:
  - @commercetools-frontend/application-config@22.10.0
  - @commercetools-frontend/application-components@22.10.0
  - @commercetools-frontend/mc-dev-authentication@22.10.0
  - @commercetools-frontend/mc-html-template@22.10.0
  - @commercetools-frontend/assets@22.10.0
  - @commercetools-frontend/babel-preset-mc-app@22.10.0
  - @commercetools-frontend/constants@22.10.0

## 22.9.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-components@22.9.1
  - @commercetools-frontend/application-config@22.9.1
  - @commercetools-frontend/assets@22.9.1
  - @commercetools-frontend/babel-preset-mc-app@22.9.1
  - @commercetools-frontend/constants@22.9.1
  - @commercetools-frontend/mc-dev-authentication@22.9.1
  - @commercetools-frontend/mc-html-template@22.9.1

## 22.9.0

### Patch Changes

- Updated dependencies [[`fe0b5f7f5`](https://github.com/commercetools/merchant-center-application-kit/commit/fe0b5f7f5bedaab4850d38d0c1df29650689b96e), [`6023ff29e`](https://github.com/commercetools/merchant-center-application-kit/commit/6023ff29eb52ab322303065657c643100ecc4fa1)]:
  - @commercetools-frontend/application-components@22.9.0
  - @commercetools-frontend/constants@22.9.0
  - @commercetools-frontend/application-config@22.9.0
  - @commercetools-frontend/mc-html-template@22.9.0
  - @commercetools-frontend/mc-dev-authentication@22.9.0
  - @commercetools-frontend/assets@22.9.0
  - @commercetools-frontend/babel-preset-mc-app@22.9.0

## 22.8.4

### Patch Changes

- [#3254](https://github.com/commercetools/merchant-center-application-kit/pull/3254) [`3a0e42017`](https://github.com/commercetools/merchant-center-application-kit/commit/3a0e42017c01ec063215c0f9051a778a0a6f92a5) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update dependency postcss to v8.4.31 [security]

- Updated dependencies []:
  - @commercetools-frontend/application-components@22.8.4
  - @commercetools-frontend/application-config@22.8.4
  - @commercetools-frontend/assets@22.8.4
  - @commercetools-frontend/babel-preset-mc-app@22.8.4
  - @commercetools-frontend/constants@22.8.4
  - @commercetools-frontend/mc-dev-authentication@22.8.4
  - @commercetools-frontend/mc-html-template@22.8.4

## 22.8.3

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-components@22.8.3
  - @commercetools-frontend/application-config@22.8.3
  - @commercetools-frontend/assets@22.8.3
  - @commercetools-frontend/babel-preset-mc-app@22.8.3
  - @commercetools-frontend/constants@22.8.3
  - @commercetools-frontend/mc-dev-authentication@22.8.3
  - @commercetools-frontend/mc-html-template@22.8.3

## 22.8.2

### Patch Changes

- [#3238](https://github.com/commercetools/merchant-center-application-kit/pull/3238) [`11a7cdecd`](https://github.com/commercetools/merchant-center-application-kit/commit/11a7cdecde958096c46cde8f53102784e5831044) Thanks [@kark](https://github.com/kark)! - Upgrade `vite` to `v4.4.9` fix issues with local development mode in the playground app

- Updated dependencies []:
  - @commercetools-frontend/application-components@22.8.2
  - @commercetools-frontend/application-config@22.8.2
  - @commercetools-frontend/assets@22.8.2
  - @commercetools-frontend/babel-preset-mc-app@22.8.2
  - @commercetools-frontend/constants@22.8.2
  - @commercetools-frontend/mc-dev-authentication@22.8.2
  - @commercetools-frontend/mc-html-template@22.8.2

## 22.8.1

### Patch Changes

- Updated dependencies [[`ec2c26677`](https://github.com/commercetools/merchant-center-application-kit/commit/ec2c26677f0aa6119d9f8eff247f620720a4d8ee)]:
  - @commercetools-frontend/application-config@22.8.1
  - @commercetools-frontend/mc-dev-authentication@22.8.1
  - @commercetools-frontend/mc-html-template@22.8.1
  - @commercetools-frontend/application-components@22.8.1
  - @commercetools-frontend/assets@22.8.1
  - @commercetools-frontend/babel-preset-mc-app@22.8.1
  - @commercetools-frontend/constants@22.8.1

## 22.8.0

### Minor Changes

- [#3175](https://github.com/commercetools/merchant-center-application-kit/pull/3175) [`bd9df94b5`](https://github.com/commercetools/merchant-center-application-kit/commit/bd9df94b565faf308f82bd39d6ca4ebf5892ed9f) Thanks [@CarlosCortizasCT](https://github.com/CarlosCortizasCT)! - Support loading and parsing of new config for Custom Views

### Patch Changes

- [#3157](https://github.com/commercetools/merchant-center-application-kit/pull/3157) [`b920f424c`](https://github.com/commercetools/merchant-center-application-kit/commit/b920f424c109a906cf8db7012fd65d4ec3a8e113) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update dependency vite to v4.1.5 [security]

- [#3082](https://github.com/commercetools/merchant-center-application-kit/pull/3082) [`e29ab64b6`](https://github.com/commercetools/merchant-center-application-kit/commit/e29ab64b6032ff42bdb2254ef4e57d16291a45db) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

- [#3224](https://github.com/commercetools/merchant-center-application-kit/pull/3224) [`bef02f8ac`](https://github.com/commercetools/merchant-center-application-kit/commit/bef02f8ac0185eb293e0d295f320f753cc0eff18) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update dependency graphql to v16.8.1 [security]

- Updated dependencies [[`cf560fbd4`](https://github.com/commercetools/merchant-center-application-kit/commit/cf560fbd47d284657e06fc27af9387b342557924), [`bd9df94b5`](https://github.com/commercetools/merchant-center-application-kit/commit/bd9df94b565faf308f82bd39d6ca4ebf5892ed9f), [`e29ab64b6`](https://github.com/commercetools/merchant-center-application-kit/commit/e29ab64b6032ff42bdb2254ef4e57d16291a45db), [`bd9df94b5`](https://github.com/commercetools/merchant-center-application-kit/commit/bd9df94b565faf308f82bd39d6ca4ebf5892ed9f), [`e29ab64b6`](https://github.com/commercetools/merchant-center-application-kit/commit/e29ab64b6032ff42bdb2254ef4e57d16291a45db), [`1986d18d1`](https://github.com/commercetools/merchant-center-application-kit/commit/1986d18d1b411013514df21cbb5966ffbe4b6178)]:
  - @commercetools-frontend/application-components@22.8.0
  - @commercetools-frontend/application-config@22.8.0
  - @commercetools-frontend/mc-html-template@22.8.0
  - @commercetools-frontend/constants@22.8.0
  - @commercetools-frontend/babel-preset-mc-app@22.8.0
  - @commercetools-frontend/mc-dev-authentication@22.8.0
  - @commercetools-frontend/assets@22.8.0

## 22.7.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-components@22.7.1
  - @commercetools-frontend/application-config@22.7.1
  - @commercetools-frontend/assets@22.7.1
  - @commercetools-frontend/babel-preset-mc-app@22.7.1
  - @commercetools-frontend/constants@22.7.1
  - @commercetools-frontend/mc-dev-authentication@22.7.1
  - @commercetools-frontend/mc-html-template@22.7.1

## 22.7.0

### Patch Changes

- [#3178](https://github.com/commercetools/merchant-center-application-kit/pull/3178) [`e301f79f9`](https://github.com/commercetools/merchant-center-application-kit/commit/e301f79f900d3ffdcfbb9f8064fffddb40a54590) Thanks [@emmenko](https://github.com/emmenko)! - Adjust the dev auth server compat with HTTP request / response options

- Updated dependencies [[`a6ebc4d1b`](https://github.com/commercetools/merchant-center-application-kit/commit/a6ebc4d1ba265bf21a1ee33f0311a3eb6fca20c0), [`c3a7893c0`](https://github.com/commercetools/merchant-center-application-kit/commit/c3a7893c07bde119a7874ac56337e3e7720b1b01), [`bf2df5683`](https://github.com/commercetools/merchant-center-application-kit/commit/bf2df568398e8b7558405df954166aefd8d1f963), [`9224192b8`](https://github.com/commercetools/merchant-center-application-kit/commit/9224192b86e3c716d4f2374e011106af35462e84), [`69667013c`](https://github.com/commercetools/merchant-center-application-kit/commit/69667013c73636d0d0ce7ac97da3780a004ff7b6), [`69667013c`](https://github.com/commercetools/merchant-center-application-kit/commit/69667013c73636d0d0ce7ac97da3780a004ff7b6), [`e301f79f9`](https://github.com/commercetools/merchant-center-application-kit/commit/e301f79f900d3ffdcfbb9f8064fffddb40a54590)]:
  - @commercetools-frontend/application-components@22.7.0
  - @commercetools-frontend/application-config@22.7.0
  - @commercetools-frontend/constants@22.7.0
  - @commercetools-frontend/mc-dev-authentication@22.7.0
  - @commercetools-frontend/mc-html-template@22.7.0
  - @commercetools-frontend/assets@22.7.0
  - @commercetools-frontend/babel-preset-mc-app@22.7.0

## 22.6.0

### Patch Changes

- Updated dependencies [[`34c2e4e06`](https://github.com/commercetools/merchant-center-application-kit/commit/34c2e4e06db4fcd0e228cc77ccb5c20d0879766f), [`2fef66247`](https://github.com/commercetools/merchant-center-application-kit/commit/2fef66247ff08f225dfa03f75f3aaf640659f32b)]:
  - @commercetools-frontend/mc-html-template@22.6.0
  - @commercetools-frontend/constants@22.6.0
  - @commercetools-frontend/application-components@22.6.0
  - @commercetools-frontend/application-config@22.6.0
  - @commercetools-frontend/assets@22.6.0
  - @commercetools-frontend/babel-preset-mc-app@22.6.0
  - @commercetools-frontend/mc-dev-authentication@22.6.0

## 22.5.0

### Patch Changes

- [#3154](https://github.com/commercetools/merchant-center-application-kit/pull/3154) [`4343c8392`](https://github.com/commercetools/merchant-center-application-kit/commit/4343c83928537fdfaf23b64704f2a93718ebc853) Thanks [@emmenko](https://github.com/emmenko)! - Send the `x-application-id` header when using the MC API

- [#3152](https://github.com/commercetools/merchant-center-application-kit/pull/3152) [`064bb2fa8`](https://github.com/commercetools/merchant-center-application-kit/commit/064bb2fa89f228d11c5b9e03f049084653a7e2c5) Thanks [@kark](https://github.com/kark)! - Fix playground in dev mode by downgrading `vite` to `v4.1.4`

- [#3135](https://github.com/commercetools/merchant-center-application-kit/pull/3135) [`6c4094e0e`](https://github.com/commercetools/merchant-center-application-kit/commit/6c4094e0e99461b860e3a2eda7b47094858ea329) Thanks [@renovate](https://github.com/apps/renovate)! - Update `@tsconfig/node16` dependency.

- Updated dependencies [[`a90891658`](https://github.com/commercetools/merchant-center-application-kit/commit/a90891658959affac8d15dfae446125e69d3ecd4), [`bcfe23393`](https://github.com/commercetools/merchant-center-application-kit/commit/bcfe23393d3c9ed26fd2e1c36d3c610c359dec2e), [`6c4094e0e`](https://github.com/commercetools/merchant-center-application-kit/commit/6c4094e0e99461b860e3a2eda7b47094858ea329), [`6cef91c8e`](https://github.com/commercetools/merchant-center-application-kit/commit/6cef91c8e3e18c7ea4ab55d42a7df2dbf72f5a1e), [`6b6f15623`](https://github.com/commercetools/merchant-center-application-kit/commit/6b6f15623f06dc7a301bbdddee2757303dd223d9)]:
  - @commercetools-frontend/application-components@22.5.0
  - @commercetools-frontend/application-config@22.5.0
  - @commercetools-frontend/mc-dev-authentication@22.5.0
  - @commercetools-frontend/mc-html-template@22.5.0
  - @commercetools-frontend/constants@22.5.0
  - @commercetools-frontend/assets@22.5.0
  - @commercetools-frontend/babel-preset-mc-app@22.5.0

## 22.4.0

### Minor Changes

- [#3102](https://github.com/commercetools/merchant-center-application-kit/pull/3102) [`55e81421c`](https://github.com/commercetools/merchant-center-application-kit/commit/55e81421c10774f991ca70c849179d69c647b547) Thanks [@renovate](https://github.com/apps/renovate)! - Update `rimraf` dependency.

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-components@22.4.0
  - @commercetools-frontend/application-config@22.4.0
  - @commercetools-frontend/assets@22.4.0
  - @commercetools-frontend/babel-preset-mc-app@22.4.0
  - @commercetools-frontend/constants@22.4.0
  - @commercetools-frontend/mc-dev-authentication@22.4.0
  - @commercetools-frontend/mc-html-template@22.4.0

## 22.3.4

### Patch Changes

- Updated dependencies [[`439abfe18`](https://github.com/commercetools/merchant-center-application-kit/commit/439abfe1816b87a232c0550e2bc4d91f11c58b0b)]:
  - @commercetools-frontend/application-components@22.3.4
  - @commercetools-frontend/application-config@22.3.4
  - @commercetools-frontend/assets@22.3.4
  - @commercetools-frontend/babel-preset-mc-app@22.3.4
  - @commercetools-frontend/constants@22.3.4
  - @commercetools-frontend/mc-dev-authentication@22.3.4
  - @commercetools-frontend/mc-html-template@22.3.4

## 22.3.3

### Patch Changes

- Updated dependencies [[`0918b4620`](https://github.com/commercetools/merchant-center-application-kit/commit/0918b46208e60b36f5ed071d65879e2902900da7)]:
  - @commercetools-frontend/application-components@22.3.3
  - @commercetools-frontend/application-config@22.3.3
  - @commercetools-frontend/assets@22.3.3
  - @commercetools-frontend/babel-preset-mc-app@22.3.3
  - @commercetools-frontend/constants@22.3.3
  - @commercetools-frontend/mc-dev-authentication@22.3.3
  - @commercetools-frontend/mc-html-template@22.3.3

## 22.3.2

### Patch Changes

- [#3108](https://github.com/commercetools/merchant-center-application-kit/pull/3108) [`276707e12`](https://github.com/commercetools/merchant-center-application-kit/commit/276707e127f4c3c36b4baad8ce101a6bf73bc604) Thanks [@renovate](https://github.com/apps/renovate)! - Update `vite` to `4.3.9`

- Updated dependencies [[`7d2221314`](https://github.com/commercetools/merchant-center-application-kit/commit/7d222131415179fb4cdda81d3841ee61f60b62f4), [`14f31aae4`](https://github.com/commercetools/merchant-center-application-kit/commit/14f31aae4aa55b30c3b46ac670ef711d13461d1e)]:
  - @commercetools-frontend/application-components@22.3.2
  - @commercetools-frontend/application-config@22.3.2
  - @commercetools-frontend/assets@22.3.2
  - @commercetools-frontend/babel-preset-mc-app@22.3.2
  - @commercetools-frontend/constants@22.3.2
  - @commercetools-frontend/mc-dev-authentication@22.3.2
  - @commercetools-frontend/mc-html-template@22.3.2

## 22.3.1

### Patch Changes

- Updated dependencies [[`8e814adfb`](https://github.com/commercetools/merchant-center-application-kit/commit/8e814adfbc09daadc884dac78be4a5e5c0d5492c), [`e21250f2a`](https://github.com/commercetools/merchant-center-application-kit/commit/e21250f2ae8973a290bc12a0ddb85f077a31f11e), [`b38784748`](https://github.com/commercetools/merchant-center-application-kit/commit/b387847485f79c48a1c026a23afb45f5a77877aa), [`0c391fba4`](https://github.com/commercetools/merchant-center-application-kit/commit/0c391fba458c2cf279aa6dbe50ec31386042b6e3), [`d8b48486a`](https://github.com/commercetools/merchant-center-application-kit/commit/d8b48486a46bc9638544ca88e1cac588c88e8be9)]:
  - @commercetools-frontend/application-components@22.3.1
  - @commercetools-frontend/assets@22.3.1
  - @commercetools-frontend/application-config@22.3.1
  - @commercetools-frontend/mc-dev-authentication@22.3.1
  - @commercetools-frontend/mc-html-template@22.3.1
  - @commercetools-frontend/babel-preset-mc-app@22.3.1
  - @commercetools-frontend/constants@22.3.1

## 22.3.0

### Minor Changes

- [#2976](https://github.com/commercetools/merchant-center-application-kit/pull/2976) [`9add8f46b`](https://github.com/commercetools/merchant-center-application-kit/commit/9add8f46b668fb95b2c966a087bfb00c807ab55e) Thanks [@emmenko](https://github.com/emmenko)! - We migrate from Yarn to Pnpm as the package manager for the App Kit repository. As a result of it there were several packages that didn't specify all the needed dependencies. This is fixed now.

### Patch Changes

- [#3061](https://github.com/commercetools/merchant-center-application-kit/pull/3061) [`448774957`](https://github.com/commercetools/merchant-center-application-kit/commit/44877495721371ae251e11f6b7d926344cfeae0b) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies.

- Updated dependencies [[`448774957`](https://github.com/commercetools/merchant-center-application-kit/commit/44877495721371ae251e11f6b7d926344cfeae0b), [`9add8f46b`](https://github.com/commercetools/merchant-center-application-kit/commit/9add8f46b668fb95b2c966a087bfb00c807ab55e)]:
  - @commercetools-frontend/application-components@22.3.0
  - @commercetools-frontend/mc-dev-authentication@22.3.0
  - @commercetools-frontend/application-config@22.3.0
  - @commercetools-frontend/mc-html-template@22.3.0
  - @commercetools-frontend/assets@22.3.0
  - @commercetools-frontend/babel-preset-mc-app@22.3.0
  - @commercetools-frontend/constants@22.3.0

## 22.2.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@22.2.1
  - @commercetools-frontend/assets@22.2.1
  - @commercetools-frontend/babel-preset-mc-app@22.2.1
  - @commercetools-frontend/constants@22.2.1
  - @commercetools-frontend/mc-dev-authentication@22.2.1
  - @commercetools-frontend/mc-html-template@22.2.1

## 22.2.0

### Patch Changes

- [#2924](https://github.com/commercetools/merchant-center-application-kit/pull/2924) [`21242a2b9`](https://github.com/commercetools/merchant-center-application-kit/commit/21242a2b97b0122c8e07bec8d7c5420f60579760) Thanks [@emmenko](https://github.com/emmenko)! - Add opt-in support for production sourcemaps when using Vite, by defining the environment variable `ENABLE_EXPERIMENTAL_VITE_BUNDLER_SOURCEMAP=true`.

- Updated dependencies []:
  - @commercetools-frontend/application-config@22.2.0
  - @commercetools-frontend/assets@22.2.0
  - @commercetools-frontend/babel-preset-mc-app@22.2.0
  - @commercetools-frontend/constants@22.2.0
  - @commercetools-frontend/mc-dev-authentication@22.2.0
  - @commercetools-frontend/mc-html-template@22.2.0

## 22.1.0

### Patch Changes

- Updated dependencies [[`0df1cb8e1`](https://github.com/commercetools/merchant-center-application-kit/commit/0df1cb8e104efc7d6abd075c12d20165af9b4bc8)]:
  - @commercetools-frontend/assets@22.1.0
  - @commercetools-frontend/application-config@22.1.0
  - @commercetools-frontend/babel-preset-mc-app@22.1.0
  - @commercetools-frontend/constants@22.1.0
  - @commercetools-frontend/mc-dev-authentication@22.1.0
  - @commercetools-frontend/mc-html-template@22.1.0

## 22.0.1

### Patch Changes

- [#3033](https://github.com/commercetools/merchant-center-application-kit/pull/3033) [`6629d8470`](https://github.com/commercetools/merchant-center-application-kit/commit/6629d84708e94cae14df8d1ce3df1eb1f99e2023) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

- [#3060](https://github.com/commercetools/merchant-center-application-kit/pull/3060) [`7b188b153`](https://github.com/commercetools/merchant-center-application-kit/commit/7b188b1536a8f0e715aa126498a9a37d6bc92d7c) Thanks [@emmenko](https://github.com/emmenko)! - Update Vite dependencies

- Updated dependencies [[`6629d8470`](https://github.com/commercetools/merchant-center-application-kit/commit/6629d84708e94cae14df8d1ce3df1eb1f99e2023)]:
  - @commercetools-frontend/mc-html-template@22.0.1
  - @commercetools-frontend/application-config@22.0.1
  - @commercetools-frontend/assets@22.0.1
  - @commercetools-frontend/babel-preset-mc-app@22.0.1
  - @commercetools-frontend/constants@22.0.1
  - @commercetools-frontend/mc-dev-authentication@22.0.1

## 22.0.0

### Major Changes

- [#3039](https://github.com/commercetools/merchant-center-application-kit/pull/3039) [`76ba54c16`](https://github.com/commercetools/merchant-center-application-kit/commit/76ba54c164dbac75ef3e3962292933b06f4843e7) Thanks [@emmenko](https://github.com/emmenko)! - Drop support for Node.js `v14`. Make sure you use Node.js `v16` or `>=v18`.

### Minor Changes

- [#3029](https://github.com/commercetools/merchant-center-application-kit/pull/3029) [`2426a3849`](https://github.com/commercetools/merchant-center-application-kit/commit/2426a3849ac9f3e581e0d3e06df672391c5ce56e) Thanks [@emmenko](https://github.com/emmenko)! - Update UI Kit dependencies to v16

### Patch Changes

- Updated dependencies [[`968c3c4d2`](https://github.com/commercetools/merchant-center-application-kit/commit/968c3c4d21e0caeb98334f5d905213dbdd9b208d), [`76ba54c16`](https://github.com/commercetools/merchant-center-application-kit/commit/76ba54c164dbac75ef3e3962292933b06f4843e7), [`1f64ec6bd`](https://github.com/commercetools/merchant-center-application-kit/commit/1f64ec6bd4ad43a1a014b4faca2b2fc118618b84)]:
  - @commercetools-frontend/application-config@22.0.0
  - @commercetools-frontend/mc-dev-authentication@22.0.0
  - @commercetools-frontend/babel-preset-mc-app@22.0.0
  - @commercetools-frontend/mc-html-template@22.0.0
  - @commercetools-frontend/constants@22.0.0
  - @commercetools-frontend/assets@22.0.0

## 21.25.2

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@21.25.2
  - @commercetools-frontend/assets@21.25.2
  - @commercetools-frontend/babel-preset-mc-app@21.25.2
  - @commercetools-frontend/constants@21.25.2
  - @commercetools-frontend/mc-dev-authentication@21.25.2
  - @commercetools-frontend/mc-html-template@21.25.2

## 21.25.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@21.25.1
  - @commercetools-frontend/assets@21.25.1
  - @commercetools-frontend/babel-preset-mc-app@21.25.1
  - @commercetools-frontend/constants@21.25.1
  - @commercetools-frontend/mc-dev-authentication@21.25.1
  - @commercetools-frontend/mc-html-template@21.25.1

## 21.25.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@21.25.0
  - @commercetools-frontend/assets@21.25.0
  - @commercetools-frontend/babel-preset-mc-app@21.25.0
  - @commercetools-frontend/constants@21.25.0
  - @commercetools-frontend/mc-dev-authentication@21.25.0
  - @commercetools-frontend/mc-html-template@21.25.0

## 21.24.3

### Patch Changes

- Updated dependencies [[`dbacb0541`](https://github.com/commercetools/merchant-center-application-kit/commit/dbacb054178a1a27d4d3da1229560cc34fcb8eba)]:
  - @commercetools-frontend/assets@21.24.3
  - @commercetools-frontend/application-config@21.24.3
  - @commercetools-frontend/babel-preset-mc-app@21.24.3
  - @commercetools-frontend/constants@21.24.3
  - @commercetools-frontend/mc-dev-authentication@21.24.3
  - @commercetools-frontend/mc-html-template@21.24.3

## 21.24.2

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@21.24.2
  - @commercetools-frontend/assets@21.24.2
  - @commercetools-frontend/babel-preset-mc-app@21.24.2
  - @commercetools-frontend/constants@21.24.2
  - @commercetools-frontend/mc-dev-authentication@21.24.2
  - @commercetools-frontend/mc-html-template@21.24.2

## 21.24.1

### Patch Changes

- Updated dependencies [[`ec7abe2cb`](https://github.com/commercetools/merchant-center-application-kit/commit/ec7abe2cb61b7b07b485c5e8cce102139353e4c3)]:
  - @commercetools-frontend/assets@21.24.1
  - @commercetools-frontend/application-config@21.24.1
  - @commercetools-frontend/babel-preset-mc-app@21.24.1
  - @commercetools-frontend/constants@21.24.1
  - @commercetools-frontend/mc-dev-authentication@21.24.1
  - @commercetools-frontend/mc-html-template@21.24.1

## 21.24.0

### Patch Changes

- [#2992](https://github.com/commercetools/merchant-center-application-kit/pull/2992) [`e42f8d903`](https://github.com/commercetools/merchant-center-application-kit/commit/e42f8d9037626d51abc2b5611ff5939c549cca73) Thanks [@emmenko](https://github.com/emmenko)! - Reorder imports

- [#2992](https://github.com/commercetools/merchant-center-application-kit/pull/2992) [`e42f8d903`](https://github.com/commercetools/merchant-center-application-kit/commit/e42f8d9037626d51abc2b5611ff5939c549cca73) Thanks [@emmenko](https://github.com/emmenko)! - Missing types dependency

- [#2974](https://github.com/commercetools/merchant-center-application-kit/pull/2974) [`007cb8a04`](https://github.com/commercetools/merchant-center-application-kit/commit/007cb8a04d2d4813d6b1bd6001abd5e6b30c0de6) Thanks [@renovate](https://github.com/apps/renovate)! - Update all dependencies

- [#2999](https://github.com/commercetools/merchant-center-application-kit/pull/2999) [`975f3f505`](https://github.com/commercetools/merchant-center-application-kit/commit/975f3f505eb686d77b05e058dd9fea9ccd7f3e5e) Thanks [@renovate](https://github.com/apps/renovate)! - Update all dependencies

- Updated dependencies [[`e42f8d903`](https://github.com/commercetools/merchant-center-application-kit/commit/e42f8d9037626d51abc2b5611ff5939c549cca73), [`007cb8a04`](https://github.com/commercetools/merchant-center-application-kit/commit/007cb8a04d2d4813d6b1bd6001abd5e6b30c0de6), [`a78e9684d`](https://github.com/commercetools/merchant-center-application-kit/commit/a78e9684d038b0c708d52338fc052e9e6d8fe440), [`7074d035c`](https://github.com/commercetools/merchant-center-application-kit/commit/7074d035c1c540b330bd772355ed9e30d522a2c5), [`da89fae2b`](https://github.com/commercetools/merchant-center-application-kit/commit/da89fae2b86a09a1cbb004250141b9cb49ec3da7), [`0cd9bf7dc`](https://github.com/commercetools/merchant-center-application-kit/commit/0cd9bf7dcb192e87a26ca4ed5b164ff3e1333b9c), [`9b20f5c15`](https://github.com/commercetools/merchant-center-application-kit/commit/9b20f5c1520a85c2f84d700e591e414e98c427e9)]:
  - @commercetools-frontend/mc-dev-authentication@21.24.0
  - @commercetools-frontend/application-config@21.24.0
  - @commercetools-frontend/mc-html-template@21.24.0
  - @commercetools-frontend/babel-preset-mc-app@21.24.0
  - @commercetools-frontend/assets@21.24.0
  - @commercetools-frontend/constants@21.24.0

## 21.23.10

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@21.23.10
  - @commercetools-frontend/assets@21.23.10
  - @commercetools-frontend/babel-preset-mc-app@21.23.10
  - @commercetools-frontend/constants@21.23.10
  - @commercetools-frontend/mc-dev-authentication@21.23.10
  - @commercetools-frontend/mc-html-template@21.23.10

## 21.23.9

### Patch Changes

- [#2979](https://github.com/commercetools/merchant-center-application-kit/pull/2979) [`6dcd48525`](https://github.com/commercetools/merchant-center-application-kit/commit/6dcd48525a9943ea7348345f32ae218a5154867b) Thanks [@emmenko](https://github.com/emmenko)! - Refine engine version requirements for Nodejs to be `14.x || >=16.0.0`

- Updated dependencies [[`6dcd48525`](https://github.com/commercetools/merchant-center-application-kit/commit/6dcd48525a9943ea7348345f32ae218a5154867b)]:
  - @commercetools-frontend/mc-dev-authentication@21.23.9
  - @commercetools-frontend/babel-preset-mc-app@21.23.9
  - @commercetools-frontend/application-config@21.23.9
  - @commercetools-frontend/mc-html-template@21.23.9
  - @commercetools-frontend/assets@21.23.9
  - @commercetools-frontend/constants@21.23.9

## 21.23.8

### Patch Changes

- Updated dependencies [[`bca4133da`](https://github.com/commercetools/merchant-center-application-kit/commit/bca4133da13688224863e2acfbd6cfd58746f3aa), [`78c6ad44c`](https://github.com/commercetools/merchant-center-application-kit/commit/78c6ad44cd37fd6076c2c0bdfc0e6ddd59465bbc)]:
  - @commercetools-frontend/mc-dev-authentication@21.23.8
  - @commercetools-frontend/constants@21.23.8
  - @commercetools-frontend/mc-html-template@21.23.8
  - @commercetools-frontend/application-config@21.23.8
  - @commercetools-frontend/assets@21.23.8
  - @commercetools-frontend/babel-preset-mc-app@21.23.8

## 21.23.7

### Patch Changes

- [#2958](https://github.com/commercetools/merchant-center-application-kit/pull/2958) [`c8069d85d`](https://github.com/commercetools/merchant-center-application-kit/commit/c8069d85d8218578f1a863a531cb2c3e76551eeb) Thanks [@kark](https://github.com/kark)! - Replace `rcfile` for reading Prettier config with Prettier API

- [#2960](https://github.com/commercetools/merchant-center-application-kit/pull/2960) [`4377b3642`](https://github.com/commercetools/merchant-center-application-kit/commit/4377b3642c08fd9480016a287a18ada780191ad6) Thanks [@emmenko](https://github.com/emmenko)! - Update dependencies

- Updated dependencies [[`4377b3642`](https://github.com/commercetools/merchant-center-application-kit/commit/4377b3642c08fd9480016a287a18ada780191ad6)]:
  - @commercetools-frontend/mc-dev-authentication@21.23.7
  - @commercetools-frontend/babel-preset-mc-app@21.23.7
  - @commercetools-frontend/application-config@21.23.7
  - @commercetools-frontend/mc-html-template@21.23.7
  - @commercetools-frontend/constants@21.23.7
  - @commercetools-frontend/assets@21.23.7

## 21.23.6

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@21.23.6
  - @commercetools-frontend/assets@21.23.6
  - @commercetools-frontend/babel-preset-mc-app@21.23.6
  - @commercetools-frontend/constants@21.23.6
  - @commercetools-frontend/mc-dev-authentication@21.23.6
  - @commercetools-frontend/mc-html-template@21.23.6

## 21.23.5

### Patch Changes

- Updated dependencies [[`ff5542f5d`](https://github.com/commercetools/merchant-center-application-kit/commit/ff5542f5d94c5d868b6c7a0cfae72daac362f7ee)]:
  - @commercetools-frontend/assets@21.23.5
  - @commercetools-frontend/application-config@21.23.5
  - @commercetools-frontend/babel-preset-mc-app@21.23.5
  - @commercetools-frontend/constants@21.23.5
  - @commercetools-frontend/mc-dev-authentication@21.23.5
  - @commercetools-frontend/mc-html-template@21.23.5

## 21.23.4

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@21.23.4
  - @commercetools-frontend/assets@21.23.4
  - @commercetools-frontend/babel-preset-mc-app@21.23.4
  - @commercetools-frontend/constants@21.23.4
  - @commercetools-frontend/mc-dev-authentication@21.23.4
  - @commercetools-frontend/mc-html-template@21.23.4

## 21.23.3

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@21.23.3
  - @commercetools-frontend/assets@21.23.3
  - @commercetools-frontend/babel-preset-mc-app@21.23.3
  - @commercetools-frontend/constants@21.23.3
  - @commercetools-frontend/mc-dev-authentication@21.23.3
  - @commercetools-frontend/mc-html-template@21.23.3

## 21.23.2

### Patch Changes

- Updated dependencies [[`3c8431579`](https://github.com/commercetools/merchant-center-application-kit/commit/3c8431579d15862dda832373a77fc56d3b425452)]:
  - @commercetools-frontend/assets@21.23.2
  - @commercetools-frontend/application-config@21.23.2
  - @commercetools-frontend/babel-preset-mc-app@21.23.2
  - @commercetools-frontend/constants@21.23.2
  - @commercetools-frontend/mc-dev-authentication@21.23.2
  - @commercetools-frontend/mc-html-template@21.23.2

## 21.23.1

### Patch Changes

- Updated dependencies [[`233c7edfc`](https://github.com/commercetools/merchant-center-application-kit/commit/233c7edfcc8d1df330cf42c7c4dd53631bb20ecf)]:
  - @commercetools-frontend/assets@21.23.1
  - @commercetools-frontend/application-config@21.23.1
  - @commercetools-frontend/babel-preset-mc-app@21.23.1
  - @commercetools-frontend/constants@21.23.1
  - @commercetools-frontend/mc-dev-authentication@21.23.1
  - @commercetools-frontend/mc-html-template@21.23.1

## 21.23.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@21.23.0
  - @commercetools-frontend/assets@21.23.0
  - @commercetools-frontend/babel-preset-mc-app@21.23.0
  - @commercetools-frontend/constants@21.23.0
  - @commercetools-frontend/mc-dev-authentication@21.23.0
  - @commercetools-frontend/mc-html-template@21.23.0

## 21.22.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@21.22.1
  - @commercetools-frontend/assets@21.22.1
  - @commercetools-frontend/babel-preset-mc-app@21.22.1
  - @commercetools-frontend/constants@21.22.1
  - @commercetools-frontend/mc-dev-authentication@21.22.1
  - @commercetools-frontend/mc-html-template@21.22.1

## 21.22.0

### Patch Changes

- [#2911](https://github.com/commercetools/merchant-center-application-kit/pull/2911) [`5db3e57a7`](https://github.com/commercetools/merchant-center-application-kit/commit/5db3e57a7a76b3b608c495fc12fcb9c573c99917) Thanks [@emmenko](https://github.com/emmenko)! - Upgrade Vite to v4 and Rollup to v5

- Updated dependencies [[`caee9e27e`](https://github.com/commercetools/merchant-center-application-kit/commit/caee9e27e76ca6bef05388d8cc11c754bfe773b9)]:
  - @commercetools-frontend/assets@21.22.0
  - @commercetools-frontend/application-config@21.22.0
  - @commercetools-frontend/babel-preset-mc-app@21.22.0
  - @commercetools-frontend/constants@21.22.0
  - @commercetools-frontend/mc-dev-authentication@21.22.0
  - @commercetools-frontend/mc-html-template@21.22.0

## 21.21.2

### Patch Changes

- [#2918](https://github.com/commercetools/merchant-center-application-kit/pull/2918) [`e52e8a782`](https://github.com/commercetools/merchant-center-application-kit/commit/e52e8a78228677cad28f1649bc4b1af473308a9a) Thanks [@emmenko](https://github.com/emmenko)! - Revert using `workspace:` protocol

- Updated dependencies [[`e52e8a782`](https://github.com/commercetools/merchant-center-application-kit/commit/e52e8a78228677cad28f1649bc4b1af473308a9a)]:
  - @commercetools-frontend/application-config@21.21.2
  - @commercetools-frontend/mc-dev-authentication@21.21.2
  - @commercetools-frontend/mc-html-template@21.21.2
  - @commercetools-frontend/assets@21.21.2
  - @commercetools-frontend/babel-preset-mc-app@21.21.2
  - @commercetools-frontend/constants@21.21.2

## 21.21.1

### Patch Changes

- [#2881](https://github.com/commercetools/merchant-center-application-kit/pull/2881) [`e3ffe6c11`](https://github.com/commercetools/merchant-center-application-kit/commit/e3ffe6c11ff993296028219ab8c45562dc294963) Thanks [@emmenko](https://github.com/emmenko)! - Use `workspace:` version syntax for link workspace packages

- Updated dependencies [[`63dc7cd5f`](https://github.com/commercetools/merchant-center-application-kit/commit/63dc7cd5f5231a6ae28bad2d64df40a158aa5aab), [`e3ffe6c11`](https://github.com/commercetools/merchant-center-application-kit/commit/e3ffe6c11ff993296028219ab8c45562dc294963)]:
  - @commercetools-frontend/application-config@21.21.1
  - @commercetools-frontend/mc-html-template@21.21.1
  - @commercetools-frontend/mc-dev-authentication@21.21.1
  - @commercetools-frontend/assets@21.21.1
  - @commercetools-frontend/babel-preset-mc-app@21.21.1
  - @commercetools-frontend/constants@21.21.1

## 21.21.0

### Minor Changes

- [#2799](https://github.com/commercetools/merchant-center-application-kit/pull/2799) [`033d95e08`](https://github.com/commercetools/merchant-center-application-kit/commit/033d95e08143eec0ad36040f4989c744ba30302b) Thanks [@kark](https://github.com/kark)! - Enable configuring granular permissions in Custom Applications.

  Additional permissions are defined by adding permission groups in the Custom Application config. [See docs](https://docs.commercetools.com/custom-applications/concepts/oauth-scopes-and-user-permissions#permission-groups).

### Patch Changes

- Updated dependencies [[`033d95e08`](https://github.com/commercetools/merchant-center-application-kit/commit/033d95e08143eec0ad36040f4989c744ba30302b)]:
  - @commercetools-frontend/application-config@21.21.0
  - @commercetools-frontend/constants@21.21.0
  - @commercetools-frontend/mc-dev-authentication@21.21.0
  - @commercetools-frontend/mc-html-template@21.21.0
  - @commercetools-frontend/assets@21.21.0
  - @commercetools-frontend/babel-preset-mc-app@21.21.0

## 21.20.5

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@21.20.5
  - @commercetools-frontend/assets@21.20.5
  - @commercetools-frontend/babel-preset-mc-app@21.20.5
  - @commercetools-frontend/constants@21.20.5
  - @commercetools-frontend/mc-dev-authentication@21.20.5
  - @commercetools-frontend/mc-html-template@21.20.5

## 21.20.4

### Patch Changes

- [#2903](https://github.com/commercetools/merchant-center-application-kit/pull/2903) [`3d46e9fb7`](https://github.com/commercetools/merchant-center-application-kit/commit/3d46e9fb7ddb8cd73f3297fc269771a350f9e19f) Thanks [@emmenko](https://github.com/emmenko)! - Add `@babel/plugin-proposal-do-expressions` plugin to Vite config

- Updated dependencies []:
  - @commercetools-frontend/application-config@21.20.4
  - @commercetools-frontend/assets@21.20.4
  - @commercetools-frontend/babel-preset-mc-app@21.20.4
  - @commercetools-frontend/constants@21.20.4
  - @commercetools-frontend/mc-dev-authentication@21.20.4
  - @commercetools-frontend/mc-html-template@21.20.4

## 21.20.3

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@21.20.3
  - @commercetools-frontend/assets@21.20.3
  - @commercetools-frontend/babel-preset-mc-app@21.20.3
  - @commercetools-frontend/constants@21.20.3
  - @commercetools-frontend/mc-dev-authentication@21.20.3
  - @commercetools-frontend/mc-html-template@21.20.3

## 21.20.2

### Patch Changes

- Updated dependencies [[`66acf9b96`](https://github.com/commercetools/merchant-center-application-kit/commit/66acf9b966c3eaaa410c2298dbfba45d959f528b)]:
  - @commercetools-frontend/mc-html-template@21.20.2
  - @commercetools-frontend/application-config@21.20.2
  - @commercetools-frontend/assets@21.20.2
  - @commercetools-frontend/babel-preset-mc-app@21.20.2
  - @commercetools-frontend/constants@21.20.2
  - @commercetools-frontend/mc-dev-authentication@21.20.2

## 21.20.1

### Patch Changes

- [#2887](https://github.com/commercetools/merchant-center-application-kit/pull/2887) [`b0a35ec80`](https://github.com/commercetools/merchant-center-application-kit/commit/b0a35ec8087cc8f428ccc55afa7a1ed2e83953de) Thanks [@emmenko](https://github.com/emmenko)! - Treat `*.css` imports as side effects in Webpack loaders

- Updated dependencies []:
  - @commercetools-frontend/application-config@21.20.1
  - @commercetools-frontend/assets@21.20.1
  - @commercetools-frontend/babel-preset-mc-app@21.20.1
  - @commercetools-frontend/constants@21.20.1
  - @commercetools-frontend/mc-dev-authentication@21.20.1
  - @commercetools-frontend/mc-html-template@21.20.1

## 21.20.0

### Patch Changes

- Updated dependencies [[`403e072b7`](https://github.com/commercetools/merchant-center-application-kit/commit/403e072b78e7ac63eff58b8e6372c137500fe2a5)]:
  - @commercetools-frontend/mc-html-template@21.20.0
  - @commercetools-frontend/application-config@21.20.0
  - @commercetools-frontend/assets@21.20.0
  - @commercetools-frontend/babel-preset-mc-app@21.20.0
  - @commercetools-frontend/constants@21.20.0
  - @commercetools-frontend/mc-dev-authentication@21.20.0

## 21.19.0

### Minor Changes

- [#2864](https://github.com/commercetools/merchant-center-application-kit/pull/2864) [`bbfdd8478`](https://github.com/commercetools/merchant-center-application-kit/commit/bbfdd8478776dca2e4a2a13ce0b5866ec51dbcc8) Thanks [@emmenko](https://github.com/emmenko)! - The CLI command `config:sync` now attempts to automatically refresh the access token.

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@21.19.0
  - @commercetools-frontend/assets@21.19.0
  - @commercetools-frontend/babel-preset-mc-app@21.19.0
  - @commercetools-frontend/constants@21.19.0
  - @commercetools-frontend/mc-dev-authentication@21.19.0
  - @commercetools-frontend/mc-html-template@21.19.0

## 21.18.1

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@21.18.1
  - @commercetools-frontend/assets@21.18.1
  - @commercetools-frontend/babel-preset-mc-app@21.18.1
  - @commercetools-frontend/constants@21.18.1
  - @commercetools-frontend/mc-dev-authentication@21.18.1
  - @commercetools-frontend/mc-html-template@21.18.1

## 21.18.0

### Patch Changes

- [#2862](https://github.com/commercetools/merchant-center-application-kit/pull/2862) [`836c86aa1`](https://github.com/commercetools/merchant-center-application-kit/commit/836c86aa187125e0670b2248619a1cbaa094bec2) Thanks [@emmenko](https://github.com/emmenko)! - Sanitize SVG icon only when comparing diffs, as the icon is sanitized in the API. Expose the `sanitizeSvg` logic from the `@commercetools-frontend/application-config`.

- [#2837](https://github.com/commercetools/merchant-center-application-kit/pull/2837) [`3959ed2a0`](https://github.com/commercetools/merchant-center-application-kit/commit/3959ed2a0012077b6366c3a22c749fe7d6e74784) Thanks [@renovate](https://github.com/apps/renovate)! - Update all dependencies

- Updated dependencies [[`84c29cebe`](https://github.com/commercetools/merchant-center-application-kit/commit/84c29cebee389ff246fb1d48e2997c8c529a4750), [`836c86aa1`](https://github.com/commercetools/merchant-center-application-kit/commit/836c86aa187125e0670b2248619a1cbaa094bec2), [`3959ed2a0`](https://github.com/commercetools/merchant-center-application-kit/commit/3959ed2a0012077b6366c3a22c749fe7d6e74784), [`53d2c287f`](https://github.com/commercetools/merchant-center-application-kit/commit/53d2c287f7572769b3038893469cde81ef987c39)]:
  - @commercetools-frontend/application-config@21.18.0
  - @commercetools-frontend/mc-dev-authentication@21.18.0
  - @commercetools-frontend/mc-html-template@21.18.0
  - @commercetools-frontend/assets@21.18.0
  - @commercetools-frontend/babel-preset-mc-app@21.18.0
  - @commercetools-frontend/constants@21.18.0

## 21.17.0

### Patch Changes

- [#2839](https://github.com/commercetools/merchant-center-application-kit/pull/2839) [`f5eb8d77c`](https://github.com/commercetools/merchant-center-application-kit/commit/f5eb8d77c606e624e6cfc2cfad3da1eaeff5fdd6) Thanks [@CarlosCortizasCT](https://github.com/CarlosCortizasCT)! - Update `ui-kit` dependencies

- Updated dependencies []:
  - @commercetools-frontend/application-config@21.17.0
  - @commercetools-frontend/assets@21.17.0
  - @commercetools-frontend/babel-preset-mc-app@21.17.0
  - @commercetools-frontend/constants@21.17.0
  - @commercetools-frontend/mc-dev-authentication@21.17.0
  - @commercetools-frontend/mc-html-template@21.17.0

## 21.16.0

### Patch Changes

- [#2580](https://github.com/commercetools/merchant-center-application-kit/pull/2580) [`1c40c40c9`](https://github.com/commercetools/merchant-center-application-kit/commit/1c40c40c947574ba24b411c9376640bb18c489ac) Thanks [@renovate](https://github.com/apps/renovate)! - Update `@testing-library/react-hooks` package to version `8.0.0`.

- [#2826](https://github.com/commercetools/merchant-center-application-kit/pull/2826) [`11192ad4b`](https://github.com/commercetools/merchant-center-application-kit/commit/11192ad4bf186ff529255c68e95193a362308620) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

- Updated dependencies [[`11192ad4b`](https://github.com/commercetools/merchant-center-application-kit/commit/11192ad4bf186ff529255c68e95193a362308620)]:
  - @commercetools-frontend/mc-html-template@21.16.0
  - @commercetools-frontend/application-config@21.16.0
  - @commercetools-frontend/assets@21.16.0
  - @commercetools-frontend/babel-preset-mc-app@21.16.0
  - @commercetools-frontend/constants@21.16.0
  - @commercetools-frontend/mc-dev-authentication@21.16.0

## 21.15.0

### Patch Changes

- [#2810](https://github.com/commercetools/merchant-center-application-kit/pull/2810) [`0e49a78f8`](https://github.com/commercetools/merchant-center-application-kit/commit/0e49a78f8e3b228a9b0bb3d90781aa8e940de4bc) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

- Updated dependencies []:
  - @commercetools-frontend/application-config@21.15.0
  - @commercetools-frontend/assets@21.15.0
  - @commercetools-frontend/babel-preset-mc-app@21.15.0
  - @commercetools-frontend/constants@21.15.0
  - @commercetools-frontend/mc-dev-authentication@21.15.0
  - @commercetools-frontend/mc-html-template@21.15.0

## 21.14.3

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@21.14.3
  - @commercetools-frontend/assets@21.14.3
  - @commercetools-frontend/babel-preset-mc-app@21.14.3
  - @commercetools-frontend/constants@21.14.3
  - @commercetools-frontend/mc-dev-authentication@21.14.3
  - @commercetools-frontend/mc-html-template@21.14.3

## 21.14.2

### Patch Changes

- [#2776](https://github.com/commercetools/merchant-center-application-kit/pull/2776) [`00d9edcb4`](https://github.com/commercetools/merchant-center-application-kit/commit/00d9edcb49a144797ba3690db012e429e88a30fa) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

- Updated dependencies [[`00d9edcb4`](https://github.com/commercetools/merchant-center-application-kit/commit/00d9edcb49a144797ba3690db012e429e88a30fa)]:
  - @commercetools-frontend/application-config@21.14.2
  - @commercetools-frontend/babel-preset-mc-app@21.14.2
  - @commercetools-frontend/constants@21.14.2
  - @commercetools-frontend/mc-dev-authentication@21.14.2
  - @commercetools-frontend/mc-html-template@21.14.2
  - @commercetools-frontend/assets@21.14.2

## 21.14.1

### Patch Changes

- Updated dependencies [[`91c0da4f9`](https://github.com/commercetools/merchant-center-application-kit/commit/91c0da4f9afa92e44a22c8c3af38f545488d5e44)]:
  - @commercetools-frontend/application-config@21.14.1
  - @commercetools-frontend/mc-dev-authentication@21.14.1
  - @commercetools-frontend/mc-html-template@21.14.1
  - @commercetools-frontend/assets@21.14.1
  - @commercetools-frontend/babel-preset-mc-app@21.14.1
  - @commercetools-frontend/constants@21.14.1

## 21.14.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@21.14.0
  - @commercetools-frontend/assets@21.14.0
  - @commercetools-frontend/babel-preset-mc-app@21.14.0
  - @commercetools-frontend/constants@21.14.0
  - @commercetools-frontend/mc-dev-authentication@21.14.0
  - @commercetools-frontend/mc-html-template@21.14.0

## 21.13.1

### Patch Changes

- [`482ad98ee`](https://github.com/commercetools/merchant-center-application-kit/commit/482ad98eeb4570a583d58d476a7902ffe6cc2a94) Thanks [@emmenko](https://github.com/emmenko)! - Nothing changed, the previous release `21.13.0` had an issue publishing to NPM so we're bumping versions to trigger a new release.

- Updated dependencies [[`482ad98ee`](https://github.com/commercetools/merchant-center-application-kit/commit/482ad98eeb4570a583d58d476a7902ffe6cc2a94)]:
  - @commercetools-frontend/application-config@21.13.1
  - @commercetools-frontend/assets@21.13.1
  - @commercetools-frontend/babel-preset-mc-app@21.13.1
  - @commercetools-frontend/constants@21.13.1
  - @commercetools-frontend/mc-dev-authentication@21.13.1
  - @commercetools-frontend/mc-html-template@21.13.1

## 21.13.0

### Patch Changes

- [#2761](https://github.com/commercetools/merchant-center-application-kit/pull/2761) [`d012420e5`](https://github.com/commercetools/merchant-center-application-kit/commit/d012420e563b34a1678693f19905bdd79b2317e2) Thanks [@CarlosCortizasCT](https://github.com/CarlosCortizasCT)! - Update all dependencies

* [#2767](https://github.com/commercetools/merchant-center-application-kit/pull/2767) [`5614ec9d8`](https://github.com/commercetools/merchant-center-application-kit/commit/5614ec9d8b9fc9c40c92ff1fde0beacbc3290e5e) Thanks [@emmenko](https://github.com/emmenko)! - Avoid using deprecated fields when fetching application menu links

* Updated dependencies [[`d012420e5`](https://github.com/commercetools/merchant-center-application-kit/commit/d012420e563b34a1678693f19905bdd79b2317e2), [`7d97b459e`](https://github.com/commercetools/merchant-center-application-kit/commit/7d97b459e69186cec1df9d837aa265923176e34e)]:
  - @commercetools-frontend/application-config@21.13.0
  - @commercetools-frontend/mc-html-template@21.13.0
  - @commercetools-frontend/mc-dev-authentication@21.13.0
  - @commercetools-frontend/assets@21.13.0
  - @commercetools-frontend/babel-preset-mc-app@21.13.0
  - @commercetools-frontend/constants@21.13.0

## 21.12.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@21.12.0
  - @commercetools-frontend/assets@21.12.0
  - @commercetools-frontend/babel-preset-mc-app@21.12.0
  - @commercetools-frontend/constants@21.12.0
  - @commercetools-frontend/mc-dev-authentication@21.12.0
  - @commercetools-frontend/mc-html-template@21.12.0

## 21.11.0

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/application-config@21.11.0
  - @commercetools-frontend/assets@21.11.0
  - @commercetools-frontend/babel-preset-mc-app@21.11.0
  - @commercetools-frontend/constants@21.11.0
  - @commercetools-frontend/mc-dev-authentication@21.11.0
  - @commercetools-frontend/mc-html-template@21.11.0

## 21.10.0

### Patch Changes

- [#2666](https://github.com/commercetools/merchant-center-application-kit/pull/2666) [`f1ac3f0b`](https://github.com/commercetools/merchant-center-application-kit/commit/f1ac3f0b35eed8e3bb7e0003242cc5fa5d7d6944) Thanks [@emmenko](https://github.com/emmenko)! - Improve commands usage help text

- Updated dependencies [[`73977f3f`](https://github.com/commercetools/merchant-center-application-kit/commit/73977f3fcc52acd6195b698c37b8a9a80547670d)]:
  - @commercetools-frontend/constants@21.10.0
  - @commercetools-frontend/mc-html-template@21.10.0
  - @commercetools-frontend/application-config@21.10.0
  - @commercetools-frontend/assets@21.10.0
  - @commercetools-frontend/babel-preset-mc-app@21.10.0
  - @commercetools-frontend/mc-dev-authentication@21.10.0

## 21.9.0

### Minor Changes

- [#2695](https://github.com/commercetools/merchant-center-application-kit/pull/2695) [`de0980f9`](https://github.com/commercetools/merchant-center-application-kit/commit/de0980f9d151f3f0a98ddbf06e0629aaf03f5239) Thanks [@emmenko](https://github.com/emmenko)! - Update dependency `graphql` to `v16`.

### Patch Changes

- [#2687](https://github.com/commercetools/merchant-center-application-kit/pull/2687) [`2f414585`](https://github.com/commercetools/merchant-center-application-kit/commit/2f414585cc324cb483b49c8d1040845d3f231ba3) Thanks [@CarlosCortizasCT](https://github.com/CarlosCortizasCT)! - Fix loading missing `moment` locale metadata for certain user locales. Now dates are correctly formatted according to the selected locale.

* [#2705](https://github.com/commercetools/merchant-center-application-kit/pull/2705) [`abe2c475`](https://github.com/commercetools/merchant-center-application-kit/commit/abe2c475be2aff3781ac6151178aede1e0801f77) Thanks [@emmenko](https://github.com/emmenko)! - Update typescript dependencies

- [#2711](https://github.com/commercetools/merchant-center-application-kit/pull/2711) [`f0e79e44`](https://github.com/commercetools/merchant-center-application-kit/commit/f0e79e44ef15d305692f4292b78c3ff1b388f74d) Thanks [@emmenko](https://github.com/emmenko)! - Update experimental Vite support to v3.

* [#2706](https://github.com/commercetools/merchant-center-application-kit/pull/2706) [`28de0b59`](https://github.com/commercetools/merchant-center-application-kit/commit/28de0b59e8f3944eaef9000b517b384acfc4b98d) Thanks [@emmenko](https://github.com/emmenko)! - Update `msw` to `v0.44.0`

- [#2710](https://github.com/commercetools/merchant-center-application-kit/pull/2710) [`b34b0a4c`](https://github.com/commercetools/merchant-center-application-kit/commit/b34b0a4c23d57cc3210a20f77fea847915512543) Thanks [@emmenko](https://github.com/emmenko)! - Update PostCSS and Stylelint dependencies

* [#2702](https://github.com/commercetools/merchant-center-application-kit/pull/2702) [`69a1fe13`](https://github.com/commercetools/merchant-center-application-kit/commit/69a1fe13362188977c0a9df86754634fdc81a413) Thanks [@emmenko](https://github.com/emmenko)! - Update Babel dependencies

- [#2691](https://github.com/commercetools/merchant-center-application-kit/pull/2691) [`8367e1b7`](https://github.com/commercetools/merchant-center-application-kit/commit/8367e1b71777b29d328e037148439418a66c0a72) Thanks [@emmenko](https://github.com/emmenko)! - Add support in Vite config (experimental feature) to load `.react.svg` files as React components using the SVGR plugin.

- Updated dependencies [[`22fcb200`](https://github.com/commercetools/merchant-center-application-kit/commit/22fcb2007879bd8b10b0a5b70d02490162554e57), [`69a1fe13`](https://github.com/commercetools/merchant-center-application-kit/commit/69a1fe13362188977c0a9df86754634fdc81a413), [`8367e1b7`](https://github.com/commercetools/merchant-center-application-kit/commit/8367e1b71777b29d328e037148439418a66c0a72)]:
  - @commercetools-frontend/application-config@21.9.0
  - @commercetools-frontend/babel-preset-mc-app@21.9.0
  - @commercetools-frontend/constants@21.9.0
  - @commercetools-frontend/mc-dev-authentication@21.9.0
  - @commercetools-frontend/mc-html-template@21.9.0
  - @commercetools-frontend/assets@21.9.0

## 21.8.1

### Patch Changes

- [#2680](https://github.com/commercetools/merchant-center-application-kit/pull/2680) [`3c15d48c`](https://github.com/commercetools/merchant-center-application-kit/commit/3c15d48cbda9e92e50e91bafa34045c652a20550) Thanks [@emmenko](https://github.com/emmenko)! - Fix parsing of CLI options casing

- Updated dependencies []:
  - @commercetools-frontend/application-config@21.8.1
  - @commercetools-frontend/assets@21.8.1
  - @commercetools-frontend/babel-preset-mc-app@21.8.1
  - @commercetools-frontend/constants@21.8.1
  - @commercetools-frontend/mc-dev-authentication@21.8.1
  - @commercetools-frontend/mc-html-template@21.8.1

## 21.8.0

### Minor Changes

- [#2613](https://github.com/commercetools/merchant-center-application-kit/pull/2613) [`20e648d2`](https://github.com/commercetools/merchant-center-application-kit/commit/20e648d2d69ac9b909ae90946c4fe2274cdf7332) Thanks [@emmenko](https://github.com/emmenko)! - Migrate CLI to TypeScript.

  Internally, the CLI now uses [cac](https://github.com/cacjs/cac) to handle CLI commands and options.

  # Deprecated entry points

  Importing the function `createPostcssConfig` from the main entry point `@commercetools-frontend/mc-scripts` is now deprecated. Use the entry point `@commercetools-frontend/mc-scripts/postcss` instead.

  ```diff
  const {
    createPostcssConfig,
  -} = require('@commercetools-frontend/mc-scripts');
  +} = require('@commercetools-frontend/mc-scripts/postcss');
  ```

  Importing the functions `createWebpackConfigForDevelopment` and `createWebpackConfigForProduction` from the main entry point `@commercetools-frontend/mc-scripts` is now deprecated. Use the entry point `@commercetools-frontend/mc-scripts/webpack` instead.

  ```diff
  const {
    createWebpackConfigForDevelopment,
    createWebpackConfigForProduction,
  -} = require('@commercetools-frontend/mc-scripts');
  +} = require('@commercetools-frontend/mc-scripts/webpack');
  ```

### Patch Changes

- [#2661](https://github.com/commercetools/merchant-center-application-kit/pull/2661) [`43a9df21`](https://github.com/commercetools/merchant-center-application-kit/commit/43a9df2193000b49a0299c02d5218c50d71567ed) Thanks [@emmenko](https://github.com/emmenko)! - Drop the copyright year from the license files

- Updated dependencies [[`d6bfecf1`](https://github.com/commercetools/merchant-center-application-kit/commit/d6bfecf17c0a6a38330943cc5f195f1854248770), [`43a9df21`](https://github.com/commercetools/merchant-center-application-kit/commit/43a9df2193000b49a0299c02d5218c50d71567ed), [`20e648d2`](https://github.com/commercetools/merchant-center-application-kit/commit/20e648d2d69ac9b909ae90946c4fe2274cdf7332), [`81df396d`](https://github.com/commercetools/merchant-center-application-kit/commit/81df396daf0d28c6d3284436ae970d568fecc822)]:
  - @commercetools-frontend/application-config@21.8.0
  - @commercetools-frontend/assets@21.8.0
  - @commercetools-frontend/babel-preset-mc-app@21.8.0
  - @commercetools-frontend/constants@21.8.0
  - @commercetools-frontend/mc-html-template@21.8.0
  - @commercetools-frontend/mc-dev-authentication@21.8.0

## 21.7.0

### Patch Changes

- [#2626](https://github.com/commercetools/merchant-center-application-kit/pull/2626) [`eea4f5fa`](https://github.com/commercetools/merchant-center-application-kit/commit/eea4f5fa49f82b9065ca34d3aadb507449784e9f) Thanks [@emmenko](https://github.com/emmenko)! - Fix dev middleware usage for local login flow (internal usage only)"

* [#2630](https://github.com/commercetools/merchant-center-application-kit/pull/2630) [`c0516c5b`](https://github.com/commercetools/merchant-center-application-kit/commit/c0516c5be783faca108d2d9e7e112210de353465) Thanks [@emmenko](https://github.com/emmenko)! - > These changes are only relevant when using the experimental Vite bundler (`ENABLE_EXPERIMENTAL_VITE_BUNDLER=true`).

  Allow to load a Vite config in addition to the default config. This is useful for using extra Rollup/Vite plugins, or other Vite options.

* Updated dependencies [[`0b3ea758`](https://github.com/commercetools/merchant-center-application-kit/commit/0b3ea7585116df5e981609fc219491dc279b3028), [`eea4f5fa`](https://github.com/commercetools/merchant-center-application-kit/commit/eea4f5fa49f82b9065ca34d3aadb507449784e9f)]:
  - @commercetools-frontend/application-config@21.7.0
  - @commercetools-frontend/mc-dev-authentication@21.7.0
  - @commercetools-frontend/mc-html-template@21.7.0

## 21.6.0

### Minor Changes

- [#2535](https://github.com/commercetools/merchant-center-application-kit/pull/2535) [`dc5b02eb`](https://github.com/commercetools/merchant-center-application-kit/commit/dc5b02eb6d18e5f8e3904ce609f67306ef5c514c) Thanks [@Rhotimee](https://github.com/Rhotimee)! - The `config:sync` command now shows the diff changes before updating an existing Custom Application config.

### Patch Changes

- [#2555](https://github.com/commercetools/merchant-center-application-kit/pull/2555) [`0b7a3743`](https://github.com/commercetools/merchant-center-application-kit/commit/0b7a3743207172ace7f2b6893b9c7d61c351967b) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

* [#2585](https://github.com/commercetools/merchant-center-application-kit/pull/2585) [`8d3b7dd5`](https://github.com/commercetools/merchant-center-application-kit/commit/8d3b7dd558c90d41bd51e0a10666ab474bb0825d) Thanks [@Rhotimee](https://github.com/Rhotimee)! - Remove automatically updating local config application ID after a Custom Application is created.
  Instruct users to update the application ID themselves.
* Updated dependencies [[`b1515054`](https://github.com/commercetools/merchant-center-application-kit/commit/b15150542ee221a921f15896b7eda2267628ea57), [`5d0a461d`](https://github.com/commercetools/merchant-center-application-kit/commit/5d0a461d73d23938d4c42d48f985d28b2722019c), [`dc5b02eb`](https://github.com/commercetools/merchant-center-application-kit/commit/dc5b02eb6d18e5f8e3904ce609f67306ef5c514c)]:
  - @commercetools-frontend/mc-dev-authentication@21.6.0
  - @commercetools-frontend/application-config@21.6.0
  - @commercetools-frontend/mc-html-template@21.6.0

## 21.5.0

### Patch Changes

- Updated dependencies [[`3094da2f`](https://github.com/commercetools/merchant-center-application-kit/commit/3094da2fbe03fd8d5731836fa822d609dfccc84e), [`b38854ec`](https://github.com/commercetools/merchant-center-application-kit/commit/b38854ec1d65ba0afbf687bd1a38ca99579cc922), [`3180de7f`](https://github.com/commercetools/merchant-center-application-kit/commit/3180de7fc6a4da6b1925311b9e38bc8aad897e98), [`3180de7f`](https://github.com/commercetools/merchant-center-application-kit/commit/3180de7fc6a4da6b1925311b9e38bc8aad897e98)]:
  - @commercetools-frontend/application-config@21.5.0
  - @commercetools-frontend/mc-html-template@21.5.0
  - @commercetools-frontend/mc-dev-authentication@21.5.0

## 21.4.0

### Minor Changes

- [#2568](https://github.com/commercetools/merchant-center-application-kit/pull/2568) [`5bcf106a`](https://github.com/commercetools/merchant-center-application-kit/commit/5bcf106a1b82cb2854550a78280554abf1004c62) Thanks [@emmenko](https://github.com/emmenko)! - Enable opt-in support for using [Vite.js](https://vitejs.dev/) bundler. To enable it, set the environment variable `ENABLE_EXPERIMENTAL_VITE_BUNDLER="true"` in your dotenv file.

  # Why Vite

  Vite (French word for "quick", pronounced /vit/, like "veet") is a build tool that aims to provide a faster and leaner development experience for modern web projects.

  You can learn more about the rationale behind the project in the [Why Vite](https://vitejs.dev/guide/why.html) documentation.

  # Native ES Modules support

  Vite is optimized for using native [ES Modules](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules) via `<script type="module">` tags and ES Modules dynamic import.

  # CLI compatibility

  All the `mc-scripts` CLI commands are fully compatible with the new bundler, so you can continue using them as before.

  ## Unsupported features

  The `cdnUrl` value is not supported at the moment when using Vite.

  # Required file extensions

  Vite relies on the file extensions to determine how to process the file in the best possible way. For example, a file using JSX should use the extension `.jsx`, or `.tsx` for TypeScript.

  Up until now we didn't enforce this with Webpack, so using `.js` or `.jsx` works in both cases. If you are still using `.js` for files including the JSX syntax, you need to rename the file to `.jsx`.

  To help with the renaming, you can use our codemod `rename-js-to-jsx`:

  ```
  npx @commercetools-frontend/codemod rename-js-to-jsx 'src/**/*.js'
  ```

### Patch Changes

- Updated dependencies [[`5bcf106a`](https://github.com/commercetools/merchant-center-application-kit/commit/5bcf106a1b82cb2854550a78280554abf1004c62), [`5bcf106a`](https://github.com/commercetools/merchant-center-application-kit/commit/5bcf106a1b82cb2854550a78280554abf1004c62), [`5bcf106a`](https://github.com/commercetools/merchant-center-application-kit/commit/5bcf106a1b82cb2854550a78280554abf1004c62)]:
  - @commercetools-frontend/mc-dev-authentication@21.4.0
  - @commercetools-frontend/mc-html-template@21.4.0

## 21.3.4

### Patch Changes

- [#2544](https://github.com/commercetools/merchant-center-application-kit/pull/2544) [`08a689bb`](https://github.com/commercetools/merchant-center-application-kit/commit/08a689bb1861d41b2a6f573df91940d50aa28372) Thanks [@emmenko](https://github.com/emmenko)! - Fix problem with file name in Windows when name contains characters like `:`.

* [#2546](https://github.com/commercetools/merchant-center-application-kit/pull/2546) [`dc76e5a9`](https://github.com/commercetools/merchant-center-application-kit/commit/dc76e5a9a7f875dadf2ed5a11c48a1ddff7b431c) Thanks [@renovate](https://github.com/apps/renovate)! - Upgrade dependencies

* Updated dependencies [[`dc76e5a9`](https://github.com/commercetools/merchant-center-application-kit/commit/dc76e5a9a7f875dadf2ed5a11c48a1ddff7b431c)]:
  - @commercetools-frontend/application-config@21.3.4
  - @commercetools-frontend/babel-preset-mc-app@21.3.4
  - @commercetools-frontend/constants@21.3.4
  - @commercetools-frontend/mc-html-template@21.3.4

## 21.3.3

### Patch Changes

- Updated dependencies [[`602822c0`](https://github.com/commercetools/merchant-center-application-kit/commit/602822c03e7ee0bbefdf1385c6120ab3069efe80)]:
  - @commercetools-frontend/application-config@21.3.3
  - @commercetools-frontend/mc-html-template@21.3.3

## 21.3.2

### Patch Changes

- Updated dependencies [[`cc7c19d0`](https://github.com/commercetools/merchant-center-application-kit/commit/cc7c19d06e25002e0d35c072b6f9388dd61f87cb)]:
  - @commercetools-frontend/babel-preset-mc-app@21.3.2
  - @commercetools-frontend/application-config@21.3.2
  - @commercetools-frontend/mc-html-template@21.3.2

## 21.3.1

### Patch Changes

- [#2534](https://github.com/commercetools/merchant-center-application-kit/pull/2534) [`6b25e4ee`](https://github.com/commercetools/merchant-center-application-kit/commit/6b25e4ee9468f934e66b3ddf16883c0338bb35ea) Thanks [@emmenko](https://github.com/emmenko)! - Downgrade `react-refresh` to `v0.11.0`. This fixes a problem with starting the development server.

## 21.3.0

### Minor Changes

- [#2524](https://github.com/commercetools/merchant-center-application-kit/pull/2524) [`ea1bee4c`](https://github.com/commercetools/merchant-center-application-kit/commit/ea1bee4c8ac0a5bba82dfc596935d4d166faa779) Thanks [@Rhotimee](https://github.com/Rhotimee)! - Add new CLI command `mc-script config:sync`

  This command allows users to synchronize the local Custom Application config with the Merchant Center. The sync implies that a new Custom Application will be created or an existing one will be updated.

  Developers can use the `config:sync` command to automatically manage the configuration of a Custom Application from the config file instead of having to manually fill out the information in the Merchant Center.

  If a new Custom Application needs to be created, an interactive prompt will ask the user to select the Organization where the Custom Application should be configured to.

  Additionally, the Custom Application ID is automatically synced when running the `config:sync` command.

  Note that this command requires a valid API token. You can get one by using the `mc-scripts login` command.

  The command also supports a `--dry-run` option. If enabled, the command is exectured but does not send any mutation request. Instead, the request payload is logged.

* [#2506](https://github.com/commercetools/merchant-center-application-kit/pull/2506) [`b842c498`](https://github.com/commercetools/merchant-center-application-kit/commit/b842c498b04d4f24fbfa5880ceb92ff0edb34bae) Thanks [@Rhotimee](https://github.com/Rhotimee)! - Add a new CLI command `mc-scripts login`.

  This command enables users to log in to their Merchant Center account through the CLI. An interactive prompt will be displayed asking the user to enter the login credentials.

  Upon login, an API token is stored in the user's home directory `$HOME/.commercetools/mc-credentials.json`. The API token will be used by other CLI commands that require a valid API token.

### Patch Changes

- [#2520](https://github.com/commercetools/merchant-center-application-kit/pull/2520) [`6f3a2083`](https://github.com/commercetools/merchant-center-application-kit/commit/6f3a2083efac387e9a2994fbaaeb18914e739aa8) Thanks [@renovate](https://github.com/apps/renovate)! - Upgrade dependencies

* [#2528](https://github.com/commercetools/merchant-center-application-kit/pull/2528) [`9235a721`](https://github.com/commercetools/merchant-center-application-kit/commit/9235a721df2be2ca5753994cd11312d577d0b293) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

* Updated dependencies [[`bf57dc32`](https://github.com/commercetools/merchant-center-application-kit/commit/bf57dc3228438f5928e9312fdaa8250580bc6bf0), [`6f3a2083`](https://github.com/commercetools/merchant-center-application-kit/commit/6f3a2083efac387e9a2994fbaaeb18914e739aa8), [`ea1bee4c`](https://github.com/commercetools/merchant-center-application-kit/commit/ea1bee4c8ac0a5bba82dfc596935d4d166faa779)]:
  - @commercetools-frontend/application-config@21.3.0
  - @commercetools-frontend/babel-preset-mc-app@21.3.0
  - @commercetools-frontend/constants@21.3.0
  - @commercetools-frontend/mc-html-template@21.3.0

## 21.2.1

### Patch Changes

- [#2471](https://github.com/commercetools/merchant-center-application-kit/pull/2471) [`dc02733d`](https://github.com/commercetools/merchant-center-application-kit/commit/dc02733dfe14ce864e6efd36c6746892170ade3d) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

* [#2510](https://github.com/commercetools/merchant-center-application-kit/pull/2510) [`50232472`](https://github.com/commercetools/merchant-center-application-kit/commit/50232472efac1939dfce5589e531dbde2022f35c) Thanks [@emmenko](https://github.com/emmenko)! - Update `dotenv` dependencies

* Updated dependencies [[`dc02733d`](https://github.com/commercetools/merchant-center-application-kit/commit/dc02733dfe14ce864e6efd36c6746892170ade3d)]:
  - @commercetools-frontend/application-config@21.2.1
  - @commercetools-frontend/mc-html-template@21.2.1

## 21.1.2

### Patch Changes

- Updated dependencies [[`78ab6456`](https://github.com/commercetools/merchant-center-application-kit/commit/78ab6456bf855f8aef647c573e77e279023754d1)]:
  - @commercetools-frontend/application-config@21.1.2
  - @commercetools-frontend/mc-html-template@21.1.2

## 21.0.1

### Patch Changes

- Updated dependencies [[`e4eeccb1`](https://github.com/commercetools/merchant-center-application-kit/commit/e4eeccb1d9090c4c922d53c897ae23a6467dac78)]:
  - @commercetools-frontend/application-config@21.0.1
  - @commercetools-frontend/mc-html-template@21.0.1

## 21.0.0

### Major Changes

- [#2430](https://github.com/commercetools/merchant-center-application-kit/pull/2430) [`bb1f7d75`](https://github.com/commercetools/merchant-center-application-kit/commit/bb1f7d75ff54f7fef05c4d2b3328b88e400b4867) Thanks [@emmenko](https://github.com/emmenko)! - Drop Node.js `v12`. Recommended min Node.js version is `v14` or `v16`.

* [#2430](https://github.com/commercetools/merchant-center-application-kit/pull/2430) [`bb1f7d75`](https://github.com/commercetools/merchant-center-application-kit/commit/bb1f7d75ff54f7fef05c4d2b3328b88e400b4867) Thanks [@emmenko](https://github.com/emmenko)! - Following breaking changes were introduced:

  - In `mc-scripts`, the `build` command additionally compiles the `index.html` by default.
  - Running the `compile-html` command by default should not be necessary anymore. However, you can pass `--build-only` to the `build` command to opt-out of the compilation step, in case you want to run it separately, for example to use the `--transformer`.
  - Running the `compile-html` command by default does not print to `stdout` the JSON string with the security headers. You can opt into the old behavior by passing the `--print-security-headers` option.
  - The `--inline-csp` of `compile-html` has been dropped, as it's now the built-in behavior.
  - The `dist` folder created by the `build` command has been removed. Instead, the `build` command writes the production bundles directly into the `public` folder.

  For more information see [Release notes v21](https://docs.commercetools.com/custom-applications/releases/2022-01-31-custom-applications-v21).

- [#2430](https://github.com/commercetools/merchant-center-application-kit/pull/2430) [`bb1f7d75`](https://github.com/commercetools/merchant-center-application-kit/commit/bb1f7d75ff54f7fef05c4d2b3328b88e400b4867) Thanks [@emmenko](https://github.com/emmenko)! - Upgrade Stylelint and PostCSS dependencies.

  The peer dependency min version for `stylelint` is now `14`. If your project has a Stylelint config file, we recommend to follow the [Migrating to 14.0.0 guide](https://github.com/stylelint/stylelint/blob/main/docs/migration-guide/to-14.md).

  > Note that the syntax support for CSS-in-JS languages has been removed from Stylelint and therefore is not available by default in the `jest-stylelint-runner`.

  Moreover, the `postcss-color-mod-function` dependency has been removed, as the `color-mod()` function is [not part of the CSS Color spec](https://github.com/w3c/csswg-drafts/commit/034b063697c3dadf144504f52e0858a79cd84414) anymore. If you were relying on this function you need to find another solution.

### Minor Changes

- [#2430](https://github.com/commercetools/merchant-center-application-kit/pull/2430) [`bb1f7d75`](https://github.com/commercetools/merchant-center-application-kit/commit/bb1f7d75ff54f7fef05c4d2b3328b88e400b4867) Thanks [@emmenko](https://github.com/emmenko)! - Update `css-loader` to `v6`. Support both `.mod.css` and `.module.css` for CSS module files.

### Patch Changes

- [#2450](https://github.com/commercetools/merchant-center-application-kit/pull/2450) [`eb8f5b2c`](https://github.com/commercetools/merchant-center-application-kit/commit/eb8f5b2c885a4c3ffc7857a61e50508b429bf964) Thanks [@emmenko](https://github.com/emmenko)! - Update dependencies

* [#2430](https://github.com/commercetools/merchant-center-application-kit/pull/2430) [`bb1f7d75`](https://github.com/commercetools/merchant-center-application-kit/commit/bb1f7d75ff54f7fef05c4d2b3328b88e400b4867) Thanks [@emmenko](https://github.com/emmenko)! - Upgrade `react-dev-utils` to `v12`

- [#2430](https://github.com/commercetools/merchant-center-application-kit/pull/2430) [`bb1f7d75`](https://github.com/commercetools/merchant-center-application-kit/commit/bb1f7d75ff54f7fef05c4d2b3328b88e400b4867) Thanks [@emmenko](https://github.com/emmenko)! - Use version range for Babel packages.

* [#2430](https://github.com/commercetools/merchant-center-application-kit/pull/2430) [`bb1f7d75`](https://github.com/commercetools/merchant-center-application-kit/commit/bb1f7d75ff54f7fef05c4d2b3328b88e400b4867) Thanks [@emmenko](https://github.com/emmenko)! - Fix WebpackDevServer deprecation warnings

- [#2430](https://github.com/commercetools/merchant-center-application-kit/pull/2430) [`bb1f7d75`](https://github.com/commercetools/merchant-center-application-kit/commit/bb1f7d75ff54f7fef05c4d2b3328b88e400b4867) Thanks [@emmenko](https://github.com/emmenko)! - Include fallback polyfills in Webpack config for `url` and `querystring`.

* [#2430](https://github.com/commercetools/merchant-center-application-kit/pull/2430) [`bb1f7d75`](https://github.com/commercetools/merchant-center-application-kit/commit/bb1f7d75ff54f7fef05c4d2b3328b88e400b4867) Thanks [@emmenko](https://github.com/emmenko)! - Adjust webpack dev server error message for `/api/graphql` endpoint.

* Updated dependencies [[`bb1f7d75`](https://github.com/commercetools/merchant-center-application-kit/commit/bb1f7d75ff54f7fef05c4d2b3328b88e400b4867), [`eb8f5b2c`](https://github.com/commercetools/merchant-center-application-kit/commit/eb8f5b2c885a4c3ffc7857a61e50508b429bf964), [`bb1f7d75`](https://github.com/commercetools/merchant-center-application-kit/commit/bb1f7d75ff54f7fef05c4d2b3328b88e400b4867), [`bb1f7d75`](https://github.com/commercetools/merchant-center-application-kit/commit/bb1f7d75ff54f7fef05c4d2b3328b88e400b4867), [`bb1f7d75`](https://github.com/commercetools/merchant-center-application-kit/commit/bb1f7d75ff54f7fef05c4d2b3328b88e400b4867), [`bb1f7d75`](https://github.com/commercetools/merchant-center-application-kit/commit/bb1f7d75ff54f7fef05c4d2b3328b88e400b4867), [`bb1f7d75`](https://github.com/commercetools/merchant-center-application-kit/commit/bb1f7d75ff54f7fef05c4d2b3328b88e400b4867), [`bb1f7d75`](https://github.com/commercetools/merchant-center-application-kit/commit/bb1f7d75ff54f7fef05c4d2b3328b88e400b4867), [`bb1f7d75`](https://github.com/commercetools/merchant-center-application-kit/commit/bb1f7d75ff54f7fef05c4d2b3328b88e400b4867)]:
  - @commercetools-frontend/babel-preset-mc-app@21.0.0
  - @commercetools-frontend/application-config@21.0.0
  - @commercetools-frontend/mc-html-template@21.0.0
  - @commercetools-frontend/mc-dev-authentication@21.0.0
  - @commercetools-frontend/assets@21.0.0

## 21.0.0-rc.9

### Minor Changes

- [#2467](https://github.com/commercetools/merchant-center-application-kit/pull/2467) [`1763f30b`](https://github.com/commercetools/merchant-center-application-kit/commit/1763f30ba1754c6a20b8c86876592e8f59d8778e) Thanks [@emmenko](https://github.com/emmenko)! - Update `css-loader` to `v6`. Support both `.mod.css` and `.module.css` for CSS module files.

## 21.0.0-rc.8

### Major Changes

- [#2465](https://github.com/commercetools/merchant-center-application-kit/pull/2465) [`91331314`](https://github.com/commercetools/merchant-center-application-kit/commit/91331314a10b683921fd5f21837b837985e6069b) Thanks [@emmenko](https://github.com/emmenko)! - Upgrade Stylelint and PostCSS dependencies.

  The peer dependency min version for `stylelint` is now `14`. If your project has a Stylelint config file, we recommend to follow the [Migrating to 14.0.0 guide](https://github.com/stylelint/stylelint/blob/main/docs/migration-guide/to-14.md).

  > Note that the syntax support for CSS-in-JS languages has been removed from Stylelint and therefore is not available by default in the `jest-stylelint-runner`.

  Moreover, the `postcss-color-mod-function` dependency has been removed, as the `color-mod()` function is [not part of the CSS Color spec](https://github.com/w3c/csswg-drafts/commit/034b063697c3dadf144504f52e0858a79cd84414) anymore. If you were relying on this function you need to find another solution.

## 21.0.0-rc.7

### Patch Changes

- [#2430](https://github.com/commercetools/merchant-center-application-kit/pull/2430) [`504fe229`](https://github.com/commercetools/merchant-center-application-kit/commit/504fe229077e0c6d0dd9f5f9d06dfcd14ef0de35) Thanks [@emmenko](https://github.com/emmenko)! - Adjust webpack dev server error message for `/api/graphql` endpoint.

- Updated dependencies [[`71171d65`](https://github.com/commercetools/merchant-center-application-kit/commit/71171d65c276801d499f9b39923674114dff360c)]:
  - @commercetools-frontend/babel-preset-mc-app@21.0.0-rc.7
  - @commercetools-frontend/application-config@21.0.0-rc.7
  - @commercetools-frontend/mc-html-template@21.0.0-rc.7

## 21.0.0-rc.5

### Patch Changes

- Updated dependencies [[`8c189ad3`](https://github.com/commercetools/merchant-center-application-kit/commit/8c189ad3233b7bf7846e097539f2c47827c79b2b)]:
  - @commercetools-frontend/babel-preset-mc-app@21.0.0-rc.5
  - @commercetools-frontend/application-config@21.0.0-rc.5
  - @commercetools-frontend/mc-html-template@21.0.0-rc.5

## 21.0.0-rc.4

### Patch Changes

- [#2430](https://github.com/commercetools/merchant-center-application-kit/pull/2430) [`6d3b7ba3`](https://github.com/commercetools/merchant-center-application-kit/commit/6d3b7ba3f835e86846c4cc1619ccd4ab237636d1) Thanks [@emmenko](https://github.com/emmenko)! - Fix WebpackDevServer deprecation warnings

- Updated dependencies [[`5e3ee854`](https://github.com/commercetools/merchant-center-application-kit/commit/5e3ee854b77cb052be448afb5ecc6b2c62b0d712)]:
  - @commercetools-frontend/application-config@21.0.0-rc.4
  - @commercetools-frontend/mc-html-template@21.0.0-rc.4

## 21.0.0-rc.3

### Patch Changes

- Updated dependencies []:
  - @commercetools-frontend/mc-html-template@21.0.0-rc.3

## 21.0.0-rc.2

### Patch Changes

- [#2430](https://github.com/commercetools/merchant-center-application-kit/pull/2430) [`8fbae1d9`](https://github.com/commercetools/merchant-center-application-kit/commit/8fbae1d92a34e1ddbd5bfbae4ef6a0bb234847d6) Thanks [@emmenko](https://github.com/emmenko)! - Upgrade `react-dev-utils` to `v12`

* [#2430](https://github.com/commercetools/merchant-center-application-kit/pull/2430) [`d8e36891`](https://github.com/commercetools/merchant-center-application-kit/commit/d8e36891b3a78c5475818f96d068e4cdd1ab1a3e) Thanks [@emmenko](https://github.com/emmenko)! - Include fallback polyfills in Webpack config for `url` and `querystring`.

## 21.0.0-rc.1

### Patch Changes

- [#2430](https://github.com/commercetools/merchant-center-application-kit/pull/2430) [`5ea8baf1`](https://github.com/commercetools/merchant-center-application-kit/commit/5ea8baf1b2ca2661aac9a6a572d2c8e596ee0b2c) Thanks [@emmenko](https://github.com/emmenko)! - Use version range for Babel packages.

- Updated dependencies [[`5ea8baf1`](https://github.com/commercetools/merchant-center-application-kit/commit/5ea8baf1b2ca2661aac9a6a572d2c8e596ee0b2c), [`1bee4f25`](https://github.com/commercetools/merchant-center-application-kit/commit/1bee4f25043af3e6408f624fa3e632bd7e39a587)]:
  - @commercetools-frontend/application-config@21.0.0-rc.1
  - @commercetools-frontend/babel-preset-mc-app@21.0.0-rc.1
  - @commercetools-frontend/mc-dev-authentication@21.0.0-rc.1
  - @commercetools-frontend/mc-html-template@21.0.0-rc.1
  - @commercetools-frontend/assets@21.0.0-rc.1

## 21.0.0-rc.0

### Major Changes

- [#2430](https://github.com/commercetools/merchant-center-application-kit/pull/2430) [`1c363fad`](https://github.com/commercetools/merchant-center-application-kit/commit/1c363fad7ab770a739ac8080358e41ae4af42074) Thanks [@emmenko](https://github.com/emmenko)! - Drop Node.js `v12`. Recommended min Node.js version is `v14` or `v16`.

* [#2430](https://github.com/commercetools/merchant-center-application-kit/pull/2430) [`07f5b00f`](https://github.com/commercetools/merchant-center-application-kit/commit/07f5b00f3045a3e30462a1150e6ba85fcecc9098) Thanks [@emmenko](https://github.com/emmenko)! - Following breaking changes were introduced:

  - In `mc-scripts`, the `build` command additionally compiles the `index.html` by default.
  - Running the `compile-html` command by default should not be necessary anymore. However, you can pass `--build-only` to the `build` command to opt-out of the compilation step, in case you want to run it separately, for example to use the `--transformer`.
  - Running the `compile-html` command by default does not print to `stdout` the JSON string with the security headers. You can opt into the old behavior by passing the `--print-security-headers` option.
  - The `--inline-csp` of `compile-html` has been dropped, as it's now the built-in behavior.
  - The `dist` folder created by the `build` command has been removed. Instead, the `build` command writes the production bundles directly into the `public` folder.

  For more information see [Release notes v21](https://docs.commercetools.com/custom-applications/releases/2022-01-31-custom-applications-v21).

### Patch Changes

- [#2450](https://github.com/commercetools/merchant-center-application-kit/pull/2450) [`eb8f5b2c`](https://github.com/commercetools/merchant-center-application-kit/commit/eb8f5b2c885a4c3ffc7857a61e50508b429bf964) Thanks [@emmenko](https://github.com/emmenko)! - Update dependencies

- Updated dependencies [[`eb8f5b2c`](https://github.com/commercetools/merchant-center-application-kit/commit/eb8f5b2c885a4c3ffc7857a61e50508b429bf964), [`b8fb4cbb`](https://github.com/commercetools/merchant-center-application-kit/commit/b8fb4cbbb8b78ff18af7edf8100703f7f9712187), [`1c363fad`](https://github.com/commercetools/merchant-center-application-kit/commit/1c363fad7ab770a739ac8080358e41ae4af42074), [`07f5b00f`](https://github.com/commercetools/merchant-center-application-kit/commit/07f5b00f3045a3e30462a1150e6ba85fcecc9098)]:
  - @commercetools-frontend/application-config@21.0.0-rc.0
  - @commercetools-frontend/babel-preset-mc-app@21.0.0-rc.0
  - @commercetools-frontend/mc-html-template@21.0.0-rc.0
  - @commercetools-frontend/mc-dev-authentication@21.0.0-rc.0

## 20.13.0

### Patch Changes

- [#2420](https://github.com/commercetools/merchant-center-application-kit/pull/2420) [`02b00565`](https://github.com/commercetools/merchant-center-application-kit/commit/02b00565c25e34c2dadea4e060e665e4ff39639f) Thanks [@renovate](https://github.com/apps/renovate)! - Upgrade SVGR packages to v6

* [#2445](https://github.com/commercetools/merchant-center-application-kit/pull/2445) [`62e4fc87`](https://github.com/commercetools/merchant-center-application-kit/commit/62e4fc87792a815c743acf88d359f8256cc54cb6) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update dependency shelljs to v0.8.5 [security]

## 20.12.3

### Patch Changes

- [#2433](https://github.com/commercetools/merchant-center-application-kit/pull/2433) [`d65e29e4`](https://github.com/commercetools/merchant-center-application-kit/commit/d65e29e4eea4d1809abaa8cc82cc246c681dfa27) Thanks [@emmenko](https://github.com/emmenko)! - Replace `ts-jest/utils` with `jest-mock`, for using the `mocked` function.

* [#2433](https://github.com/commercetools/merchant-center-application-kit/pull/2433) [`d65e29e4`](https://github.com/commercetools/merchant-center-application-kit/commit/d65e29e4eea4d1809abaa8cc82cc246c681dfa27) Thanks [@emmenko](https://github.com/emmenko)! - Update dependencies

* Updated dependencies [[`630ee1b5`](https://github.com/commercetools/merchant-center-application-kit/commit/630ee1b5d0c70c05104eaf4712b1db662fe8f8f7), [`d65e29e4`](https://github.com/commercetools/merchant-center-application-kit/commit/d65e29e4eea4d1809abaa8cc82cc246c681dfa27), [`d65e29e4`](https://github.com/commercetools/merchant-center-application-kit/commit/d65e29e4eea4d1809abaa8cc82cc246c681dfa27)]:
  - @commercetools-frontend/application-config@20.12.3
  - @commercetools-frontend/assets@20.12.3
  - @commercetools-frontend/babel-preset-mc-app@20.12.3
  - @commercetools-frontend/mc-html-template@20.12.3

## 20.12.1

### Patch Changes

- [#2384](https://github.com/commercetools/merchant-center-application-kit/pull/2384) [`cf914004`](https://github.com/commercetools/merchant-center-application-kit/commit/cf9140043ade6edb3ee71a7558b757f5e19bee81) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

- Updated dependencies [[`6f02335c`](https://github.com/commercetools/merchant-center-application-kit/commit/6f02335cd1fc05751e0398945b9d0fde0ef86c35), [`cf914004`](https://github.com/commercetools/merchant-center-application-kit/commit/cf9140043ade6edb3ee71a7558b757f5e19bee81)]:
  - @commercetools-frontend/assets@20.12.1
  - @commercetools-frontend/application-config@20.12.1
  - @commercetools-frontend/babel-preset-mc-app@20.12.1
  - @commercetools-frontend/mc-html-template@20.12.1

## 20.12.0

### Patch Changes

- Updated dependencies [[`f549637b`](https://github.com/commercetools/merchant-center-application-kit/commit/f549637b4a235ecc768ca77710784ddf63d1889b)]:
  - @commercetools-frontend/application-config@20.12.0
  - @commercetools-frontend/assets@20.12.0
  - @commercetools-frontend/mc-html-template@20.12.0

## 20.11.0

### Patch Changes

- [#2400](https://github.com/commercetools/merchant-center-application-kit/pull/2400) [`fc7f62ba`](https://github.com/commercetools/merchant-center-application-kit/commit/fc7f62bad0bad3d432bb52438e3bbf0660130bf4) Thanks [@emmenko](https://github.com/emmenko)! - Add experimental flag `--inline-csp` to `compile-html` command. If defined, the `Content-Security-Policy` header is injected in the `index.html` as a meta tag.

- Updated dependencies [[`fc7f62ba`](https://github.com/commercetools/merchant-center-application-kit/commit/fc7f62bad0bad3d432bb52438e3bbf0660130bf4), [`59b72adf`](https://github.com/commercetools/merchant-center-application-kit/commit/59b72adff45d631d751a32541fa23d2d5d795b3f), [`fc7f62ba`](https://github.com/commercetools/merchant-center-application-kit/commit/fc7f62bad0bad3d432bb52438e3bbf0660130bf4)]:
  - @commercetools-frontend/mc-html-template@20.11.0
  - @commercetools-frontend/application-config@20.11.0

## 20.10.6

### Patch Changes

- [#2386](https://github.com/commercetools/merchant-center-application-kit/pull/2386) [`d7fcf6fc`](https://github.com/commercetools/merchant-center-application-kit/commit/d7fcf6fc8495d4eae68e0a4f4c1f1b3e0e394454) Thanks [@emmenko](https://github.com/emmenko)! - Upgrade to Yarn v3

* [#2386](https://github.com/commercetools/merchant-center-application-kit/pull/2386) [`d7fcf6fc`](https://github.com/commercetools/merchant-center-application-kit/commit/d7fcf6fc8495d4eae68e0a4f4c1f1b3e0e394454) Thanks [@emmenko](https://github.com/emmenko)! - Allow to pass a relative path for transformer option

* Updated dependencies [[`d7fcf6fc`](https://github.com/commercetools/merchant-center-application-kit/commit/d7fcf6fc8495d4eae68e0a4f4c1f1b3e0e394454)]:
  - @commercetools-frontend/application-config@20.10.6
  - @commercetools-frontend/assets@20.10.6
  - @commercetools-frontend/babel-preset-mc-app@20.10.6
  - @commercetools-frontend/mc-dev-authentication@20.10.6
  - @commercetools-frontend/mc-html-template@20.10.6

## 20.10.4

### Patch Changes

- [#2383](https://github.com/commercetools/merchant-center-application-kit/pull/2383) [`21a115ee`](https://github.com/commercetools/merchant-center-application-kit/commit/21a115eead26af1390cd3cbd60bfcf198afe2812) Thanks [@emmenko](https://github.com/emmenko)! - Fix property access for optional object.

* [#2380](https://github.com/commercetools/merchant-center-application-kit/pull/2380) [`7fa4d7d0`](https://github.com/commercetools/merchant-center-application-kit/commit/7fa4d7d0c560226eba69ccb73c4014879939e8da) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

* Updated dependencies [[`7fa4d7d0`](https://github.com/commercetools/merchant-center-application-kit/commit/7fa4d7d0c560226eba69ccb73c4014879939e8da)]:
  - @commercetools-frontend/application-config@20.10.4
  - @commercetools-frontend/babel-preset-mc-app@20.10.4
  - @commercetools-frontend/mc-html-template@20.10.4

## 20.10.3

### Patch Changes

- [#2376](https://github.com/commercetools/merchant-center-application-kit/pull/2376) [`9d879503`](https://github.com/commercetools/merchant-center-application-kit/commit/9d879503f7af467729291d66a35625b6e7cbb385) Thanks [@emmenko](https://github.com/emmenko)! - > For commercetools only.

  Allow to use OIDC login when developing against a local running MC API.

* [#2362](https://github.com/commercetools/merchant-center-application-kit/pull/2362) [`f6b3ae02`](https://github.com/commercetools/merchant-center-application-kit/commit/f6b3ae02133927642976f976d2d2fd5eb675ce84) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

* Updated dependencies [[`9d879503`](https://github.com/commercetools/merchant-center-application-kit/commit/9d879503f7af467729291d66a35625b6e7cbb385), [`f6b3ae02`](https://github.com/commercetools/merchant-center-application-kit/commit/f6b3ae02133927642976f976d2d2fd5eb675ce84)]:
  - @commercetools-frontend/application-config@20.10.3
  - @commercetools-frontend/mc-dev-authentication@20.10.3
  - @commercetools-frontend/babel-preset-mc-app@20.10.3
  - @commercetools-frontend/mc-html-template@20.10.3

## 20.10.1

### Patch Changes

- [#2348](https://github.com/commercetools/merchant-center-application-kit/pull/2348) [`3247e604`](https://github.com/commercetools/merchant-center-application-kit/commit/3247e6048533a72c9f64cd316621dd51471cd1a8) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

* [#2342](https://github.com/commercetools/merchant-center-application-kit/pull/2342) [`91ba0910`](https://github.com/commercetools/merchant-center-application-kit/commit/91ba0910ce09ab7f3552fd381983724a63d7243d) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

- [#2356](https://github.com/commercetools/merchant-center-application-kit/pull/2356) [`e34fe076`](https://github.com/commercetools/merchant-center-application-kit/commit/e34fe076aab6681cdcc54622d84123f2c22020e6) Thanks [@ByronDWall](https://github.com/ByronDWall)! - set node version to 16.8 in nvmrc to avoid a bug in node/v8

- Updated dependencies [[`3247e604`](https://github.com/commercetools/merchant-center-application-kit/commit/3247e6048533a72c9f64cd316621dd51471cd1a8), [`91ba0910`](https://github.com/commercetools/merchant-center-application-kit/commit/91ba0910ce09ab7f3552fd381983724a63d7243d), [`e34fe076`](https://github.com/commercetools/merchant-center-application-kit/commit/e34fe076aab6681cdcc54622d84123f2c22020e6)]:
  - @commercetools-frontend/application-config@20.10.1
  - @commercetools-frontend/babel-preset-mc-app@20.10.1
  - @commercetools-frontend/mc-html-template@20.10.1
  - @commercetools-frontend/assets@20.10.1
  - @commercetools-frontend/mc-dev-authentication@20.10.1

## 20.9.4

### Patch Changes

- [#2331](https://github.com/commercetools/merchant-center-application-kit/pull/2331) [`670ec977`](https://github.com/commercetools/merchant-center-application-kit/commit/670ec977ecf711b2e363da50830b831863e3a756) Thanks [@emmenko](https://github.com/emmenko)! - Upgrade to [Apollo Client v3.4](https://github.com/apollographql/apollo-client/blob/main/CHANGELOG.md#apollo-client-340).

* [#2336](https://github.com/commercetools/merchant-center-application-kit/pull/2336) [`8c6c13a7`](https://github.com/commercetools/merchant-center-application-kit/commit/8c6c13a79f91ea9476983e12c48ae834ca4640c1) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

* Updated dependencies [[`d7b712e4`](https://github.com/commercetools/merchant-center-application-kit/commit/d7b712e44e0dbd7c3d477f08493e3e0004817d79), [`8c6c13a7`](https://github.com/commercetools/merchant-center-application-kit/commit/8c6c13a79f91ea9476983e12c48ae834ca4640c1)]:
  - @commercetools-frontend/application-config@20.9.4
  - @commercetools-frontend/babel-preset-mc-app@20.9.4
  - @commercetools-frontend/mc-html-template@20.9.4

## 20.9.3

### Patch Changes

- [#2318](https://github.com/commercetools/merchant-center-application-kit/pull/2318) [`83f2add2`](https://github.com/commercetools/merchant-center-application-kit/commit/83f2add2a56ba6696c51fd930a0a1dadbf36c134) Thanks [@renovate](https://github.com/apps/renovate)! - Update all dependencies

* [#2334](https://github.com/commercetools/merchant-center-application-kit/pull/2334) [`869a3b6d`](https://github.com/commercetools/merchant-center-application-kit/commit/869a3b6d960dad25f57228b6122bbb80a2c9ad55) Thanks [@emmenko](https://github.com/emmenko)! - Fix web socket configuration to make HMR work.

* Updated dependencies [[`83f2add2`](https://github.com/commercetools/merchant-center-application-kit/commit/83f2add2a56ba6696c51fd930a0a1dadbf36c134)]:
  - @commercetools-frontend/application-config@20.9.3
  - @commercetools-frontend/babel-preset-mc-app@20.9.3
  - @commercetools-frontend/mc-html-template@20.9.3

## 20.9.2

### Patch Changes

- Updated dependencies [[`9e6e31f4`](https://github.com/commercetools/merchant-center-application-kit/commit/9e6e31f4deddbbd1bb8a6cb67346af40fb6acbdd)]:
  - @commercetools-frontend/application-config@20.9.2
  - @commercetools-frontend/mc-html-template@20.9.2

## 20.9.1

### Patch Changes

- Updated dependencies [[`b2d58de3`](https://github.com/commercetools/merchant-center-application-kit/commit/b2d58de3febf627296f7aa85e17dd7b74fc88174)]:
  - @commercetools-frontend/application-config@20.9.1
  - @commercetools-frontend/mc-html-template@20.9.1

## 20.9.0

### Patch Changes

- Updated dependencies [[`487fcca6`](https://github.com/commercetools/merchant-center-application-kit/commit/487fcca6bcc03a4df59830e5204ca89cc5395df4)]:
  - @commercetools-frontend/application-config@20.9.0
  - @commercetools-frontend/babel-preset-mc-app@20.9.0
  - @commercetools-frontend/mc-html-template@20.9.0

## 20.8.0

### Patch Changes

- [#2296](https://github.com/commercetools/merchant-center-application-kit/pull/2296) [`85608163`](https://github.com/commercetools/merchant-center-application-kit/commit/85608163b25d3f7ddb2e747e1f3609d213b0d4ca) Thanks [@emmenko](https://github.com/emmenko)! - Update `@pmmmwh/react-refresh-webpack-plugin` to `0.5.0-rc.2`

* [#2314](https://github.com/commercetools/merchant-center-application-kit/pull/2314) [`13cc96d8`](https://github.com/commercetools/merchant-center-application-kit/commit/13cc96d8105232f55aecf9481b70b002dfcc948a) Thanks [@emmenko](https://github.com/emmenko)! - Migrate `webpack-dev-server` options to `v4.0.0-rc.0`

- [#2300](https://github.com/commercetools/merchant-center-application-kit/pull/2300) [`b3437eab`](https://github.com/commercetools/merchant-center-application-kit/commit/b3437eab6fd7b1529f5eac78eda658028474afa7) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update all dependencies

- Updated dependencies [[`ca4e1441`](https://github.com/commercetools/merchant-center-application-kit/commit/ca4e14410537c2eadaccfb537431036fb8fae883), [`ca4e1441`](https://github.com/commercetools/merchant-center-application-kit/commit/ca4e14410537c2eadaccfb537431036fb8fae883), [`ca4e1441`](https://github.com/commercetools/merchant-center-application-kit/commit/ca4e14410537c2eadaccfb537431036fb8fae883), [`b3437eab`](https://github.com/commercetools/merchant-center-application-kit/commit/b3437eab6fd7b1529f5eac78eda658028474afa7)]:
  - @commercetools-frontend/mc-html-template@20.8.0
  - @commercetools-frontend/assets@20.8.0
  - @commercetools-frontend/application-config@20.8.0
  - @commercetools-frontend/babel-preset-mc-app@20.8.0

## 20.7.0

### Patch Changes

- [#2293](https://github.com/commercetools/merchant-center-application-kit/pull/2293) [`c7325b0d`](https://github.com/commercetools/merchant-center-application-kit/commit/c7325b0d4e45132ff0c9a5243132537057dfa406) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

* [#2287](https://github.com/commercetools/merchant-center-application-kit/pull/2287) [`f5aa350a`](https://github.com/commercetools/merchant-center-application-kit/commit/f5aa350a29983383dd5933ac38c0beb56f0b9cf5) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

- [#2289](https://github.com/commercetools/merchant-center-application-kit/pull/2289) [`af5d6c3d`](https://github.com/commercetools/merchant-center-application-kit/commit/af5d6c3d9997e0cec57914d82020a978a6f35421) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update dependency mini-css-extract-plugin to v2

- Updated dependencies [[`f5aa350a`](https://github.com/commercetools/merchant-center-application-kit/commit/f5aa350a29983383dd5933ac38c0beb56f0b9cf5)]:
  - @commercetools-frontend/application-config@20.7.0
  - @commercetools-frontend/babel-preset-mc-app@20.7.0
  - @commercetools-frontend/mc-html-template@20.7.0

## 20.5.2

### Patch Changes

- [#2273](https://github.com/commercetools/merchant-center-application-kit/pull/2273) [`b96d4f3d`](https://github.com/commercetools/merchant-center-application-kit/commit/b96d4f3d6ab177da66bc8cab337172bf3a85b2c6) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update all dependencies

- Updated dependencies [[`bdc1330f`](https://github.com/commercetools/merchant-center-application-kit/commit/bdc1330fc12d72118a6fa45ed44d0064413d0713), [`b96d4f3d`](https://github.com/commercetools/merchant-center-application-kit/commit/b96d4f3d6ab177da66bc8cab337172bf3a85b2c6)]:
  - @commercetools-frontend/mc-html-template@20.5.2
  - @commercetools-frontend/application-config@20.5.2
  - @commercetools-frontend/babel-preset-mc-app@20.5.2

## 20.5.1

### Patch Changes

- [#2265](https://github.com/commercetools/merchant-center-application-kit/pull/2265) [`1a2e3258`](https://github.com/commercetools/merchant-center-application-kit/commit/1a2e32585546f8af6dc819b71c7d2fed043e15f7) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update dependency postcss-loader to v6

* [#2264](https://github.com/commercetools/merchant-center-application-kit/pull/2264) [`e0ea1333`](https://github.com/commercetools/merchant-center-application-kit/commit/e0ea1333218aa7a916ff0971a52ed8175be4d697) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

- [#2268](https://github.com/commercetools/merchant-center-application-kit/pull/2268) [`c370f242`](https://github.com/commercetools/merchant-center-application-kit/commit/c370f242bb85bc0041b4825bc4ebc877eaaa61e4) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update all dependencies

- Updated dependencies [[`e0ea1333`](https://github.com/commercetools/merchant-center-application-kit/commit/e0ea1333218aa7a916ff0971a52ed8175be4d697), [`c370f242`](https://github.com/commercetools/merchant-center-application-kit/commit/c370f242bb85bc0041b4825bc4ebc877eaaa61e4)]:
  - @commercetools-frontend/application-config@20.5.1
  - @commercetools-frontend/babel-preset-mc-app@20.5.1
  - @commercetools-frontend/mc-html-template@20.5.1

## 20.5.0

### Minor Changes

- [#2261](https://github.com/commercetools/merchant-center-application-kit/pull/2261) [`481fb8f8`](https://github.com/commercetools/merchant-center-application-kit/commit/481fb8f8ace9502e48d89eb81b58ebf70a5724ba) Thanks [@tdeekens](https://github.com/tdeekens)! - Adds the ability to explicitly disable core-js for `mc-scripts` and the webpack configs

  Some environments or build targets might not require core-js. In order to opt-out of it you can specify a `disableCoreJs` option.

### Patch Changes

- Updated dependencies [[`481fb8f8`](https://github.com/commercetools/merchant-center-application-kit/commit/481fb8f8ace9502e48d89eb81b58ebf70a5724ba), [`9aba0c49`](https://github.com/commercetools/merchant-center-application-kit/commit/9aba0c49d9ce643f66c58031c69b25ded9eb4859)]:
  - @commercetools-frontend/babel-preset-mc-app@20.5.0

## 20.4.0

### Patch Changes

- [#2247](https://github.com/commercetools/merchant-center-application-kit/pull/2247) [`f8f759b6`](https://github.com/commercetools/merchant-center-application-kit/commit/f8f759b6f0f6d8cc677efd90fecbd19d103c6a4f) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update all dependencies

- Updated dependencies [[`f8f759b6`](https://github.com/commercetools/merchant-center-application-kit/commit/f8f759b6f0f6d8cc677efd90fecbd19d103c6a4f)]:
  - @commercetools-frontend/application-config@20.4.0
  - @commercetools-frontend/babel-preset-mc-app@20.4.0
  - @commercetools-frontend/mc-html-template@20.4.0

## 20.3.3

### Patch Changes

- Updated dependencies [[`dc994692`](https://github.com/commercetools/merchant-center-application-kit/commit/dc99469254e8f7611479ab8c64663e2e04e16662), [`118efedd`](https://github.com/commercetools/merchant-center-application-kit/commit/118efeddf0c1349f18bc27a974bf88612a637004)]:
  - @commercetools-frontend/mc-html-template@20.3.3
  - @commercetools-frontend/application-config@20.3.3

## 20.3.1

### Patch Changes

- [#2230](https://github.com/commercetools/merchant-center-application-kit/pull/2230) [`035ec444`](https://github.com/commercetools/merchant-center-application-kit/commit/035ec444c928d6b13f299012cfcdd0dec0e68af8) Thanks [@tdeekens](https://github.com/tdeekens)! - fix: update left behind dependencies

* [#2234](https://github.com/commercetools/merchant-center-application-kit/pull/2234) [`4dd3398a`](https://github.com/commercetools/merchant-center-application-kit/commit/4dd3398a6cd951a29237e6e468f8accc8632981e) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update all dependencies

* Updated dependencies [[`4dd3398a`](https://github.com/commercetools/merchant-center-application-kit/commit/4dd3398a6cd951a29237e6e468f8accc8632981e)]:
  - @commercetools-frontend/application-config@20.3.1
  - @commercetools-frontend/babel-preset-mc-app@20.3.1
  - @commercetools-frontend/mc-html-template@20.3.1

## 20.3.0

### Patch Changes

- [#2223](https://github.com/commercetools/merchant-center-application-kit/pull/2223) [`6de28034`](https://github.com/commercetools/merchant-center-application-kit/commit/6de28034f51e53b3cd1f293eaa16b8f66d9ae9e0) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

* [#2226](https://github.com/commercetools/merchant-center-application-kit/pull/2226) [`2ceba5c8`](https://github.com/commercetools/merchant-center-application-kit/commit/2ceba5c8ba654b04e99ece62a3d71b692031b7f0) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update dependency dotenv to v10

- [#2212](https://github.com/commercetools/merchant-center-application-kit/pull/2212) [`5961c019`](https://github.com/commercetools/merchant-center-application-kit/commit/5961c019ab908bc1a5d58acd4511e7c579976797) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

* [#2213](https://github.com/commercetools/merchant-center-application-kit/pull/2213) [`665961f8`](https://github.com/commercetools/merchant-center-application-kit/commit/665961f8b17dcd718f201fb407e7f06287a4e478) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update dependency css-minimizer-webpack-plugin to v3

* Updated dependencies [[`6de28034`](https://github.com/commercetools/merchant-center-application-kit/commit/6de28034f51e53b3cd1f293eaa16b8f66d9ae9e0), [`5961c019`](https://github.com/commercetools/merchant-center-application-kit/commit/5961c019ab908bc1a5d58acd4511e7c579976797)]:
  - @commercetools-frontend/application-config@20.3.0
  - @commercetools-frontend/babel-preset-mc-app@20.3.0
  - @commercetools-frontend/mc-html-template@20.3.0

## 20.2.1

### Patch Changes

- [#2210](https://github.com/commercetools/merchant-center-application-kit/pull/2210) [`0090f451`](https://github.com/commercetools/merchant-center-application-kit/commit/0090f45183003f6da26cc68809a80cb8f88d3f73) Thanks [@emmenko](https://github.com/emmenko)! - Fix regression when updating `webpack-dev-server` to `v4.0.0-beta.3`

## 20.1.2

### Patch Changes

- [#2200](https://github.com/commercetools/merchant-center-application-kit/pull/2200) [`9b9cf924`](https://github.com/commercetools/merchant-center-application-kit/commit/9b9cf924d96b0ee9b292a62199503626a48a8b59) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update dependency dotenv to v9

- Updated dependencies [[`0bfa1613`](https://github.com/commercetools/merchant-center-application-kit/commit/0bfa16134450fb0699018b2210e0da904f646140), [`99ea52d3`](https://github.com/commercetools/merchant-center-application-kit/commit/99ea52d354a9ad61187388553e1490964347550f)]:
  - @commercetools-frontend/application-config@20.1.2
  - @commercetools-frontend/babel-preset-mc-app@20.1.2
  - @commercetools-frontend/mc-html-template@20.1.2

## 20.1.1

### Patch Changes

- [#2196](https://github.com/commercetools/merchant-center-application-kit/pull/2196) [`a2f6732c`](https://github.com/commercetools/merchant-center-application-kit/commit/a2f6732c655f5f1fef2bd7511a5d35a9b5f24617) Thanks [@emmenko](https://github.com/emmenko)! - Resolve path to dotenv file before checking for its existence.

* [#2196](https://github.com/commercetools/merchant-center-application-kit/pull/2196) [`a2f6732c`](https://github.com/commercetools/merchant-center-application-kit/commit/a2f6732c655f5f1fef2bd7511a5d35a9b5f24617) Thanks [@emmenko](https://github.com/emmenko)! - Remove experimental `--match` option.

## 20.1.0

### Minor Changes

- [#2191](https://github.com/commercetools/merchant-center-application-kit/pull/2191) [`b5058130`](https://github.com/commercetools/merchant-center-application-kit/commit/b505813030c2783228e8e0ddf77f4b65a3b5e4d3) Thanks [@emmenko](https://github.com/emmenko)! - New CLI options! 🎉

  ## Loading dotenv files

  The `mc-script` CLI now supports loading environment variables from [dotenv files](https://www.npmjs.com/package/dotenv).

  Previously, we recommended to use `dotenv-cli` to load environment variables before executing the `mc-scripts` command. For example:

  ```
  dotenv -c development -- mc-scripts start

  NODE_ENV=production dotenv -- mc-scripts compile-html

  NODE_ENV=production dotenv -e .env.gcp-production-eu -- mc-scripts compile-html
  ```

  Now the `mc-scripts` CLI has the dotenv features built-in, so you don't need to install and use `dotenv-cli` anymore.

  By default, the following dotenv files are loaded according to the current environment values specified on each command: `process.MC_APP_ENV` or `process.NODE_ENV`. The priority of how the files are merged and overwritten goes from top to bottom (highest defined variable overrides lower).

  - `.env.development.local`, `.env.test.local`, `.env.production.local`: Local overrides of environment-specific settings.
  - `.env.development`, `.env.test`, `.env.production`: Environment-specific settings.
  - `.env.local`: Local overrides. **This file is loaded for all environments except test.**
  - `.env`

  Please refer to the [dotenv documentation](https://github.com/motdotla/dotenv) for more details.

  Furthermore, you can pass additional dotenv files by using the following option:

  - `--env <path>`: Parses the file path as a dotenv file and adds the variables to the environment. Multiple flags are allowed.

  These files will take higher priority over the standard environment dotenv files.

  The example above can then be refactored as following:

  ```diff
  -dotenv -c development -- mc-scripts start
  +mc-scripts start

  -NODE_ENV=production dotenv -- mc-scripts compile-html
  +NODE_ENV=production mc-scripts compile-html

  -NODE_ENV=production dotenv -e .env.gcp-production-eu -- mc-scripts compile-html
  +NODE_ENV=production mc-scripts --env .env.gcp-production-eu compile-html
  ```

  ## Prompt for selecting an application to start

  If you are developing multiple Custom Applications in the same repository, chances are that you use a mono-repository setup.

  If that's the case, you can now run the `mc-scripts start` command from the workspace root folder and pass the option `--match <glob>`. The option will attempt to gather a list of packages in the repository that match the glob pattern and show it as a prompt. You can then select the application that you want to start from that list.

  We hope you find it useful.

### Patch Changes

- [#2195](https://github.com/commercetools/merchant-center-application-kit/pull/2195) [`28588f4c`](https://github.com/commercetools/merchant-center-application-kit/commit/28588f4ca8db5efa85788c2473e9ab8f4c3f31a0) Thanks [@emmenko](https://github.com/emmenko)! - Fix loading and evaluation of custom dotenv files

## 20.0.3

### Patch Changes

- [#2189](https://github.com/commercetools/merchant-center-application-kit/pull/2189) [`b8cc7c9f`](https://github.com/commercetools/merchant-center-application-kit/commit/b8cc7c9fdb0eb207db81f4430be9bfc101814089) Thanks [@dgoemans](https://github.com/dgoemans)! - Temporary fix for parsing Webpack error messages until `react-dev-utils` supports Webpack v5.

## 20.0.2

### Patch Changes

- Updated dependencies [[`6c951d70`](https://github.com/commercetools/merchant-center-application-kit/commit/6c951d70819c75ee87a50983f039e5a2e785bfca)]:
  - @commercetools-frontend/mc-html-template@20.0.2

## 20.0.1

### Patch Changes

- [#2178](https://github.com/commercetools/merchant-center-application-kit/pull/2178) [`26d4487a`](https://github.com/commercetools/merchant-center-application-kit/commit/26d4487a15dcee5c526de7b1f227e042e2711d3f) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

- Updated dependencies [[`149af138`](https://github.com/commercetools/merchant-center-application-kit/commit/149af138030dccd1b3ae6df0e46d7b31e25b7325), [`26d4487a`](https://github.com/commercetools/merchant-center-application-kit/commit/26d4487a15dcee5c526de7b1f227e042e2711d3f)]:
  - @commercetools-frontend/mc-html-template@20.0.1
  - @commercetools-frontend/application-config@20.0.1
  - @commercetools-frontend/babel-preset-mc-app@20.0.1

## 19.4.1

### Patch Changes

- Updated dependencies [[`4d4b1f9f`](https://github.com/commercetools/merchant-center-application-kit/commit/4d4b1f9f6834bd2a928491368333bf4ea5670dd3)]:
  - @commercetools-frontend/mc-html-template@19.4.1

## 19.4.0

### Minor Changes

- [#2165](https://github.com/commercetools/merchant-center-application-kit/pull/2165) [`d019bc54`](https://github.com/commercetools/merchant-center-application-kit/commit/d019bc54c59ec52a49006f88366dd4bc7212c2aa) Thanks [@tdeekens](https://github.com/tdeekens)! - Adds support for the `*.mjs` and `*.cjs` JavaScript file extensions.

  Updates the webpack configurations, Jest and ESLint presets to support the `*.mjs` and `*.cjs` extensions. This allows better integration with packages using ES modules.

## 19.3.1

### Patch Changes

- [#2159](https://github.com/commercetools/merchant-center-application-kit/pull/2159) [`a73c31ad`](https://github.com/commercetools/merchant-center-application-kit/commit/a73c31ada3919b0141e9c78fd2a13b2689883434) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update dependency css-minimizer-webpack-plugin to v2

* [#2157](https://github.com/commercetools/merchant-center-application-kit/pull/2157) [`e757dd2b`](https://github.com/commercetools/merchant-center-application-kit/commit/e757dd2b114f0c751400eca6179700bddbb3aecc) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

* Updated dependencies [[`e757dd2b`](https://github.com/commercetools/merchant-center-application-kit/commit/e757dd2b114f0c751400eca6179700bddbb3aecc)]:
  - @commercetools-frontend/application-config@19.3.1
  - @commercetools-frontend/babel-preset-mc-app@19.3.1
  - @commercetools-frontend/mc-html-template@19.3.1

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

### Patch Changes

- Updated dependencies [[`53b27b0b`](https://github.com/commercetools/merchant-center-application-kit/commit/53b27b0b318b3d84f8f6828368b7c6a94008dcd3)]:
  - @commercetools-frontend/application-config@19.1.0
  - @commercetools-frontend/mc-html-template@19.1.0

## 19.0.1

### Patch Changes

- [#2135](https://github.com/commercetools/merchant-center-application-kit/pull/2135) [`598d3bb5`](https://github.com/commercetools/merchant-center-application-kit/commit/598d3bb52a43b261f4ddf0393722927b76339870) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

- Updated dependencies [[`598d3bb5`](https://github.com/commercetools/merchant-center-application-kit/commit/598d3bb52a43b261f4ddf0393722927b76339870)]:
  - @commercetools-frontend/application-config@19.0.1
  - @commercetools-frontend/babel-preset-mc-app@19.0.1
  - @commercetools-frontend/mc-html-template@19.0.1

## 19.0.0

### Major Changes

- [#2041](https://github.com/commercetools/merchant-center-application-kit/pull/2041) [`a240f657`](https://github.com/commercetools/merchant-center-application-kit/commit/a240f6574a9240a2ac82febb67b0f6c814db979f) Thanks [@emmenko](https://github.com/emmenko)! - Upgrade and migrate packages to use `ui-kit@v12`

* [#2041](https://github.com/commercetools/merchant-center-application-kit/pull/2041) [`a240f657`](https://github.com/commercetools/merchant-center-application-kit/commit/a240f6574a9240a2ac82febb67b0f6c814db979f) Thanks [@emmenko](https://github.com/emmenko)! - - Changes required Node.js engine version to `>=12 || >=14` in `package.json`.
  - Uses `webpack@5`.

### Patch Changes

- Updated dependencies [[`a240f657`](https://github.com/commercetools/merchant-center-application-kit/commit/a240f6574a9240a2ac82febb67b0f6c814db979f), [`a240f657`](https://github.com/commercetools/merchant-center-application-kit/commit/a240f6574a9240a2ac82febb67b0f6c814db979f), [`a240f657`](https://github.com/commercetools/merchant-center-application-kit/commit/a240f6574a9240a2ac82febb67b0f6c814db979f), [`a240f657`](https://github.com/commercetools/merchant-center-application-kit/commit/a240f6574a9240a2ac82febb67b0f6c814db979f)]:
  - @commercetools-frontend/mc-html-template@19.0.0
  - @commercetools-frontend/mc-dev-authentication@19.0.0
  - @commercetools-frontend/application-config@19.0.0

## 18.7.0

### Patch Changes

- [#2110](https://github.com/commercetools/merchant-center-application-kit/pull/2110) [`c850d6dc`](https://github.com/commercetools/merchant-center-application-kit/commit/c850d6dcf8edabb5eb9390e41def4b6b52879b7a) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

- Updated dependencies [[`8eed86e9`](https://github.com/commercetools/merchant-center-application-kit/commit/8eed86e977320aa00397b93e94c0cd29331d8c01), [`c850d6dc`](https://github.com/commercetools/merchant-center-application-kit/commit/c850d6dcf8edabb5eb9390e41def4b6b52879b7a)]:
  - @commercetools-frontend/application-config@18.7.0
  - @commercetools-frontend/babel-preset-mc-app@18.7.0
  - @commercetools-frontend/mc-html-template@18.7.0

## 18.6.0

### Patch Changes

- [#2099](https://github.com/commercetools/merchant-center-application-kit/pull/2099) [`d09a154b`](https://github.com/commercetools/merchant-center-application-kit/commit/d09a154b9e74bc180da033acd8e74ac8ed32fc75) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

- Updated dependencies [[`d09a154b`](https://github.com/commercetools/merchant-center-application-kit/commit/d09a154b9e74bc180da033acd8e74ac8ed32fc75)]:
  - @commercetools-frontend/application-config@18.6.0
  - @commercetools-frontend/babel-preset-mc-app@18.6.0
  - @commercetools-frontend/mc-html-template@18.6.0

## 18.5.8

### Patch Changes

- Updated dependencies [[`88e2b817`](https://github.com/commercetools/merchant-center-application-kit/commit/88e2b817575de4b43b6830638a0bd08c9b40a7d3)]:
  - @commercetools-frontend/mc-html-template@18.5.8

## 18.5.7

### Patch Changes

- [`b48e11d8`](https://github.com/commercetools/merchant-center-application-kit/commit/b48e11d80d8966515983981398d36fdf605ef882) [#2094](https://github.com/commercetools/merchant-center-application-kit/pull/2094) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update dependency react-dev-utils to v11.0.4 [security]

## 18.5.6

### Patch Changes

- [`ca4ea6eb`](https://github.com/commercetools/merchant-center-application-kit/commit/ca4ea6eb17c14bf015a8448248c58881e005ac99) [#2085](https://github.com/commercetools/merchant-center-application-kit/pull/2085) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

- Updated dependencies [[`ca4ea6eb`](https://github.com/commercetools/merchant-center-application-kit/commit/ca4ea6eb17c14bf015a8448248c58881e005ac99)]:
  - @commercetools-frontend/application-config@18.5.6
  - @commercetools-frontend/babel-preset-mc-app@18.5.6
  - @commercetools-frontend/mc-html-template@18.5.6

## 18.5.4

### Patch Changes

- Updated dependencies [[`d44f5b69`](https://github.com/commercetools/merchant-center-application-kit/commit/d44f5b6916c3897ce198eb06757d29d40535b8d4)]:
  - @commercetools-frontend/assets@18.5.4
  - @commercetools-frontend/babel-preset-mc-app@18.5.4
  - @commercetools-frontend/mc-dev-authentication@18.5.4

## 18.5.3

### Patch Changes

- [`3ab46239`](https://github.com/commercetools/merchant-center-application-kit/commit/3ab4623970dea734a7e20a674aa0e626fba521a7) [#2074](https://github.com/commercetools/merchant-center-application-kit/pull/2074) Thanks [@tdeekens](https://github.com/tdeekens)! - fix(webpack): options passing to thread-loader

## 18.5.2

### Patch Changes

- [`7f26c54e`](https://github.com/commercetools/merchant-center-application-kit/commit/7f26c54e55eff8aeac786ec0d011d36e40b0d263) [#2066](https://github.com/commercetools/merchant-center-application-kit/pull/2066) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update all dependencies

* [`7514a4f3`](https://github.com/commercetools/merchant-center-application-kit/commit/7514a4f3cd567b620f20875a6b13338223ca5fdd) [#2072](https://github.com/commercetools/merchant-center-application-kit/pull/2072) Thanks [@tdeekens](https://github.com/tdeekens)! - fix(webpack): to pass parallelism to thread-loader

* Updated dependencies [[`7f26c54e`](https://github.com/commercetools/merchant-center-application-kit/commit/7f26c54e55eff8aeac786ec0d011d36e40b0d263)]:
  - @commercetools-frontend/application-config@18.5.2
  - @commercetools-frontend/babel-preset-mc-app@18.5.2
  - @commercetools-frontend/mc-dev-authentication@18.5.2
  - @commercetools-frontend/mc-html-template@18.5.2

## 18.5.1

### Patch Changes

- [`bb2ceac2`](https://github.com/commercetools/merchant-center-application-kit/commit/bb2ceac229b94836482dbed57824d679a9cbd5d6) [#2062](https://github.com/commercetools/merchant-center-application-kit/pull/2062) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

- Updated dependencies [[`bb2ceac2`](https://github.com/commercetools/merchant-center-application-kit/commit/bb2ceac229b94836482dbed57824d679a9cbd5d6)]:
  - @commercetools-frontend/application-config@18.5.1
  - @commercetools-frontend/babel-preset-mc-app@18.5.1
  - @commercetools-frontend/mc-html-template@18.5.1

## 18.4.1

### Patch Changes

- [`074ec33d`](https://github.com/commercetools/merchant-center-application-kit/commit/074ec33d97282fc9750fd59ccceb33ff0430da41) [#2053](https://github.com/commercetools/merchant-center-application-kit/pull/2053) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

- Updated dependencies [[`074ec33d`](https://github.com/commercetools/merchant-center-application-kit/commit/074ec33d97282fc9750fd59ccceb33ff0430da41)]:
  - @commercetools-frontend/application-config@18.4.1
  - @commercetools-frontend/babel-preset-mc-app@18.4.1
  - @commercetools-frontend/mc-html-template@18.4.1

## 18.4.0

### Minor Changes

- [`f940273d`](https://github.com/commercetools/merchant-center-application-kit/commit/f940273de92222e3660e44f3c3c77abaaf5b6e42) [#2042](https://github.com/commercetools/merchant-center-application-kit/pull/2042) Thanks [@emmenko](https://github.com/emmenko)! - Improve the Webpack configuration of `mc-scripts`.

  If you are using the `createWebpackConfigForDevelopment` and `createWebpackConfigForProduction` functions, the following options are now optional:

  - `distPath`: it defaults to the `./dist` folder.
  - `entryPoint`: it defaults to the file`./src/index`, with the file extension being one of `js | jsx | ts | tsx`.
  - `sourceFolders`: it defaults to the folders `[./src]`.

  > All paths are relative to the Custom Application folder.

  Additionally, there is a new option that can be used to enhance the Postcss configuration:

  - `postcssOptions`
  - `postcssOptions.postcssImportPaths`: a list of paths where to look for files used by the `@import` statements.
  - `postcssOptions.postcssCustomMediaPaths`: a list of paths where to look for files with custom media queries.
  - `postcssOptions.postcssCustomPropertiesPaths`: a list of paths where to look for files with custom properties.
  - `postcssOptions.postcssColorModPaths`: a list of paths where to look for files with color-mod properties.

  Furthermore, the `postcss.config.js` file that was shipped with the `mc-scripts` package has been removed in favor of the factory function `createPostcssConfig`, which accepts the same `postcssOptions` described above.

  In case you have your own `postcss.config.js` file in the root of your repository, you can use the `createPostcssConfig` function to have a pre-configured setup.

  ```diff
  # postcss.config.js

  -const postcssConfig = require('@commercetools-frontend/mc-scripts/postcss.config.js');
  +const { createPostcssConfig } = require('@commercetools-frontend/mc-scripts');

  -module.exports = postcssConfig;
  +module.exports = createPostcssConfig();
  ```

### Patch Changes

- [`eb2fbb22`](https://github.com/commercetools/merchant-center-application-kit/commit/eb2fbb2279eff99048c91da352a69e1883eb54af) [#2044](https://github.com/commercetools/merchant-center-application-kit/pull/2044) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

- Updated dependencies [[`eb2fbb22`](https://github.com/commercetools/merchant-center-application-kit/commit/eb2fbb2279eff99048c91da352a69e1883eb54af)]:
  - @commercetools-frontend/application-config@18.4.0
  - @commercetools-frontend/babel-preset-mc-app@18.4.0
  - @commercetools-frontend/mc-html-template@18.4.0

## 18.2.0

### Patch Changes

- [`7fbe0c71`](https://github.com/commercetools/merchant-center-application-kit/commit/7fbe0c718d43e5c940e324e282f3cdd67a46717e) [#2018](https://github.com/commercetools/merchant-center-application-kit/pull/2018) Thanks [@emmenko](https://github.com/emmenko)! - Include a `postcss.config.js`, which is used by the `postcss-loader` Webpack plugin.

## 18.1.4

### Patch Changes

- [`af28d649`](https://github.com/commercetools/merchant-center-application-kit/commit/af28d6492856960f59637fac6ee279eaf4d24410) [#2023](https://github.com/commercetools/merchant-center-application-kit/pull/2023) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update dependency postcss-custom-properties to v11

* [`c9589f5e`](https://github.com/commercetools/merchant-center-application-kit/commit/c9589f5e3d1fd18393c7bf501c3b23b8ec402804) [#2020](https://github.com/commercetools/merchant-center-application-kit/pull/2020) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update all dependencies

* Updated dependencies [[`c9589f5e`](https://github.com/commercetools/merchant-center-application-kit/commit/c9589f5e3d1fd18393c7bf501c3b23b8ec402804)]:
  - @commercetools-frontend/application-config@18.1.4
  - @commercetools-frontend/mc-html-template@18.1.4

## 18.1.0

### Patch Changes

- [`3bf32993`](https://github.com/commercetools/merchant-center-application-kit/commit/3bf329935a109a73a7c33580fdf618e60fdbcc2c) [#1971](https://github.com/commercetools/merchant-center-application-kit/pull/1971) Thanks [@tdeekens](https://github.com/tdeekens)! - Add internal opt-in support for combining feature flag adapters.

- Updated dependencies [[`3bf32993`](https://github.com/commercetools/merchant-center-application-kit/commit/3bf329935a109a73a7c33580fdf618e60fdbcc2c)]:
  - @commercetools-frontend/application-config@18.1.0
  - @commercetools-frontend/assets@18.1.0
  - @commercetools-frontend/babel-preset-mc-app@18.1.0
  - @commercetools-frontend/mc-dev-authentication@18.1.0
  - @commercetools-frontend/mc-html-template@18.1.0

## 18.0.2

### Patch Changes

- [`b38cb57f`](https://github.com/commercetools/merchant-center-application-kit/commit/b38cb57f678e79a862f1b97df2d1c753838ffbb7) [#1991](https://github.com/commercetools/merchant-center-application-kit/pull/1991) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update all dependencies

- Updated dependencies [[`fa151b6a`](https://github.com/commercetools/merchant-center-application-kit/commit/fa151b6a4ae2971c243cac0b94bbe0c77947dcd2)]:
  - @commercetools-frontend/mc-html-template@18.0.2

## 18.0.1

### Patch Changes

- Updated dependencies [[`83c5cf37`](https://github.com/commercetools/merchant-center-application-kit/commit/83c5cf37f98a3461cef70ac7bd80a6bbf1a6d4cd), [`2869d6c1`](https://github.com/commercetools/merchant-center-application-kit/commit/2869d6c146b679227af9f39e76d1e3f90af7adde)]:
  - @commercetools-frontend/mc-html-template@18.0.1

## 18.0.0

### Patch Changes

- Updated dependencies [[`7f8b219`](https://github.com/commercetools/merchant-center-application-kit/commit/7f8b219b46c6d1935fdc2757346e195aae08afc6)]:
  - @commercetools-frontend/mc-html-template@18.0.0

## 17.10.1

### Patch Changes

- [`5557c5c`](https://github.com/commercetools/merchant-center-application-kit/commit/5557c5c5744bf34a981247d04dc2f1117c15767d) [#1976](https://github.com/commercetools/merchant-center-application-kit/pull/1976) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

- Updated dependencies [[`5557c5c`](https://github.com/commercetools/merchant-center-application-kit/commit/5557c5c5744bf34a981247d04dc2f1117c15767d)]:
  - @commercetools-frontend/application-config@17.10.1
  - @commercetools-frontend/babel-preset-mc-app@17.10.1
  - @commercetools-frontend/mc-html-template@17.10.1

## 17.10.0

### Minor Changes

- [`d86c2e8`](https://github.com/commercetools/merchant-center-application-kit/commit/d86c2e86179aca2729d92fa18545241e2bf36fca) [#1934](https://github.com/commercetools/merchant-center-application-kit/pull/1934) Thanks [@emmenko](https://github.com/emmenko)! - Introduce a new **experimental opt-in** feature to authenticate the application for local development, using an OIDC-like workflow.

  > Disclaimer: this is an opt-in experimental feature. Use it at your own risk.
  > We want to test this feature internally first. Until then, we discourage you to try it out.

  The feature can be enabled by setting the `ENABLE_OIDC_FOR_DEVELOPMENT=true` environment variable.

  In addition to that, we have a new package `@commercetools-frontend/cypress`, to include some useful commands for testing Custom Applications.

### Patch Changes

- Updated dependencies [[`d86c2e8`](https://github.com/commercetools/merchant-center-application-kit/commit/d86c2e86179aca2729d92fa18545241e2bf36fca), [`2d6dbaa`](https://github.com/commercetools/merchant-center-application-kit/commit/2d6dbaa5b5d1b0f29dcb5c88222a2a6fc9161cec), [`dc7a443`](https://github.com/commercetools/merchant-center-application-kit/commit/dc7a4437f02cfe9c840ae6f22cc85f94cf6a0bc9)]:
  - @commercetools-frontend/application-config@17.10.0
  - @commercetools-frontend/babel-preset-mc-app@17.10.0
  - @commercetools-frontend/mc-html-template@17.10.0

## 17.9.0

### Patch Changes

- Updated dependencies [[`4f7e081`](https://github.com/commercetools/merchant-center-application-kit/commit/4f7e081c001e285e8f4c7771894f5d09509daf8e)]:
  - @commercetools-frontend/application-config@17.9.0
  - @commercetools-frontend/mc-html-template@17.9.0

## 17.8.0

### Minor Changes

- [`bb65fa1`](https://github.com/commercetools/merchant-center-application-kit/commit/bb65fa149d3d056ae0e0f35d89bd0e5b1ba08694) [#1949](https://github.com/commercetools/merchant-center-application-kit/pull/1949) Thanks [@emmenko](https://github.com/emmenko)! - The `webpack.config.dev.js` and `webpack.config.prod.js` files are not required anymore to be defined in the application folder and can be removed. The default behavior is now implicitly implemented in case the config file is not found. The default behavior requires the following paths to exist:

  - `<application_folder>/dist`
  - `<application_folder>/src`
  - `<application_folder>/src/index.js`

  > You can still use the config files if you need to configure more specific behaviors.

### Patch Changes

- [`48a9886`](https://github.com/commercetools/merchant-center-application-kit/commit/48a98861dcf4193041e02e8ac11eb2940826f5d0) [#1954](https://github.com/commercetools/merchant-center-application-kit/pull/1954) Thanks [@tdeekens](https://github.com/tdeekens)! - chore: update dependencies across packages

* [`4971a78`](https://github.com/commercetools/merchant-center-application-kit/commit/4971a78438fb4d2ca5487764192a0bb1ffc3b18e) [#1952](https://github.com/commercetools/merchant-center-application-kit/pull/1952) Thanks [@tdeekens](https://github.com/tdeekens)! - chore: add and apply fixes via manypkg for automatic mono-repo validation

* Updated dependencies [[`48a9886`](https://github.com/commercetools/merchant-center-application-kit/commit/48a98861dcf4193041e02e8ac11eb2940826f5d0), [`4971a78`](https://github.com/commercetools/merchant-center-application-kit/commit/4971a78438fb4d2ca5487764192a0bb1ffc3b18e)]:
  - @commercetools-frontend/application-config@17.8.0
  - @commercetools-frontend/babel-preset-mc-app@17.8.0
  - @commercetools-frontend/mc-html-template@17.8.0

## 17.7.3

### Patch Changes

- Updated dependencies [[`9cbebcf`](https://github.com/commercetools/merchant-center-application-kit/commit/9cbebcf2fa5efd87451032b1e1fd4d86add6209d)]:
  - @commercetools-frontend/application-config@17.7.3
  - @commercetools-frontend/mc-html-template@17.7.3

## 17.7.2

### Patch Changes

- Updated dependencies [[`fab682b`](https://github.com/commercetools/merchant-center-application-kit/commit/fab682b6598006a44c530b9f2fb7d8f450110f97)]:
  - @commercetools-frontend/babel-preset-mc-app@17.7.2

## 17.7.1

### Patch Changes

- [`ee03593`](https://github.com/commercetools/merchant-center-application-kit/commit/ee0359335cbd88c5c31c2f43a29dd669edbd1173) [#1938](https://github.com/commercetools/merchant-center-application-kit/pull/1938) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update dependency postcss-import to v14

* [`f6f3c5e`](https://github.com/commercetools/merchant-center-application-kit/commit/f6f3c5ebd08226fd4eca22aec5c39791cf5c5d6a) [#1935](https://github.com/commercetools/merchant-center-application-kit/pull/1935) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

* Updated dependencies [[`99558e7`](https://github.com/commercetools/merchant-center-application-kit/commit/99558e74cc0b0c747cfa7ab43bed51490dc5194e), [`f6f3c5e`](https://github.com/commercetools/merchant-center-application-kit/commit/f6f3c5ebd08226fd4eca22aec5c39791cf5c5d6a)]:
  - @commercetools-frontend/babel-preset-mc-app@17.7.1
  - @commercetools-frontend/application-config@17.7.1
  - @commercetools-frontend/mc-html-template@17.7.1

## 17.7.0

### Patch Changes

- [`1ec4379`](https://github.com/commercetools/merchant-center-application-kit/commit/1ec4379938b093d4444ec9e4079524c48afd4a42) [#1923](https://github.com/commercetools/merchant-center-application-kit/pull/1923) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

- Updated dependencies [[`d74addd`](https://github.com/commercetools/merchant-center-application-kit/commit/d74addd32a5f39d19d6bae1ee31cbf33a35fd04e), [`1ec4379`](https://github.com/commercetools/merchant-center-application-kit/commit/1ec4379938b093d4444ec9e4079524c48afd4a42)]:
  - @commercetools-frontend/application-config@17.7.0
  - @commercetools-frontend/babel-preset-mc-app@17.7.0
  - @commercetools-frontend/mc-html-template@17.7.0

## 17.6.2

### Patch Changes

- [`672faa8`](https://github.com/commercetools/merchant-center-application-kit/commit/672faa8ec14a05bf83a6bd4d8a67383fe9c079b7) [#1779](https://github.com/commercetools/merchant-center-application-kit/pull/1779) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update dependency postcss-reporter to v7

* [`1a96e83`](https://github.com/commercetools/merchant-center-application-kit/commit/1a96e831c94250e10de61dee40e682a77313445f) [#1905](https://github.com/commercetools/merchant-center-application-kit/pull/1905) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

- [`63440c4`](https://github.com/commercetools/merchant-center-application-kit/commit/63440c4120c3417c946b8d9c8c13dfbd2f4504a3) [#1825](https://github.com/commercetools/merchant-center-application-kit/pull/1825) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update dependency postcss-import to v13

- Updated dependencies [[`1a96e83`](https://github.com/commercetools/merchant-center-application-kit/commit/1a96e831c94250e10de61dee40e682a77313445f), [`e4dc8f8`](https://github.com/commercetools/merchant-center-application-kit/commit/e4dc8f88c1d101f846655e92a69505db6ba2acfd), [`c7b321a`](https://github.com/commercetools/merchant-center-application-kit/commit/c7b321aa3eaae6aae803590999179b95b3da2b9a)]:
  - @commercetools-frontend/application-config@17.6.2
  - @commercetools-frontend/babel-preset-mc-app@17.6.2
  - @commercetools-frontend/mc-html-template@17.6.2

## 17.6.1

### Patch Changes

- [`15ecd9f`](https://github.com/commercetools/merchant-center-application-kit/commit/15ecd9fa08713a1f132f953b316540d72d3d7a40) [#1912](https://github.com/commercetools/merchant-center-application-kit/pull/1912) Thanks [@emmenko](https://github.com/emmenko)! - Remove `react-intl` from the list of vendors to be transpiled

* [`63a0b9e`](https://github.com/commercetools/merchant-center-application-kit/commit/63a0b9e927e7019074a6603356de874f144cb6e3) [#1909](https://github.com/commercetools/merchant-center-application-kit/pull/1909) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update dependency svg-url-loader to v7

## 17.6.0

### Patch Changes

- [`2287813`](https://github.com/commercetools/merchant-center-application-kit/commit/2287813c19a54b7edb7005d417c5f6a7b34cad1f) [#1871](https://github.com/commercetools/merchant-center-application-kit/pull/1871) Thanks [@emmenko](https://github.com/emmenko)! - Compile and bundle packages using [preconstruct](https://preconstruct.tools)

- Updated dependencies [[`2287813`](https://github.com/commercetools/merchant-center-application-kit/commit/2287813c19a54b7edb7005d417c5f6a7b34cad1f)]:
  - @commercetools-frontend/application-config@17.6.0
  - @commercetools-frontend/babel-preset-mc-app@17.6.0
  - @commercetools-frontend/mc-html-template@17.6.0

## 17.4.1

### Patch Changes

- [`ec9e10f`](https://github.com/commercetools/merchant-center-application-kit/commit/ec9e10fde15351cc7cb825aaebb53cdb6e00e0d9) [#1889](https://github.com/commercetools/merchant-center-application-kit/pull/1889) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies

- Updated dependencies [[`d832bd4`](https://github.com/commercetools/merchant-center-application-kit/commit/d832bd44c354aaf2374c0c75c9050c673998ff32), [`ec9e10f`](https://github.com/commercetools/merchant-center-application-kit/commit/ec9e10fde15351cc7cb825aaebb53cdb6e00e0d9)]:
  - @commercetools-frontend/babel-preset-mc-app@17.4.1
  - @commercetools-frontend/application-config@17.4.1
  - @commercetools-frontend/mc-html-template@17.4.1

## 17.4.0

### Patch Changes

- Updated dependencies [[`09cc4b4`](https://github.com/commercetools/merchant-center-application-kit/commit/09cc4b410916f755be751533e566215d8df0e1cf)]:
  - @commercetools-frontend/application-config@17.4.0
  - @commercetools-frontend/mc-html-template@17.4.0

## 17.3.1

### Patch Changes

- [`88ec5dc`](https://github.com/commercetools/merchant-center-application-kit/commit/88ec5dcf64892674ff9d8de83636673e67bc685a) [#1875](https://github.com/commercetools/merchant-center-application-kit/pull/1875) Thanks [@renovate](https://github.com/apps/renovate)! - upgrade `webpack-bundle-analyzer` to v4.1.0

* [`89c4464`](https://github.com/commercetools/merchant-center-application-kit/commit/89c4464c334dd6c3922d031872286ad3bea8cf67) [#1872](https://github.com/commercetools/merchant-center-application-kit/pull/1872) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update all dependencies

* Updated dependencies [[`89c4464`](https://github.com/commercetools/merchant-center-application-kit/commit/89c4464c334dd6c3922d031872286ad3bea8cf67)]:
  - @commercetools-frontend/babel-preset-mc-app@17.3.1

## 17.3.0

### Patch Changes

- [`71c9111`](https://github.com/commercetools/merchant-center-application-kit/commit/71c9111308832009d1a27e91e4f2d2da4c53367c) [#1866](https://github.com/commercetools/merchant-center-application-kit/pull/1866) Thanks [@emmenko](https://github.com/emmenko)! - Update to uikit v10.39.8

- Updated dependencies [[`71c9111`](https://github.com/commercetools/merchant-center-application-kit/commit/71c9111308832009d1a27e91e4f2d2da4c53367c)]:
  - @commercetools-frontend/application-config@17.3.0
  - @commercetools-frontend/assets@17.3.0
  - @commercetools-frontend/babel-preset-mc-app@17.3.0
  - @commercetools-frontend/mc-dev-authentication@17.3.0
  - @commercetools-frontend/mc-html-template@17.3.0

## 17.2.1

### Patch Changes

- [`310e98c`](https://github.com/commercetools/merchant-center-application-kit/commit/310e98c39c0b6479175b7685b3f29ea0a5baa22b) Thanks [@emmenko](https://github.com/emmenko)! - Update dependencies (https://github.com/commercetools/merchant-center-application-kit/pull/1857)

- Updated dependencies [[`310e98c`](https://github.com/commercetools/merchant-center-application-kit/commit/310e98c39c0b6479175b7685b3f29ea0a5baa22b), [`9003354`](https://github.com/commercetools/merchant-center-application-kit/commit/9003354080a08f8423e9689cdf49657dca4edaf0)]:
  - @commercetools-frontend/application-config@17.2.1
  - @commercetools-frontend/babel-preset-mc-app@17.2.1
  - @commercetools-frontend/mc-html-template@17.2.1

## 17.2.0

### Patch Changes

- [`f4f4a8a`](https://github.com/commercetools/merchant-center-application-kit/commit/f4f4a8ad58d0e61ab6750740ae038723ea6e5e17) [#1860](https://github.com/commercetools/merchant-center-application-kit/pull/1860) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update dependency thread-loader to v3

* [`4503f9a`](https://github.com/commercetools/merchant-center-application-kit/commit/4503f9a31fe7eedfebced20ac968e35c74d2ccee) [#1858](https://github.com/commercetools/merchant-center-application-kit/pull/1858) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update dependency style-loader to v2

- [`e0ec004`](https://github.com/commercetools/merchant-center-application-kit/commit/e0ec004d611f93b24f015120d09f6f18389b219f) [#1854](https://github.com/commercetools/merchant-center-application-kit/pull/1854) Thanks [@emmenko](https://github.com/emmenko)! - chore: update deps

- Updated dependencies [[`e0ec004`](https://github.com/commercetools/merchant-center-application-kit/commit/e0ec004d611f93b24f015120d09f6f18389b219f)]:
  - @commercetools-frontend/application-config@17.2.0
  - @commercetools-frontend/assets@17.2.0
  - @commercetools-frontend/babel-preset-mc-app@17.2.0
  - @commercetools-frontend/mc-dev-authentication@17.2.0
  - @commercetools-frontend/mc-html-template@17.2.0

## 17.1.4

### Patch Changes

- Updated dependencies [[`56d4361`](https://github.com/commercetools/merchant-center-application-kit/commit/56d43616ca78623530a89b912bc5501f47faa54e)]:
  - @commercetools-frontend/babel-preset-mc-app@17.1.4

## 17.1.3

### Patch Changes

- [`f6df7d8`](https://github.com/commercetools/merchant-center-application-kit/commit/f6df7d8a53855e4b2093080a6187e54426553262) [#1842](https://github.com/commercetools/merchant-center-application-kit/pull/1842) Thanks [@tdeekens](https://github.com/tdeekens)! - fix(mc-scripts): to add jsx runtime for js files not only svg

## 17.1.2

### Patch Changes

- [`fe1df5f`](https://github.com/commercetools/merchant-center-application-kit/commit/fe1df5f5427406330591581c4f74e0aed259c4af) [#1839](https://github.com/commercetools/merchant-center-application-kit/pull/1839) Thanks [@emmenko](https://github.com/emmenko)! - Fix `FAST_REFRESH` variable evaluation

* [`909a410`](https://github.com/commercetools/merchant-center-application-kit/commit/909a410d8e9c00dff390551818e88b76664cdce0) [#1838](https://github.com/commercetools/merchant-center-application-kit/pull/1838) Thanks [@emmenko](https://github.com/emmenko)! - Fix babel preset syntax

* Updated dependencies [[`016f84c`](https://github.com/commercetools/merchant-center-application-kit/commit/016f84c6d368b58e05b7c018f2d8b723814d06b4)]:
  - @commercetools-frontend/mc-html-template@17.1.2

## 17.1.0

### Minor Changes

- [`eb545e0`](https://github.com/commercetools/merchant-center-application-kit/commit/eb545e088af38af86611a2c0b7b69a16a5318b4b) [#1819](https://github.com/commercetools/merchant-center-application-kit/pull/1819) Thanks [@tdeekens](https://github.com/tdeekens)! - feat: adds the ability to opt into the new `automatic` JSX runtime

  Recent React versions support a new JSX runtime. Read more about it [here](https://reactjs.org/blog/2020/09/22/introducing-the-new-jsx-transform.html).

  You may opt into the new runtime in `automatic` mode by setting the `ENABLE_NEW_JSX_TRANSFORM` environment variable to `true`. Please note you need at least React v17 or v16.14 in your application.
  Opting into the new JSX transform automatically also changes the Babel, Jest and ESLint configurations. As a consequence ESLint will warn whenever it discovers React being in scope by importing it as `import React from 'react`'. You have to remove those imports using the respective codemod by running `npx react-codemod update-react-imports`.

  Lastly, all code of the Merchant Center Application Kit will continue to be bundled in `classic` mode to support older versions of React.

* [`da0b4aa`](https://github.com/commercetools/merchant-center-application-kit/commit/da0b4aab95ea40d5f8492097cb88e3ae79a71d78) [#1818](https://github.com/commercetools/merchant-center-application-kit/pull/1818) Thanks [@emmenko](https://github.com/emmenko)! - Add support for experimental Fast Refresh for React. To enable it, set the enviornment variable `FAST_REFRESH=true`. More info [here](https://github.com/facebook/create-react-app/pull/8582).

### Patch Changes

- [`5d9d5da`](https://github.com/commercetools/merchant-center-application-kit/commit/5d9d5da44364fe5590b67be21ac3630e177326e3) [#1820](https://github.com/commercetools/merchant-center-application-kit/pull/1820) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update all dependencies

* [`e824e89`](https://github.com/commercetools/merchant-center-application-kit/commit/e824e891e1dabf9913e768037d12cedc3f943b80) [#1797](https://github.com/commercetools/merchant-center-application-kit/pull/1797) Thanks [@renovate](https://github.com/apps/renovate)! - update dependency mini-css-extract-plugin to v1

- [`e824e89`](https://github.com/commercetools/merchant-center-application-kit/commit/e824e891e1dabf9913e768037d12cedc3f943b80) [#1797](https://github.com/commercetools/merchant-center-application-kit/pull/1797) Thanks [@renovate](https://github.com/apps/renovate)! - update dependency postcss-safe-parser to v5

- Updated dependencies [[`05672a2`](https://github.com/commercetools/merchant-center-application-kit/commit/05672a244f86b5db3aeab610c10f1747501b695a), [`eb545e0`](https://github.com/commercetools/merchant-center-application-kit/commit/eb545e088af38af86611a2c0b7b69a16a5318b4b)]:
  - @commercetools-frontend/mc-html-template@17.1.0
  - @commercetools-frontend/babel-preset-mc-app@17.1.0

## 17.0.1

### Patch Changes

- [`71c5f78`](https://github.com/commercetools/merchant-center-application-kit/commit/71c5f7875c7476e34b65d37046d48ca47e96f12e) [#1795](https://github.com/commercetools/merchant-center-application-kit/pull/1795) Thanks [@renovate](https://github.com/apps/renovate)! - update dependencies

- Updated dependencies [[`71c5f78`](https://github.com/commercetools/merchant-center-application-kit/commit/71c5f7875c7476e34b65d37046d48ca47e96f12e)]:
  - @commercetools-frontend/application-config@17.0.1
  - @commercetools-frontend/babel-preset-mc-app@17.0.1
  - @commercetools-frontend/mc-html-template@17.0.1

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

### Patch Changes

- [`633d8c7`](https://github.com/commercetools/merchant-center-application-kit/commit/633d8c7b8ddc2f25128d8249579b7bb287a62e30) [#1805](https://github.com/commercetools/merchant-center-application-kit/pull/1805) Thanks [@emmenko](https://github.com/emmenko)! - update deps

- Updated dependencies [[`0e0efc6`](https://github.com/commercetools/merchant-center-application-kit/commit/0e0efc68e93621209f8ee84ebc920b79431c704a), [`e706232`](https://github.com/commercetools/merchant-center-application-kit/commit/e706232c152f3fed9cf44c10a0c4f25b27448a16), [`633d8c7`](https://github.com/commercetools/merchant-center-application-kit/commit/633d8c7b8ddc2f25128d8249579b7bb287a62e30)]:
  - @commercetools-frontend/application-config@17.0.0
  - @commercetools-frontend/mc-html-template@17.0.0
  - @commercetools-frontend/mc-dev-authentication@17.0.0

## 16.18.0

### Patch Changes

- [`8cdb025`](https://github.com/commercetools/merchant-center-application-kit/commit/8cdb02591b718406c910a2c4128d4be3dfe24785) [#1776](https://github.com/commercetools/merchant-center-application-kit/pull/1776) Thanks [@renovate](https://github.com/apps/renovate)! - update deps

## 16.17.4

### Patch Changes

- Updated dependencies [[`57be02b`](https://github.com/commercetools/merchant-center-application-kit/commit/57be02b331ad44c72678eebbb65c64c73f031e18)]:
  - @commercetools-frontend/mc-html-template@16.17.4

## 16.17.2

### Patch Changes

- [`9752622`](https://github.com/commercetools/merchant-center-application-kit/commit/9752622b7422e821bb62d61af360a01f6994dc6b) [#1758](https://github.com/commercetools/merchant-center-application-kit/pull/1758) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

## 16.17.0

### Patch Changes

- [`786c697`](https://github.com/commercetools/merchant-center-application-kit/commit/786c6978c1febf927db6b45c758498b72e8e48be) [#1745](https://github.com/commercetools/merchant-center-application-kit/pull/1745) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update all dependencies

* [`81dda84`](https://github.com/commercetools/merchant-center-application-kit/commit/81dda8482323ec2f2154c33ba32dc8627bb5a984) [#1748](https://github.com/commercetools/merchant-center-application-kit/pull/1748) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update dependency postcss-custom-properties to v10

- [`178ff31`](https://github.com/commercetools/merchant-center-application-kit/commit/178ff317426e0cfcfe1c0adf42a9eada3b134642) [#1734](https://github.com/commercetools/merchant-center-application-kit/pull/1734) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update all dependencies

* [`9bc8558`](https://github.com/commercetools/merchant-center-application-kit/commit/9bc85581d336c7d75fda5dc82a1c02f32f16c1fb) [#1704](https://github.com/commercetools/merchant-center-application-kit/pull/1704) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

* Updated dependencies [[`178ff31`](https://github.com/commercetools/merchant-center-application-kit/commit/178ff317426e0cfcfe1c0adf42a9eada3b134642), [`9bc8558`](https://github.com/commercetools/merchant-center-application-kit/commit/9bc85581d336c7d75fda5dc82a1c02f32f16c1fb), [`1fdde03`](https://github.com/commercetools/merchant-center-application-kit/commit/1fdde039f36a0290bfc1c179002cfe6d535f35c0)]:
  - @commercetools-frontend/application-config@16.17.0
  - @commercetools-frontend/babel-preset-mc-app@16.17.0
  - @commercetools-frontend/mc-html-template@16.17.0

## 16.16.4

### Patch Changes

- [`a907746`](https://github.com/commercetools/merchant-center-application-kit/commit/a907746f1cf20e86bb4481f810d1296778906fd9) [#1706](https://github.com/commercetools/merchant-center-application-kit/pull/1706) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update dependency terser-webpack-plugin to v4

## 16.16.3

### Patch Changes

- [`9d62b85`](https://github.com/commercetools/merchant-center-application-kit/commit/9d62b856c9c642b7993ecf266bc33bca696de7a7) [#1703](https://github.com/commercetools/merchant-center-application-kit/pull/1703) Thanks [@mohib0306](https://github.com/mohib0306)! - Fix console warning. Replaced `console.warning` with `console.warn`

## 16.16.1

### Patch Changes

- [`f23655a`](https://github.com/commercetools/merchant-center-application-kit/commit/f23655a681fd54fca9757e0b62727c38aaa813ad) [#1552](https://github.com/commercetools/merchant-center-application-kit/pull/1552) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update dependency graphql-cli to v4

- Updated dependencies [[`bc15ac2`](https://github.com/commercetools/merchant-center-application-kit/commit/bc15ac2f6d53d4c8e0d53ceb6c1a0e5ba0f5353e)]:
  - @commercetools-frontend/application-config@16.16.1
  - @commercetools-frontend/babel-preset-mc-app@16.16.1
  - @commercetools-frontend/mc-html-template@16.16.1

## 16.16.0

### Minor Changes

- [`4216b92`](https://github.com/commercetools/merchant-center-application-kit/commit/4216b922fbb39e74ce35f8647d1c4e9ae77909c8) [#1685](https://github.com/commercetools/merchant-center-application-kit/pull/1685) Thanks [@emmenko](https://github.com/emmenko)! - Refactor i18n package to consume compiled data from ui-kit translation messages. Furthermore, the `@commercetools-frontend/i18n` now exposes a `compiled-data` folder as well: `@commercetools-frontend/i18n/compiled-data`.
  This can be used the load pre-compiled messages and thus improving the runtime performance.

  Furthermore, the `mc-scripts extract-intl` command has been deprecated in favor of the more official message extraction with the `@formatjs/cli`: https://formatjs.io/docs/getting-started/message-extraction.

### Patch Changes

- [`f144292`](https://github.com/commercetools/merchant-center-application-kit/commit/f1442921650ca4e6c9bf61ce31bda2b63e72038a) [#1673](https://github.com/commercetools/merchant-center-application-kit/pull/1673) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update all dependencies

- Updated dependencies [[`879b4d6`](https://github.com/commercetools/merchant-center-application-kit/commit/879b4d618569659335945cab4a5ad28c0d19f5c8), [`f144292`](https://github.com/commercetools/merchant-center-application-kit/commit/f1442921650ca4e6c9bf61ce31bda2b63e72038a)]:
  - @commercetools-frontend/mc-html-template@16.16.0
  - @commercetools-frontend/application-config@16.16.0
  - @commercetools-frontend/babel-preset-mc-app@16.16.0

## 16.15.8

### Patch Changes

- [`c62261f`](https://github.com/commercetools/merchant-center-application-kit/commit/c62261f80e17fb63467eed6328e41764d3e9a50e) [#1653](https://github.com/commercetools/merchant-center-application-kit/pull/1653) Thanks [@renovate](https://github.com/apps/renovate)! - Update dependencies and regenerate l10n data based on CLDR v37

- Updated dependencies [[`43fdb3d`](https://github.com/commercetools/merchant-center-application-kit/commit/43fdb3d6465911c99a3abcfedd8e96ea54b4941c)]:
  - @commercetools-frontend/application-config@16.15.8
  - @commercetools-frontend/mc-html-template@16.15.8

## 16.15.7

### Patch Changes

- [`ba30472`](https://github.com/commercetools/merchant-center-application-kit/commit/ba3047236e481af3f62864b24b33175de33757ad) [#1655](https://github.com/commercetools/merchant-center-application-kit/pull/1655) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update dependency css-loader to v4

## 16.15.4

### Patch Changes

- Updated dependencies [[`0182cd3`](https://github.com/commercetools/merchant-center-application-kit/commit/0182cd32f12a6ca8d1966bfaf260f4db256beca0)]:
  - @commercetools-frontend/application-config@16.15.4
  - @commercetools-frontend/mc-html-template@16.15.4

## 16.15.3

### Patch Changes

- [`6d98245`](https://github.com/commercetools/merchant-center-application-kit/commit/6d98245615ddb83e805e5cc2cc0620920b4a71c7) [#1643](https://github.com/commercetools/merchant-center-application-kit/pull/1643) Thanks [@emmenko](https://github.com/emmenko)! - Update copyright date to 2020 in LICENSE files

- Updated dependencies [[`6d98245`](https://github.com/commercetools/merchant-center-application-kit/commit/6d98245615ddb83e805e5cc2cc0620920b4a71c7)]:
  - @commercetools-frontend/assets@16.15.3
  - @commercetools-frontend/babel-preset-mc-app@16.15.3
  - @commercetools-frontend/mc-html-template@16.15.3

## 16.15.2

### Patch Changes

- [`0f3dcc3`](https://github.com/commercetools/merchant-center-application-kit/commit/0f3dcc38c81a5fb3c668faecce9a13057f66a66b) [#1638](https://github.com/commercetools/merchant-center-application-kit/pull/1638) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

* [`77eb38a`](https://github.com/commercetools/merchant-center-application-kit/commit/77eb38ace68e7f519dea9deda487ed4c612091a5) [#1641](https://github.com/commercetools/merchant-center-application-kit/pull/1641) Thanks [@emmenko](https://github.com/emmenko)! - Unify login/logout dev routes for http servers

* Updated dependencies [[`0f3dcc3`](https://github.com/commercetools/merchant-center-application-kit/commit/0f3dcc38c81a5fb3c668faecce9a13057f66a66b), [`77eb38a`](https://github.com/commercetools/merchant-center-application-kit/commit/77eb38ace68e7f519dea9deda487ed4c612091a5)]:
  - @commercetools-frontend/application-config@16.15.2
  - @commercetools-frontend/babel-preset-mc-app@16.15.2
  - @commercetools-frontend/mc-html-template@16.15.2
  - @commercetools-frontend/mc-dev-authentication@16.15.2

## 16.15.1

### Patch Changes

- Updated dependencies [[`96b3af7`](https://github.com/commercetools/merchant-center-application-kit/commit/96b3af7c3e8276e7a136e48c3d313fe6d504099d)]:
  - @commercetools-frontend/application-config@16.15.1
  - @commercetools-frontend/mc-html-template@16.15.1

## 16.15.0

### Minor Changes

- [`728024c`](https://github.com/commercetools/merchant-center-application-kit/commit/728024c57666d67e997b7342df74cceba511d182) [#1626](https://github.com/commercetools/merchant-center-application-kit/pull/1626) Thanks [@emmenko](https://github.com/emmenko)! - This release introduces the usage of a new configuration file format and marks the deprecation of the `env.json` and `headers.json` files.

  For all the necessary information about migrating to the new configuration file, please [read the release notes](https://docs.commercetools.com/custom-applications/releases/2020-07-16-introducing-a-new-and-simpler-application-config).

### Patch Changes

- [`cc8b37b`](https://github.com/commercetools/merchant-center-application-kit/commit/cc8b37bf85d4683a605a6c3233100627e670ebe7) [#1627](https://github.com/commercetools/merchant-center-application-kit/pull/1627) Thanks [@renovate](https://github.com/apps/renovate)! - chore: update dependencies

- Updated dependencies [[`72c42f4`](https://github.com/commercetools/merchant-center-application-kit/commit/72c42f4eb05f690914372281f2361630e2184687), [`33baf25`](https://github.com/commercetools/merchant-center-application-kit/commit/33baf25a5990d7bb292e88e4040e11bff4669b2c), [`394380d`](https://github.com/commercetools/merchant-center-application-kit/commit/394380dd25321c2f8f1e6b1e60b998620f2c1e02), [`728024c`](https://github.com/commercetools/merchant-center-application-kit/commit/728024c57666d67e997b7342df74cceba511d182)]:
  - @commercetools-frontend/babel-preset-mc-app@16.15.0
  - @commercetools-frontend/application-config@16.15.0
  - @commercetools-frontend/mc-html-template@16.15.0

## 16.14.0

### Patch Changes

- [`779100b`](https://github.com/commercetools/merchant-center-application-kit/commit/779100b432ad448eefec311f31f87891f35489f6) [#1608](https://github.com/commercetools/merchant-center-application-kit/pull/1608) Thanks [@renovate](https://github.com/apps/renovate)! - Update all dependencies

* [`4168061`](https://github.com/commercetools/merchant-center-application-kit/commit/41680612042d476422776e5eaa254450bf874581) [#1618](https://github.com/commercetools/merchant-center-application-kit/pull/1618) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

* Updated dependencies [[`4168061`](https://github.com/commercetools/merchant-center-application-kit/commit/41680612042d476422776e5eaa254450bf874581)]:
  - @commercetools-frontend/babel-preset-mc-app@16.14.0
  - @commercetools-frontend/mc-html-template@16.14.0

## 16.12.0

### Patch Changes

- [`fa6386c`](https://github.com/commercetools/merchant-center-application-kit/commit/fa6386c347df0505235c199232353bc315a47c81) [#1587](https://github.com/commercetools/merchant-center-application-kit/pull/1587) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

- Updated dependencies [[`fa6386c`](https://github.com/commercetools/merchant-center-application-kit/commit/fa6386c347df0505235c199232353bc315a47c81)]:
  - @commercetools-frontend/babel-preset-mc-app@16.12.0
  - @commercetools-frontend/mc-html-template@16.12.0

## 16.10.0

### Patch Changes

- [`f8f8609`](https://github.com/commercetools/merchant-center-application-kit/commit/f8f86098687c8cecaaec1b13debabe290b007b58) [#1573](https://github.com/commercetools/merchant-center-application-kit/pull/1573) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update all dependencies

- Updated dependencies [[`58b1b26`](https://github.com/commercetools/merchant-center-application-kit/commit/58b1b26fd6897732d5f80a6e12aeb55ae7bdc7bc)]:
  - @commercetools-frontend/mc-html-template@16.10.0

## 16.9.1

### Patch Changes

- [`f92ec54`](https://github.com/commercetools/merchant-center-application-kit/commit/f92ec54e78edb668e8dff53342e8542e96d8c319) [#1551](https://github.com/commercetools/merchant-center-application-kit/pull/1551) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

- Updated dependencies [[`f92ec54`](https://github.com/commercetools/merchant-center-application-kit/commit/f92ec54e78edb668e8dff53342e8542e96d8c319)]:
  - @commercetools-frontend/assets@16.9.1
  - @commercetools-frontend/babel-preset-mc-app@16.9.1
  - @commercetools-frontend/mc-dev-authentication@16.9.1
  - @commercetools-frontend/mc-html-template@16.9.1

## 16.9.0

### Minor Changes

- [`96ab311`](https://github.com/commercetools/merchant-center-application-kit/commit/96ab3114a4c00b192763feaeedb68c1e3e804c3e) [#1533](https://github.com/commercetools/merchant-center-application-kit/pull/1533) Thanks [@emmenko](https://github.com/emmenko)! - Upgrade to `react-intl` v4. See also https://formatjs.io/docs/react-intl/upgrade-guide-4x

  We updated the peer dependency range to support both `v3` and `v4`.

### Patch Changes

- [`ccbabfd`](https://github.com/commercetools/merchant-center-application-kit/commit/ccbabfdc75972aedcc12e833cc958b5585cb6d60) [#1549](https://github.com/commercetools/merchant-center-application-kit/pull/1549) Thanks [@tdeekens](https://github.com/tdeekens)! - chore: update deps to prepare for release

## 16.8.8

### Patch Changes

- [`0925da6`](https://github.com/commercetools/merchant-center-application-kit/commit/0925da6f11e35cc712cc12337716f846a67c0e4c) [#1537](https://github.com/commercetools/merchant-center-application-kit/pull/1537) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

- Updated dependencies [[`0925da6`](https://github.com/commercetools/merchant-center-application-kit/commit/0925da6f11e35cc712cc12337716f846a67c0e4c), [`8600676`](https://github.com/commercetools/merchant-center-application-kit/commit/86006764f9fb75d82ffb01bcc7f14c912c61b698)]:
  - @commercetools-frontend/babel-preset-mc-app@16.8.8
  - @commercetools-frontend/mc-html-template@16.8.8
  - @commercetools-frontend/mc-dev-authentication@16.8.8

## 16.8.6

### Patch Changes

- [`9391762`](https://github.com/commercetools/merchant-center-application-kit/commit/939176298df3558970a267b6e6478051a355ffae) [#1530](https://github.com/commercetools/merchant-center-application-kit/pull/1530) Thanks [@emmenko](https://github.com/emmenko)! - Update `@commercetools-uikit/*` packages to `10.21.0`

- Updated dependencies [[`9391762`](https://github.com/commercetools/merchant-center-application-kit/commit/939176298df3558970a267b6e6478051a355ffae)]:
  - @commercetools-frontend/assets@16.8.6
  - @commercetools-frontend/babel-preset-mc-app@16.8.6
  - @commercetools-frontend/mc-dev-authentication@16.8.6
  - @commercetools-frontend/mc-html-template@16.8.6

## 16.8.5

### Patch Changes

- [`a66fb1f`](https://github.com/commercetools/merchant-center-application-kit/commit/a66fb1f37a06271b0fad0b2a3f6ea41c61455f0e) [#1518](https://github.com/commercetools/merchant-center-application-kit/pull/1518) Thanks [@tdeekens](https://github.com/tdeekens)! - chore(deps): update all dependencies

* [`a66fb1f`](https://github.com/commercetools/merchant-center-application-kit/commit/a66fb1f37a06271b0fad0b2a3f6ea41c61455f0e) [#1518](https://github.com/commercetools/merchant-center-application-kit/pull/1518) Thanks [@tdeekens](https://github.com/tdeekens)! - Update remaining dependencies

## 16.8.4

### Patch Changes

- [`6ffe293`](https://github.com/commercetools/merchant-center-application-kit/commit/6ffe29312433e357ac6c57ce39e98cf9cba49ba5) [#1508](https://github.com/commercetools/merchant-center-application-kit/pull/1508) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update all dependencies

## 16.8.1

### Patch Changes

- [`b96aa31`](https://github.com/commercetools/merchant-center-application-kit/commit/b96aa31f04f8e989242cd02f62ed0595d2d5472b) [#1485](https://github.com/commercetools/merchant-center-application-kit/pull/1485) Thanks [@emmenko](https://github.com/emmenko)! - Missing `@babel/runtime-corejs3` dependency, causing the docker image of the `mc-http-server` to fail.

- Updated dependencies [[`4c15deb`](https://github.com/commercetools/merchant-center-application-kit/commit/4c15deb750a652291bd0eeb30866198c7ab040ec), [`b96aa31`](https://github.com/commercetools/merchant-center-application-kit/commit/b96aa31f04f8e989242cd02f62ed0595d2d5472b)]:
  - @commercetools-frontend/mc-dev-authentication@16.8.1
  - @commercetools-frontend/mc-html-template@16.8.1
