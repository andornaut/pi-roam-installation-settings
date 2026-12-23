import js from "@eslint/js";
import { defineConfig } from "eslint/config";
import { createNodeResolver } from "eslint-plugin-import-x/node-resolver";
import noCycle from "eslint-plugin-import-x/rules/no-cycle";
import jsxA11y from "eslint-plugin-jsx-a11y";
import react from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import globals from "globals";
import ts from "typescript-eslint";

import { plugins, sourceRules, toolingRules } from "./eslint.config.base.mjs";

// WORKAROUND: typescript-eslint needs the TypeScript 6 API, which TypeScript 7 does not ship
// (https://github.com/typescript-eslint/typescript-eslint/issues/10940). `typescript` aliases
// @typescript/typescript6 for it, and the type checks run tsc from the `typescript-7` alias.

const TS_FILES = ["**/*.ts", "**/*.tsx"];
const TOOLING_FILES = ["**/*.mjs", "test/**/*.ts", "test/**/*.tsx"];
const TEST_FILES = ["test/**/*.ts", "test/**/*.tsx"];

const reactPlugins = {
  ...plugins,
  react,
  "react-hooks": reactHooks,
  "jsx-a11y": jsxA11y,
};

export default defineConfig(
  {
    ignores: [".git/", ".worktrees/", "coverage/", "dist/", "node_modules/"],
  },
  js.configs.recommended,
  ts.configs.recommended,
  {
    files: TS_FILES,
    languageOptions: {
      globals: { ...globals.node, ...globals.browser },
      parserOptions: {
        ecmaFeatures: { jsx: true },
        sourceType: "module",
      },
    },
    plugins: reactPlugins,
    rules: {
      ...react.configs.recommended.rules,
      ...react.configs["jsx-runtime"].rules,
      ...reactHooks.configs.recommended.rules,
      ...jsxA11y.configs.recommended.rules,
      ...sourceRules,
      "@typescript-eslint/no-import-type-side-effects": "error",
      "react-hooks/exhaustive-deps": "error",
      "react-hooks/refs": "off",
      "react/display-name": "off",
      "react/jsx-no-target-blank": "off",
      "react/no-unescaped-entities": "off",
      "react/prop-types": "off",
      // Schema declarations, contracts and printed reports give these keys meaning.
      "sort-keys": "off",
    },
    settings: {
      react: { version: "detect" },
    },
  },
  {
    files: ["**/*.ts", "**/*.tsx", "**/*.mjs"],
    plugins: { "import-x": { rules: { "no-cycle": noCycle } } },
    rules: { "import-x/no-cycle": "error" },
    settings: {
      "import-x/extensions": [".ts", ".tsx", ".mjs", ".js"],
      "import-x/resolver-next": [
        createNodeResolver({ extensions: [".ts", ".tsx", ".mjs", ".js"] }),
      ],
    },
  },
  {
    files: TOOLING_FILES,
    languageOptions: {
      globals: { ...globals.node },
      sourceType: "module",
    },
    plugins,
    rules: toolingRules,
  },
  {
    files: TEST_FILES,
    rules: { "@typescript-eslint/no-explicit-any": "off" },
  },
);
