import { test, expect } from "@playwright/test";

test.describe("Google Tests", { tag: "@go" }, () => {
  test("should load the google homepage", async ({ page }) => {
    await page.goto("https://www.google.com/");
    await expect(page).toHaveTitle(/Google/);
  });
});