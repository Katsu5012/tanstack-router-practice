import js from "@eslint/js";
import typescript from "@typescript-eslint/eslint-plugin";
import typescriptParser from "@typescript-eslint/parser";
import react from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
// import tailwindcss from "eslint-plugin-tailwindcss";
import importPlugin from "eslint-plugin-import";
import jsxA11y from "eslint-plugin-jsx-a11y";
import tanstackRouter from "@tanstack/eslint-plugin-router";
import prettier from "eslint-config-prettier";
import globals from "globals";

export default [
  // 基本的な推奨設定
  js.configs.recommended,

  // 無視するファイル/ディレクトリ
  {
    ignores: [
      "dist/**",
      "build/**",
      "node_modules/**",
      "*.config.js",
      "*.config.ts",
      "vite-env.d.ts",
      ".eslintrc.cjs",
    ],
  },

  // TypeScript用設定
  {
    files: ["**/*.{ts,tsx}"],
    languageOptions: {
      parser: typescriptParser,
      parserOptions: {
        ecmaVersion: "latest",
        sourceType: "module",
        project: "./tsconfig.json",
        ecmaFeatures: {
          jsx: true,
        },
      },
      globals: {
        ...globals.browser,
        ...globals.node,
        ...globals.es2021,
      },
    },
    plugins: {
      "@typescript-eslint": typescript,
      react: react,
      "react-hooks": reactHooks,
      "react-refresh": reactRefresh,
      //   tailwindcss: tailwindcss,
      import: importPlugin,
      "jsx-a11y": jsxA11y,
      "@tanstack/router": tanstackRouter,
    },
    settings: {
      react: {
        version: "detect",
      },
      "import/parsers": {
        "@typescript-eslint/parser": [".ts", ".tsx"],
      },
      "import/extensions": [".js", ".jsx", ".ts", ".tsx"],
    },
    rules: {
      // TypeScript ESLintの推奨ルール
      ...typescript.configs["recommended"].rules,
      ...typescript.configs["recommended-requiring-type-checking"].rules,

      // Reactの推奨ルール
      ...react.configs.recommended.rules,
      ...react.configs["jsx-runtime"].rules,
      ...reactHooks.configs.recommended.rules,

      // Tailwind CSSの推奨ルール
      //   ...tailwindcss.configs.recommended.rules,

      // jsx-a11yの推奨ルール
      ...jsxA11y.configs.recommended.rules,

      // TanStack Routerの推奨ルール
      ...tanstackRouter.configs.recommended.rules,

      // カスタムルール
      // TypeScript
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
        },
      ],
      "@typescript-eslint/explicit-function-return-type": "off",
      "@typescript-eslint/explicit-module-boundary-types": "off",
      "@typescript-eslint/no-explicit-any": "warn",
      "@typescript-eslint/no-empty-interface": "off",
      "@typescript-eslint/no-non-null-assertion": "warn",

      // React
      "react/prop-types": "off",
      "react/react-in-jsx-scope": "off",
      "react/jsx-uses-react": "off",
      "react-refresh/only-export-components": [
        "warn",
        { allowConstantExport: true },
      ],

      // Import
      // Import順序のルール設定
      "import/order": [
        "error",
        {
          groups: [
            "builtin",
            "external",
            "internal",
            ["parent", "sibling"],
            "index",
            "object",
            "type",
          ],
          pathGroups: [
            // React関連を最初に
            {
              pattern: "react",
              group: "external",
              position: "before",
            },
            {
              pattern: "react-dom",
              group: "external",
              position: "before",
            },
            {
              pattern: "react-dom/**",
              group: "external",
              position: "before",
            },
            // TanStack Router関連
            {
              pattern: "@tanstack/react-router",
              group: "external",
              position: "after",
            },
            {
              pattern: "@tanstack/router-vite-plugin",
              group: "external",
              position: "after",
            },
            {
              pattern: "@tanstack/router-devtools",
              group: "external",
              position: "after",
            },
            // その他のTanStack製品
            {
              pattern: "@tanstack/**",
              group: "external",
              position: "after",
            },
            // プロジェクト内のエイリアスパス
            {
              pattern: "@/routes/**",
              group: "internal",
              position: "before",
            },
            {
              pattern: "@/components/**",
              group: "internal",
              position: "after",
            },
            {
              pattern: "@/hooks/**",
              group: "internal",
              position: "after",
            },
            {
              pattern: "@/lib/**",
              group: "internal",
              position: "after",
            },
            {
              pattern: "@/utils/**",
              group: "internal",
              position: "after",
            },
            {
              pattern: "@/types/**",
              group: "internal",
              position: "after",
            },
            {
              pattern: "@/stores/**",
              group: "internal",
              position: "after",
            },
            {
              pattern: "@/api/**",
              group: "internal",
              position: "after",
            },
            {
              pattern: "@/styles/**",
              group: "internal",
              position: "after",
            },
            {
              pattern: "@/**",
              group: "internal",
              position: "after",
            },
            // ルートファイル（TanStack Router特有）
            {
              pattern: "~/**",
              group: "internal",
              position: "after",
            },
          ],
          pathGroupsExcludedImportTypes: ["react"],
          "newlines-between": "always",
          alphabetize: {
            order: "asc",
            caseInsensitive: true,
          },
          distinctGroup: true,
        },
      ],
      "import/no-unresolved": "off",

      // Tailwind CSS
      //   "tailwindcss/no-custom-classname": "off",
      //   "tailwindcss/classnames-order": "warn",
    },
  },

  // Prettierとの競合を防ぐ（最後に適用）
  prettier,
];
