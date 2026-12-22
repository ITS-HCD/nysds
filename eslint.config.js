import lit from "eslint-plugin-lit";
import prettier from "eslint-plugin-prettier";
import typescriptParser from "@typescript-eslint/parser";
import typescriptPlugin from "@typescript-eslint/eslint-plugin";

export default [
  {
    // .visual/base holds a worktree of the base branch for visual regression.
    // Figma Code Connect templates run inside Figma, not in the library.
    ignores: ["**/*.js", ".visual/**", "**/*.figma.ts", "**/*.figma.batch.ts"],
  },
  {
    files: ["src/**/*.ts", "packages/**/*.ts", ".storybook/**/*.ts"],
    ignores: [
      "**/*.js",
      "node_modules/**",
      "dist/**",
      "packages/**/dist/**",
      "packages/**/node_modules/**/*",
      "storybook-static/**",
      "packages/styles/uswds/**/*.js",
      "**/coverage/**",
      "packages/react/**",
      "packages/angular/**",
      "packages/vue/**",
    ],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      parser: typescriptParser,
    },
    plugins: {
      "@typescript-eslint": typescriptPlugin,
      lit,
      prettier,
    },
    rules: {
      "@typescript-eslint/no-unused-vars": "warn",
      "prettier/prettier": [
        "warn",
        {
          endOfLine: "auto",
        },
      ],
      "no-new-func": "error",
      "lit/no-invalid-html": "error",
    },
  },
];
