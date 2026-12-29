---
'@commercetools-frontend/jest-preset-mc-app': patch
---

Map Vite-style `?url` asset imports (e.g. `image-broken.svg?url`) to the file stub. Previously, any test suite that imported a package shipping such an import (like `@commercetools/merchant-center-shared-ui` 1.0.0, a dependency of `@commercetools-frontend/experimental-components` 10.x) failed with `ENOENT`.
