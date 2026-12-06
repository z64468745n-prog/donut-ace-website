import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  Sparkles,
  Menu as MenuIcon,
  X,
  Instagram,
  ShoppingBag,
  Phone,
  Mail,
  MapPin,
  Clock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { products, photos } from "@/lib/bakery";
import { business } from "@/lib/business";
export function Brand() {
  // Original logo files have not been supplied. Plain text is not a replacement logo.
  return (
    <span className="brand">
      Donut Ace<span className="text-rose">.</span>
    </span>
  );
}
export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const links = [
    ["/", "Home"],
    ["/menu", "Menu"],
    ["/gallery", "Gallery"],
    ["/about", "About"],
    ["/contact", "Contact"],
  ] as const;
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  return (
    <header className="site-header">
      <div className="container-bakery flex h-full items-center justify-between gap-3">
        <Link to="/" aria-label="Donut Ace home" onClick={() => setOpen(false)}>
          <Brand />
        </Link>
        <nav className="hidden items-center gap-6 md:flex" aria-label="Main navigation">
          {links.map(([to, label]) => (
            <Link
              key={to}
              to={to}
              aria-current={pathname === to ? "page" : undefined}
              className={`nav-item ${pathname === to ? "active" : ""}`}
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Button asChild variant="bakery" className="hidden text-xs sm:inline-flex">
            <Link to="/contact" hash="order">
              <ShoppingBag />
              Request an order
            </Link>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <MenuIcon />}
          </Button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" className="mobile-nav" aria-label="Mobile navigation">
          {links.map(([to, label]) => (
            <Link
              key={to}
              to={to}
              onClick={() => setOpen(false)}
              aria-current={pathname === to ? "page" : undefined}
              className={`nav-item ${pathname === to ? "active" : ""}`}
            >
              {label}
            </Link>
          ))}
          <Button asChild variant="bakery">
            <Link to="/contact" hash="order" onClick={() => setOpen(false)}>
              <ShoppingBag />
              Request an order
            </Link>
          </Button>
        </nav>
      )}
    </header>
  );
}
export function ContactActions({ directions = false }: { directions?: boolean }) {
  return (
    <div className="contact-actions">
      <Button asChild variant="bakeryOutline">
        <a href={business.phoneUrl} target="_top">
          <Phone />
          Call
        </a>
      </Button>
      <Button asChild variant="bakeryOutline">
        <a href={business.emailUrl} target="_top">
          <Mail />
          Email
        </a>
      </Button>
      {directions && (
        <>
          <Button asChild variant="bakeryOutline">
            <a href={business.instagramUrl} target="_blank" rel="noopener noreferrer">
              <Instagram />
              Instagram
            </a>
          </Button>
          <Button asChild variant="bakeryOutline">
            <a href={business.directionsUrl} target="_blank" rel="noopener noreferrer">
              <MapPin />
              Get Directions
            </a>
          </Button>
        </>
      )}
    </div>
  );
}
export function MobileActions() {
  return (
    <nav className="mobile-actions" aria-label="Quick contact actions">
      <a href={business.phoneUrl} target="_top">
        <Phone />
        <span>Call</span>
      </a>
      <a href={business.instagramUrl} target="_blank" rel="noopener noreferrer">
        <Instagram />
        <span>Instagram</span>
      </a>
      <a href={business.emailUrl} target="_top">
        <Mail />
        <span>Email</span>
      </a>
      <Link to="/contact" hash="order" aria-label="Request an order">
        <ShoppingBag />
        <span>Order request</span>
      </Link>
    </nav>
  );
}
export function Footer() {
  return (
    <footer className="footer">
      <div className="container-bakery">
        <div className="footer-main">
          <div>
            <Link to="/">
              <Brand />
            </Link>
            <p>{business.address}</p>
            <p>
              {business.hours}
              <br />
              {business.holidayNotice}
            </p>
          </div>
          <nav className="footer-nav" aria-label="Footer navigation">
            <Link to="/menu">Menu</Link>
            <Link to="/gallery">Gallery</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
          </nav>
          <a
            href={business.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit Donut Ace Instagram"
            className="footer-social"
          >
            <Instagram className="size-5" />
          </a>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Donut Ace.</span>
          <span>Website prototype · Concept imagery, not actual shop or product photos.</span>
        </div>
      </div>
    </footer>
  );
}
export function ProductCard({ product }: { product: (typeof products)[number] }) {
  return (
    <article className="product-card">
      <div className="product-image">
        {product.image ? (
          <>
            <img
              src={product.image}
              alt={`Concept image — ${product.name}, not an actual Donut Ace product photo`}
              loading="lazy"
              width="512"
              height="512"
            />
            <span className="product-badge">Concept image</span>
          </>
        ) : (
          <div className="missing-image">Original product image not supplied</div>
        )}
      </div>
      <div className="product-body">
        <h3>{product.name}</h3>
        <p>Publicly mentioned flavour. Ask Donut Ace about current availability.</p>
        <div className="product-bottom">
          <span className="product-price">{product.price ?? "Ask for price"}</span>
          <Button variant="bakeryOutline" asChild className="text-xs">
            <Link to="/contact" search={{ donut: product.name }} hash="order">
              <ShoppingBag />
              Request an order
            </Link>
          </Button>
        </div>
      </div>
    </article>
  );
}
export function PageIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="page-intro fade-in">
      <div className="eyebrow">
        <Sparkles className="size-3" />
        {eyebrow}
      </div>
      <h1>{title}</h1>
      <p>{description}</p>
    </section>
  );
}
export function Story({ full = false }: { full?: boolean }) {
  return (
    <section className="section story">
      <div className="container-bakery story-grid">
        <figure>
          <img
            className="story-image"
            src={photos.box}
            alt="Concept image of a pink pastry box, not actual Donut Ace products"
            loading="lazy"
            width="650"
            height="650"
          />
          <figcaption className="image-notice">Concept image</figcaption>
        </figure>
        <div className="story-copy">
          <div className="eyebrow">Donut Ace · Antigua & Barbuda</div>
          <h2>
            Find us on
            <br />
            Redcliffe Street.
          </h2>
          <p>
            Donut Ace is on Redcliffe St (Lower Redcliffe Street), St. John’s, Antigua & Barbuda.
            The owner is Akeem Edwards.
          </p>
          <p>
            Publicly listed hours: {business.hours}. {business.holidayNotice}
          </p>
          {full ? (
            <ContactActions />
          ) : (
            <Button asChild variant="bakeryOutline" className="mt-5">
              <Link to="/about">
                About Donut Ace <ArrowRight />
              </Link>
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
export function SweetCTA() {
  return (
    <section className="cta-band">
      <div className="eyebrow justify-center">Get in touch</div>
      <h2>Donut worry, be happy.</h2>
      <p>Ask about today’s flavours, a box order or your next event.</p>
      <Button asChild variant="bakery">
        <Link to="/contact" hash="order">
          <ShoppingBag />
          Request an order
        </Link>
      </Button>
    </section>
  );
}
export function Promises() {
  return (
    <section className="promise-band">
      <div className="container-bakery business-strip">
        <div className="promise-item">
          <MapPin />
          <div>
            <strong>Redcliffe Street</strong>
            <span>St. John’s, Antigua & Barbuda</span>
          </div>
        </div>
        <div className="promise-item">
          <Clock />
          <div>
            <strong>Mon–Sat · 8:30am–4:30pm</strong>
            <span>Sunday closed · Call ahead on holidays</span>
          </div>
        </div>
        <ContactActions />
      </div>
    </section>
  );
}
export function CateringPreview() {
  return (
    <section className="section">
      <div className="container-bakery">
        <div className="eyebrow">Your next gathering</div>
        <h2 className="section-title">Catering & Events</h2>
        <p className="section-subtitle mb-6">
          Planning an event? Ask Donut Ace about quantities, flavours, pricing and arrangements.
          Nothing is booked until confirmed directly.
        </p>
        <Button asChild variant="bakeryOutline">
          <Link to="/contact" hash="catering">
            Catering & Events inquiry <ArrowRight />
          </Link>
        </Button>
      </div>
    </section>
  );
}
export function ScrollReveal() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  useEffect(() => {
    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
      },
      { threshold: 0.08 },
    );
    const sections = document.querySelectorAll("main .section");
    sections.forEach((section) => {
      section.classList.add("scroll-reveal");
      observer.observe(section);
    });
    return () => {
      observer.disconnect();
      sections.forEach((section) => section.classList.remove("scroll-reveal"));
    };
  }, [pathname]);
  return null;
}