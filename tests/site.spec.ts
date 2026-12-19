import { test, expect } from "@playwright/test";
for (const [width, height] of [
  [1440, 900],
  [390, 844],
  [1024, 768],
  [320, 680],
]) {
  test("portfolio at " + width, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    await page.waitForSelector(".head");
    await page.waitForTimeout(1500);
    await page.screenshot({ path: "test-results/" + width + ".jpg" });
    expect(await page.evaluate(() => document.body.scrollWidth)).toBe(width);
    await page.locator(".wire").click();
    await expect(page.locator(".mesh")).toHaveClass(/on/);
    if (width === 1440)
      await page.screenshot({ path: "test-results/wire.jpg" });
    await page.locator(".wire").click();
    if (width < 800) {
      await page.getByRole("button", { name: "Menu" }).click();
      await expect(page.locator("nav")).toBeVisible();
    }
    await page.locator('nav a[href="#work"]').click();
    await page.waitForTimeout(1350);
    await page.screenshot({ path: "test-results/work" + width + ".jpg" });
    await page.locator("article button").first().click();
    await expect(page.locator("dialog")).toContainText("FlowAI");
    await page.keyboard.press("Escape");
    await page.getByText("Leadership", { exact: true }).click();
    await expect(
      page.getByText("AI/ML Club & DPMUN", { exact: true }),
    ).toBeVisible();
    await page.locator("#playground").scrollIntoViewIfNeeded();
    await page.getByText("Particles", { exact: true }).click();
    await page.locator("input").fill("projects");
    await page.locator("input").press("Enter");
    await expect(page.getByRole("log")).toContainText("SmartVision Lite");
    const download = page.waitForEvent("download");
    await page.locator("header [download]").click();
    expect((await download).suggestedFilename()).toContain("Mohit");
    expect(errors).toEqual([]);
  });
}
