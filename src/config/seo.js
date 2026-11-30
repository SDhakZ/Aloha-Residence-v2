import { contactDetails } from "./contact.js";

// Shared by the browser, prerenderer, sitemap and verification scripts.
export const site = {
  origin: "https://aloharesidence.net",
  name: "Aloha Residence",
  image: "https://aloharesidence.net/og-image.png",
  propertyId: "https://aloharesidence.net/#property",
  websiteId: "https://aloharesidence.net/#website",
};

// Stay types and email confirmed by the owner on 30 November 2026.
// Phone numbers, postcode and commercial terms remain unconfirmed.
export const property = {
  "@type": "ApartmentComplex",
  "@id": site.propertyId,
  name: site.name,
  url: `${site.origin}/`,
  description: "Fully furnished apartments and penthouses for serviced stays and long-term rentals in Jawalakhel, Lalitpur, Nepal.",
  image: site.image,
  email: contactDetails.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Jawalakhel",
    addressLocality: "Lalitpur",
    addressCountry: "NP",
  },
};

export const pageRegistry = {
  "/": {
    title: "Serviced Apartments in Lalitpur | Aloha Residence",
    description: "Discover furnished apartments for serviced stays and long-term rentals in Jawalakhel, Lalitpur. Explore Aloha Residence’s amenities and 2–4 bedroom floor plans.",
    modified: "2026-11-30",
  },
  "/residence/": {
    title: "Serviced Stays & Long-Term Rentals | Aloha Residence",
    description: "Explore serviced stays and long-term apartment rentals at Aloha Residence, Jawalakhel, Lalitpur, with furnished interiors, private balconies and penthouses.",
    modified: "2026-11-30",
  },
  "/amenities/": {
    title: "Apartment Amenities in Lalitpur | Aloha Residence",
    description: "Discover the garden, gym and secure parking at Aloha Residence in Jawalakhel, Lalitpur, plus furnished interiors, equipped kitchens and private balconies.",
    modified: "2026-11-30",
  },
  "/layouts/": {
    title: "2–4 Bedroom Apartment Floor Plans | Aloha Residence",
    description: "Compare two-bedroom Type A and Type B layouts, a three-bedroom residence and a four-bedroom penthouse at Aloha Residence in Jawalakhel, Lalitpur.",
    modified: "2026-11-30",
  },
  "/contact/": {
    title: "Contact Aloha Residence | Jawalakhel, Lalitpur",
    description: "Enquire about serviced stays and long-term apartment rentals at Aloha Residence in Jawalakhel, Lalitpur. Email info@aloharesidence.net or contact our team.",
    type: "ContactPage",
    modified: "2026-11-30",
  },
  "/privacy-policy/": {
    title: "Privacy Policy | Aloha Residence",
    description: "Read how Aloha Residence collects, uses and protects personal information when you use this website or contact the team.",
    legal: true,
    modified: "2026-11-30",
  },
  "/terms-and-conditions/": {
    title: "Terms & Conditions | Aloha Residence",
    description: "Read the terms and conditions for using the Aloha Residence website, including permitted use, links, limitations and contact information.",
    legal: true,
    modified: "2026-11-30",
  },
};

export function normalisePath(path) {
  const pathname = path.split(/[?#]/)[0];
  if (pathname === "/") return "/";
  return `${pathname.replace(/\/+$/, "")}/`;
}

export function getPageSeo(path) {
  const route = normalisePath(path);
  const page = pageRegistry[route];
  if (!page) throw new Error(`Missing SEO configuration for ${path}`);
  const canonical = site.origin + route;
  const website = { "@type": "WebSite", "@id": site.websiteId, name: site.name, url: `${site.origin}/`, inLanguage: "en" };
  const webPage = {
    "@type": page.type || "WebPage",
    "@id": `${canonical}#webpage`,
    name: page.title,
    description: page.description,
    url: canonical,
    inLanguage: "en",
    isPartOf: { "@id": site.websiteId },
    ...(!page.legal && { about: { "@id": site.propertyId } }),
    ...(page.modified && { dateModified: page.modified }),
  };
  return {
    ...page,
    canonical,
    ogImage: site.image,
    schemaMarkup: { "@context": "https://schema.org", "@graph": [website, ...(!page.legal ? [property] : []), webPage] },
  };
}

export function getMetaEntries(meta) {
  return [
    ["name", "description", meta.description],
    ["name", "robots", meta.noindex ? "noindex, follow" : "index, follow"],
    ["property", "og:type", "website"],
    ["property", "og:site_name", site.name],
    ["property", "og:title", meta.title],
    ["property", "og:description", meta.description],
    ["property", "og:image", meta.ogImage || site.image],
    ["property", "og:image:width", "1200"],
    ["property", "og:image:height", "630"],
    ["property", "og:url", meta.canonical],
    ["name", "twitter:card", "summary_large_image"],
    ["name", "twitter:title", meta.title],
    ["name", "twitter:description", meta.description],
    ["name", "twitter:image", meta.ogImage || site.image],
  ].filter(([, , value]) => value);
}

export function createSitemap() {
  const urls = Object.entries(pageRegistry).map(([path, page]) => `  <url><loc>${site.origin}${path}</loc>${page.modified ? `<lastmod>${page.modified}</lastmod>` : ""}</url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`;
}
