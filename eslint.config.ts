import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import reactPlugin from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';

export default tseslint.config(
  {
    ignores: [
      'dist/**',
      'coverage/**',
      '__mocks__/**',
      'packages/*/main/**',
      '*.md',
    ],
  },
  js.configs.recommended,
  {
    // Source files — full type-checked lint (matches both repo-root src/ and packages/*/src/)
    files: ['src/**/*.{ts,tsx}', 'packages/*/src/**/*.{ts,tsx}'],
    extends: [...tseslint.configs.recommendedTypeChecked],
    languageOptions: {
      parserOptions: {
        project: true,
        tsconfigRootDir: import.meta.dirname,
      },
      globals: globals.browser,
    },
    plugins: {
      react: reactPlugin,
      'react-hooks': reactHooks,
    },
    rules: {
      'react/react-in-jsx-scope': 'off',
      'react/prop-types': 'off',
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',
      '@typescript-eslint/no-explicit-any': 'warn',
      // ── SB-1: Salesforce LWC virtual module import ban ─────────────────────
      // @salesforce/apex/*, @salesforce/label/*, @salesforce/schema/*, and
      // related scopes are LWC compile-time virtual modules injected by the LWC
      // module evaluator. They cannot be resolved by npm/bundler and cause a
      // build failure if imported in React source.
      // @salesforce/agentforce-conversation-client is a real npm package and is
      // explicitly excluded from this ban (it has no sub-path pattern).
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            { group: ['@salesforce/apex/*'],              message: 'LWC virtual module: @salesforce/apex/* cannot be resolved in React. Call Apex via the Gateway abstraction (GatewayProvider / createLwcCallbackGateway).' },
            { group: ['@salesforce/label/*'],             message: 'LWC virtual module: @salesforce/label/* cannot be resolved in React. Use the I18nProvider / useI18n hook instead.' },
            { group: ['@salesforce/schema/*'],            message: 'LWC virtual module: @salesforce/schema/* cannot be resolved in React. Reference field paths as string constants.' },
            { group: ['@salesforce/user/*'],              message: 'LWC virtual module: @salesforce/user/* cannot be resolved in React. Pass user data as props or through AppConfigProvider.' },
            { group: ['@salesforce/client/*'],            message: 'LWC virtual module: @salesforce/client/* cannot be resolved in React.' },
            { group: ['@salesforce/featureFlag/*'],       message: 'LWC virtual module: @salesforce/featureFlag/* cannot be resolved in React. Use useFeatureFlag() from react-bridge instead.' },
            { group: ['@salesforce/customPermission/*'],  message: 'LWC virtual module: @salesforce/customPermission/* cannot be resolved in React.' },
            { group: ['@salesforce/resourceUrl/*'],       message: 'LWC virtual module: @salesforce/resourceUrl/* cannot be resolved in React. Use the useAssets hook instead.' },
            { group: ['@salesforce/messageChannel/*'],    message: 'LWC virtual module: @salesforce/messageChannel/* cannot be resolved in React. Use usePlatformEvent() from react-bridge instead.' },
          ],
        },
      ],
      'no-restricted-syntax': [
        'error',
        {
          selector: 'JSXAttribute[name.name="dangerouslySetInnerHTML"] > JSXExpressionContainer > ObjectExpression > Property[key.name="__html"]',
          message: 'Pass raw HTML through safeHtml() from utils/safeHtml.ts before using dangerouslySetInnerHTML. Never construct { __html: value } directly.',
        },
      ],
      // LWS-hostile globals — banned in Salesforce Lightning Web Security.
      // These APIs either behave incorrectly under the proxy membrane or are
      // outright unavailable in the LWS sandboxed iframe.
      'no-restricted-globals': [
        'error',
        { name: 'localStorage', message: 'window.localStorage is not available under LWS. Use AppConfigProvider for runtime config.' },
        { name: 'sessionStorage', message: 'window.sessionStorage is not available under LWS. Use AppConfigProvider for runtime config.' },
        { name: 'location', message: 'window.location is not available under LWS. Use React Router or a navigation callback prop.' },
        { name: 'eval', message: 'eval() is blocked by LWS CSP and is an XSS vector.' },
      ],
      // Catch direct document.querySelector / getElementById / querySelectorAll
      // usage outside of refs. These either return null or a stale proxy under LWS.
      // Use useRef() + ref.current instead.
      'no-restricted-properties': [
        'error',
        { object: 'document', property: 'querySelector', message: 'Use useRef() instead of document.querySelector. Direct DOM queries fail across LWS namespace boundaries.' },
        { object: 'document', property: 'querySelectorAll', message: 'Use useRef() instead of document.querySelectorAll. Direct DOM queries fail across LWS namespace boundaries.' },
        { object: 'document', property: 'getElementById', message: 'Use useRef() instead of document.getElementById. Direct DOM queries fail across LWS namespace boundaries.' },
        { object: 'window', property: 'localStorage', message: 'window.localStorage is not available under LWS.' },
        { object: 'window', property: 'sessionStorage', message: 'window.sessionStorage is not available under LWS.' },
        { object: 'window', property: 'location', message: 'window.location is not available under LWS. Use React Router or a navigation callback prop.' },
        { object: 'window', property: 'eval', message: 'eval() is blocked by LWS CSP and is an XSS vector.' },
      ],
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
    },
  },
  {
    // ── PB-1: react-bridge package boundary ──────────────────────────────────
    // react-bridge is a platform adapter. It must be agnostic of any specific
    // design system. Importing from react-uswds or gov-components couples the
    // platform layer to a design system and prevents reuse across UKGDS, SLDS,
    // or any future design system package.
    files: ['packages/react-bridge/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          paths: [
            { name: '@sfgps-ds/react-uswds',   message: 'react-bridge must not import from @sfgps-ds/react-uswds. The platform adapter layer must be design-system-agnostic.' },
            { name: '@gov-ido/gov-components',  message: 'react-bridge must not import from @gov-ido/gov-components. The platform adapter layer must be design-system-agnostic.' },
          ],
          // Belt-and-suspenders: also ban LWC virtual modules inside the bridge.
          // The global rule above covers all packages; this tightens the highest-risk surface.
          patterns: [
            { group: ['@salesforce/apex/*'],         message: 'LWC virtual module cannot be resolved in React. Use the Gateway abstraction.' },
            { group: ['@salesforce/label/*'],         message: 'LWC virtual module cannot be resolved in React. Use I18nProvider.' },
            { group: ['@salesforce/schema/*'],        message: 'LWC virtual module cannot be resolved in React.' },
            { group: ['@salesforce/user/*'],          message: 'LWC virtual module cannot be resolved in React. Pass user data via AppConfigProvider.' },
            { group: ['@salesforce/featureFlag/*'],   message: 'LWC virtual module cannot be resolved in React. Use useFeatureFlag().' },
          ],
        },
      ],
      // ── SER-2: JSON.parse(JSON.stringify()) ban in bridge serialization ─────
      // JSON.parse(JSON.stringify()) silently destroys Date→string, throws on
      // BigInt, and collapses Map/Set to {}. Use stripProxy() from
      // packages/react-bridge/src/utils/stripProxy.ts instead.
      'no-restricted-syntax': [
        'error',
        {
          selector: "CallExpression[callee.object.name='JSON'][callee.property.name='parse'] > CallExpression[callee.object.name='JSON'][callee.property.name='stringify']",
          message: 'Use stripProxy() instead of JSON.parse(JSON.stringify()). JSON roundtrip destroys Date precision, throws on BigInt, and collapses Map/Set. Import stripProxy from utils/stripProxy.',
        },
      ],
    },
  },
  {
    // Test files — type-aware rules disabled; LWS DOM rules relaxed for test assertions
    files: ['src/**/__tests__/**/*.{ts,tsx}', 'packages/*/src/**/__tests__/**/*.{ts,tsx}'],
    extends: [tseslint.configs.disableTypeChecked],
    rules: {
      '@typescript-eslint/no-explicit-any': 'off',
      // Tests legitimately use document.querySelector to inspect rendered DOM output.
      'no-restricted-properties': 'off',
    },
  }
);
