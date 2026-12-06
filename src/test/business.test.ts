import { describe, expect, it } from "vitest";
import { business, localBusiness } from "@/lib/business";
import { products } from "@/lib/bakery";
import { preparedEmail, orderSummary, cateringSummary } from "@/lib/request-preparation";
describe("Verified business information", () => {
  it("uses the verified phone link", () => expect(business.phoneUrl).toBe("tel:+12687803223"));
  it("uses the verified email link", () =>
    expect(business.emailUrl).toBe("mailto:donutace268@gmail.com"));
  it("uses the verified Instagram profile", () =>
    expect(business.instagramUrl).toBe("https://www.instagram.com/donutace268/"));
  it("uses the verified address", () =>
    expect(business.address).toBe(
      "Redcliffe St (Lower Redcliffe Street), St. John’s, Antigua & Barbuda",
    ));
  it("uses the verified owner", () => expect(business.owner).toBe("Akeem Edwards"));
  it("lists only Monday through Saturday opening hours", () => {
    expect(localBusiness.openingHoursSpecification[0]?.dayOfWeek).toEqual([
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ]);
    expect(localBusiness.openingHoursSpecification[0]?.opens).toBe("08:30");
    expect(localBusiness.openingHoursSpecification[0]?.closes).toBe("16:30");
  });
  it("searches Maps for the real business and address", () =>
    expect(new URL(business.directionsUrl).searchParams.get("query")).toBe(
      "Donut Ace, Redcliffe St, St. John’s, Antigua & Barbuda",
    ));
  it("has only the five mentioned menu flavours", () =>
    expect(products.map((p) => p.name)).toEqual([
      "OG Chocolate",
      "Butter Rum",
      "Cookies & Cream",
      "Cinnamon Sugar",
      "Coconut",
    ]));
  it("leaves all prices unconfigured", () =>
    expect(products.every((p) => p.price === undefined)).toBe(true));
});
describe("Prepared contact requests", () => {
  it("prefills an email to the business with actual order details", () => {
    const summary = orderSummary({
      customer_name: "Test & Customer",
      phone: "+12687803223",
      donut: "Coconut",
      quantity: 12,
      instructions: "Box & pickup?",
      website: "",
    });
    const email = new URL(preparedEmail("Order request", summary));
    expect(email.protocol).toBe("mailto:");
    expect(email.pathname).toBe("donutace268@gmail.com");
    expect(email.searchParams.get("body")).toBe(summary);
    expect(summary).toContain("Coconut");
    expect(summary).toContain("12");
    expect(summary).toContain("Box & pickup?");
  });
  it("prefills event date, type and guest estimate", () => {
    const summary = cateringSummary({
      customer_name: "Test Event",
      phone: "",
      email: "test@example.com",
      event_date: "2026-12-12",
      event_type: "Birthday",
      estimate: "25 guests",
      instructions: "",
    });
    const email = new URL(preparedEmail("Catering & Events inquiry", summary));
    expect(email.searchParams.get("body")).toBe(summary);
    expect(summary).toContain("2026-12-12");
    expect(summary).toContain("25 guests");
    expect(summary).toContain("test@example.com");
  });
});