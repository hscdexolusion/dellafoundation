import { z } from "zod";

const name = z
  .string()
  .trim()
  .min(2, { error: "Please enter your name." })
  .max(100, { error: "Please keep your name under 100 characters." });

const email = z
  .string()
  .trim()
  .max(254, { error: "Please enter a shorter email address." })
  .pipe(z.email({ error: "Please enter a valid email address." }));

const message = z
  .string()
  .trim()
  .min(10, { error: "Please write at least 10 characters." })
  .max(2000, { error: "Please keep your message under 2,000 characters." });

const privacy = z.literal(true, {
  error: "Please agree to the privacy policy to continue.",
});

export const contactSchema = z.object({
  name,
  email,
  message,
  privacy,
});

export const interestSchema = z.object({
  name,
  email,
  interest: z.enum(["volunteer", "partner", "support"], {
    error: "Please choose how you would like to get involved.",
  }),
  message: z
    .string()
    .trim()
    .max(2000, { error: "Please keep your message under 2,000 characters." })
    .optional(),
  privacy,
});

export const emailSchema = z.object({ email });
