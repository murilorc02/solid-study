import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import { defineConfig } from "eslint/config";
import prettierPlugin from "eslint-plugin-prettier";
import prettierConfig from "eslint-config-prettier";

export default defineConfig([
    {
        files: ["**/*.{js,mjs,cjs,ts,mts,cts}"],

        plugins: {
            prettier: prettierPlugin,
            js,
        },

        extends: ["js/recommended"],

        languageOptions: {
            sourceType: "module",
            globals: globals.browser,
        },

        rules: {
            ...prettierConfig.rules,
            "prettier/prettier": "error",
        },
    },
    tseslint.configs.recommended,
]);
