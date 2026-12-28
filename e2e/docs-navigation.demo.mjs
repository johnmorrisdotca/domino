import { expect, test } from "@playwright/test";

import { pageLink, serveSite } from "./site.mjs";

for (const path of ["/"]) {
  test(`Docs follows the selected language on ${path}`, async ({ baseURL, page }) => {
    const errors = await serveSite(page, baseURL);
    await page.goto(`${path}?lang=ja&seed=42`);
    const docs = await pageLink(page, "ドキュメント");
    await expect(docs).toHaveText("ドキュメント");
    await expect(docs).toHaveAttribute("href", "docs/ja/index.html");
    await page.keyboard.press("Escape");
    await page.locator("header kazoku-language-picker button.opener").click();
    await page.locator('kazoku-language-picker button[data-v="en"]').click();
    await page.keyboard.press("Escape");
    await expect(await pageLink(page, "Docs")).toHaveAttribute("href", "docs/index.html");
    await page.keyboard.press("Escape");
    await page.locator("header kazoku-language-picker button.opener").click();
    await page.locator('kazoku-language-picker button[data-v="ja"]').click();
    await page.keyboard.press("Escape");
    await (await pageLink(page, "ドキュメント")).click();
    await expect(page).toHaveURL("/docs/ja/index.html");
    await expect(page.locator("html")).toHaveAttribute("lang", "ja");
    expect(errors).toEqual([]);
  });
}
test("API anchors lead through a reference and back to the native table", async ({ baseURL, page }) => {
  const errors = await serveSite(page, baseURL);
  await page.goto("/api.html");
  await expect(page.locator("h1")).toHaveText("Domino API: every export");
  expect(await page.locator("article[id]").count()).toBeGreaterThan(70);
  await page.locator("#main-startTrain h3 a").click();
  await expect(page.locator("h1")).toContainText("startTrain");
  await expect(page.locator("main")).toContainText("players");
  await page.locator("header .lang-opener").click();
  await page.locator('header .lang a[data-lang="ja"]').click();
  await expect(page.locator("html")).toHaveAttribute("lang", "ja");
  await (await pageLink(page, "デモ")).click();
  await expect(page.locator('[data-testid="table"]')).toBeVisible();
  expect(errors).toEqual([]);
});
