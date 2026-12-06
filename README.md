# DevSpace

Rede social SaaS para desenvolvedores — networking, conhecimento, colaboração, portfólio e IA em um único ecossistema.

## Stack

| Camada | Tecnologias |
|--------|-------------|
| Frontend | Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, TanStack Query, RHF + Zod, Framer Motion |
| Backend | NestJS, Prisma, PostgreSQL, Redis, RabbitMQ, Socket.IO, JWT, OAuth (GitHub/Google) |
| Infra | Docker Compose, Nginx, MinIO, Prometheus, Grafana, Loki, GitHub Actions |

## Estrutura do monorepo

```
.
├── apps/
│   ├── api/                 # NestJS — Clean Architecture / DDD modular
│   └── web/                 # Next.js — App Router
├── packages/                # Pacotes compartilhados (tipos, schemas)
├── docker/                  # Nginx, Prometheus, Promtail
├── docs/                    # Arquitetura, deploy, roadmap, convenções
├── .github/workflows/       # CI/CD
└── docker-compose.yml
```

## Início rápido

### Pré-requisitos

- Node.js ≥ 20
- pnpm ≥ 9
- Docker Desktop (recomendado)

### 1. Clonar e instalar

```bash
pnpm install
cp .env.example .env
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env.local
```

### 2. Subir infraestrutura

```bash
pnpm infra:up
# postgres :5432 | redis :6379 | rabbitmq :5672 (UI :15672) | minio :9000
```

### 3. Banco de dados

```bash
pnpm db:generate
pnpm db:migrate
pnpm db:seed
```

### 4. Desenvolvimento

```bash
# Frontend apenas (UI com mock data)
pnpm dev:web
# http://localhost:3000

# API
pnpm dev:api
# http://localhost:4000/api/v1
# Swagger: http://localhost:4000/api/v1/docs
```

### Stack completa via Docker

```bash
pnpm docker:build
# Nginx → http://localhost
```

## Módulos da API

Authentication · Users · Posts · Comments · Likes · Followers · Feed · Communities · Projects · Articles · Questions · Chat · Notifications · Search · AI · Media · Admin · Gamification · Jobs · Events · Bookmarks · Health

## Documentação

- [Arquitetura](docs/ARCHITECTURE.md)
- [Guia de desenvolvimento](docs/DEVELOPMENT.md)
- [Guia de deploy](docs/DEPLOY.md)
- [Convenções de código](docs/CONVENTIONS.md)
- [Escalabilidade](docs/SCALABILITY.md)
- [Roadmap do produto](docs/ROADMAP.md)
- [Modelo de dados](docs/DATA_MODEL.md)

## Licença

UNLICENSED — uso proprietário / interno.
