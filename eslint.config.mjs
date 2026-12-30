import { defineConfig, globalIgnores } from "eslint/config";
import js from "@eslint/js";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import prettier from "eslint-config-prettier/flat";
import vitest from "@vitest/eslint-plugin";

const eslintConfig = defineConfig([
  // Vem antes dos presets do Next: o de TypeScript desliga as regras que o
  // próprio compilador já verifica.
  {
    plugins: { js },
    extends: ["js/recommended"],
  },
  ...nextVitals,
  ...nextTs,
  {
    files: ["tests/**"],
    ...vitest.configs.recommended,
  },
  {
    // Os testes E2E usam o servidor e o banco de verdade (ver AGENTS.md).
    files: ["tests/**"],
    rules: {
      "vitest/no-restricted-vi-methods": [
        "error",
        Object.fromEntries(
          [
            "mock",
            "doMock",
            "importMock",
            "mockObject",
            "fn",
            "spyOn",
            "stubGlobal",
          ].map((method) => [
            method,
            "Não use mocks: os testes acessam o servidor e o banco de verdade (ver AGENTS.md).",
          ]),
        ),
      ],
    },
  },
  prettier,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
