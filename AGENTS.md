# AGENTS.md

Orientações para agentes de IA ao trabalhar neste repositório.

## Sobre o projeto

**itpanytt-ia** — implementação do aplicativo **"itpanytt"** com a ajuda de agentes de IA
(o `README.md`, em norueguês, diz: _"Implementering av applikasjonen «itpanytt» ved hjelp av AI-agenter"_).

## Stack

- **Next.js** com App Router (diretório `app/`)
- **React**
- **TypeScript**

As versões exatas estão no `package.json`.

## Comandos

- `npm run dev` — servidor de desenvolvimento
- `npm run build` — build de produção
- `npm run start` — serve o build de produção
- `npm test` — sobe o banco, faz o build e roda os testes E2E
- `npm run services:up` / `services:stop` / `services:down` — controla o
  Postgres local no Docker (`infra/compose.yaml`)

## Convenções

- Idioma da interface: português do Brasil (`pt-BR`).

## Testes

- **Toda rota precisa de um teste E2E** em `tests/`, espelhando o caminho da
  rota (ex.: `app/api/v1/status/route.ts` → `tests/api/v1/status/get.test.ts`,
  um arquivo por método HTTP).
- Os testes E2E acessam o **servidor e o banco de verdade**: fazem `fetch` no
  build de produção do Next (subido uma vez em `tests/global-setup.ts`) e o
  servidor usa o Postgres local do Docker. Não use mocks do banco nem chame o
  handler da rota diretamente.
- `npm test` sobe o banco (`npm run services:up`), faz o `next build` e roda o
  Vitest. As credenciais do banco ficam em `.env.development`.
