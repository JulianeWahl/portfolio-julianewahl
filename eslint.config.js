// Lint do portfólio: regras recomendadas do ESLint + typescript-eslint
// "strict" com checagem de tipos (proíbe `any`, promessas soltas etc.).
import js from '@eslint/js';
import { defineConfig } from 'eslint/config';
import tseslint from 'typescript-eslint';

export default defineConfig(
  { ignores: ['dist/', '_site/', 'node_modules/'] },

  js.configs.recommended,
  tseslint.configs.strictTypeChecked,
  tseslint.configs.stylisticTypeChecked,

  {
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      // números em template string (`${x}px`) são o caso comum ao escrever estilos
      '@typescript-eslint/restrict-template-expressions': ['error', { allowNumber: true }],
      // HTML dinâmico só por APIs seguras (textContent, createElement…)
      'no-restricted-properties': [
        'error',
        { property: 'innerHTML', message: 'Use textContent ou createElement.' },
        { property: 'outerHTML', message: 'Use textContent ou createElement.' },
        { property: 'insertAdjacentHTML', message: 'Use insertAdjacentElement ou createElement.' },
      ],
    },
  },

  // arquivos de configuração e scripts em JS: sem regras que dependem de tipos
  {
    files: ['**/*.js', '**/*.mjs'],
    extends: [tseslint.configs.disableTypeChecked],
  },

  // scripts de build rodam no Node (sem o pacote `globals`: só o que é usado)
  {
    files: ['scripts/**/*.mjs'],
    languageOptions: {
      globals: { console: 'readonly', process: 'readonly' },
    },
  },
);
