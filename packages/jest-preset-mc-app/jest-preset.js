const path = require('path');

// Resolve the absolute path of the caller location.
const rootPath = process.cwd();
const resolveRelativePath = (relativePath) =>
  path.resolve(__dirname, relativePath);

const defaultTransformFile = resolveRelativePath('./transform-file.js');
const defaultSetupTests = resolveRelativePath('./setup-tests.js');
const defaultSetupTestFramework = resolveRelativePath(
  './setup-test-framework.js'
);
const defaultTransformBabelJest = resolveRelativePath(
  './transform-babel-jest.js'
);
const defaultTransformGraphQL = resolveRelativePath('./transform-graphql.js');
const defaultModuleExportsResolver = resolveRelativePath(
  './module-exports-resolver.js'
);

module.exports = {
  displayName: 'test',
  moduleFileExtensions: ['js', 'mjs', 'cjs', 'jsx', 'ts', 'tsx', 'json'],
  moduleDirectories: ['src', 'node_modules'],
  moduleNameMapper: {
    // The optional `?url` suffix covers Vite-style asset URL imports
    // (e.g. `image-broken.svg?url`), which published packages such as
    // `@commercetools/merchant-center-shared-ui` ship in their builds.
    '\\.(jpg|jpeg|png|gif|eot|otf|webp|svg|ttf|woff|woff2|mp4|webm|wav|mp3|m4a|aac|oga)(\\?url)?$':
      defaultTransformFile,
    '\\.css$': 'identity-obj-proxy',
    // Force @react-hook packages to use CJS version instead of ESM
    '^@react-hook/resize-observer$':
      '@react-hook/resize-observer/dist/main/index.js',
    '^@react-hook/passive-layout-effect$':
      '@react-hook/passive-layout-effect/dist/main/index.js',
    '^@react-hook/latest$': '@react-hook/latest/dist/main/index.js',
  },
  resolver: defaultModuleExportsResolver,
  rootDir: rootPath,
  setupFiles: ['raf/polyfill', defaultSetupTests, 'jest-localstorage-mock'],
  setupFilesAfterEnv: [defaultSetupTestFramework],
  testEnvironment: 'jsdom',
  testEnvironmentOptions: {
    url: 'https://mc.europe-west1.gcp.commercetools.com/',
  },
  testPathIgnorePatterns: ['node_modules', 'cypress'],
  // `uuid` and `@faker-js/faker` ship ESM-only builds; allowlist them (plus
  // pnpm's `.pnpm` nesting segment) so Babel still transforms them instead of
  // Jest choking on their `import` syntax.
  transformIgnorePatterns: ['node_modules/(?!(uuid|@faker-js/faker|\\.pnpm))'],
  testRegex: '\\.spec\\.jsx?$',
  transform: {
    '^.+\\.(js|jsx|mjs|ts|tsx)$': defaultTransformBabelJest,
    '^.+\\.graphql$': defaultTransformGraphQL,
  },
  watchPlugins: ['jest-watch-typeahead/filename'],
};
