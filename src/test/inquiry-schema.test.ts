import { describe, it, expect } from "vitest";
import { inquirySchema, cateringSchema, donutChoices } from "@/lib/inquiry-schema";
const valid = {
  customer_name: "Test Customer",
  phone: "+1 555 010 1234",
  donut: "OG Chocolate",
  quantity: 6,
  instructions: "",
  website: "",
};
describe("Inquiry validation", () => {
  it("requires a customer name", () =>
    expect(inquirySchema.safeParse({ ...valid, customer_name: "" }).success).toBe(false));
  it("requires a valid phone number", () =>
    expect(inquirySchema.safeParse({ ...valid, phone: "not a number" }).success).toBe(false));
  it("requires a known donut selection", () =>
    expect(inquirySchema.safeParse({ ...valid, donut: "Unknown" }).success).toBe(false));
  it("requires positive whole quantity", () => {
    expect(inquirySchema.safeParse({ ...valid, quantity: 0 }).success).toBe(false);
    expect(inquirySchema.safeParse({ ...valid, quantity: 1.5 }).success).toBe(false);
  });
  it("limits instructions to 1000 characters", () =>
    expect(inquirySchema.safeParse({ ...valid, instructions: "x".repeat(1001) }).success).toBe(
      false,
    ));
  it("accepts a legitimate inquiry", () => expect(inquirySchema.parse(valid).quantity).toBe(6));
});

const validEvent = {
  customer_name: "Test Customer",
  phone: "",
  email: "test@example.com",
  event_date: "2026-12-12",
  event_type: "Birthday",
  estimate: "25 guests",
  instructions: "",
};
describe("Catering validation", () => {
  it("requires a name", () =>
    expect(cateringSchema.safeParse({ ...validEvent, customer_name: "" }).success).toBe(false));
  it("requires phone or email", () =>
    expect(cateringSchema.safeParse({ ...validEvent, email: "" }).success).toBe(false));
  it("accepts email without phone", () =>
    expect(cateringSchema.safeParse(validEvent).success).toBe(true));
  it("accepts phone without email", () =>
    expect(
      cateringSchema.safeParse({ ...validEvent, email: "", phone: "+12687803223" }).success,
    ).toBe(true));
  it("rejects invalid email", () =>
    expect(cateringSchema.safeParse({ ...validEvent, email: "invalid" }).success).toBe(false));
  it("requires event date", () =>
    expect(cateringSchema.safeParse({ ...validEvent, event_date: "" }).success).toBe(false));
  it("rejects nonexistent dates", () =>
    expect(cateringSchema.safeParse({ ...validEvent, event_date: "2026-02-30" }).success).toBe(
      false,
    ));
  it("requires event type", () =>
    expect(cateringSchema.safeParse({ ...validEvent, event_type: "" }).success).toBe(false));
  it("requires estimated guests or quantity", () =>
    expect(cateringSchema.safeParse({ ...validEvent, estimate: "" }).success).toBe(false));
  it("allows optional notes", () => expect(cateringSchema.parse(validEvent).instructions).toBe(""));
});
describe("Item selection", () => {
  it("accepts the five publicly mentioned flavours", () => {
    for (const donut of [
      "OG Chocolate",
      "Butter Rum",
      "Cookies & Cream",
      "Cinnamon Sugar",
      "Coconut",
    ])
      expect(inquirySchema.safeParse({ ...valid, donut }).success).toBe(true);
  });
  it("rejects fabricated flavours", () =>
    expect(inquirySchema.safeParse({ ...valid, donut: "Strawberry Sprinkle" }).success).toBe(
      false,
    ));
  it("accepts special and box inquiries", () => {
    for (const donut of donutChoices.slice(5))
      expect(inquirySchema.safeParse({ ...valid, donut }).success).toBe(true);
  });
});