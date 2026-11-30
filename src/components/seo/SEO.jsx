import { useEffect } from "react";

// Keep metadata working in React StrictMode and when navigating between the
// prerendered static pages. All text is assigned through DOM APIs, not HTML.
export default function SEO({
  title,
  description,
  keywords,
  ogImage,
  ogTitle,
  ogDescription,
  canonical,
  schemaMarkup,
  noindex = false,
}) {
  const fullOgImage = ogImage?.startsWith("http")
    ? ogImage
    : `https://aloharesidence.net${ogImage || "/og-image.png"}`;
  const schema = schemaMarkup ? JSON.stringify(schemaMarkup) : null;

  useEffect(() => {
    // Discard metadata left by a build snapshot, including when Apache serves
    // the homepage snapshot for a previously unknown application route.
    document.head.querySelectorAll('meta[data-aloha-seo], link[data-aloha-seo], script[data-aloha-schema], script[data-react-helmet]').forEach((element) => element.remove());
    document.title = title || "Aloha Residence";
    const managed = [];

    function upsert(tagName, attribute, key, value) {
      if (!value) return;
      const matches = [...document.head.querySelectorAll(`${tagName}[${attribute}="${key}"]`)];
      const element = matches.shift() || document.createElement(tagName);
      matches.forEach((duplicate) => duplicate.remove());
      element.setAttribute(attribute, key);
      element.setAttribute(tagName === "link" ? "href" : "content", value);
      element.setAttribute("data-aloha-seo", "true");
      if (!element.isConnected) document.head.appendChild(element);
      managed.push(element);
    }

    upsert("meta", "name", "description", description);
    upsert("meta", "name", "keywords", keywords);
    upsert("meta", "name", "robots", noindex ? "noindex, follow" : "index, follow");
    upsert("meta", "property", "og:type", "website");
    upsert("meta", "property", "og:site_name", "Aloha Residence");
    upsert("meta", "property", "og:title", ogTitle || title);
    upsert("meta", "property", "og:description", ogDescription || description);
    upsert("meta", "property", "og:image", fullOgImage);
    upsert("meta", "property", "og:image:width", "1200");
    upsert("meta", "property", "og:image:height", "630");
    upsert("meta", "property", "og:url", canonical);
    upsert("meta", "name", "twitter:card", "summary_large_image");
    upsert("meta", "name", "twitter:title", ogTitle || title);
    upsert("meta", "name", "twitter:description", ogDescription || description);
    upsert("meta", "name", "twitter:image", fullOgImage);
    upsert("link", "rel", "canonical", canonical);

    if (schema) {
      // A build snapshot may already contain this page's structured data.
      document.head.querySelectorAll('script[data-aloha-schema], script[data-react-helmet][type="application/ld+json"]').forEach((element) => element.remove());
      const element = document.createElement("script");
      element.type = "application/ld+json";
      element.setAttribute("data-aloha-schema", "true");
      element.textContent = schema;
      document.head.appendChild(element);
      managed.push(element);
    }

    return () => managed.forEach((element) => element.remove());
  }, [title, description, keywords, fullOgImage, ogTitle, ogDescription, canonical, schema, noindex]);

  return null;
}
