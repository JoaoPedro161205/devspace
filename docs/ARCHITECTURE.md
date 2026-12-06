# Arquitetura — DevSpace

## Visão geral

DevSpace segue **Clean Architecture** + **DDD modular** em monorepo:

- `apps/web` — apresentação (Next.js)
- `apps/api` — aplicação e domínio (NestJS por bounded contexts)
- Infraestrutura compartilhada via Docker Compose (Postgres, Redis, RabbitMQ, MinIO, observabilidade)

```mermaid
flowchart TB
  subgraph Clients
    Web[Next.js Web / PWA]
    Mobile[Clientes futuros]
  end

  subgraph Edge
    Nginx[Nginx Reverse Proxy]
  end

  subgraph App
    API[NestJS API + Socket.IO]
  end

  subgraph Data
    PG[(PostgreSQL)]
    Redis[(Redis Cache / Sessions)]
    MQ[[RabbitMQ Queues]]
    MinIO[(MinIO / S3)]
  end

  subgraph Observability
    Prom[Prometheus]
    Graf[Grafana]
    Loki[Loki]
    OTel[OpenTelemetry]
  end

  Web --> Nginx
  Mobile --> Nginx
  Nginx --> API
  API --> PG
  API --> Redis
  API --> MQ
  API --> MinIO
  API --> OTel
  OTel --> Prom
  OTel --> Loki
  Prom --> Graf
  Loki --> Graf
```

## Camadas (API)

```
modules/{domain}/
  *.controller.ts      # HTTP / WebSocket adapters
  *.service.ts         # Application use-cases
  dto/                 # Input validation
  *.module.ts

common/
  database/            # PrismaService
  infrastructure/      # Redis, RabbitMQ
  guards|filters|pipes|decorators
```

| Camada | Responsabilidade |
|--------|------------------|
| Controllers | HTTP, Swagger, WebSocket |
| Services | Casos de uso, orquestração |
| Prisma / Repositories | Persistência |
| Domain enums & DTOs | Contratos e validação |
| Infrastructure | Cache, filas, storage, email |

## Bounded contexts

| Módulo | Contexto |
|--------|----------|
| Auth | Identidade, sessões, OAuth, 2FA |
| Users / Profile | Perfil público, settings |
| Posts / Comments / Likes / Feed | Conteúdo social |
| Communities | Fóruns estilo Reddit |
| Questions / Answers | Q&A estilo Stack Overflow |
| Articles | Long-form / editor |
| Projects / Portfolio | Showcase e carreira |
| Chat / Notifications | Tempo real |
| Search / Recommendation / AI | Descoberta e assistência |
| Jobs / Events / Marketplace* | Oportunidades (*roadmap) |
| Gamification | XP, badges, ranking |
| Admin / Audit / Moderation | Governança |
| Payments / Subscriptions* | Monetização (*roadmap) |

## Autenticação

```mermaid
sequenceDiagram
  participant U as User
  participant W as Web
  participant A as API
  participant DB as Postgres
  participant R as Redis

  U->>W: Login (email/password ou OAuth)
  W->>A: POST /auth/login
  A->>DB: Validate credentials
  A->>DB: Persist RefreshToken + Session
  A->>R: Cache session meta
  A-->>W: accessToken + refreshToken
  W->>A: API calls (Bearer JWT)
  A->>A: JwtAuthGuard
  Note over W,A: Refresh via POST /auth/refresh quando access expira
```

## Tempo real

- **Socket.IO** namespaces: `/chat`, `/notifications`
- Eventos: `message:new`, `typing`, `presence`, `notification:push`
- Escalabilidade horizontal: Redis adapter (próxima etapa)

## Cache e filas

- **Redis**: feed timelines, rate limit, sessão, presence
- **RabbitMQ**: emails, processamento de mídia, fan-out de notificações, jobs de IA

## Segurança

- Helmet, CORS restrito, ValidationPipe whitelist
- JWT curto + refresh rotativo
- Throttler (rate limit)
- Hash bcrypt, 2FA TOTP
- Sanitização de inputs; Prisma parametrizado (mitiga SQLi)
- Auditoria (`AuditLog`) e denúncias (`Report`)

## Frontend

- App Router com rotas `(auth)` e `(app)`
- TanStack Query para server state
- Tema dark/light via CSS variables
- Mock data em `lib/mock-data.ts` até wiring completo com API
