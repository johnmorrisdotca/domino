import { existsSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";

const site = new URL("../site/", import.meta.url);

/** Serve the built files through browser routes, with no listener or network request. */
export async function serveSite(page, baseURL) {
  if (!existsSync(new URL("index.html", site))) {
    throw new Error("site/ is not built. Run pnpm site && pnpm docs:site first.");
  }
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  await page.route("https://johnmorrisdotca.github.io/kazoku-ui/cards/**", (route) =>
    route.fulfill({ body: '<svg xmlns="http://www.w3.org/2000/svg" />', contentType: "image/svg+xml" }),
  );
  await page.route(`${baseURL}/**`, (route) => {
    const { pathname } = new URL(route.request().url());
    const relativePath = pathname.endsWith("/") ? `${pathname}index.html` : pathname;
    const file = fileURLToPath(new URL(`.${relativePath}`, site));
    if (!statSync(file, { throwIfNoEntry: false })?.isFile()) return route.fulfill({ status: 404, body: "" });
    return route.fulfill({ path: file });
  });
  return errors;
}

/** The page links move into the Menu on a phone. */
export async function pageLink(page, name) {
  const links = page.locator("header nav > a");
  if (await links.first().isVisible()) return links.filter({ hasText: name });
  const menu = page.locator("header kazoku-menu.fam-menu");
  await menu.locator("button.opener").click();
  return menu.locator(".fam-menu-pages").getByRole("link", { name, exact: true });
}
