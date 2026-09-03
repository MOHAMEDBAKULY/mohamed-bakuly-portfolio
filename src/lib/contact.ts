import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name."),
  email: z.string().trim().email("Enter a valid email."),
  organisation: z.string().trim().max(120).optional(),
  message: z.string().trim().min(10, "Tell me a little more about the work."),
});

export type ContactInput = z.infer<typeof contactSchema>;
