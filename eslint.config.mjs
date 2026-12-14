import studio from '@sanity/eslint-config-studio'
import stylistic from '@stylistic/eslint-plugin'

// Formatting lives in ESLint (@stylistic) instead of Prettier.
// Mirrors the old Prettier config: no semicolons, single quotes, 100 columns, no bracket spacing.
export default [
  ...studio,
  stylistic.configs.customize({
    indent: 2,
    quotes: 'single',
    semi: false,
    jsx: true,
    commaDangle: 'always-multiline',
    braceStyle: '1tbs',
    arrowParens: true,
    quoteProps: 'as-needed',
  }),
  {
    rules: {
      '@stylistic/list-style': ['error', {singleLine: {spacing: 'never'}}],
      '@stylistic/object-curly-spacing': 'off',
      '@stylistic/indent-binary-ops': 'off',
      '@stylistic/operator-linebreak': ['error', 'before', {overrides: {'=': 'after'}}],
      '@stylistic/max-len': [
        'error',
        {
          code: 100,
          ignoreUrls: true,
          ignoreStrings: true,
          ignoreTemplateLiterals: true,
          ignoreComments: true,
        },
      ],
    },
  },
  {files: ['types/sanity.types.ts'], rules: {'@stylistic/max-len': 'off'}},
]
