import baseConfig from '../../eslint.config.mjs';

export default [
  ...baseConfig,
  {
    files: ['**/*.ts'],
    rules: {
      // false positives: does not see that a value is used in a parameter decorator, e.g. `@Query('limit', new DefaultValuePipe(SIZE))`
      'no-useless-assignment': 'off',
    },
  },
];
