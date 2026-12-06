/**
 * Mirrors the `Role.name` values seeded in `prisma/seed.ts` (see `seedRolesAndPermissions`).
 * Roles are assigned to users via the `UserRole` join table (many-to-many), so a user's
 * JWT payload carries a `roles: string[]` array rather than a single value.
 */
export enum Role {
  ADMIN = 'admin',
  MODERATOR = 'moderator',
  MEMBER = 'member',
}
