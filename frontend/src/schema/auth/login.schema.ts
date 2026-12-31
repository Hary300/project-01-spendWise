import z from 'zod';

export const loginSchema = z.object({
  email: z
    .string()
    .min(1, { error: 'Email is required' })
    .pipe(z.email({ error: 'Invalid email format' })),
  password: z
    .string()
    .min(1, { error: 'Password is required' })
    .min(8, 'Password must be at least 8 characters')
    .max(128, { error: 'Password must be at most 128 characters' }),
});

export type LoginFormData = z.infer<typeof loginSchema>;
