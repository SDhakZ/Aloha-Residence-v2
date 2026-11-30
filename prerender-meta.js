// SEO metadata for each route
export const routeMeta = {
  "/": {
    title: "Luxury Apartments in Jawalakhel, Lalitpur | Aloha Residence",
    description:
      "Explore fully furnished apartments and penthouses at Aloha Residence in Jawalakhel, Lalitpur. Discover private balconies, amenities and two- to four-bedroom floor plans.",
    ogTitle: "Aloha Residence - Luxury Apartments",
    ogDescription:
      "Premium luxury apartments and penthouses in Kathmandu. Experience sophisticated living with exclusive amenities and high-end finishes.",
    canonical: "https://aloharesidence.net",
  },
  "/residence": {
    title: "Luxury Penthouse & Premium Residences | Aloha Residence",
    description:
      "Discover luxury penthouses and premium residential spaces at Aloha Residence. Experience quiet luxury with sophisticated design, high-end finishes, and exclusive amenities.",
    ogTitle: "Luxury Penthouse & Residences | Aloha Residence",
    ogDescription:
      "Explore luxury penthouses and premium residences with quiet luxury living at Aloha Residence. High-end finishes and sophisticated design.",
    canonical: "https://aloharesidence.net/residence",
  },
  "/amenities": {
    title: "Luxury Amenities & Facilities | Aloha Residence",
    description:
      "Explore world-class amenities and luxury facilities at Aloha Residence. Premium leisure spaces, wellness centers, and exclusive resident features designed for sophisticated living.",
    ogTitle: "Luxury Amenities & Facilities | Aloha Residence",
    ogDescription:
      "Discover world-class amenities and luxury facilities at Aloha Residence. Premium leisure and wellness spaces for exclusive residents.",
    canonical: "https://aloharesidence.net/amenities",
  },
  "/layouts": {
    title: "Luxury Apartment Layouts & Floor Plans | Aloha Residence",
    description:
      "Explore our luxury apartment layouts and floor plans at Aloha Residence. Premium residential spaces with sophisticated design. Compare two-, three- and four-bedroom floor plans.",
    ogTitle: "Luxury Apartment Layouts | Aloha Residence",
    ogDescription:
      "Discover premium apartment layouts and floor plans at Aloha Residence. Explore sophisticated residential spaces with high-end finishes.",
    canonical: "https://aloharesidence.net/layouts",
  },
  "/contact": {
    title: "Contact Aloha Residence | Luxury Apartments in Nepal",
    description:
      "Get in touch with Aloha Residence. Contact us for inquiries about luxury apartments, penthouses, and exclusive amenities in Kathmandu, Nepal.",
    ogTitle: "Contact Aloha Residence",
    ogDescription:
      "Reach out to Aloha Residence for luxury apartment inquiries and information about our premium residential spaces.",
    canonical: "https://aloharesidence.net/contact",
  },
  "/privacy-policy": {
    title: "Privacy Policy | Aloha Residence",
    description:
      "Read Aloha Residence's privacy policy to learn how we collect, use, and protect your personal information.",
    ogTitle: "Privacy Policy | Aloha Residence",
    ogDescription:
      "Learn about Aloha Residence's privacy practices and data protection policies.",
    canonical: "https://aloharesidence.net/privacy-policy",
  },
  "/terms-and-conditions": {
    title: "Terms & Conditions | Aloha Residence",
    description:
      "Read the terms and conditions for using Aloha Residence website and services.",
    ogTitle: "Terms & Conditions | Aloha Residence",
    ogDescription:
      "Review the terms and conditions for Aloha Residence services and website usage.",
    canonical: "https://aloharesidence.net/terms-and-conditions",
  },
};

export function injectMetaTags(html, route) {
  const meta = routeMeta[route] || routeMeta["/"];
  const ogImage = "https://aloharesidence.net/og-image.png";

  const metaTags = `
    <title>${meta.title}</title>
    <meta name="description" content="${meta.description}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Aloha Residence" />
    <meta property="og:title" content="${meta.ogTitle}" />
    <meta property="og:description" content="${meta.ogDescription}" />
    <meta property="og:image" content="${ogImage}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:url" content="${meta.canonical}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${meta.ogTitle}" />
    <meta name="twitter:description" content="${meta.ogDescription}" />
    <meta name="twitter:image" content="${ogImage}" />
    <link rel="canonical" href="${meta.canonical}" />
  `;

  // Puppeteer already captures Helmet's tags. Replace that set, rather than
  // adding a second description, canonical and social card to every route.
  const cleaned = html
    .replace(/<title\b[^>]*>[\s\S]*?<\/title>/gi, "")
    .replace(/<meta\b[^>]*(?:name|property)=["'](?:description|keywords|og:[^"']+|twitter:[^"']+)["'][^>]*>/gi, "")
    .replace(/<link\b[^>]*rel=["']canonical["'][^>]*>/gi, "");
  const managedTags = metaTags.replace(/<(title|meta|link)\b/g, '<$1 data-aloha-seo="true"');
  return cleaned.replace("</head>", `${managedTags}</head>`);
}
