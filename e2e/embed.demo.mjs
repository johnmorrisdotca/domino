// The page header and credits, the embed page and "Put it in your page", as a person meets them.
import { AxeBuilder } from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

import { serveSite } from "./site.mjs";

async function open(page, address) {
  const errors = await serveSite(page, test.info().project.use.baseURL);
  await page.addInitScript(() => {
    window.dominoDelay = 30;
  });
  await page.goto(address);
  return errors;
}

test("the page says what it is, has a way home and credits its sounds", async ({ page }) => {
  const errors = await open(page, "/?lang=en");
  await expect(page.locator("header .slogan")).toHaveText("Dominoes and Mexican Train, at one table.");
  await expect(page.locator('header [data-say="pitch"]')).toContainText("Mexican Train against one to seven computers");
  await expect(page.locator("header .name a")).toHaveAttribute("href", /domino#the-name$/);
  await expect(page.locator("footer .fam-notes")).toContainText("Kenney");
  await expect(page.locator('footer .fam-end a[href$="CREDITS.md"]')).toHaveCount(1);
  expect(errors).toEqual([]);
});

test("the embed page draws the deal its address names, in its language, with the credit line", async ({ page }) => {
  const errors = await open(page, "/embed.html?set=9&players=3&length=full&seed=2026&lang=ja");
  await expect(page.locator("html")).toHaveAttribute("lang", "ja");
  await expect(page.locator("h1")).toHaveText("ドミノ：メキシカントレイン");
  await expect(page.locator("#trains .train")).toHaveCount(4);
  await expect(page.locator("#hand .tile")).toHaveCount(10);
  await expect(page.locator("kazoku-page-credits")).toContainText("Domino");
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
  expect((await new AxeBuilder({ page }).analyze()).violations.map(({ id }) => id)).toEqual([]);
  expect(errors).toEqual([]);
});

test("Put it in your page: the choices reach the code, the picture and the embed page", async ({ page }) => {
  const errors = await open(page, "/?lang=en");
  await page.locator("[data-family-tabs] #tab-use").click();
  const panel = page.getByTestId("embed-panel");
  await panel.scrollIntoViewIfNeeded();
  await expect(panel.locator('[part="code"]')).toContainText('startTrain(9, ["", "", ""], 2026');
  await panel.locator('[data-choice="set"] [data-value="12"]').click();
  await panel.locator('[data-choice="players"] [data-value="4"]').click();
  await expect(panel.locator('[part="code"]')).toContainText('startTrain(12, ["", "", "", ""], 2026');
  await panel.getByRole("tab", { name: "iframe" }).click();
  await expect(panel.locator('[part="code"]')).toContainText("embed.html?set=12&amp;players=4");
  await panel.locator("iframe").scrollIntoViewIfNeeded();
  await expect(panel.frameLocator("iframe").locator("#trains .train")).toHaveCount(5);
  expect(errors).toEqual([]);
});
