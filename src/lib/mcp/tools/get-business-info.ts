import { defineTool } from "@lovable.dev/mcp-js";
import { business } from "../../business";

export default defineTool({
  name: "get_business_info",
  title: "Get Donut Ace shop info",
  description: "Return Donut Ace's address, opening hours, phone, email and Instagram.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => {
    const info = {
      name: business.name,
      address: business.address,
      hours: business.hours,
      holidayNotice: business.holidayNotice,
      phone: business.phone,
      email: business.email,
      instagram: business.instagramUrl,
      directions: business.directionsUrl,
    };
    return {
      content: [{ type: "text", text: JSON.stringify(info, null, 2) }],
      structuredContent: { business: info },
    };
  },
});