// eslint.config.mjs
import js from "@eslint/js"
import globals from "globals"
import tseslint from "typescript-eslint"
import next from "@next/eslint-plugin-next"
import react from "eslint-plugin-react"
import reactHooks from "eslint-plugin-react-hooks"
import a11y from "eslint-plugin-jsx-a11y"

export default [
  // 1) Ignora basura primero
  {
    ignores: [
      "**/node_modules/**",
      "**/.next/**",
      "**/dist/**",
      "**/build/**",
      "**/coverage/**",
      "**/public/**",
      "**/helpers/**",
      "**/scripts/**",
      "**/utils/generated/**",
      "**/next-env.d.ts",
    ],
  },

  // 2) Presets base
  js.configs.recommended,
  ...tseslint.configs.recommended,

  // 3) Reglas de Next usando flat config (sin el objeto legacy)
  //    Tomamos SOLO las rules del preset y registramos el plugin como objeto.
  {
    plugins: { "@next/next": next },
    rules: {
      ...next.configs["core-web-vitals"].rules,
    },
  },

  // 4) Ajustes globales del proyecto
  {
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      // parserOptions: { project: ["./tsconfig.json"] }, // <- si quieres reglas type-checked
      globals: { ...globals.browser, ...globals.node },
    },
    rules: {
      "no-unused-vars": "off",
      "@typescript-eslint/no-unused-vars": [
        "warn",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
      ],
      "@typescript-eslint/no-explicit-any": "warn",
    },
  },

  // 5) Reglas para archivos React
  {
    files: ["**/*.{jsx,tsx}"],
    plugins: {
      react,
      "react-hooks": reactHooks,
      "jsx-a11y": a11y,
    },
    settings: { react: { version: "detect" } },
    rules: {
      "react/react-in-jsx-scope": "off",
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "warn",
    },
  },
]
