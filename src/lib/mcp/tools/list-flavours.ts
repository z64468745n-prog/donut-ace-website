import { defineTool } from "@lovable.dev/mcp-js";
import { products } from "../../bakery";

export default defineTool({
  name: "list_flavours",
  title: "List donut flavours",
  description: "List the donut flavours Donut Ace publicly mentions. Prices and availability must be confirmed with the shop.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => {
    const flavours = products.map((p) => p.name);
    return {
      content: [{ type: "text", text: `${flavours.join(", ")}. Prices and availability must be confirmed directly with Donut Ace.` }],
      structuredContent: { flavours },
    };
  },
});