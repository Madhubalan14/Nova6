import { test, expect } from "@playwright/test";
test("independent trade and collateral worksheets", async ({ page }) => {
  await page.goto("/calculators/brokerage");
  for (const [i, v] of ["100", "110", "10", "5", "5", "4"].entries())
    await page.locator(".panel input").nth(i).fill(v);
  await expect(page.locator(".number").last()).toHaveText("₹86.00");
  await page.getByText("Clear figures").click();
  await expect(page.locator(".number")).toHaveCount(0);
  await page.goto("/calculators/margin");
  await page.locator(".panel input").first().fill("15000");
  await page.locator(".panel input").last().fill("12000");
  await expect(page.locator(".number")).toHaveText("₹3,000.00");
  await expect(page.locator(".panel")).toContainText("Shortfall");
});
test("public references and pricing guide", async ({ page }) => {
  await page.goto("/downloads");
  await expect(page.locator('aside a[href$=".pdf"]')).toHaveCount(3);
  await page.goto("/pricing");
  await expect(page.locator(".feeNote")).toHaveCount(8);
  await expect(page.locator(".fees")).not.toContainText("Awaiting approval");
  await page.goto("/investor-grievance");
  await expect(
    page.locator('aside a[href="https://scores.sebi.gov.in/"]'),
  ).toBeVisible();
});
