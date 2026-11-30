import tseslint from 'typescript-eslint';
import playwright from 'eslint-plugin-playwright';

export default tseslint.config(
  { ignores: ['node_modules/', 'playwright-report/', 'test-results/', 'blob-report/'] },
  ...tseslint.configs.recommended,
  {
    files: ['tests/**/*.ts'],
    ...playwright.configs['flat/recommended'],
    rules: {
      ...playwright.configs['flat/recommended'].rules,
      // Allow test.skip(condition, reason) for missing env config
      'playwright/no-skipped-test': ['warn', { allowConditional: true }],
      // Page-object helpers like waitForLoaded() contain the assertions
      'playwright/expect-expect': ['warn', { assertFunctionNames: ['expectLoaded', 'expectUrl', 'waitForLoaded', 'expectToast'] }],
    },
  },
);
