# Convenções de código — DevSpace

## TypeScript

- `strict: true`
- Preferir `interface` para objetos públicos; `type` para unions
- Evitar `any`; usar `unknown` + narrowing
- Nomes em inglês no código; docs de produto podem ser em PT-BR

## NestJS

- Um módulo por bounded context
- DTOs com `class-validator` + Swagger decorators
- Guards para auth/roles; nunca checar auth só no service
- Erros via exceções HTTP Nest (`NotFoundException`, etc.)
- Services finos e testáveis; sem lógica de HTTP neles

## Prisma

- IDs: `cuid()`
- Sempre `createdAt` / `updatedAt` onde fizer sentido
- Indexes em FKs e campos de lookup (`email`, `username`, `slug`)
- Soft delete apenas quando o domínio exigir (`deletedAt`)

## React / Next.js

- Server Components por padrão; `"use client"` só quando necessário
- Formulários: React Hook Form + Zod
- Estado remoto: TanStack Query
- Não adicionar `useMemo`/`useCallback` sem motivo medido
- Componentes de UI em `components/ui` (padrão shadcn-like)

## Estilo visual

- Dark zinc/slate + cyan/teal
- Evitar purple gradients genéricos e layouts “card soup”
- Motion: poucas animações intencionais (Framer Motion)

## Git

- Conventional Commits
- PRs pequenos e focados
- Sem `--no-verify` / force push em main
