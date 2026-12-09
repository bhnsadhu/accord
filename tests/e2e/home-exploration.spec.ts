import { expect, test } from "@playwright/test";

test("the homepage says what Accord does and its family chips open filtered results", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Find your next fragrance.");
  await expect(page.getByRole("heading", { name: "How it works" })).toBeVisible();
  await page.getByRole("link", { name: "Woody Amber", exact: true }).click();
  await expect(page).toHaveURL(/\/discover\?wheel=Woody(%20|\+)Amber$/);
  await expect(page.getByRole("link", { name: "Remove filter: Woody Amber" })).toBeVisible();
});

test("scan entry opens the scanner and its frame preserves upload and error recovery", async ({ page }) => {
  // Intercept both methods so this test never calls the live recognition service.
  await page.route("**/api/scan", route => route.fulfill({
    status: route.request().method() === "GET" ? 200 : 400,
    json: route.request().method() === "GET"
      ? { enabled: true, mock: true, remaining: 2, signedIn: false }
      : { status: "invalid", error: "Try a clearer photo." },
  }));
  await page.goto("/");
  await page.getByRole("link", { name: "Scan a bottle" }).click();
  await expect(page.getByRole("heading", { name: "Scan a bottle" })).toBeVisible();
  const input = page.locator('input[type="file"]');
  await input.focus();
  await expect(input).toBeFocused();
  await input.setInputFiles("tests/e2e/fixtures/photo.jpg");
  await expect(page.locator(".scanner-response").getByRole("alert")).toContainText("Try a clearer photo.");
  await expect(page.getByRole("button", { name: "Choose a photo again" })).toBeVisible();
  await expect(input).toBeEnabled();
});

test("reduced motion keeps exploration and quick find usable", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const bottle = page.getByRole("link", { name: "View The Most Wanted Azzaro" });
  expect(await bottle.locator(".bottle-thumbnail").evaluate(el => getComputedStyle(el).animationName)).toBe("none");
  const find = page.getByRole("button", { name: "Find a fragrance", exact: true });
  await find.click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).not.toBeVisible();
  await expect(find).toBeFocused();
});
