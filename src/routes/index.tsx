import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  ProductCard,
  Story,
  SweetCTA,
  Promises,
  ContactActions,
  CateringPreview,
} from "@/components/bakery";
import { photos, products, pageHead } from "@/lib/bakery";
import { localBusiness } from "@/lib/business";
export const Route = createFileRoute("/")({
  head: () => ({
    ...pageHead(
      "Donut Ace — Donut worry, be happy",
      "Donut Ace on Redcliffe Street, St. John’s, Antigua & Barbuda. Call, email or prepare an order request. View publicly mentioned flavours and opening hours.",
      photos.hero,
    ),
    links: [{ rel: "canonical", href: "/" }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(localBusiness) }],
  }),
  component: Home,
});
function Home() {
  return (
    <main id="main" tabIndex={-1}>
      <section className="hero">
        <img
          className="hero-image"
          src={photos.hero}
          alt="Website concept imagery of donuts and a pink pastry box, not actual Donut Ace products"
          fetchPriority="high"
          width="1672"
          height="940"
        />
        <div className="container-bakery">
          <div className="hero-content fade-in">
            <div className="eyebrow">Donut Ace · St. John’s, Antigua</div>
            <h1>
              Donut worry,
              <br />
              <em>be happy.</em>
            </h1>
            <p className="hero-description">
              Find Donut Ace on Redcliffe Street. Get in touch about today’s flavours, a box order
              or your next event.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild variant="bakery" size="lg">
                <Link to="/contact" hash="order">
                  <ShoppingBag />
                  Request an order
                </Link>
              </Button>
              <Button asChild variant="bakeryOutline" size="lg">
                <Link to="/menu">
                  Explore the menu <ArrowRight />
                </Link>
              </Button>
            </div>
            <div className="mt-5">
              <ContactActions />
            </div>
          </div>
        </div>
        <span className="hero-image-notice">Website concept imagery</span>
      </section>
      <Promises />
      <section className="section">
        <div className="container-bakery">
          <div className="section-heading">
            <div>
              <div className="eyebrow">Publicly mentioned flavours</div>
              <h2>A little something sweet.</h2>
              <p className="sample-notice">SAMPLE MENU — not Donut Ace’s official menu</p>
            </div>
            <Link to="/menu" className="flex shrink-0 items-center gap-2 text-xs text-primary">
              View menu <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="product-grid">
            {products
              .filter((p) => p.image)
              .slice(0, 3)
              .map((p) => (
                <ProductCard key={p.name} product={p} />
              ))}
          </div>
        </div>
      </section>
      <Story />
      <CateringPreview />
      <SweetCTA />
    </main>
  );
}