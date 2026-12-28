import z from 'zod';

export const registerSchema = z
  .object({
    username: z
      .string()
      .min(1, { error: 'Username is required' })
      .max(20, { error: 'Username must be at most 20 characters' }),
    email: z
      .string()
      .min(1, { error: 'Email is required' })
      .pipe(z.email({ error: 'Invalid email format' })),
    password: z
      .string()
      .min(1, { error: 'Password is required' })
      .min(8, 'Password must be at least 8 characters')
      .max(128, { error: 'Password must be at most 128 characters' }),
    confirmPassword: z
      .string()
      .min(1, { error: 'Please confirm your password' }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    error: 'Passwords do not match',
    path: ['confirmPassword'],
  });

export type RegisterFormData = z.infer<typeof registerSchema>;
