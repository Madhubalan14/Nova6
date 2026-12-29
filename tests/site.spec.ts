import { test, expect } from "@playwright/test";
import regions from "../src/content/regions.json" with { type: "json" };
import pages from "../src/config/pages.json" with { type: "json" };
import posts from "../src/content/posts.json" with { type: "json" };
test("responsive home and interactions", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  for (const width of [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    await page.screenshot({
      animations: "disabled",
      path: "test-results/home-" + width + ".png",
    });
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
      String(width),
    ).toBe(width);
  }
  await page.getByRole("button", { name: "Invest", exact: true }).click();
  await expect(page.locator(".mega")).toBeVisible();
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: "Web", exact: true }).click();
  await expect(page.locator(".webView")).toBeVisible();
  await page.getByText("Monthly investment ₹").locator("input").fill("1000");
  await page.getByLabel("Annual rate %").fill("0");
  await expect(page.locator(".number")).toContainText("1,20,000");
  await page.setViewportSize({ width: 320, height: 780 });
  await page.getByLabel("Navigation", { exact: true }).click();
  await page.getByRole("button", { name: "Trade", exact: true }).click();
  await expect(page.locator(".mega")).toBeVisible();
  await page.goto("/contact-us");
  await page.getByText("Check enquiry").click();
  await expect(page.locator("form")).toContainText("Consent is required");
  for (const [name, v] of Object.entries({
    name: "Example Test",
    city: "Delhi",
    email: "test@example.invalid",
    mobile: "9000000000",
    message: "Test request",
  }))
    await page.locator("[name=" + name + "]").fill(v);
  await page.getByRole("checkbox").check();
  await page.getByText("Check enquiry").click();
  await expect(page.getByRole("status")).toContainText("Nothing was sent");
});
test("route inventory, links and metadata", async ({ request }) => {
  const keys = [
    "",
    ...pages.map((r) => r[0]),
    ...regions.map((r) => r.path),
    ...posts.map((p) => "blog/" + p.slug),
  ];
  const titles = new Set();
  for (const key of keys) {
    const res = await request.get("/" + key);
    expect(res.status(), key).toBe(200);
    const html = await res.text();
    expect(html.match(/<h1[ >]/g)?.length, key).toBe(1);
    expect(
      html
        .match(/<link rel="canonical" href="([^"]+)"/)?.[1]
        ?.replace(/\/$/, ""),
      key,
    ).toBe(("https://nova6.in/" + key).replace(/\/$/, ""));
    titles.add(html.match(/<title>(.*?)<\/title>/)?.[1]);
    for (const m of html.matchAll(/<a [^>]*href="\/([^"#]*)/g))
      expect(keys, key).toContain(m[1]);
    for (const m of html.matchAll(
      /<script type="application\/ld\+json">(.*?)<\/script>/gs,
    ))
      expect(JSON.parse(m[1])["@context"]).toBe("https://schema.org");
  }
  expect(titles.size).toBe(keys.length);
  expect((await request.get("/missing-page")).status()).toBe(404);
  expect(await (await request.get("/robots.txt")).text()).toContain(
    "Disallow: /",
  );
  expect(await (await request.get("/sitemap.xml")).text()).not.toContain(
    "/blog/",
  );
  expect((await request.get("/api/contact")).status()).toBe(404);
});
