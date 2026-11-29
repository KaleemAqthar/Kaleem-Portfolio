import { readFile, writeFile } from "node:fs/promises";
import { createServer, loadEnv } from "vite";
import { getPage, pages } from "../src/seo.js";

const dist = new URL("../dist/", import.meta.url);
const profile = JSON.parse(await readFile(new URL("../portfolio_data.json", import.meta.url), "utf8"));
const env = loadEnv("production", process.cwd(), "SEO_");
const site = new URL(env.SEO_SITE_URL || profile.contact.portfolio);

if (site.protocol !== "https:" || site.pathname !== "/" || site.search || site.hash || site.username || site.password) {
  throw new Error("SEO_SITE_URL must be an HTTPS origin with no path, query, or credentials.");
}

const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
})[character]);
const urlFor = (path) => new URL(path, site).href;
const template = await readFile(new URL("index.html", dist), "utf8");
const defaultHead = /<!-- seo:start -->[\s\S]*?<!-- seo:end -->/;
const root = '<div id="root"></div>';
if (!defaultHead.test(template) || !template.includes(root)) {
  throw new Error("The HTML template is missing its SEO or React root placeholder.");
}

const server = await createServer({
  mode: "production",
  optimizeDeps: { noDiscovery: true, include: [] },
  server: { middlewareMode: true, ws: false },
  appType: "custom",
});

try {
  const { render } = await server.ssrLoadModule("/src/entry-server.jsx");
  for (const [path, file] of [
    ...Object.keys(pages).map((path) => [path, path === "/" ? "index.html" : `${path.slice(1)}.html`]),
    ["/404", "404.html"],
  ]) {
    const page = getPage(path);
    const { title, description, noindex } = page;
    const textMeta = [
      ["og:type", path === "/" ? "profile" : "website"],
      ["og:site_name", "S. Kaleem Aqthar"],
      ["og:title", title],
      ["og:description", description],
      ...(!noindex ? [["og:url", urlFor(path)]] : []),
    ].map(([property, value]) => `<meta property="${property}" content="${escapeHtml(value)}" />`);

    const tags = [
      `<title>${escapeHtml(title)}</title>`,
      `<meta name="description" content="${escapeHtml(description)}" />`,
      `<meta name="robots" content="${noindex ? "noindex, follow" : "index, follow"}" />`,
      ...(!noindex ? [`<link rel="canonical" href="${escapeHtml(urlFor(path))}" />`] : []),
      ...textMeta,
    ];

    if (path === "/") {
      const structuredData = {
        "@context": "https://schema.org",
        "@type": "ProfilePage",
        url: urlFor("/"),
        name: title,
        description,
        mainEntity: {
          "@type": "Person",
          "@id": urlFor("/#person"),
          name: "S. Kaleem Aqthar",
          alternateName: ["Kaleem Aqthar", "Somapalyam Kaleem Aqthar"],
          jobTitle: profile.title,
          url: urlFor("/"),
          sameAs: [profile.contact.linkedin, profile.contact.github],
        },
      };
      tags.push(`<script type="application/ld+json">${JSON.stringify(structuredData).replace(/</g, "\\u003c")}</script>`);
    }

    const html = template
      .replace(defaultHead, () => tags.join("\n  "))
      .replace(root, () => `<div id="root">${render(path)}</div>`);
    await writeFile(new URL(file, dist), html);
  }

  const sitemap = Object.entries(pages)
    .filter(([, page]) => !page.noindex)
    .map(([path]) => `  <url><loc>${escapeHtml(urlFor(path))}</loc></url>`);
  await writeFile(new URL("sitemap.xml", dist), [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...sitemap,
    "</urlset>",
    "",
  ].join("\n"));
  await writeFile(new URL("robots.txt", dist), `User-agent: *\nAllow: /\n\nSitemap: ${urlFor("/sitemap.xml")}\n`);
} finally {
  await server.close();
}
