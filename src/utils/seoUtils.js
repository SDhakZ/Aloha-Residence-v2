// Utility to manage SEO meta tags on static hosting
export function setPageMeta(config) {
  // Update title
  if (config.title) {
    document.title = config.title;
  }

  // Update or create meta tag
  const updateMeta = (name, content, isProperty = false) => {
    if (!content) return;

    let selector = isProperty
      ? `meta[property="${name}"]`
      : `meta[name="${name}"]`;

    let tag = document.querySelector(selector);

    if (!tag) {
      tag = document.createElement("meta");
      if (isProperty) {
        tag.setAttribute("property", name);
      } else {
        tag.setAttribute("name", name);
      }
      document.head.appendChild(tag);
    }

    tag.setAttribute("content", content);
  };

  // Update canonical
  if (config.canonical) {
    let canonical = document.querySelector("link[rel='canonical']");
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", config.canonical);
  }

  // Update all meta tags
  updateMeta("description", config.description);
  updateMeta("keywords", config.keywords);
  updateMeta("og:title", config.ogTitle || config.title, true);
  updateMeta(
    "og:description",
    config.ogDescription || config.description,
    true,
  );
  updateMeta("og:image", config.ogImage, true);
  updateMeta("og:url", config.canonical, true);
  updateMeta("og:type", "website", true);
  updateMeta("twitter:card", "summary_large_image");
  updateMeta("twitter:title", config.ogTitle || config.title);
  updateMeta("twitter:description", config.ogDescription || config.description);
  updateMeta("twitter:image", config.ogImage);

  // Add JSON-LD schema markup
  if (config.schemaMarkup) {
    let script = document.querySelector('script[type="application/ld+json"]');
    if (!script) {
      script = document.createElement("script");
      script.type = "application/ld+json";
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(config.schemaMarkup);
  }
}
