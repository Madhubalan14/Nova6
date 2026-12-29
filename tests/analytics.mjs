import { chromium } from "playwright";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
const browser = await chromium.launch();
try {
  const p = await browser.newPage();
  p.setDefaultTimeout(7000);
  const requests = [];
  const site = "https://nova6.in";
  await p.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.hostname === "www.googletagmanager.com") {
      requests.push(url.href);
      return route.fulfill({
        contentType: "application/javascript",
        body: "/* intercepted */",
      });
    }
    if (!["nova6.in", "preview.invalid"].includes(url.hostname))
      return route.abort();
    const file = "out" + (url.pathname === "/" ? "/index.html" : url.pathname);
    return route.fulfill({
      path: existsSync(file + ".html") ? file + ".html" : file,
    });
  });
  const events = () =>
    p.evaluate(() =>
      Array.from(window.dataLayer || [], (a) => Array.from(a)).filter(
        (a) => a[0] === "event",
      ),
    );
  await p.goto("https://preview.invalid/");
  await p.evaluate(() => localStorage.setItem("nova6.analytics.v1", "yes"));
  await p.reload();
  await p.waitForLoadState("networkidle");
  assert.equal(requests.length, 0);
  await p.goto(site + "/");
  await p.getByText("Decline analytics").click();
  await p.reload();
  await p.getByText("Analytics preferences").click();
  assert.equal(requests.length, 0);
  await p.getByText("Allow analytics").click();
  await p.waitForFunction(() => window.dataLayer?.length > 0);
  await p.waitForLoadState("networkidle");
  assert.equal(requests.length, 1);
  assert(requests[0].endsWith("id=G-1MVE9ZEJ0C"));
  await p.locator("header nav a[href='/']").evaluate((a) => {
    document.addEventListener("click", (e) => e.preventDefault());
    for (const href of [
      "/learn?name=hidden",
      "https://example.org/private?x=hidden",
      "mailto:hidden@example.org",
    ]) {
      a.href = href;
      a.click();
    }
  });
  assert.deepEqual(
    (await events()).map((e) => e[1]),
    ["page_view", "navigation", "outbound_click", "enquiry_click"],
  );
  await p.goto(site + "/calculators/sip?name=hidden#private");
  await p.getByText("Withdraw analytics consent").waitFor();
  const input = p.locator("input[type=number]").first();
  await input.fill("1234567");
  await input.fill("1234568");
  await p.waitForFunction(() =>
    window.dataLayer.some((a) => a[1] === "calculator_use"),
  );
  await p.evaluate(() => {
    for (let i = 0; i < 2; i++)
      document.dispatchEvent(
        new CustomEvent("nova6:enquiry-confirmed", {
          detail: { receiptId: "hidden" },
        }),
      );
  });
  assert.deepEqual(
    (await events()).map((e) => e[1]),
    ["page_view", "calculator_use", "generate_lead"],
  );
  assert.doesNotMatch(
    await p.evaluate(() => JSON.stringify(window.dataLayer)),
    /hidden|private|123456[78]/,
  );
  await p.getByText("Withdraw analytics consent").click();
  await p.getByText("Analytics preferences").waitFor();
  assert.equal(requests.length, 2);
  assert.deepEqual(await events(), []);
  console.log(
    "GA4 export: domain, consent, event counts, privacy and withdrawal passed",
  );
} finally {
  await browser.close();
}
