// import js from "@eslint/js";
// import globals from "globals";
// import { defineConfig } from "eslint/config";

// export default defineConfig([
//   { files: ["**/*.{js,mjs,cjs}"], plugins: { js }, extends: ["js/recommended"], languageOptions: { globals: globals.browser } },
//   { files: ["**/*.js"], languageOptions: { sourceType: "commonjs" } },
// ]);

// import js from "@eslint/js";
// import globals from "globals";

const js = require('@eslint/js');
const globals = require('globals');
module.exports = [
  {
    files: ['**/*.{js,mjs,cjs}'],
    ...js.configs.recommended, 
    languageOptions: {
      globals: globals.browser,
      sourceType: 'commonjs',
    }/* ,
    rules: {
      'no-unused-vars': 'warn',
      'no-console': 'warn',
      semi: ['error', 'always'],
      quotes: ['error', 'single'],
      'no-multi-spaces': 'error',
    }, */
  },
];
