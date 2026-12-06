import { createFileRoute } from "@tanstack/react-router";
import { PageIntro, ProductCard, SweetCTA } from "@/components/bakery";
import { products, pageHead } from "@/lib/bakery";
export const Route = createFileRoute("/menu")({
  head: () =>
    pageHead(
      "Sample menu & flavour inquiries",
      "Publicly mentioned Donut Ace flavours: OG Chocolate, Butter Rum, Cookies & Cream, Cinnamon Sugar and Coconut. Sample menu only; ask for prices and availability.",
    ),
  component: MenuPage,
});
function MenuPage() {
  return (
    <main id="main" tabIndex={-1}>
      <PageIntro
        eyebrow="Publicly mentioned flavours"
        title="The sweet lineup."
        description="Ask Donut Ace which flavours are available today. Prices, sizes and availability are not confirmed by this website."
      />
      <section className="section">
        <div className="container-bakery">
          <p className="sample-notice mb-8">SAMPLE MENU — not Donut Ace’s official menu</p>
          <div className="product-grid">
            {products.map((p) => (
              <ProductCard key={p.name} product={p} />
            ))}
          </div>
          <p className="section-subtitle mt-8">
            Today’s specials, box orders and larger event orders are inquiries only. Ask for prices
            and availability. Images are generated concepts, not photographs of Donut Ace products.
          </p>
        </div>
      </section>
      <SweetCTA />
    </main>
  );
}