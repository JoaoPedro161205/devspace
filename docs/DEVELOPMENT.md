# Guia de desenvolvimento — DevSpace

## Setup local

1. Instale Node 20+, pnpm 9+, Docker Desktop.
2. `pnpm install`
3. Copie envs: `.env.example` → `.env` (raiz e `apps/api`, `apps/web`).
4. `pnpm infra:up` — sobe Postgres, Redis, RabbitMQ, MinIO.
5. `pnpm db:generate && pnpm db:migrate && pnpm db:seed`
6. `pnpm dev:web` e/ou `pnpm dev:api`

## Scripts úteis

| Comando | Descrição |
|---------|-----------|
| `pnpm dev:web` | Next.js em :3000 |
| `pnpm dev:api` | NestJS em :4000 |
| `pnpm db:studio` | Prisma Studio |
| `pnpm lint` | Lint monorepo |
| `pnpm test` | Testes unitários da API |
| `pnpm docker:build` | Stack completa |

## API

- Prefixo: `/api/v1`
- Swagger: `http://localhost:4000/api/v1/docs`
- Health: `GET /api/v1/health`

### Auth (principais endpoints)

- `POST /auth/register`
- `POST /auth/login`
- `POST /auth/refresh`
- `POST /auth/logout`
- `GET /auth/github` / `GET /auth/google`
- `POST /auth/2fa/enable` / `POST /auth/2fa/verify`
- `POST /auth/forgot-password` / `POST /auth/reset-password`

## Frontend

- UI roda com **mock data** por padrão.
- Defina `NEXT_PUBLIC_API_URL=http://localhost:4000/api/v1` em `.env.local` para apontar à API.
- Design system: zinc/slate + accent cyan, Geist + JetBrains Mono.

## Novo módulo NestJS

1. Criar pasta em `src/modules/{nome}`
2. Module + Controller + Service (+ DTOs)
3. Registrar em `app.module.ts`
4. Documentar no Swagger
5. Preferir queries Prisma com `include` explícito; paginação cursor

## Banco

- Schema único: `apps/api/prisma/schema.prisma`
- Sempre gerar migration: `pnpm --filter api prisma:migrate`
- Seeds: `pnpm db:seed`

## Commits

Conventional Commits: `feat:`, `fix:`, `docs:`, `chore:`, `refactor:`, `test:`
