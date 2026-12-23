// Builds the static demo for GitHub Pages from Kazoku UI's shared header, footer and stylesheet,
// plus Domino's page, styles and compiled library.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { familyCssPath } from "@johnmorrisdotca/kazoku-ui/family-style";
import {
  FAMILY_SCRIPT,
  familyFooter,
  familyHead,
  familyHeader,
  familyUnreviewed,
} from "@johnmorrisdotca/kazoku-ui/family-template";
import { pageCreditsHtml, pageHeaderHtml } from "@johnmorrisdotca/kazoku-ui/page-frame";
import { build } from "esbuild";
import process from "node:process";
import { apiBody } from "./api.mjs";
import { publishThumbnails, thumbnailHead } from "./family-thumbnail.mjs";

const id = "domino";
const ALT =
  "Domino: the trains of a game of Mexican Train for four, laid out from their hub double twelve, drawn with the package's own tiles.";
const icon = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect x='8' y='22' width='84' height='56' rx='10' fill='%23fffdf8' stroke='%232f5d4a' stroke-width='6'/%3E%3Cpath d='M50 22V78' stroke='%232f5d4a' stroke-width='5'/%3E%3Ccircle cx='28' cy='50' r='6' fill='%231f2320'/%3E%3Ccircle cx='66' cy='38' r='6' fill='%231f2320'/%3E%3Ccircle cx='78' cy='62' r='6' fill='%231f2320'/%3E%3C/svg%3E`;
const HEADER = {
  en: {
    name: "Domino ドミノ",
    what: "Mexican Train against the computers",
    description: "Play Mexican Train against one to seven computers with three sizes of dominoes set.",
  },
  ja: {
    name: "ドミノ Domino",
    what: "コンピューターを相手に遊ぶメキシカントレイン",
    description: "3種類のドミノセットで、1〜7人のコンピューターを相手にメキシカントレインを遊べます。",
  },
};
const API_HEADER = {
  en: { name: "Domino ドミノ", what: "API reference", description: "Every export of the Domino package, with its signature and its documentation." },
  ja: { name: "ドミノ Domino", what: "API リファレンス", description: "Domino パッケージのすべてのエクスポートを、シグネチャとドキュメントつきで載せています。" },
};
const credits = () =>
  pageCreditsHtml(
    {
      en: ["Tile sounds: Casino Audio by Kenney (CC0)."],
      ja: ["牌の音：Kenney の Casino Audio（CC0）。"],
    },
    { href: "https://github.com/johnmorrisdotca/domino/blob/main/CREDITS.md" },
  );
const frame = ({ title, description, links, body, scripts }) => `<!doctype html>
<html lang="en">
  <head>
    ${familyHead({ id, title, description, ogTitle: "Domino ドミノ — Dominoes and Mexican Train", ogDescription: "Play Mexican Train against the computers, with dominoes in three sizes of set." })}
    <link rel="icon" href="${icon}" />
    <link rel="stylesheet" href="family.css" />
    <link rel="stylesheet" href="domino.css" />
  </head>
  <body>
    <main>
      ${familyHeader({ id, links })}
      ${pageHeaderHtml(API_HEADER)}
${body}
      ${credits()}
      ${familyFooter({ id })}
    </main>
    <script>${FAMILY_SCRIPT}</script>
    <script type="module" src="kazoku-parts.js"></script>
    <script type="module" src="page-frame.js"></script>
    ${scripts}
  </body>
</html>
`;

rmSync("site", { recursive: true, force: true });
mkdirSync("site", { recursive: true });
for (const file of ["domino.css", "page.js", "table.js", "embed.js"]) cpSync(`demo/${file}`, `site/${file}`);
cpSync("dist", "site/dist", { recursive: true });
writeFileSync(
  "site/family.css",
  `${readFileSync(familyCssPath(), "utf8").trimEnd()}\n\n${readFileSync("demo/family-contrast.css", "utf8")}`,
);

// The pages are demo/index.html and demo/embed.html; each <!-- family:key --> and <!--frame:key--> in them is replaced
// by the text below.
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
  footer: familyFooter({ id }),
  script: `<script>${FAMILY_SCRIPT}</script>
    <script type="module" src="kazoku-parts.js"></script>
    <script type="module" src="page-frame.js"></script>
    <script type="module" src="embed-panel.js"></script>`,
};
const filled = (file, frameParts) =>
  readFileSync(`demo/${file}`, "utf8")
    .replace(/<!-- ?family:([A-Za-z]+) ?-->/g, (_match, key) => parts[key])
    .replace(/<!--frame:([a-z]+)-->/g, (_match, key) => frameParts[key]);
writeFileSync("site/index.html", filled("index.html", { header: pageHeaderHtml(HEADER), credits: credits() }));
const embedCredits = pageCreditsHtml(
  {
    en: ["Mexican Train from the Domino package (MIT)."],
    ja: ["Domino パッケージ（MIT）のメキシカントレインです。"],
  },
  { href: "https://johnmorrisdotca.github.io/domino/", embed: true },
);
writeFileSync("site/embed.html", filled("embed.html", { credits: embedCredits }));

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

const api = apiBody();
writeFileSync(
  "site/api.html",
  frame({
    title: "Domino API reference: every export, with its signature",
    description:
      "The API reference of the Domino package: every export of every entry point, with its signature and its documentation, made from the source.",
    links: [{ href: "./", say: "pageBack" }],
    body: `      ${api.html}\n      ${familyUnreviewed({ id })}`,
    scripts: `<script type="module">
      const words = (pitch, back, name, nameLink, foot) => ({ pitch, pageBack: back, name, nameLink, foot });
      familyLanguage({
        id: "domino",
        words: {
          en: words("Every export of every entry point, with its signature and its doc comment. Made from the source when the site is built, so it cannot fall behind the code.", "The table", "Domino is ドミノ, the word Japanese borrowed for dominoes.", "About the name", "Open source under the MIT licence."),
          ja: words("すべてのエントリポイントのすべてのエクスポートを、シグネチャとドキュメントコメントつきで載せています。サイトをビルドするときにソースから作るので、コードとずれません。", "テーブル", "「ドミノ」は、英語の domino をそのまま日本語に取り入れた言葉です。", "名前について（英語）", "MITライセンスのオープンソースです。"),
        },
      });
    </script>`,
  }),
);
console.log(`site/ is ready (${api.total} exports in api.html): serve it, or let the Pages workflow publish it.`);
