import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { PageIntro, SweetCTA } from "@/components/bakery";
import { conceptPhotos, pageHead } from "@/lib/bakery";
export const Route = createFileRoute("/gallery")({
  head: () =>
    pageHead(
      "Gallery — website concept imagery",
      "Explore clearly labelled generated concept images for the Donut Ace website prototype. These are not photographs of the actual shop or products.",
    ),
  component: Gallery,
});
function Gallery() {
  const [selected, setSelected] = useState<(typeof conceptPhotos)[number] | null>(null);
  return (
    <main id="main" tabIndex={-1}>
      <PageIntro
        eyebrow="Website concept imagery"
        title="A little eye candy."
        description="These generated concept images are not photographs of the actual Donut Ace shop or products. Original business photos have not been supplied."
      />
      <section className="section">
        <div className="container-bakery gallery-grid">
          {conceptPhotos.map((item) => (
            <figure key={item.name}>
              <Button
                variant="ghost"
                className="gallery-item"
                aria-label={`View ${item.name} concept image`}
                onClick={() => setSelected(item)}
              >
                <img
                  src={item.image}
                  alt={`Concept image — ${item.name}`}
                  loading="lazy"
                  width="512"
                  height="512"
                />
              </Button>
              <figcaption className="image-notice">Concept image</figcaption>
            </figure>
          ))}
        </div>
      </section>
      <Dialog
        open={selected !== null}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        <DialogContent className="max-w-2xl">
          <DialogTitle>{selected?.name} · Concept image</DialogTitle>
          {selected && (
            <img
              src={selected.image}
              alt={`Concept image — ${selected.name}`}
              className="max-h-[70vh] w-full object-contain"
            />
          )}
          <p className="section-subtitle">
            Website concept imagery, not an actual Donut Ace product photo.
          </p>
        </DialogContent>
      </Dialog>
      <SweetCTA />
    </main>
  );
}