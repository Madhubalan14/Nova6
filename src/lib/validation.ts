import { z } from "zod";
export const schema = z.object({
  name: z.string().trim().min(2).max(90),
  mobile: z
    .string()
    .regex(/^[6-9]\d{9}$/, "Enter a 10-digit Indian mobile number"),
  email: z.email().max(180),
  city: z.string().trim().min(2).max(90),
  topic: z.enum([
    "Account opening",
    "Support",
    "Partnership",
    "Careers",
    "Other",
  ]),
  message: z
    .string()
    .trim()
    .min(8)
    .max(1200)
    .refine(
      (v) => !/(?:\d[ -]?){10}|[a-z]{5}\d{4}[a-z]/i.test(v),
      "Remove account and identity numbers",
    ),
  consent: z.boolean().refine(Boolean, "Consent is required"),
  website: z.string().max(0),
});
export type Lead = z.infer<typeof schema>;
