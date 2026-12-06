import { z } from "zod";
export const donutChoices = [
  "OG Chocolate",
  "Butter Rum",
  "Cookies & Cream",
  "Cinnamon Sugar",
  "Coconut",
  "Today’s specials (inquiry)",
  "Box order (inquiry)",
  "Larger event order (inquiry)",
] as const;
const name = z.string().trim().min(1, "Please enter your name.").max(100);
const phone = z
  .string()
  .trim()
  .min(7, "Please enter a valid phone number.")
  .max(30)
  .regex(/^[+0-9() .-]+$/, "Use a valid phone number.")
  .refine((v) => v.replace(/\D/g, "").length >= 7, "Please enter at least 7 digits.");
const notes = z.string().trim().max(1000, "Please use no more than 1,000 characters.");
export const inquirySchema = z.object({
  customer_name: name,
  phone,
  donut: z.enum(donutChoices, { error: "Please select a donut." }),
  quantity: z.coerce
    .number()
    .int("Quantity must be a whole number.")
    .min(1, "Choose at least 1 donut.")
    .max(999, "For larger requests, use the event inquiry."),
  instructions: notes,
  website: z.string().max(0),
});
export type Inquiry = z.infer<typeof inquirySchema>;
export const cateringSchema = z
  .object({
    customer_name: name,
    phone: z.union([z.literal(""), phone]),
    email: z.union([z.literal(""), z.email("Please enter a valid email address.").max(254)]),
    event_date: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, "Please choose an event date.")
      .refine((v) => {
        const date = new Date(v + "T00:00:00Z");
        return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === v;
      }, "Please choose a valid date."),
    event_type: z.string().trim().min(1, "Please enter the event type.").max(100),
    estimate: z.string().trim().min(1, "Please estimate guests or quantity.").max(100),
    instructions: notes,
  })
  .refine((v) => v.phone !== "" || v.email !== "", {
    message: "Please provide a phone number or email address.",
    path: ["phone"],
  });
export type CateringInquiry = z.infer<typeof cateringSchema>;