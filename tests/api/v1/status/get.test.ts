import { describe, expect, it } from "vitest";
import { BASE_URL } from "../../../orchestrator";

describe("GET /api/v1/status", () => {
  it("retorna 200 com a data atual e o estado do banco", async () => {
    const res = await fetch(`${BASE_URL}/api/v1/status`);
    expect(res.status).toBe(200);

    const body = await res.json();

    const updatedAt = new Date(body.updated_at);
    expect(body.updated_at).toBe(updatedAt.toISOString());
    expect(Math.abs(Date.now() - updatedAt.getTime())).toBeLessThan(60_000);

    expect(body.dependencies.database).toEqual({
      version: "19.0",
      max_connections: 100,
      opened_connections: 1,
    });
  });
});
