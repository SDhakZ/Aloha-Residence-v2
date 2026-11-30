import { getMetaEntries, getPageSeo } from "./src/config/seo.js";

const escapeAttribute = (value) => String(value).replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);

export function injectMetaTags(html, route) {
  const meta = getPageSeo(route);
  const tags = [
    `<title data-aloha-seo="true">${escapeAttribute(meta.title)}</title>`,
    ...getMetaEntries(meta).map(([attribute, key, value]) => `<meta data-aloha-seo="true" ${attribute}="${key}" content="${escapeAttribute(value)}">`),
    `<link data-aloha-seo="true" rel="canonical" href="${escapeAttribute(meta.canonical)}">`,
    `<script data-aloha-schema="true" type="application/ld+json">${JSON.stringify(meta.schemaMarkup).replace(/</g, "\\u003c")}</script>`,
  ];
  const cleaned = html
    .replace(/<title\b[^>]*>[\s\S]*?<\/title>/gi, "")
    .replace(/<meta\b[^>]*(?:name|property)=["'](?:description|keywords|robots|og:[^"']+|twitter:[^"']+)["'][^>]*>/gi, "")
    .replace(/<link\b[^>]*rel=["']canonical["'][^>]*>/gi, "")
    .replace(/<script\b(?=[^>]*\bdata-aloha-schema)[^>]*>[\s\S]*?<\/script>/gi, "");
  return cleaned.replace("</head>", `${tags.join("\n")}</head>`);
}
