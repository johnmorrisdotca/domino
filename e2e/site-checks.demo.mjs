import process from "node:process";

import { AxeBuilder } from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

import { serveSite } from "./site.mjs";

const table = { name: "table", path: "/?lang=en&help=off&set=12&players=4&seed=2026", ready: 'html[data-ready="true"] .hand .tile' };
const docs = { name: "docs", path: "/docs/index.html", ready: "main h1" };

test.use({ colorScheme: "light" });

test.beforeEach(async ({ baseURL, page }) => {
  await serveSite(page, baseURL);
});

for (const { name, path, ready } of [table, docs]) {
  test(`${name} matches its screenshot`, async ({ browserName, page }) => {
    test.skip(
      process.platform !== "linux" || process.arch !== "x64" || browserName !== "chromium",
      "Screenshots use Chromium in the linux/amd64 CI image.",
    );
    await page.goto(path);
    await expect(page.locator(ready).first()).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    await expect(page).toHaveScreenshot(`${name}.png`, { animations: "disabled" });
  });
}

for (const { name, path, ready } of [
  table,
  { ...table, name: "Japanese table", path: table.path.replace("lang=en", "lang=ja") },
  docs,
  { ...docs, name: "Japanese docs", path: "/docs/ja/index.html" },
]) {
  test(`${name} has no axe violations`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator(ready).first()).toBeVisible();
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations.map(({ id, nodes }) => ({ id, elements: nodes.map(({ target }) => target.join(" ")) }))).toEqual([]);
  });
}
