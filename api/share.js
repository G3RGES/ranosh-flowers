import products from "../src/data/products.js";
import ar from "../src/i18n/locales/ar.json" with { type: "json" };

const SITE_ORIGIN = "https://ranosh-flowers.vercel.app";

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function lookup(locale, key) {
  return key.split(".").reduce((node, part) => node?.[part], locale);
}

export default function handler(req, res) {
  const id = typeof req.query?.id === "string" ? req.query.id : "";
  const product = products.find((item) => item.id === id);
  const target = product
    ? `${SITE_ORIGIN}/collection?highlight=${encodeURIComponent(product.id)}`
    : `${SITE_ORIGIN}/collection`;
  const name = product ? lookup(ar, product.nameKey) : null;
  const description = product ? lookup(ar, product.descriptionKey) : null;
  const title = name ? `${name} | Ranosh Flowers` : "Ranosh Flowers | زهور لكل حكاية";
  const image = product
    ? `${SITE_ORIGIN}${product.image}`
    : `${SITE_ORIGIN}/images/about.png`;

  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.setHeader("Cache-Control", "public, max-age=3600");
  res.status(200).send(`<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<title>${escapeHtml(title)}</title>
<meta name="description" content="${escapeHtml(description || "زهور لكل حكاية")}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Ranosh Flowers">
<meta property="og:title" content="${escapeHtml(title)}">
<meta property="og:description" content="${escapeHtml(description || "زهور لكل حكاية")}">
<meta property="og:url" content="${escapeHtml(target)}">
<meta property="og:image" content="${escapeHtml(image)}">
<meta name="twitter:card" content="summary_large_image">
<meta http-equiv="refresh" content="0;url=${escapeHtml(target)}">
</head>
<body><a href="${escapeHtml(target)}">Ranosh Flowers</a></body>
</html>`);
}
