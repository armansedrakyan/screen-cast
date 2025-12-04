module.exports = {
  parser: '@typescript-eslint/parser',
  parserOptions: {
    project: './tsconfig.json',
    tsconfigRootDir: __dirname,
    sourceType: 'module',
  },
  plugins: [
    '@typescript-eslint',
    'unused-imports',
    'simple-import-sort',
    'import',
  ],
  extends: [
    'next/core-web-vitals', // Includes React Hooks & Core Web Vitals rules
    'plugin:@typescript-eslint/recommended',
    'plugin:prettier/recommended',
  ],
  root: true,
  // Critical for resolving absolute imports (e.g., @/components/...)
  settings: {
    'import/resolver': {
      typescript: {
        project: './tsconfig.json',
      },
    },
  },
  rules: {
    // --- REACT / NEXT.JS SPECIFIC ---
    'react/no-unescaped-entities': 'off',
    '@next/next/no-img-element': 'off', // We accept <img> for flexibility, though <Image> is preferred
    'react/self-closing-comp': 'error', // <div /> instead of <div></div>
    'react/jsx-boolean-value': ['error', 'never'], // <Comp prop /> instead of <Comp prop={true} />

    // --- SAFETY RULES (Enterprise Standard) ---
    // 1. Force strict typing. Even in Frontend, 'any' is forbidden.
    '@typescript-eslint/no-explicit-any': 'error',

    // 2. We turn these OFF for Frontend because React Component return types (JSX.Element)
    // are obvious and verbose to type out manually.
    '@typescript-eslint/explicit-function-return-type': 'off',
    '@typescript-eslint/explicit-module-boundary-types': 'off',
    '@typescript-eslint/interface-name-prefix': 'off',

    // --- CLEAN CODE & IMPORTS ---
    'no-unused-vars': 'off',
    '@typescript-eslint/no-unused-vars': [
      'warn', // Warn is enough for unused vars in dev, blocks build in prod usually
      {
        varsIgnorePattern: '^_',
        argsIgnorePattern: '^_',
        caughtErrorsIgnorePattern: '^_',
      },
    ],
    'unused-imports/no-unused-imports': 'error',
    'unused-imports/no-unused-vars': 'off',

    'simple-import-sort/imports': 'error',
    'simple-import-sort/exports': 'error',
    'import/first': 'error',
    'import/newline-after-import': 'error',
    'import/no-duplicates': 'error',

    // --- STYLE & FORMATTING ---
    'padding-line-between-statements': [
      'error',
      { blankLine: 'always', prev: '*', next: 'return' },
      { blankLine: 'always', prev: 'block-like', next: '*' },
      { blankLine: 'always', prev: ['const', 'let', 'var'], next: '*' },
      {
        blankLine: 'any',
        prev: ['const', 'let', 'var'],
        next: ['const', 'let', 'var'],
      },
    ],
    'no-multi-spaces': 'error',
    'no-else-return': 'error',
    'eol-last': 'error',

    // --- NAMING CONVENTION ---
    // Tailored for React (PascalCase components, camelCase hooks/props)
    '@typescript-eslint/naming-convention': [
      'error',
      {
        selector: 'default',
        format: ['camelCase', 'PascalCase', 'snake_case', 'UPPER_CASE'],
        filter: {
          regex: '^_.*$',
          match: false,
        },
      },
      {
        selector: 'variable',
        format: ['camelCase', 'PascalCase', 'UPPER_CASE'], // PascalCase allowed for Components
      },
      {
        selector: 'function',
        format: ['camelCase', 'PascalCase'], // PascalCase allowed for Components
      },
      {
        selector: 'typeLike',
        format: ['PascalCase'],
      },
    ],
    'prettier/prettier': 'error',
  },
};
