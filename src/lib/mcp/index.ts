import { defineMcp } from "@lovable.dev/mcp-js";
import getBusinessInfo from "./tools/get-business-info";
import listFlavours from "./tools/list-flavours";

export default defineMcp({
  name: "chat-gpt",
  title: "Chat gpt",
  version: "0.1.0",
  instructions: "Public read-only info about Donut Ace bakery in St. John's, Antigua: shop details and publicly mentioned flavours. Orders cannot be placed; customers must contact the shop directly.",
  tools: [getBusinessInfo, listFlavours],
});