# Guia de deploy — DevSpace

## Ambientes

| Ambiente | Uso |
|----------|-----|
| local | Docker Compose parcial (`infra:up`) + apps em host |
| staging | Compose completo ou cluster K8s pequeno |
| production | K8s / ECS / VPS com replicas, managed Postgres/Redis |

## Docker Compose (staging/self-host)

```bash
cp .env.example .env
# Preencha secrets: JWT_*, OAuth, SMTP, Stripe, AI keys
docker compose up -d --build
```

Serviços típicos:

| Serviço | Porta |
|---------|-------|
| nginx | 80 / 443 |
| api | 4000 (interno) |
| web | 3000 (interno) |
| postgres | 5432 |
| redis | 6379 |
| rabbitmq | 5672 / 15672 |
| minio | 9000 / 9001 |
| prometheus | 9090 |
| grafana | 3001 |

## Checklist pré-produção

- [ ] Secrets em vault / env seguro (nunca commitados)
- [ ] `prisma migrate deploy` no pipeline
- [ ] HTTPS (Let's Encrypt / Cloudflare)
- [ ] Backup automático do Postgres
- [ ] Rate limit e CORS com origins de produção
- [ ] OAuth redirect URIs configurados
- [ ] MinIO/S3 com buckets privados + CDN
- [ ] Healthchecks no orquestrador
- [ ] Alertas Grafana (error rate, latência p95, fila lag)
- [ ] Política de retenção de logs (LGPD)

## Migrations em produção

```bash
pnpm --filter api prisma:deploy
```

Execute **antes** de rolar novas réplicas da API.

## Rollback

1. Reapontar imagem Docker da API/Web para tag anterior.
2. Se migration for irreversível, aplicar migration down planejada ou restore de backup.
3. Invalidar cache Redis do feed se necessário.

## CI/CD

Pipeline em `.github/workflows/ci.yml`:

1. Lint + testes + build
2. Build de imagens Docker (main)
3. Slot de deploy (configure seu provedor)

## Variáveis críticas

Ver `.env.example` — no mínimo: `DATABASE_URL`, `REDIS_URL`, `JWT_SECRET`, `JWT_REFRESH_SECRET`, `NEXT_PUBLIC_API_URL`.
