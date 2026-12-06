# syntax=docker/dockerfile:1
# ---------------------------------------------------------------------------
# DevSpace Web - multi-stage Dockerfile for the pnpm/turborepo monorepo.
# Build context MUST be the repository root, e.g.:
#   docker build -f apps/web/Dockerfile .
# ---------------------------------------------------------------------------

ARG NODE_VERSION=20-alpine

# ---------------------------------------------------------------------------
# 1. Base image with pnpm enabled via corepack
# ---------------------------------------------------------------------------
FROM node:${NODE_VERSION} AS base
RUN apk add --no-cache libc6-compat
WORKDIR /app
RUN corepack enable && corepack prepare pnpm@9 --activate

# ---------------------------------------------------------------------------
# 2. Prune the monorepo down to what the web app needs (turbo prune)
# ---------------------------------------------------------------------------
FROM base AS pruner
COPY . .
RUN pnpm dlx turbo prune --scope=web --docker

# ---------------------------------------------------------------------------
# 3. Install dependencies for the pruned workspace
# ---------------------------------------------------------------------------
FROM base AS deps
COPY --from=pruner /app/out/json/ .
COPY --from=pruner /app/out/pnpm-lock.yaml ./pnpm-lock.yaml
RUN pnpm install --frozen-lockfile

# ---------------------------------------------------------------------------
# 4. Build the Next.js app in standalone output mode
# ---------------------------------------------------------------------------
FROM base AS builder
ARG NEXT_PUBLIC_API_URL=http://localhost:4000
ENV NEXT_PUBLIC_API_URL=${NEXT_PUBLIC_API_URL}
ENV NEXT_TELEMETRY_DISABLED=1
COPY --from=pruner /app/out/full/ .
COPY --from=deps /app/node_modules ./node_modules
RUN pnpm --filter web build

# ---------------------------------------------------------------------------
# 5. Minimal runtime image using the Next.js standalone output
# ---------------------------------------------------------------------------
FROM node:${NODE_VERSION} AS runner
RUN addgroup -S devspace && adduser -S devspace -G devspace
WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000

COPY --from=builder --chown=devspace:devspace /app/apps/web/public ./apps/web/public
COPY --from=builder --chown=devspace:devspace /app/apps/web/.next/standalone ./
COPY --from=builder --chown=devspace:devspace /app/apps/web/.next/static ./apps/web/.next/static

USER devspace
EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=15s --retries=3 \
  CMD node -e "require('http').get('http://localhost:3000/', r => process.exit(r.statusCode < 500 ? 0 : 1)).on('error', () => process.exit(1))"

CMD ["node", "apps/web/server.js"]
