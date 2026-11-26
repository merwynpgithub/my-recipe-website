// Runs after `vite build`. For every page it renders the React app to HTML and
// writes dist/<page>/index.html, so search engines and link previews see the
// real content without running JavaScript. React then takes over in the browser.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const distDir = path.join(root, "dist");
const { render, routes } = await import(path.join(root, "dist-ssr/entry-server.js"));

const template = fs.readFileSync(path.join(distDir, "index.html"), "utf-8");

// React puts the page's <title>, <meta> and preload <link> tags at the start of
// its output. Those belong in <head>, the rest goes inside <div id="root">.
const HEAD_TAGS = /^(?:<title>[\s\S]*?<\/title>|<meta\b[^>]*\/?>|<link\b[^>]*\/?>)+/;

function pageHtml(url) {
  const rendered = render(url);
  const headTags = rendered.match(HEAD_TAGS)?.[0] ?? "";
  const body = rendered.slice(headTags.length);

  // Already HTML-escaped by React, so safe to reuse in attributes.
  const title = headTags.match(/<title>([\s\S]*?)<\/title>/)?.[1];
  const description = headTags.match(/<meta name="description" content="([^"]*)"/)?.[1];

  let html = template
    .replace(/<title>[\s\S]*?<\/title>/, "<!--page-head-->")
    .replace("<!--page-head-->", headTags)
    // data-path lets src/main.jsx check this HTML is for the URL being viewed.
    .replace('<div id="root"></div>', `<div id="root" data-path="${url}">${body}</div>`);

  // Link previews (WhatsApp, Facebook, ...) read these and never run JavaScript.
  if (title) {
    html = html.replace(
      /(<meta\s+property="og:title"\s+content=")[^"]*(")/,
      `$1${title.replace(/"/g, "&quot;")}$2`
    );
  }
  if (description) {
    html = html.replace(
      /(<meta\s+property="og:description"\s+content=")[^"]*(")/,
      `$1${description}$2`
    );
  }

  return html;
}

function write(file, html) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
  console.log(`  ${path.relative(root, file)}`);
}

console.log("Pre-rendering pages:");
for (const url of routes()) {
  write(path.join(distDir, url, "index.html"), pageHtml(url));
}

// Most static hosts (Netlify, Cloudflare Pages, GitHub Pages) serve this with a
// real 404 status for any URL that has no file.
write(path.join(distDir, "404.html"), pageHtml("/404"));
