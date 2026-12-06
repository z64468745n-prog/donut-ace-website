import { business } from "./business";
import type { Inquiry, CateringInquiry } from "./inquiry-schema";
export function orderSummary(value: Inquiry) {
  return `Order request for Donut Ace\nName: ${value.customer_name}\nPhone: ${value.phone}\nSelection: ${value.donut}\nQuantity requested: ${value.quantity}\nNotes: ${value.instructions || "None"}\n\nThis request has NOT been sent, accepted, paid for or confirmed. Availability, price and collection arrangements require direct confirmation from Donut Ace.`;
}
export function cateringSummary(value: CateringInquiry) {
  return `Catering & Events inquiry for Donut Ace\nName: ${value.customer_name}\nPhone: ${value.phone || "Not provided"}\nEmail: ${value.email || "Not provided"}\nEvent date: ${value.event_date}\nEvent type: ${value.event_type}\nEstimated guests/quantity: ${value.estimate}\nNotes: ${value.instructions || "None"}\n\nNothing has been sent or booked. Arrangements require direct confirmation from Donut Ace.`;
}
export function preparedEmail(subject: string, summary: string) {
  return `${business.emailUrl}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(summary)}`;
}