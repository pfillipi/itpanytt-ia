import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["tests/**/*.test.ts"],
    // Subir o servidor de produção do Next pode levar alguns segundos.
    hookTimeout: 60_000,
  },
});
