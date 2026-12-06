import { createFileRoute } from "@tanstack/react-router";
import { PageIntro, Story, SweetCTA } from "@/components/bakery";
import { pageHead } from "@/lib/bakery";
export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "About Donut Ace",
      "Donut Ace is owned by Akeem Edwards and located on Lower Redcliffe Street, St. John’s, Antigua & Barbuda. Find publicly listed hours and contact details.",
    ),
  component: About,
});
function About() {
  return (
    <main id="main" tabIndex={-1}>
      <PageIntro
        eyebrow="St. John’s, Antigua & Barbuda"
        title="Hello, we’re Donut Ace."
        description="Find us on Redcliffe Street. Contact us directly to ask about flavours, order requests and events."
      />
      <Story full />
      <SweetCTA />
    </main>
  );
}