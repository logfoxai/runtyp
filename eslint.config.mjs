import logfox from '@logfox/eslint-config';

export default [
    ...logfox,
    {
        files: ['benchmark.js'],
        rules: {'@typescript-eslint/no-require-imports': 'off'},
    },
];
