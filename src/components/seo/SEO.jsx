import { useEffect } from "react";

export default function SEO({
  title,
  description,
  keywords,
  ogImage,
  ogTitle,
  ogDescription,
  canonical,
  schemaMarkup,
}) {
  useEffect(() => {
    // Update document title
    if (title) {
      document.title = title;
    }

    // Update meta tags
    const updateMetaTag = (name, content, property = false) => {
      if (!content) return;

      let tag = document.querySelector(
        property ? `meta[property="${name}"]` : `meta[name="${name}"]`,
      );

      if (!tag) {
        tag = document.createElement("meta");
        property
          ? tag.setAttribute("property", name)
          : tag.setAttribute("name", name);
        document.head.appendChild(tag);
      }

      tag.setAttribute("content", content);
    };

    updateMetaTag("description", description);
    updateMetaTag("keywords", keywords);
    updateMetaTag("og:title", ogTitle || title, true);
    updateMetaTag("og:description", ogDescription || description, true);
    updateMetaTag("og:image", ogImage, true);
    updateMetaTag("og:type", "website", true);
    updateMetaTag("twitter:card", "summary_large_image");
    updateMetaTag("twitter:title", ogTitle || title);
    updateMetaTag("twitter:description", ogDescription || description);
    updateMetaTag("twitter:image", ogImage);

    // Update canonical URL
    if (canonical) {
      let canonicalTag = document.querySelector("link[rel='canonical']");
      if (!canonicalTag) {
        canonicalTag = document.createElement("link");
        canonicalTag.setAttribute("rel", "canonical");
        document.head.appendChild(canonicalTag);
      }
      canonicalTag.setAttribute("href", canonical);
    }

    // Add schema markup
    if (schemaMarkup) {
      let script = document.querySelector('script[type="application/ld+json"]');
      if (!script) {
        script = document.createElement("script");
        script.type = "application/ld+json";
        document.head.appendChild(script);
      }
      script.innerHTML = JSON.stringify(schemaMarkup);
    }
  }, [
    title,
    description,
    keywords,
    ogImage,
    ogTitle,
    ogDescription,
    canonical,
    schemaMarkup,
  ]);

  return null;
}
