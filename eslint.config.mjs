import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import tseslint from 'typescript-eslint';

export default tseslint.config(
	{ ignores: ['dist', 'node_modules'] },
	{
		files: ['**/*.{ts,tsx}'],
		extends: [js.configs.recommended, ...tseslint.configs.recommended],
		languageOptions: { ecmaVersion: 2020, globals: globals.browser },
		plugins: { 'react-hooks': reactHooks },
		// The rules this project had before ESLint 9: react-hooks 7's React
		// Compiler rules are left off, and any is used on purpose.
		rules: {
			'react-hooks/rules-of-hooks': 'error',
			'react-hooks/exhaustive-deps': 'warn',
			'@typescript-eslint/no-explicit-any': 'off',
		},
	},
);
