# Changelog

All notable changes to this project are written here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses
[Semantic Versioning](https://semver.org/).

## [Unreleased]

## [1.2.3] - 2026-12-29

### Changed

- The English and Japanese iframe guides now show how to try a table in the demo and copy its code. 英語と日本語の iframe ガイドに、デモで卓を試してコードをコピーする手順を加えました。

## [1.2.2] - 2026-12-28

### Added

- The demo says what it is and credits its sounds, has an embed page for an iframe, and has a "Put it in your page" panel with the code for a script tag, a module, React, Vue, Angular, Svelte and an iframe. デモに、ページの説明と音のクレジットを加えました。iframe 用の埋め込みページと、「自分のページに入れる」パネルも用意しました。パネルでは、script タグ、モジュール、React、Vue、Angular、Svelte、iframe のコードを選べます。
- Guides for a plain page, bundlers, frameworks, an iframe and TypeScript, whose examples are built and run from the packed package. 通常のページ、バンドラー、フレームワーク、iframe、TypeScript のガイドを加えました。例は、npm で配るのと同じ形にまとめたパッケージを使って、ビルドして実行しています。

### Changed

- The README is now in English and Japanese and fits npm's length limit; the longer detail moved to the guides. The package keywords are filled in. README を英語と日本語の二言語にし、npm の文字数の上限に収まる長さにしました。詳しい説明はガイドに移しました。パッケージのキーワードも整えました。
- Adopt the published family Biome preset, enforce Vitest coverage, and check the packed package in `pnpm check`. Add Playwright screenshots and axe checks to the browser suite and apply pnpm's dependency age and install-script policies.

### Fixed

- Improve text contrast in the table and docs. Give setup controls native groups, name hand tiles from both visible values and make the scrollable scores keyboard-accessible. テーブルとドキュメントの文字のコントラストを改善し、設定項目をグループ化しました。手牌の両端の数字を読み上げ、得点表をキーボードでスクロールできます。
- The demo and the docs site have the family's new header, tabs, buttons and footer, from Kazoku UI 2.1. / デモとドキュメントサイトのヘッダー、タブ、ボタン、フッターを、Kazoku UI 2.1 の新しいものにしました。

## [1.2.1] - 2026-12-06

### Fixed

- French wording from the French review: the pip count reads "Points : n", right at 0 and 1 (it read "0 points" and "1 points").

## [1.2.0] - 2026-12-06

### Added

- The words of a table and the command line in French: `DOMINO_STRINGS.fr`, `trainStatus(game, "fr")` and the rest, `--lang fr` or a French system. Listed beside the English in `docs/strings-fr.md`.
- The README opens with the package's thumbnail, and the demo carries it as its link preview (og:image) and publishes the card, a dark card and an icon on Pages at `thumbnail.png`, `thumbnail-dark.png` and `icon.png`.

## [1.1.4] - 2026-10-31

### Changed

- Biome replaces ESLint as the formatter and linter, with the family's shared settings in `scripts/biome-family.json`; `pnpm lint` checks formatting too, and `pnpm format` applies it. The code is formatted once to 120 columns. Nothing a user of the package sees has changed.
- `pnpm check` also holds every source file to at most 500 lines of code (`scripts/check-size.mjs`; blank lines, comments, tests and data files are not counted). TypeScript targets ES2022 and refuses switch fallthrough and unmarked overrides.

## [1.1.3] - 2026-10-14

Nothing that was exported has changed. The package has an English and Japanese documentation site with a checked example for every export, and a plain-English job in its description and keywords.

### Added

- Add the bilingual documentation site, checked public examples, paired guides, local search and machine-readable pages.

### Changed

- The API link in the header reads "API" in English, so that the header takes the same number of rows in English and in Japanese on a phone, as the demo's test of a language change asks.
- Synchronize documentation tooling for repository layouts, generated type references, Node entry points and repository-specific README links.
- Keep complete resource catalogues on the documentation entry index and the active resource beside core navigation; render valid default imports in HTML and Markdown.
- Group the package family by kind, alphabetize each group, and include the geography packages and REST in Pieces in the shared footer and README.
- Update the shared family description for addresses in all seven supported countries, including France and Germany.

## [1.1.2] - 2026-10-06

Nothing that was exported has changed. The README is the family's one layout, in full.

### Added

- The README has a picture of the demo on a desk and on a phone, in light and dark, taken from the demo by `pnpm screenshots:readme` (the pictures are in `docs/images/` and are not in the package), pictures of the table, the largest table, the options, the code panel and the Japanese words, an Examples section of nine examples that run, examples for React, Vue, Svelte and Angular, and an Accessibility section.
- `pnpm test:readme` type-checks and runs every TypeScript and JavaScript example in the README against the built package, as a job of its own in CI; `src/readme.test.js` holds the README to the family's standard (sections in order, languages on code fences, pictures with alt text and a caption, no marketing words, version pins) in `pnpm check`; `pnpm test:package` fails if a picture or anything under `docs/` is in the packed package.

### Changed

- The credits for the tile sounds are `CREDITS.md` at the top of the package, not `docs/credits.md`, so that they are still in the package when nothing from `docs/` is. The words of the credits are unchanged.
- `pnpm pictures` is `pnpm screenshots:readme`, and takes WebP pictures in light and dark under `docs/images/`; `docs/desktop.jpg` and `docs/phone.jpg` are gone.
- Repository only: the package and everything it exports are unchanged. `CONTRIBUTING.md` is the family's one text with a section of its own for Domino, held to the master in johnmorrisdotca/.github by `src/family.test.js`; `ci.yml` and `pages.yml` are the family's one text (`pnpm check`, the demo, and the package on Linux, macOS and Windows), and any jobs of the package's own after them.
- The demo's page titles read `Domino · pitch`, like the rest of the family's.
- The demo's own stylesheet is `demo/domino.css`, named for the package like the family's.

## [1.1.1] - 2026-10-05

Nothing that was exported has changed.

### Added

- A test holds every `@johnmorrisdotca/domino@N` version pin in the README to this package's major version.

### Changed

- The family's list, in the README and in the demo's footer, names all twenty-four packages, Karakuri and Houseki included.
- The npm description is one sentence of 250 characters or fewer, so npm and its search show it whole; it is also the repository's About text. `homepage` is the demo site and `author` is `"John Morris"`, the same in every package.
- The GitHub Actions workflows use the current versions of the actions (checkout 7, setup-node 7, pnpm/action-setup 6; configure-pages 6, upload-pages-artifact 5 and deploy-pages 5 for Pages), which clears GitHub's Node 20 deprecation warning.

## [1.1.0] - 2026-10-01

### Added

- **A command line**, `domino`: `deal` makes the deal a seed makes, every hand and the hub double; `play` plays a game out by computers, with its scores, every move in words (`--moves`) and the saved game (`--save`); `check` reads a saved game back through the rules and says where it stands; `replay` tells every move of one in words. All take `--json`, and `--lang en|ja`. The whole of it is `runCli`, a pure function, and it is tested as plain data and as a child process on Linux, macOS and Windows.
- **The words of a table in English and Japanese**: `DOMINO_STRINGS`, with `dominoSay` and `dominoLanguage`, and `trainStatus`, `trainNews`, `trainSeatName`, `trainName` and `trainSetLabel`, which say what the rules have already decided: whose turn it is, what was laid, how a round ended. The Japanese has not yet been read by a native reader; every string is listed in `docs/strings-ja.md`.
- **Tile sounds**, optional: `createTileSounds` (`@johnmorrisdotca/domino/tile-sounds`) plays tiles shuffled, drawn and laid, and a knock for a pass, from recordings fetched by the first sound (`@johnmorrisdotca/domino/sounds`). They are poker chips from Kenney's Casino Audio (CC0), the nearest free recording of a hard tile on a table, and `docs/credits.md` says so.
- **A README** with the sections a package of the family has: Use it in your project, Features, Saved games, The command line, Languages, Sounds, Theming (none, on purpose), Limits, Browser and runtime support, The family and Changes; `src/docs.test.js` holds its examples and tables to the code. Issue templates, a security policy and more keywords.
- **The demo** has a *Using it* panel (the code, the command and the saved text of the game on the table, each copyable), a link that names the deal (the set, the players, the rules and the seed are in the address), and a Sound switch.

- **A Help switch in the demo.** Beside the language chooser in the family header, shared by every demo. Off (the default) the page is as it was; on, each option row (the set, the players, the rounds, the doubles and the Mexican Train) says in one plain line what it does, in English or Japanese, and every button in it has the same words as its hover text. Kept on the device.
- **A playable demo on GitHub Pages** (published before this release), in the family's look and in English and Japanese: Mexican Train for one against one to seven computers, with the set, the number of players and every house rule chosen with a press, the family's cloth patches, and an API reference page in the same frame. It is tested in a real browser on a phone and a desk (`pnpm test:demo`), including a whole game played to its end.

### Changed

- **Node 22 or later** is what the package declares (`engines`) and is tested on; Node 20 reached its end of life.
- The demo's table says its words through the package, so a switch of language renames the seats at once; the first computer is "Computer 2", the seat it sits in, as `trainPlayerName` has always named it.
- Changing the table in the demo keeps the seed in use; Deal again takes a new one.

## [1.0.0] - 2026-09-30

### Added

- Double-nine, double-twelve and double-fifteen sets of dominoes, a tile as a
  number.
- Mexican Train for two to eight players: the hub, a train for every player and
  the Mexican Train, open trains, doubles to cover, blocked rounds and the score
  over every round, with house rules as options.
- A computer player, seeded deals that replay exactly, and a saved-game format
  read back through the rules.
- Brought from itsutsu.com, and held by its tests to sixty-four games dealt and
  played out there before the move.
