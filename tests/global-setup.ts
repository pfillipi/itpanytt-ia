import { spawn, type ChildProcess } from "node:child_process";
import { once } from "node:events";
import { createRequire } from "node:module";
import { BASE_URL, PORT } from "./orchestrator";

// Sobe uma única vez o build de produção (rode `npm test`, que executa
// `next build` antes) para todos os testes E2E.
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

export async function setup() {
  // `next start` só lê o .env.production; os testes usam o banco local.
  process.loadEnvFile(".env.development");

  // `detached` coloca o servidor num grupo de processos próprio, para que o
  // teardown consiga encerrar também os processos filhos que o Next cria.
  server = spawn(
    process.execPath,
    [NEXT_BIN, "start", "--port", String(PORT)],
    {
      detached: true,
      stdio: "ignore",
      env: process.env,
    },
  );
  await waitForServer(BASE_URL, 30_000);
}

export async function teardown() {
  if (!server?.pid || server.exitCode !== null) return;
  const exited = once(server, "exit");
  process.kill(-server.pid, "SIGTERM");
  await exited;
}
