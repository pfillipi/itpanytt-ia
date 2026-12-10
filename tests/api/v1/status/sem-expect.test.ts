import { it } from "vitest";
import { BASE_URL } from "../../../orchestrator";

// Sem expect de propósito, para testar o CI.
it("acessa /api/v1/status", async () => {
  await fetch(`${BASE_URL}/api/v1/status`);
});
