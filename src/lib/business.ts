export const business = {
  name: "Donut Ace",
  owner: "Akeem Edwards",
  address: "Redcliffe St (Lower Redcliffe Street), St. John’s, Antigua & Barbuda",
  phone: "+1 (268) 780-3223",
  phoneUrl: "tel:+12687803223",
  email: "donutace268@gmail.com",
  emailUrl: "mailto:donutace268@gmail.com",
  instagramUrl: "https://www.instagram.com/donutace268/",
  instagramHandle: "@donutace268",
  hours: "Monday–Saturday, 8:30am–4:30pm; Sunday closed",
  holidayNotice: "Call ahead on holidays to confirm opening hours.",
  directionsUrl:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("Donut Ace, Redcliffe St, St. John’s, Antigua & Barbuda"),
} as const;
export const localBusiness = {
  "@context": "https://schema.org",
  "@type": "Bakery",
  name: business.name,
  telephone: business.phone,
  email: business.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Redcliffe St (Lower Redcliffe Street)",
    addressLocality: "St. John’s",
    addressCountry: "AG",
  },
  sameAs: [business.instagramUrl],
  hasMap: business.directionsUrl,
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "08:30",
      closes: "16:30",
    },
  ],
};