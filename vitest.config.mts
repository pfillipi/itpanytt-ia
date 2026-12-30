import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["tests/**/*.test.ts"],
    // Sobe o servidor de produção do Next uma vez para todos os testes.
    globalSetup: ["tests/global-setup.ts"],
    // Subir o servidor de produção do Next pode levar alguns segundos.
    hookTimeout: 60_000,
    // Falha o teste que termina sem executar nenhum `expect`.
    expect: { requireAssertions: true },
  },
});
