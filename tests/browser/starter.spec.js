const { test, expect } = require("@playwright/test");

for (const [mode, width, height] of [
  ["Wordle", 1280, 800], ["Quordle", 1280, 800],
  ["Wordle", 390, 844], ["Quordle", 844, 390],
]) {
  test(`Startwort · ${mode} · ${width}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await page.locator(".mode-card").filter({ hasText: new RegExp("^" + mode) }).click();
    const card = page.locator(".starter");
    await expect(card).toBeInViewport({ ratio: 0.95 });
    const word = await card.locator("strong").innerText();
    await page.keyboard.press("a");
    await expect(card).toBeHidden();
    await page.keyboard.press("Backspace");
    await card.click();
    await expect(page.locator(".row.current").first()).toHaveText(word);
    await expect(page.locator("#play-attempt")).toContainText("Versuch 1 ");
    await page.keyboard.press("Enter");
    await expect(page.locator("#play-attempt")).toContainText("Versuch 2 ");
    await expect(card).toBeHidden();
    await page.reload();
    await expect(page.locator("#play-attempt")).toContainText("Versuch 2 ");
    await expect(card).toHaveCount(0);
  });
}
