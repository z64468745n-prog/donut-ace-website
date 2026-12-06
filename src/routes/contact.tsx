import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { PageIntro, ContactActions } from "@/components/bakery";
import { RequestForm } from "@/components/request-forms";
import { pageHead } from "@/lib/bakery";
import { business } from "@/lib/business";
export const Route = createFileRoute("/contact")({
  validateSearch: z.object({ donut: z.string().max(100).optional().catch(undefined) }),
  head: () =>
    pageHead(
      "Contact & order requests",
      "Call or email Donut Ace on Redcliffe Street, St. John’s. Prepare an unsent order request or Catering & Events inquiry for direct confirmation.",
    ),
  component: Contact,
});
function Contact() {
  const { donut } = Route.useSearch();
  return (
    <main id="main" tabIndex={-1}>
      <PageIntro
        eyebrow="Donut Ace · Get in touch"
        title="We’d love to hear from you."
        description="Call or email us about flavours, orders and events. All arrangements require direct confirmation."
      />
      <section className="section">
        <div className="container-bakery contact-grid">
          <aside className="contact-details">
            <h2>Say hello.</h2>
            <ContactActions directions />
            <div className="contact-detail">
              <div>
                <strong>Phone</strong>
                <p>
                  <a href={business.phoneUrl} target="_top">
                    {business.phone}
                  </a>
                </p>
              </div>
            </div>
            <div className="contact-detail">
              <div>
                <strong>Email</strong>
                <p>
                  <a href={business.emailUrl} target="_top">
                    {business.email}
                  </a>
                </p>
              </div>
            </div>
            <div className="contact-detail">
              <div>
                <strong>Find us</strong>
                <p>{business.address}</p>
              </div>
            </div>
            <div className="contact-detail">
              <div>
                <strong>Publicly listed hours</strong>
                <p>{business.hours}</p>
                <p>{business.holidayNotice}</p>
              </div>
            </div>
            <div className="contact-detail">
              <div>
                <strong>Instagram</strong>
                <p>
                  <a href={business.instagramUrl} target="_blank" rel="noopener noreferrer">
                    {business.instagramHandle}
                  </a>
                </p>
              </div>
            </div>
          </aside>
          <RequestForm {...(donut ? { selection: donut } : {})} />
        </div>
      </section>
      <section className="section catering-section">
        <div className="container-bakery catering-width">
          <RequestForm event />
        </div>
      </section>
    </main>
  );
}