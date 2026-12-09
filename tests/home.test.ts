import { spawn, type ChildProcess } from "node:child_process";
import { once } from "node:events";
import { createRequire } from "node:module";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

// Testa o build de produção: rode `npm test`, que executa `next build` antes.
const PORT = 3100;
const BASE_URL = `http://localhost:${PORT}`;
const NEXT_BIN = createRequire(import.meta.url).resolve("next/dist/bin/next");

let server: ChildProcess;

async function waitForServer(url: string, timeoutMs: number) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    if (server.exitCode !== null) {
      throw new Error(`next start encerrou com código ${server.exitCode}`);
    }
    try {
      await fetch(url);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
  }
  throw new Error(`Servidor não respondeu em ${timeoutMs}ms`);
}

beforeAll(async () => {
  // `detached` coloca o servidor num grupo de processos próprio, para que o
  // afterAll consiga encerrar também os processos filhos que o Next cria.
  server = spawn(
    process.execPath,
    [NEXT_BIN, "start", "--port", String(PORT)],
    {
      detached: true,
      stdio: "ignore",
    },
  );
  await waitForServer(BASE_URL, 30_000);
});

afterAll(async () => {
  if (!server?.pid || server.exitCode !== null) return;
  const exited = once(server, "exit");
  process.kill(-server.pid, "SIGTERM");
  await exited;
});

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
