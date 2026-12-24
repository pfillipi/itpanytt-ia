import { describe, expect, it } from "vitest";
import { BASE_URL } from "./orchestrator";

describe("página inicial", () => {
  it('retorna 200 e mostra "Under bygging"', async () => {
    const res = await fetch(BASE_URL);

    expect(res.status).toBe(200);
    expect(await res.text()).toMatch(/under bygging/i);
  });

  it("retorna 404 para um endereço que não existe", async () => {
    const res = await fetch(`${BASE_URL}/pagina-que-nao-existe`);

    expect(res.status).toBe(404);
  });
});
