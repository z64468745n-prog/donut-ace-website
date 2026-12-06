import glazed from "@/assets/donut-glazed.asset.json";
import strawberry from "@/assets/donut-strawberry.asset.json";
import chocolate from "@/assets/donut-chocolate.asset.json";
import cookies from "@/assets/donut-cookies.asset.json";
import raspberry from "@/assets/donut-raspberry.asset.json";
import cinnamon from "@/assets/donut-cinnamon.asset.json";
import hero from "@/assets/donut-hero.asset.json";
import box from "@/assets/donut-box.asset.json";
export { business } from "./business";
export const photos = { hero: hero.url, box: box.url };
export type Product = { name: string; image?: string; price?: string };
// Publicly mentioned flavours only. Prices remain optional until verified.
export const products: Product[] = [
  { name: "OG Chocolate", image: chocolate.url },
  { name: "Butter Rum" },
  { name: "Cookies & Cream", image: cookies.url },
  { name: "Cinnamon Sugar", image: cinnamon.url },
  { name: "Coconut" },
];
export const conceptPhotos = [
  { image: hero.url, name: "Donut assortment" },
  { image: box.url, name: "Pink pastry box" },
  { image: glazed.url, name: "Glazed donut concept" },
  { image: strawberry.url, name: "Sprinkle donut concept" },
  { image: chocolate.url, name: "Chocolate donut concept" },
  { image: cookies.url, name: "Cookie donut concept" },
  { image: raspberry.url, name: "Berry donut concept" },
  { image: cinnamon.url, name: "Cinnamon donut concept" },
];
export function pageHead(title: string, description: string, image?: string) {
  return {
    meta: [
      { title: `${title} | Donut Ace` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | Donut Ace` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...(image?.startsWith("https://")
        ? [
            { property: "og:image", content: image },
            { name: "twitter:image", content: image },
          ]
        : []),
    ],
  };
}