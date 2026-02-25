import { z } from 'zod';

export const profileUserSchema = z.object({
  // gender: z.enum(['Male', 'Female', 'Other'] as const),
  gender: z.string().min(1, { message: 'Gender must be at least 1 characters long' }),

  dateOfBirth: z.string().min(1, { message: 'Date of birth must be at least 1 characters long' }),
  city: z
    .string()
    .min(3, { message: 'City must be at least 3 characters long' }),
  country: z
    .string()
    .min(3, { message: 'Country must be at least 3 characters long' }),
  description: z
    .string()
    .min(3, { message: 'Description must be at least 3 characters long' }),
});

export type ProfileUserSchema = z.infer<typeof profileUserSchema>;
