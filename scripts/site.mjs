// Builds the static demo for GitHub Pages from Kazoku UI's shared header, footer and stylesheet,
// plus Domino's page, styles and compiled library.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import process from "node:process";
import { familyCssPath } from "@johnmorrisdotca/kazoku-ui/family-style";
import {
  FAMILY_SCRIPT,
  familyFooter,
  familyHead,
  familyHeader,
  familyUnreviewed,
  withFamilyTabs,
} from "@johnmorrisdotca/kazoku-ui/family-template";
import { pageCreditsHtml } from "@johnmorrisdotca/kazoku-ui/page-frame";
import { build } from "esbuild";
import { publishThumbnails, thumbnailHead } from "./family-thumbnail.mjs";

const id = "domino";
const ALT =
  "Domino: the trains of a game of Mexican Train for four, laid out from their hub double twelve, drawn with the package's own tiles.";
const icon = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect x='8' y='22' width='84' height='56' rx='10' fill='%23fffdf8' stroke='%232f5d4a' stroke-width='6'/%3E%3Cpath d='M50 22V78' stroke='%232f5d4a' stroke-width='5'/%3E%3Ccircle cx='28' cy='50' r='6' fill='%231f2320'/%3E%3Ccircle cx='66' cy='38' r='6' fill='%231f2320'/%3E%3Ccircle cx='78' cy='62' r='6' fill='%231f2320'/%3E%3C/svg%3E`;
const { credits } = JSON.parse(readFileSync("docs/site.json", "utf8"));
const cards = process.env.FAMILY_CARDS;

rmSync("site", { recursive: true, force: true });
mkdirSync("site", { recursive: true });
for (const file of ["domino.css", "page.js", "table.js", "embed.js"]) cpSync(`demo/${file}`, `site/${file}`);
cpSync("dist", "site/dist", { recursive: true });
writeFileSync(
  "site/family.css",
  `${readFileSync(familyCssPath(), "utf8").trimEnd()}\n\n${readFileSync("demo/family-contrast.css", "utf8")}`,
);

const parts = {
  head: familyHead({
    id,
    title: "Domino ドミノ — Dominoes and Mexican Train",
    description:
      "Play Mexican Train against one to seven computers with double-nine, double-twelve or double-fifteen dominoes, every rule and house rule the Domino package plays by, in English and Japanese. Free and open source.",
    ogTitle: "Domino ドミノ — Dominoes and Mexican Train",
    ogDescription: "Play Mexican Train against the computers, with dominoes in three sizes of set.",
  }),
  thumbnail: thumbnailHead(JSON.parse(readFileSync("package.json", "utf8")), { alt: ALT }),
  icon,
  header: familyHeader({
    id,
    links: [
      { href: "docs/index.html", say: "pageDocs" },
      { href: "api.html", say: "pageApi" },
    ],
  }),
  unreviewed: familyUnreviewed({ id }),
  footer: familyFooter({ id, credits: credits.en, creditsJa: credits.ja, creditsHref: credits.href, cards }),
  script: `<script>${FAMILY_SCRIPT}</script>
    <script type="module" src="kazoku-parts.js"></script>
    <script type="module" src="embed-panel.js"></script>`,
};
const page = readFileSync("demo/index.html", "utf8").replace(
  /<!-- ?family:([A-Za-z]+) ?-->/g,
  (match, key) => parts[key] ?? match,
);
writeFileSync("site/index.html", withFamilyTabs(page, { id, api: "api.html", cards }));
const embedCredits = pageCreditsHtml(
  {
    en: ["Mexican Train from the Domino package (MIT)."],
    ja: ["Domino パッケージ（MIT）のメキシカントレインです。"],
  },
  { href: "https://johnmorrisdotca.github.io/domino/", embed: true },
);
writeFileSync("site/embed.html", readFileSync("demo/embed.html", "utf8").replace("<!--frame:credits-->", embedCredits));

const bundle = (options) =>
  build({ bundle: true, format: "esm", minify: true, logLevel: "silent", ...options });
await bundle({
  stdin: { contents: 'import "@johnmorrisdotca/kazoku-ui/page-frame/define";\n', resolveDir: process.cwd() },
  outfile: "site/page-frame.js",
});
// The demo's "Put it in your page": kazoku-ui's embed panel, filled with this game's choices and code.
await bundle({ entryPoints: ["demo/embed-panel.js"], outfile: "site/embed-panel.js", external: ["./dist/*"] });

// The family's card, dark card and icon, at <site>/thumbnail.png, thumbnail-dark.png and icon.png.
publishThumbnails(".", "site");
