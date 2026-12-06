import { z } from 'zod';

export const PostTypeSchema = z.enum([
  'TEXT',
  'IMAGE',
  'VIDEO',
  'GIF',
  'MARKDOWN',
  'CODE',
  'TUTORIAL',
  'ARTICLE',
  'QUESTION',
  'POLL',
  'PROJECT',
  'SHOWCASE',
  'EVENT',
  'JOB',
]);

export type PostType = z.infer<typeof PostTypeSchema>;

export const LoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

export const RegisterSchema = z.object({
  email: z.string().email(),
  username: z
    .string()
    .min(3)
    .max(32)
    .regex(/^[a-zA-Z0-9_]+$/),
  password: z.string().min(8).max(128),
  displayName: z.string().min(1).max(80).optional(),
});

export const CreatePostSchema = z.object({
  type: PostTypeSchema.default('TEXT'),
  content: z.string().min(1).max(50_000),
  title: z.string().max(200).optional(),
  tags: z.array(z.string()).max(10).optional(),
  visibility: z.enum(['PUBLIC', 'FOLLOWERS', 'PRIVATE']).default('PUBLIC'),
});

export const CursorPaginationSchema = z.object({
  cursor: z.string().optional(),
  limit: z.coerce.number().int().min(1).max(50).default(20),
});

export type LoginInput = z.infer<typeof LoginSchema>;
export type RegisterInput = z.infer<typeof RegisterSchema>;
export type CreatePostInput = z.infer<typeof CreatePostSchema>;
