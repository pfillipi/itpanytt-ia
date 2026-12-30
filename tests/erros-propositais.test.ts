import { describe, expect, it, vi } from "vitest";

// Arquivo temporário: prova que o CI barra cada um destes erros.
describe("erros propositais", () => {
  it("tem uma variável não usada", () => {
    const naoUsada = 1;

    expect(true).toBe(true);
  });

  it("usa um mock", () => {
    const mock = vi.fn(() => 42);

    expect(mock()).toBe(42);
  });

  it("tem um expect que nunca é executado", () => {
    const itens: number[] = [];

    itens.forEach((item) => {
      expect(item).toBe(1);
    });
  });
});
