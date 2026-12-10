---
'@commercetools-frontend/application-shell': minor
---

Stop compiling the published packages with `@babel/plugin-transform-runtime`'s `corejs: 3` option. The packages no longer import `@babel/runtime-corejs3` (and therefore no longer pull `core-js-pure` into application bundles); they only use the plain `@babel/runtime` helpers, and the `@babel/runtime-corejs3` dependency has been removed from them.

Polyfills are now the responsibility of the consuming application. Applications built with `mc-scripts` keep getting `core-js/stable` unless `disableCoreJs` is enabled. If you use a custom build, make sure your browserslist targets or your own polyfills cover the APIs used by the packages.
