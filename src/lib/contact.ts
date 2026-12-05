import { z } from "zod";

/** Field length caps shared by the form (maxLength) and Zod validation. */
export const contactLimits = {
  name: 100,
  email: 254,
  organisation: 120,
  message: 5000,
} as const;

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(contactLimits.name),
  email: z
    .string()
    .trim()
    .email("Enter a valid email.")
    .max(contactLimits.email),
  organisation: z.string().trim().max(contactLimits.organisation).optional(),
  message: z
    .string()
    .trim()
    .min(10, "Tell me a little more about the work.")
    .max(contactLimits.message),
});

export type ContactInput = z.infer<typeof contactSchema>;
