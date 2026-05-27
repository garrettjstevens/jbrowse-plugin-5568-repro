// @ts-check

import js from '@eslint/js'
import eslintReact from '@eslint-react/eslint-plugin'
import tseslint from 'typescript-eslint'

export default [
  {
    ignores: [
      '.pnp.*',
      '.yarn/',
      '**/bin/',
      '**/build/',
      '**/coverage/',
      '**/dist/',
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.strictTypeChecked,
  ...tseslint.configs.stylisticTypeChecked,
  {
    languageOptions: {
      parserOptions: {
        projectService: true,
      },
    },
  },
  eslintReact.configs['recommended-typescript'],
]
