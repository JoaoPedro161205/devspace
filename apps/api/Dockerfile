# syntax=docker/dockerfile:1
# ---------------------------------------------------------------------------
# DevSpace API - multi-stage Dockerfile for the pnpm/turborepo monorepo.
# Build context MUST be the repository root, e.g.:
#   docker build -f apps/api/Dockerfile .
# ---------------------------------------------------------------------------

ARG NODE_VERSION=20-alpine

# ---------------------------------------------------------------------------
# 1. Base image with pnpm enabled via corepack
# ---------------------------------------------------------------------------
FROM node:${NODE_VERSION} AS base
RUN apk add --no-cache libc6-compat openssl
WORKDIR /app
RUN corepack enable && corepack prepare pnpm@9 --activate

# ---------------------------------------------------------------------------
# 2. Prune the monorepo down to what the api app needs (turbo prune)
# ---------------------------------------------------------------------------
FROM base AS pruner
COPY . .
RUN pnpm dlx turbo prune --scope=api --docker

# ---------------------------------------------------------------------------
# 3. Install dependencies for the pruned workspace
# ---------------------------------------------------------------------------
FROM base AS deps
COPY --from=pruner /app/out/json/ .
COPY --from=pruner /app/out/pnpm-lock.yaml ./pnpm-lock.yaml
RUN pnpm install --frozen-lockfile

# ---------------------------------------------------------------------------
# 4. Build the NestJS app (generates the Prisma client + compiles TypeScript)
# ---------------------------------------------------------------------------
FROM base AS builder
COPY --from=pruner /app/out/full/ .
COPY --from=deps /app/node_modules ./node_modules
RUN pnpm --filter api exec prisma generate
RUN pnpm --filter api build

# ---------------------------------------------------------------------------
# 5. Minimal runtime image
# ---------------------------------------------------------------------------
FROM node:${NODE_VERSION} AS runner
RUN apk add --no-cache openssl
RUN addgroup -S devspace && adduser -S devspace -G devspace
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=4000

COPY --from=builder --chown=devspace:devspace /app/apps/api/dist ./apps/api/dist
COPY --from=builder --chown=devspace:devspace /app/apps/api/prisma ./apps/api/prisma
COPY --from=builder --chown=devspace:devspace /app/apps/api/package.json ./apps/api/package.json
COPY --from=builder --chown=devspace:devspace /app/node_modules ./node_modules
COPY --from=builder --chown=devspace:devspace /app/apps/api/node_modules ./apps/api/node_modules

USER devspace
EXPOSE 4000

HEALTHCHECK --interval=30s --timeout=5s --start-period=15s --retries=3 \
  CMD node -e "require('http').get('http://localhost:4000/api/v1/health', r => process.exit(r.statusCode < 500 ? 0 : 1)).on('error', () => process.exit(1))"

CMD ["node", "apps/api/dist/main.js"]
