import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import posts from "../src/content/posts.json" with { type: "json" };
const origin = "https://nova6.in/",
  read = (f) => readFileSync("out/" + f, "utf8");
const sitemap = read("sitemap.xml"),
  robots = read("robots.txt");
assert(robots.includes(origin + "sitemap.xml"));
assert(
  robots.includes(
    process.env.PUBLIC_RELEASE === "true" ? "Allow: /" : "Disallow: /",
  ),
);
assert(existsSync("out/404.html"));
const urls = new Set(
  [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]),
);
const titles = new Set(),
  descriptions = new Set();
let links = 0,
  schemas = 0;
for (const f of readdirSync("out", { recursive: true })) {
  assert(statSync("out/" + f).size < 25 * 1024 * 1024, f);
  if (
    !f.endsWith(".html") ||
    /^(404|_not-found|500|_global-error)\.html$/.test(f)
  )
    continue;
  const key = f.replaceAll("\\", "/").replace(/^(index)\.html$|\.html$/, "");
  const html = read(f),
    url = origin + key;
  assert(urls.delete(url), url);
  const directives = html.match(/<meta name="robots" content="([^"]+)"/)?.[1];
  assert(directives, url);
  assert.equal(
    directives.includes("noindex"),
    process.env.PUBLIC_RELEASE !== "true",
    url,
  );
  assert.equal(
    directives.includes("nofollow"),
    process.env.PUBLIC_RELEASE !== "true",
    url,
  );
  assert.equal(
    new URL(html.match(/rel="canonical" href="([^"]+)"/)?.[1]).href,
    url,
  );
  assert.equal(html.match(/<h1[ >]/g)?.length, 1, url);
  for (const tag of [
    "og:title",
    "og:image",
    "twitter:card",
    "twitter:description",
  ])
    assert(html.includes(tag), url + tag);
  for (const [set, value] of [
    [titles, html.match(/<title>(.*?)<\/title>/)?.[1]],
    [descriptions, html.match(/name="description" content="([^"]+)"/)?.[1]],
  ]) {
    assert(value && !set.has(value), url + " " + value);
    set.add(value);
  }
  const blocks = [
    ...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs),
  ];
  assert(blocks.length, url);
  for (const [, raw] of blocks) {
    assert.equal(JSON.parse(raw)["@context"], "https://schema.org");
    schemas++;
  }
  for (const [, path] of html.matchAll(/(?:href|src)="\/([^"?#]*)/g)) {
    assert(
      existsSync("out/" + (path || "index.html")) ||
        existsSync("out/" + path + ".html"),
      url + " -> " + path,
    );
    links++;
  }
}
assert.equal(urls.size, 0, [...urls].join(","));
for (const p of posts)
  if (p.status !== "published")
    assert(!existsSync("out/blog/" + p.slug + ".html"));
assert(!existsSync("out/api/contact"));
console.log({ pages: titles.size, links, schemas });
