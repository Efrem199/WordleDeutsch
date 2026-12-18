const { test, expect } = require("@playwright/test");

test("Übersetzung und Wiederholung ohne Wiktionary", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 740 });
  await page.route("https://**/*", route => route.abort());
  await page.goto("/#vocab");
  const entry = page.locator(".discovery-entry").first();
  const word = await entry.locator("summary").innerText();
  await entry.locator("summary").click();
  const hint = entry.locator(".translation p");
  await expect(hint).toBeHidden();
  await entry.getByText("Russische Übersetzung").click();
  await expect(hint).toBeVisible();
  const translation = await hint.innerText();
  await entry.getByText("Merken", { exact: true }).click();
  await page.getByText("Karteikarten üben").click();
  await expect(page.locator(".practice-prompt")).toHaveText(translation);
  await expect(page.locator(".practice-answer")).toHaveCount(0);
  await page.getByText("Antwort zeigen").click();
  await expect(page.locator(".practice-answer")).toHaveText(word);
  await page.getByText("Noch üben").click();
  await page.getByText("Wiederholen (1)").click();
  await page.getByText("Antwort zeigen").click();
  await page.getByText("Gewusst", { exact: true }).click();
  await expect(page.getByText("1 von 1 gewusst")).toBeVisible();
  await page.getByText("Zurück zum Wortschatz").click();
  await expect(page.locator(".vocab-entry summary")).toHaveText(word);
});
