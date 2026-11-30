import { useEffect } from "react";
import { getMetaEntries, getPageSeo } from "../../config/seo";

export default function SEO({ page, title = "Aloha Residence", noindex = false }) {
  const meta = page ? getPageSeo(page) : { title, noindex };
  // Stable primitive dependencies avoid rerunning metadata work on parent renders.
  const metadata = JSON.stringify(meta);

  useEffect(() => {
    const config = JSON.parse(metadata);
    document.head.querySelectorAll('meta[data-aloha-seo], link[data-aloha-seo], script[data-aloha-schema], script[data-react-helmet]').forEach((element) => element.remove());
    document.title = config.title;
    const managed = [];

    function upsert(tagName, attribute, key, value) {
      const matches = [...document.head.querySelectorAll(`${tagName}[${attribute}="${key}"]`)];
      const element = matches.shift() || document.createElement(tagName);
      matches.forEach((duplicate) => duplicate.remove());
      element.setAttribute(attribute, key);
      element.setAttribute(tagName === "link" ? "href" : "content", value);
      element.setAttribute("data-aloha-seo", "true");
      if (!element.isConnected) document.head.appendChild(element);
      managed.push(element);
    }

    for (const [attribute, key, value] of getMetaEntries(config)) upsert("meta", attribute, key, value);
    if (config.canonical) upsert("link", "rel", "canonical", config.canonical);
    if (config.schemaMarkup) {
      const element = document.createElement("script");
      element.type = "application/ld+json";
      element.setAttribute("data-aloha-schema", "true");
      element.textContent = JSON.stringify(config.schemaMarkup);
      document.head.appendChild(element);
      managed.push(element);
    }
    return () => managed.forEach((element) => element.remove());
  }, [metadata]);

  return null;
}
