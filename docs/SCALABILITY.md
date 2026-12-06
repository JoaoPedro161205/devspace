# Plano de escalabilidade — DevSpace

## Fase 0 — Fundação (atual)

- Monólito modular NestJS + Next.js
- Postgres único, Redis, RabbitMQ, MinIO
- Cache de feed e rate limiting

## Fase 1 — 10k–100k MAU

- Read replicas Postgres (feed/perfil)
- Redis Cluster / ElastiCache
- Socket.IO com Redis adapter (sticky sessions ou pub/sub)
- CDN para assets estáticos e media
- Paginação cursor em todos os feeds
- Índices compostas (`authorId, createdAt DESC`)

## Fase 2 — 100k–1M MAU

- Separar worker processes (consumidores RabbitMQ)
- Fan-out on write parcial para timelines (following)
- OpenSearch / Meilisearch para busca full-text + semântica
- Upload direto para S3/MinIO (presigned URLs)
- Feature flags e canary deploys
- Partitioning de tabelas quentes (`Message`, `Notification`, `AnalyticsEvent`)

## Fase 3 — 1M+ MAU

- Extrair Chat e Notifications como serviços isolados
- CQRS leve no feed (write model vs read model)
- Kafka ou NATS no lugar de RabbitMQ se throughput exigir
- Multi-region: primary-write + regionals read
- Edge caching (Cloudflare) para perfis públicos e artigos

## SLOs sugeridos

| Métrica | Objetivo |
|---------|----------|
| API p95 (read) | < 200ms |
| Feed load | < 300ms (cache hit) |
| Availability | 99.9% |
| WebSocket reconnect | < 2s |

## Gargalos a monitorar

- Hot keys Redis no feed de influencers
- Fan-out de notificações
- Uploads de vídeo
- Queries N+1 em perfis com muitos includes
