import { test, expect } from "@playwright/test";
test("responsive lessons, discovery and interactive estimates", async ({
  page,
}) => {
  await page.goto("/learn/investing");
  await page.getByLabel("Months").fill("36");
  await expect(page.locator("output")).toContainText("6,667");
  await page.locator(".mode").click();
  for (const route of [
    "learn/investing",
    "calculators/compound-interest",
    "blog",
    "pricing",
    "contact-us",
    "platforms/web",
    "invest",
    "trade",
  ]) {
    await page.goto("/" + route);
    await page.evaluate(() => document.fonts.ready);
    for (const width of [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920]) {
      await page.setViewportSize({ width, height: 900 });
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
        route + width,
      ).toBe(width);
    }
  }
  await page.goto("/blog");
  await expect(page.locator(".articles a")).toHaveCount(15);
  await page.getByRole("searchbox").fill("partial fills");
  await expect(page.locator(".articles a:visible")).toHaveCount(1);
  await page.locator(".articles a:visible").first().click();
  await expect(page.locator("article h2").first()).toBeVisible();
  await page.goto("/calculators/compound-interest");
  await page.getByLabel("Periods per year").selectOption("2");
  await page.locator("input[type=number]").nth(0).fill("100");
  await page.locator("input[type=number]").nth(1).fill("10");
  await page.locator("input[type=number]").nth(2).fill("2");
  await expect(page.locator(".number")).toContainText("121.55");
});
test("all navbar destinations", async ({ page, request }) => {
  await page.goto("/");
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 850 });
    if (width === 390)
      await page.getByLabel("Navigation", { exact: true }).click();
    const nav = page.getByRole("navigation", { name: "Primary" });
    for (const button of await nav.getByRole("button").all()) {
      await button.click();
      await expect(nav.locator(".mega")).toBeVisible();
      for (const href of await nav
        .locator(".mega a")
        .evaluateAll((links) => links.map((a) => a.getAttribute("href")!))) {
        expect((await request.get(href)).status(), href).toBe(200);
      }
      await button.click();
    }
    if (width === 390)
      await page.getByLabel("Navigation", { exact: true }).click();
  }
});
