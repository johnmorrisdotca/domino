<p align="center"><a href="https://johnmorrisdotca.github.io/domino/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/domino/main/docs/images/thumbnail-dark.png"><img src="https://raw.githubusercontent.com/johnmorrisdotca/domino/main/docs/images/thumbnail.png" alt="Domino: the trains of a game of Mexican Train for four, laid out from their hub double twelve, drawn with the package's own tiles." width="1200"></picture></a></p>

<h1 align="center">Domino <sub>ドミノ</sub> — Dominoes and Mexican Train</h1>

<p align="center"><strong>Dominoes and Mexican Train for JavaScript and TypeScript.</strong><br>
Double-nine, double-twelve and double-fifteen sets; the full rules of Mexican Train for two to eight players; a computer player; seeded deals that replay exactly; and a saved game small enough to keep in a column; the words of the table in English, Japanese and French; tile sounds; and a command line. No dependencies.</p>

<p align="center"><strong>JavaScript と TypeScript で使えるドミノとメキシカントレインです。</strong><br>ダブルナイン、ダブルトゥエルブ、ダブルフィフティーンのセットと、2〜8人で遊べるメキシカントレインの全ルールが入っています。コンピューターも参加でき、シードから同じ配りを再現できます。ゲームはデータベースの1列に収まる大きさで保存できます。卓の案内は英語、日本語、フランス語に対応し、牌の音やコマンドラインもあります。依存パッケージはありません。</p>

<p align="center">
  <a href="https://github.com/johnmorrisdotca/domino/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/johnmorrisdotca/domino/actions/workflows/ci.yml/badge.svg"></a>
  <a href="https://www.npmjs.com/package/@johnmorrisdotca/domino"><img alt="npm" src="https://img.shields.io/npm/v/@johnmorrisdotca/domino?color=2f5d4a"></a>
  <a href="./LICENSE"><img alt="MIT licence" src="https://img.shields.io/badge/licence-MIT-2f5d4a"></a>
  <img alt="No dependencies" src="https://img.shields.io/badge/dependencies-0-2f5d4a">
  <img alt="TypeScript" src="https://img.shields.io/badge/types-TypeScript-3178c6">
  <a href="https://johnmorrisdotca.github.io/domino/docs/api/main/index.html"><img alt="11.4 kB minified and gzipped" src="https://img.shields.io/badge/min%2Bgzip-11.4%20kB-2f5d4a"></a>
  <a href="https://www.npmjs.com/package/@johnmorrisdotca/domino#provenance"><img alt="Published with npm provenance" src="https://img.shields.io/badge/npm-provenance-2f5d4a"></a>
</p>

<p align="center"><a href="https://johnmorrisdotca.github.io/domino/"><strong>Play Mexican Train →</strong></a> · <a href="https://johnmorrisdotca.github.io/domino/docs/">Documentation</a> · <a href="https://johnmorrisdotca.github.io/domino/docs/guides/getting-started.html">Getting started</a> · <a href="https://johnmorrisdotca.github.io/domino/api.html">API reference</a></p>

<table align="center">
<tr>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/domino/main/docs/images/hero-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/domino/main/docs/images/hero-desk-light.webp" alt="The demo on a desk, in English, a few turns into a game of Mexican Train for three: the page header with the language chooser, Docs link, five cloth patches and the Help switch, the choices of set, players, rounds, doubles rule and Mexican Train rule, then the green table with a train for each seat and the Mexican Train, the status line Your turn, Cover the double, and your hand of tiles with the ones that may be laid lifted" width="600">
</picture>
<br><em>The demo on a desk: a double-nine table for three, a few turns in.</em>
<br><em>デスクトップでのデモです。3人でダブルナインを使い、数手進んだところです。</em>
</td>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/domino/main/docs/images/hero-phone-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/domino/main/docs/images/hero-phone-light.webp" alt="The demo on a phone, in Japanese: every train down the green table, the status line saying it is your turn to cover the double, and your hand of ten tiles with four lifted and gold-edged" width="190">
</picture>
<br><em>On a phone, in Japanese, in the device's light or dark.</em>
<br><em>スマートフォンでの日本語表示です。端末のライトモードとダークモードに対応します。</em>
</td>
</tr>
</table>

Domino is the rules of dominoes as plain functions over plain data: the set, the tiles and what fits, a table of two to eight laying trains out from a hub double, a computer to fill any empty seat, and a game that is only its seed and its moves, so it replays exactly on any machine and is kept as a line of text. It has no screen of its own, because every site draws its own table; it gives the rules, the words and the sounds. [The demo](https://johnmorrisdotca.github.io/domino/) is a table built on it with nothing to install.

Domino は、ドミノのルールをシンプルなデータと関数にまとめたものです。セット、牌、どの牌がつながるかの判定がそろっています。2〜8人の卓でハブのダブルから道を伸ばし、空いた席にはコンピューターが入れます。ゲームはシードと手の記録だけで表せるため、どの端末でも同じように再生でき、1行のテキストとして保存できます。卓の画面はサイトごとに作るので、Domino 自体に画面はありません。ルール、案内、音を提供します。[デモ](https://johnmorrisdotca.github.io/domino/)は Domino で作った卓で、インストールせずに遊べます。

## In 30 seconds / 30秒で始める

```sh
npm install @johnmorrisdotca/domino
```

```ts
import { computerMove, encodeTrain, legalPlays, playTrain, startTrain } from "@johnmorrisdotca/domino";

// A double-twelve table for four, a computer in every seat but the first, dealt from seed 2026.
let game = startTrain(12, ["You", "", "", ""], 2026, undefined, [false, true, true, true])!;

legalPlays(game);                        // every tile you may lay, and on which train
game = playTrain(game, computerMove(game))!;   // a move: a new game, or null for one the rules refuse
encodeTrain(game);                       // the whole game as a short text, to keep and read back
```

Or from a terminal, with nothing to install:

ターミナルからなら、インストールせずに実行できます。

```sh
npx @johnmorrisdotca/domino play --seed 2026 --players 3 --set 9 --length short
```

## Who it is for / こんな方に

- **Game sites and apps** that want a domino table with the rules already right,
  a computer for any empty seat, and games that can be saved and resumed.
  <br>**ゲームのサイトやアプリを作る方**向けです。正しいルールで遊べる卓を用意し、空席にコンピューターを入れたり、ゲームを保存して再開したりできます。
- **Anyone writing a domino game of their own**, who wants the set, the tiles
  and their ends as plain numbers and pure functions to build on.
  <br>**自分でドミノゲームを作る方**向けです。セット、牌、牌の両端を扱う数値と純粋な関数を土台にできます。
- **People who want to look at a game**: the command line deals a seed, plays
  one out and reads a kept game back, in English, Japanese or French.
  <br>**ゲームの進み方を見たい方**向けです。コマンドラインでは、シードから配り、最後までゲームを進め、保存したゲームを読み込めます。英語、日本語、フランス語に対応しています。

## Features / 機能

- **The full rules of Mexican Train**, for two to eight players on a
  double-nine, double-twelve or double-fifteen set, with the house rules as
  options.
  <br>**メキシカントレインの全ルール**がそろっています。ダブルナイン、ダブルトゥエルブ、ダブルフィフティーンのセットで2〜8人が遊べます。追加ルールも選べます。
- **A computer player** that plans its longest run, plays doubles well and
  answers in a few milliseconds.
  <br>**コンピューター**は、手牌を最も長くつなげる並べ方を考え、ダブルをうまく使い、数ミリ秒で手を返します。
- **Seeded deals that replay exactly.** The same seed and table deal the same
  hands on every machine, and a game is only its table, its seed and its moves.
  <br>**シードから同じ配りを再現できます。** 同じシードと卓なら、どの端末でも同じ手牌が配られます。ゲームは卓の設定、シード、手の記録だけで表せます。
- **Saved games as text**, read back through the rules, so a changed save is
  refused.
  <br>**ゲームはテキストで保存できます。** 読み込むときはルールに沿って再生するため、書き換えられた保存データは受け付けません。
- **The words of a table** in English, Japanese and French: whose turn it is, what was
  laid, how a round ended. See [Languages](#languages--対応言語).
  <br>**卓の案内**は英語、日本語、フランス語で、誰の番か、何が置かれたか、ラウンドがどう終わったかを伝えます。[対応言語](#languages--対応言語)をご覧ください。
- **Tile sounds**, optional: tiles laid, drawn and shuffled, and a knock for a
  pass. See [Sounds](docs/guides/train-saves-and-sounds.md#sounds).
  <br>**牌の音**は必要に応じて鳴らせます。牌を置く音、引く音、混ぜる音と、パスで卓をたたく音があります。[音](docs/guides/ja/train-saves-and-sounds.md#音)をご覧ください。
- **A command line**: deal a seed, play a game out, read a kept game back. See
  [The command line](docs/guides/command-line-and-frameworks.md#the-command-line).
  <br>**コマンドライン**では、シードから牌を配り、ゲームを最後まで進め、保存したゲームを読み込めます。[コマンドライン](docs/guides/ja/command-line-and-frameworks.md#コマンドライン)をご覧ください。
- **No dependencies, and no drawing.** Plain functions over plain data.
  <br>**依存パッケージはなく、描画も行いません。** シンプルなデータと関数で使えます。


### What's in it / できること

Each picture is the real demo, a table drawn from the package's functions and taken from [the demo](https://johnmorrisdotca.github.io/domino/) with `pnpm screenshots:readme`, in light and dark.

画像はすべて、このパッケージの関数で卓を描いた[デモ](https://johnmorrisdotca.github.io/domino/)を `pnpm screenshots:readme` で撮ったものです。ライトモードとダークモードの画像があります。

<table>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/domino/main/docs/images/table-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/domino/main/docs/images/table-desk-light.webp" alt="A double-twelve table for four on a desk, in the middle of the first round: a row for Your train and each computer's train and the Mexican Train, each with its tiles laid in a line from the hub double 12-12 and the number it needs next, the line Computer 4 laid 10-9 on Computer 4's train, and your hand of fifteen tiles with two lifted" width="400">
</picture>
<br><em><strong>The table.</strong> A train for every seat, the Mexican Train that anybody may add to, and the tiles in your hand that may be laid, lifted.</em>
<br><em><strong>卓。</strong> 各席の道と、誰でも牌を置けるメキシカントレインがあります。手牌のうち、置ける牌は浮き上がります。</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/domino/main/docs/images/big-table-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/domino/main/docs/images/big-table-desk-light.webp" alt="A double-fifteen table for eight at the start of the first round: nine rows, one for each of the eight seats and the Mexican Train, each holding only the hub double 15-15, and your hand of fifteen tiles in a row with the two that may be laid lifted" width="400">
</picture>
<br><em><strong>The largest table.</strong> A double-fifteen set (136 tiles) for eight players, a hand of fifteen each.</em>
<br><em><strong>最大の卓。</strong> ダブルフィフティーンのセット（136枚）で8人が遊びます。手牌は1人15枚です。</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/domino/main/docs/images/set-up-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/domino/main/docs/images/set-up-desk-light.webp" alt="The demo's choices on a desk: the set (double-nine, double-twelve with double-twelve chosen, double-fifteen), the number of players (2, 3, 4 chosen, 6, 8), the rounds (Short chosen, Every double), the doubles rule (Cover one chosen, Chain), when the Mexican Train may start (Anyone, any time chosen, After your own), the Sound switch and the Deal again button" width="400">
</picture>
<br><em><strong>The options.</strong> The three sets, two to eight players, and the three house rules, all set when the game starts.</em>
<br><em><strong>設定。</strong> ゲームを始めるときに、3種類のセットから1つを選び、2〜8人の人数と3つの追加ルールを設定します。</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/domino/main/docs/images/using-it-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/domino/main/docs/images/using-it-desk-light.webp" alt="The demo's Using it panel on a desk: the code that makes the game on the table (startTrain, legalPlays, playTrain with computerMove), the same deal on the command line as an npx line, and the game so far as the text encodeTrain writes, each with a copy button" width="400">
</picture>
<br><em><strong>The code behind the table.</strong> The panel shows the lines that make the game on the screen, the same deal on the command line, and the game kept as text.</em>
<br><em><strong>卓を動かすコード。</strong> パネルには、画面のゲームを作るコード、同じ配りを再現するコマンドライン、保存したゲームのテキストが表示されます。</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/domino/main/docs/images/japanese-phone-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/domino/main/docs/images/japanese-phone-light.webp" alt="The table on a phone in Japanese at the first turn of a double-nine game for three: the status line あなたの番です。牌をタップして置きます。, the round and hub, four trains each holding only the 9-9 double, and a hand of ten tiles with two lifted" width="240">
</picture>
<br><em><strong>In Japanese.</strong> The words of the table come from the package, in English or Japanese.</em>
<br><em><strong>日本語表示。</strong> 卓の英語や日本語の案内は、このパッケージが用意しています。</em>
</td>
<td></td>
</tr>
</table>

## Use it in your project / プロジェクトで使う

Domino has no screen of its own: it is plain functions over plain data, so
every framework uses it the same way. Keep the game in your state, show it
however you like, and pass each move through `playTrain`. The table in the
[demo](https://johnmorrisdotca.github.io/domino/) is
[`demo/page.js`](./demo/page.js), a page of plain DOM that does exactly that,
and the demo's *Using it* panel shows the code for the game on the table.

Domino 自体には画面がありません。シンプルなデータと関数でできているので、どのフレームワークでも同じように使えます。ゲームを状態として持ち、好きな形で表示して、一手ずつ `playTrain` に渡します。[デモ](https://johnmorrisdotca.github.io/domino/)の卓を実装する [`demo/page.js`](./demo/page.js) も、標準の DOM だけでこの仕組みを使っています。デモの「使い方」パネルには、卓のゲームを動かすコードが載っています。

### Install / インストール

```sh
npm install @johnmorrisdotca/domino
# or: pnpm add @johnmorrisdotca/domino
# or: yarn add @johnmorrisdotca/domino
```

It is ES modules only, with its types included, and needs Node 22 or later outside a browser. A page with no bundler can import it from a CDN (`@1` is the major version): see the first example under [Examples](#examples--使用例).

ES モジュール専用で、型定義も同梱しています。ブラウザー以外では Node 22 以降が必要です。バンドラーを使わないページでは CDN から読み込めます（`@1` はメジャーバージョンです）。[使用例](#examples--使用例)の最初の例をご覧ください。

### Install under another name / 別の名前でインストールする

With an npm alias, your imports can use a plain English name:

npm の別名を使えば、分かりやすい英語の名前でインポートできます。

```sh
npm install dominoes@npm:@johnmorrisdotca/domino
```

### 1. The API alone / 1. API だけを使う

```ts
import { computerMove, decodeTrain, encodeTrain, legalPlays, mexicanOf, playTrain, startTrain, trainStatus } from "@johnmorrisdotca/domino";

let game = startTrain(9, ["Ann", "Ben", ""], 7, { length: "short", doubles: "chain", mexican: "ownFirst" }, [false, false, true])!;

legalPlays(game);                         // [{ tile, train }, …]: every lay now, a tile being a number
playTrain(game, { kind: "draw" });        // null: the rules refuse a draw while a tile fits
trainStatus(game, "en", 0);               // "Your turn. Tap a tile to lay it." (seat 0 is you)

const kept = encodeTrain(game);           // text: the table, the seed and the moves
decodeTrain(kept);                        // the same game, played again through the rules, or null
mexicanOf(game);                          // 3: the Mexican Train is numbered after the seats
```

### 2. A plain page / 2. シンプルなページ

```html
<script type="module">
  import { startTrain, tileWords } from "./node_modules/@johnmorrisdotca/domino/dist/index.js";

  const game = startTrain(12, ["You", "", ""], 2026, undefined, [false, true, true]);
  document.body.textContent = game.hands[0].map(tileWords).join("  ");
</script>
```

No bundler is needed: `dist/index.js` is an ES module that imports nothing
outside the package, so a `<script type="module">` reads it as it is, from
wherever you serve it.

バンドラーは不要です。`dist/index.js` はパッケージの外から何も読み込まない ES モジュールです。どこに置いて配信しても、`<script type="module">` からそのまま読み込めます。

### 3. On a server / 3. サーバーで使う

A game is its table, its seed and its moves, so a server keeps one short text
per game and plays it again through the rules whenever it needs the state.
`decodeTrain` trusts nothing it reads: a changed or invented save comes back
`null`, so a client can send moves and the server can check every one.

ゲームは卓の設定、シード、手の記録で表せます。サーバーにはゲームごとに短いテキストを1つ保存し、状態が必要なときにルールに沿って再生します。`decodeTrain` は読み込んだ内容をそのまま信頼せず、書き換えられた記録や作り上げられた記録には `null` を返します。クライアントが手を送れば、サーバーはその一手ずつを検証できます。

## Examples / 使用例

Each example is a whole recipe: copy it and it works. They are run in CI against the built package (`pnpm test:readme`), so none of them is a guess, and the output shown is what they print.

どの例も必要なコードがそろっていて、コピーすれば動きます。CI でビルド済みのパッケージを使って実行しているので（`pnpm test:readme`）、動作は確認済みで、載せている出力も実際に表示されるものです。

### A table in a page, with no bundler / バンドラーなしでページに卓を作る

Save this as a file, serve it, and open it: a double-nine table for three with two computers, your hand as buttons, and the computers answering after each of your moves. The module comes from a CDN, and `@1` is the major version.

このコードをファイルに保存して配信し、ブラウザーで開いてください。ダブルナインの3人卓にコンピューターが2人入り、手牌はボタンで表示されます。あなたが手を進めるたびにコンピューターが応じます。モジュールは CDN から読み込みます。`@1` はメジャーバージョンです。

```html
<!doctype html>
<meta charset="utf-8">
<title>Mexican Train</title>
<p id="status" role="status"></p>
<div id="hand"></div>
<script type="module">
  import { computerMove, legalPlays, playTrain, startTrain, tileWords, trainStatus } from "https://cdn.jsdelivr.net/npm/@johnmorrisdotca/domino@1/dist/index.js";

  let game = startTrain(9, ["You", "", ""], 2026, undefined, [false, true, true]);

  function show() {
    document.getElementById("status").textContent = trainStatus(game, "en", 0);
    document.getElementById("hand").replaceChildren(...legalPlays(game).filter(() => game.toPlay === 0).map(({ tile, train }) => {
      const button = document.createElement("button");
      button.textContent = `${tileWords(tile)} on train ${train}`;
      button.onclick = () => { game = playTrain(game, { kind: "play", tile, train }) ?? game; answer(); };
      return button;
    }));
  }
  function answer() {
    while (game.phase === "playing" && game.toPlay !== 0) game = playTrain(game, computerMove(game)) ?? game;
    show();
  }
  answer();
</script>
```

### Deal a seed and read the hands / シードから配って手牌を読む

The same seed and table deal the same hands on every machine, so a seed is a deal you can name. `endsOf` gives a tile's two ends, and `tileWords` says one.

同じシードと卓なら、どの端末でも同じ手牌が配られるので、シードで配りを指定できます。`endsOf` は牌の両端の点を返し、`tileWords` は牌を読み上げられる形にします。

```ts
import { startTrain, tileWords } from "@johnmorrisdotca/domino";

const game = startTrain(12, ["You", "", "", ""], 2026, undefined, [false, true, true, true])!;
console.log(game.hands[0].map(tileWords).join("  "));   // your fifteen tiles
console.log(game.engine, game.hands.map((hand) => hand.length), game.boneyard.length);
```

```text
4–2  2–0  6–2  8–1  7–6  6–4  8–3  6–6  3–3  9–9  8–2  12–9  11–0  4–0  9–5
12 [ 15, 15, 15, 15 ] 30
```

### Let the computers play a whole game / コンピューターだけで最後まで遊ぶ

`computerMove` is a move for whoever is to play, in any phase, so a game with only computers at the table is a loop. This is the game the command line plays for the same seed: 277 moves, and Computer 3 wins with 57 pips.

`computerMove` はゲームのどの段階でも、次に手を進める席の一手を返します。卓の全員がコンピューターなら、ループでゲームを進められます。コマンドラインで同じシードを指定したときと同じゲームになり、277手でコンピューター3が57点で勝ちます。

```ts
import { computerMove, playTrain, startTrain, trainTotals } from "@johnmorrisdotca/domino";

let game = startTrain(9, ["", "", ""], 2026, { length: "short", doubles: "one", mexican: "any" }, [true, true, true])!;
let moves = 0;
while (game.phase !== "finished") {
  game = playTrain(game, computerMove(game))!;
  moves += 1;
}
console.log(moves, "moves in", game.rounds, "rounds");
console.log("pips by seat:", trainTotals(game), "winner: seat", game.winners[0]);
```

```text
277 moves in 5 rounds
pips by seat: [ 88, 117, 57 ] winner: seat 2
```

### House rules / 追加ルール

Three options change the game, and all three are set when the game starts: how many rounds (`length`), what a double does (`doubles`) and when the Mexican Train may be started (`mexican`). A table the rules do not allow is `null`.

ゲームを始めるときに、ラウンド数（`length`）、ダブルの扱い（`doubles`）、メキシカントレインを始められる条件（`mexican`）の3つを設定します。ルールで認められない卓の設定には `null` が返ります。

```ts
import { startTrain, TRAIN_DEFAULT_OPTIONS } from "@johnmorrisdotca/domino";

console.log(TRAIN_DEFAULT_OPTIONS);
const house = startTrain(15, ["Ann", "Ben", "Cho"], 99, { length: "short", doubles: "chain", mexican: "ownFirst" });
console.log(house?.options, house?.rounds, house?.hands[0].length);   // double-fifteen: 16 rounds, or 8 when short
console.log(startTrain(12, ["Only one at the table"]));              // a table needs two to eight
```

```text
{ length: 'full', doubles: 'one', mexican: 'any' }
{ length: 'short', doubles: 'chain', mexican: 'ownFirst' } 8 12
null
```

## API / API リファレンス

The [documentation](https://johnmorrisdotca.github.io/domino/docs/) provides paired guides, local search and checked examples. The [API index](https://johnmorrisdotca.github.io/domino/api.html) keeps the export anchors.

[ドキュメント](https://johnmorrisdotca.github.io/domino/docs/)には、対訳ガイド、ローカル検索、動作確認済みの使用例があります。[API の索引](https://johnmorrisdotca.github.io/domino/api.html)は、各エクスポートへのアンカーを維持しています。

The [API reference](https://johnmorrisdotca.github.io/domino/api.html) (also kept in the repository as [`docs/api.md`](https://github.com/johnmorrisdotca/domino/blob/main/docs/api.md)) lists every export of every entry point with its signature and its doc comment. It is made from the source by `pnpm docs:api`, and a test fails when it falls behind the code.

[API リファレンス](https://johnmorrisdotca.github.io/domino/api.html)には、各エントリーポイントのすべてのエクスポートが、シグネチャとドキュメントコメント付きで載っています。リポジトリにも [`docs/api.md`](https://github.com/johnmorrisdotca/domino/blob/main/docs/api.md) として置いてあります。`pnpm docs:api` でソースから作成し、コードとずれるとテストが失敗します。

| Export / エクスポート | What it does / 役割 |
| --- | --- |
| `startTrain(set, players, seed?, options?, computers?)` | A new game, or null for a table the rules do not allow<br>新しいゲーム。ルールで認められない卓の設定には `null` |
| `playTrain(game, move)` | The game after a move, or null for a move the rules refuse<br>一手進めたゲーム。ルールで認められない手には `null` |
| `trainMoves`, `legalPlays`, `mayLay`, `openEnd`, `mexicanOf` | What may be played, and where<br>どの牌をどの道に置けるか |
| `computerMove(game)`, `longestRun(hand, end)` | The computer's move, and the run it plans<br>コンピューターの手と、つなげる予定の牌の並び |
| `encodeTrain`, `decodeTrain`, `replayTrain`, `movesOf`, `moveCount` | Saving a game, reading it back, and replaying its moves<br>ゲームの保存、読み込み、手の再生 |
| `trainTotals`, `handPips`, `trainAgain`, `trainPlayerName`, `peopleAt`, `cleanTrainName` | Scores, a fresh deal at the same table, and the seats<br>得点、同じ卓での配り直し、席の情報 |
| `tileOf`, `endsOf`, `isDouble`, `pipsOf`, `fits`, `laidAgainst`, `laidEnds`, `tileOfLaid`, `everyTile`, `tileWords` | Tiles as numbers: making, reading and laying them<br>数値で表す牌の作成、読み取り、配置 |
| `TRAIN_SETS`, `TRAIN_SET_NAMES`, `trainSetName`, `handSizeFor`, `roundsFor`, `TRAIN_DEFAULT_OPTIONS`, `TRAIN_LENGTHS`, `TRAIN_DOUBLES`, `TRAIN_MEXICAN`, `TRAIN_PHASES`, `TRAIN_PIP_BASE`, `TRAIN_NAME_MOST` | The vocabulary and the limits<br>用語と制限 |
| `seededRandom(seed)`, `shuffled(items, random)` | The seeded stream every deal is made from<br>すべての配りのもとになる、シード付きの乱数列 |
| `DOMINO_STRINGS`, `dominoSay`, `dominoLanguage` | The words of a table, English, Japanese and French<br>英語、日本語、フランス語での卓の案内 |
| `trainStatus`, `trainNews`, `trainSeatName`, `trainName`, `trainSetLabel` | What is going on, what just happened, and who is who, in words<br>いまの状況、直前の手、各席が誰かを伝える案内 |
| `runCli`, `cliLanguage`, `CLI_MOVES_MOST` | The command line as a pure function<br>純粋な関数として使えるコマンドライン |
| `createTileSounds`, `TILE_SOUND_KINDS`, `soundTimes`, `MOST_SOUNDS_AT_ONCE` (`/tile-sounds`) | The tile sounds<br>牌の音 |
| `TILE_SOUND_DATA` (`/sounds`) | The recordings, as base64 AAC<br>base64 で表した AAC の録音 |
| `TrainGame`, `TrainMove`, `TrainOptions`, `Domino`, `Language`, … | The types<br>型 |
| `VERSION` | This package's version<br>このパッケージのバージョン |


## Theming / テーマ設定

None, on purpose: Domino draws nothing, so there is nothing of its own to
theme, and a table built on it looks however your page looks. The demo is the
worked example: its dominoes and table are drawn by [`demo/page.js`](./demo/page.js)
and [`demo/domino.css`](./demo/domino.css), over the family's shared stylesheet.

テーマ設定はあえて用意していません。Domino は描画を行わず、卓の見た目はページ側で決まります。デモがその実例です。共通のスタイルシートを土台にして、[`demo/page.js`](./demo/page.js) と [`demo/domino.css`](./demo/domino.css) でドミノ牌と卓を描いています。

## Limits / 上限と範囲

| Limit / 項目 | Value / 値 | Constant / 定数 |
| --- | --- | --- |
| Players at a table<br>卓の人数 | 2 to 8 | |
| Sets<br>セット | double-nine (55 tiles), double-twelve (91), double-fifteen (136)<br>ダブルナイン（55枚）、ダブルトゥエルブ（91枚）、ダブルフィフティーン（136枚） | `TRAIN_SETS` |
| Tiles in a hand<br>手牌の枚数 | 6 to 15, by the set and the players<br>セットと人数に応じて6〜15枚 | `handSizeFor` |
| Rounds<br>ラウンド数 | one for every double (10, 13 or 16), or about half of them (5, 7 or 8)<br>各ダブルにつき1ラウンド（10、13、16のいずれか）、またはその約半分（5、7、8のいずれか） | `roundsFor` |
| A seat's name<br>席名 | 20 characters<br>20文字 | `TRAIN_NAME_MOST` |
| A seed<br>シード | a whole number, read modulo 4,294,967,296; the command line takes 0 to 4,294,967,295<br>整数を4,294,967,296で割った余りを使います。コマンドラインで指定できるのは0〜4,294,967,295です。 | |
| A tile<br>牌 | `low * 16 + high`, each end 0 to 15<br>`low * 16 + high` で表し、両端はそれぞれ0〜15です。 | `TRAIN_PIP_BASE` |
| Moves a played game may take on the command line<br>コマンドラインで最後まで進めるゲームの最大手数 | 100,000 | `CLI_MOVES_MOST` |

## Accessibility / アクセシビリティ

Domino draws nothing, so what it can do for a table's accessibility is give a page the words and keep its own behaviour out of the way. What a table built on it does is the page's to say, and the demo's table is the worked example.

Domino は描画を行いません。卓のアクセシビリティのためにできるのは、ページに案内の文を渡し、ページ側の操作を妨げないことです。卓の動作をどう伝えるかはページ側で決めます。デモの卓がその実例です。

- **Sentences for a screen reader.** `trainStatus` (whose turn it is, and what is wanted of you), `trainNews` (what was just laid, drawn or passed) and `trainSeatName` (who is who) are plain sentences in English, Japanese or French, made for an `aria-live` region: the demo puts the status in a `role="status"` element, so a move is spoken without moving focus.
  <br>**スクリーンリーダー向けの文。** `trainStatus` は誰の番で何をすればよいか、`trainNews` はどの牌が置かれたか、引かれたか、パスがあったか、`trainSeatName` は各席が誰かを伝えます。英語、日本語、フランス語の分かりやすい文で、`aria-live` 領域で使えるようにしています。デモでは状況を伝える文を `role="status"` の要素に入れているので、フォーカスを移さずに手が読み上げられます。
- **A tile can be said.** `tileWords` gives a tile as words that read aloud (`12–9`), and the demo labels every tile in the hand with it, as a real `button` that is disabled when it cannot be laid.
  <br>**牌を読み上げられます。** `tileWords` は牌を読み上げられる形（`12–9`）で返します。デモでは手牌を1枚ずつ実際の `button` で表示し、その表記をラベルにしています。置けない牌のボタンは無効になります。
- **The keyboard.** In the demo every tile and every action is a native button, so Tab, Enter and Space play a whole game; a tile that may go on more than one train asks which, with a button for each train. Nothing in the package needs a pointer.
  <br>**キーボード操作。** デモではすべての牌と操作に標準のボタンを使うので、Tab、Enter、Space だけで最後まで遊べます。置ける道が複数ある牌を選ぶと、道ごとにボタンが表示され、どの道に置くか選べます。パッケージの機能にポインター操作は必要ありません。
- **No colour carries a meaning alone.** The package returns data and words, never colours. In the demo a train's marker is also said in words (open or closed), and the tile that may be laid is also the only one that is not disabled.
  <br>**色だけで情報を伝えません。** パッケージが返すのはデータと案内の文で、色は返しません。デモでは道の印を「開放」「閉鎖」の言葉でも示し、置ける牌のボタンだけを有効にします。
- **Touch targets.** The demo's tiles in your hand are 76 by 46 pixels and its buttons at least 44 pixels high, and its table fits a phone at 390 pixels.
  <br>**タップできる範囲。** デモの手牌は1枚が幅76ピクセル、高さ46ピクセルで、ボタンの高さは44ピクセル以上です。卓は幅390ピクセルのスマートフォン画面に収まります。
- **Sound is optional.** The tile sounds are silent until a page asks, never the only sign of a move (every move is also a sentence in `trainNews`), and a muted table never downloads them.
  <br>**音は任意です。** ページが再生を求めるまで牌の音は鳴りません。すべての手を `trainNews` が文でも伝えるため、手の案内が音だけになることはありません。ミュート中の卓では音をダウンロードしません。
- **Reduced motion.** The package animates nothing. The demo's one transition, a tile lifting when it may be laid, is off under `prefers-reduced-motion`.
  <br>**動きを減らす設定。** パッケージ自体はアニメーションを行いません。デモで動くのは置ける牌が浮き上がるときだけで、`prefers-reduced-motion` が有効なときは、その動きも止まります。
- **Not yet.** The package has no way to say a whole train as one sentence, so a screen-reader user hears a train as its tiles, one by one. The Japanese words have not been read by a native reader (see [Languages](#languages--対応言語)). The colour pairs of the demo have not been measured against WCAG contrast ratios.
  <br>**未対応・未確認の項目。** 道全体を一文で伝える機能はまだないため、スクリーンリーダーでは道の牌を1枚ずつ読み上げます。日本語の案内は、まだ日本語を母語とする人の確認を受けていません（[対応言語](#languages--対応言語)を参照）。デモで組み合わせている色のコントラスト比は、まだ測定して WCAG の基準と照らし合わせていません。

## Browser and runtime support / 対応ブラウザーと実行環境

The rules, the computer player, the words and the command line run anywhere
JavaScript does: every current browser, Node, Deno and Bun. It needs ES2020. The
package declares Node 22 and later (`engines`), and CI runs it on Node 22 and 24
and, for the packed package and the command line, on Linux, macOS and Windows.
The sounds need the Web Audio API, which every current browser has; elsewhere
they are silent and nothing throws. The demo is tested in Chromium and in
WebKit, Safari's engine, at phone size with touch.

ルール、コンピューター、卓の案内、コマンドラインは、JavaScript が動く環境で使えます。現在のすべてのブラウザーと、Node、Deno、Bun に対応しています。ES2020 が必要です。パッケージは Node 22 以降を指定しており（`engines`）、CI では Node 22 と 24 で動かし、配布用のパッケージとコマンドラインは Linux、macOS、Windows で検証します。音には、現在のすべてのブラウザーが備える Web Audio API が必要です。使えない環境では無音になり、例外は出ません。デモは Chromium と Safari のエンジンである WebKit で、スマートフォンの画面サイズとタッチ操作を使って検証しています。

## Languages / 対応言語

The words of a table are English, Japanese and French: `DOMINO_STRINGS.en`,
`DOMINO_STRINGS.ja` and `DOMINO_STRINGS.fr`, one table, so they are kept side by
side. Five functions say what the rules have already decided, in any of them:

卓の案内は英語、日本語、フランス語に対応します。`DOMINO_STRINGS.en`、`DOMINO_STRINGS.ja`、`DOMINO_STRINGS.fr` は、1つの表に並べて管理しています。5つの関数が、ルールで決まった内容をいずれかの言語で伝えます。

```ts no-check
import { trainNews, trainSeatName, trainStatus } from "@johnmorrisdotca/domino";

trainStatus(game, "ja", 0);        // "あなたの番です。牌をタップして置きます。"
trainNews(game, "en", 0);          // "You laid 12–9 on Your train."  (after the first move)
trainSeatName(game, 1, "en", 0);   // "Computer 2"
```

`dominoSay` fills in the braces (`{who}`, `{tile}`) of any string, and
`dominoLanguage` reads a tag such as `ja_JP.UTF-8` or `fr-CA`. **Japanese: included; not yet
reviewed by a native reader. Corrections welcome.** Every Japanese string is
listed beside its English in [docs/strings-ja.md](./docs/strings-ja.md), and there
is an [issue template](https://github.com/johnmorrisdotca/domino/issues/new?template=fix-a-translation.md)
for fixing one. The French, in Canadian French where the wording differs, is
listed the same way in [docs/strings-fr.md](./docs/strings-fr.md). Any other
language is a table of your own with the same names.

`dominoSay` は各文の波括弧（`{who}`、`{tile}` など）に値を入れます。`dominoLanguage` は `ja_JP.UTF-8` や `fr-CA` などのタグを読み取ります。**日本語に対応しています。日本語を母語とする人の確認はまだです。訳の修正を歓迎します。** すべての日本語の文は [docs/strings-ja.md](./docs/strings-ja.md) に英語と並べて載せています。修正には[報告用テンプレート](https://github.com/johnmorrisdotca/domino/issues/new?template=fix-a-translation.md)があります。フランス語も [docs/strings-fr.md](./docs/strings-fr.md) に同じ形で載せています。表現が異なる場合はカナダのフランス語を使っています。ほかの言語には、同じ名前を使った表を自分で用意します。

## Roadmap / 今後の予定

- More domino games: Block, Draw, All Fives and Chicken Foot
  <br>ドミノのゲームを追加します。Block、Draw、All Fives、Chicken Foot が対象です。
- A React hook, for a table kept in component state
  <br>卓をコンポーネントの状態に持たせる React フック

Left out on purpose: anything played for stakes, and play over a network, which
needs a server. A game here is plain data, so your own server can carry it.

賭けを伴う遊びと、サーバーが必要なネットワーク対戦は、あえて含めていません。ゲームはシンプルなデータなので、自分のサーバーでやり取りできます。

## Architecture / 構成

The pure rules, immutable state, linked history and saved-game replay are explained in the [architecture guide](docs/guides/architecture.md), which retains the file-by-file source tree.

[構成ガイド](docs/guides/architecture.md)では、純粋な関数で書いたルール、変更しない状態、手を順につないだ履歴、保存したゲームの再生について説明しています。ファイルごとのソース構成も載せています。

<a name="the-name"></a>

## The name / 名前の由来

*Domino* is ドミノ (domino), the word Japanese uses for dominoes, borrowed from
the European game as English borrowed it.

*Domino* は、日本語でこの遊びを指す「ドミノ」です。英語と同じく、ヨーロッパの遊びの名前を借りた言葉です。

## Where it comes from, and where it is used / 開発の経緯と利用先

Domino was written for [itsutsu.com](https://itsutsu.com), a site of games
played with friends and family, where Mexican Train is played at one device or
several. Every deal and every computer game there before the move is held by
this package's tests, so a game kept on the site replays exactly.

Domino は、友人や家族と遊べる [itsutsu.com](https://itsutsu.com) のために作りました。このサイトでは、メキシカントレインを1台でも複数台の端末でも遊べます。パッケージに移る前の配りとコンピューターのゲームはすべてテストに残しているので、このサイトで保存したゲームを同じように再生できます。

Using it somewhere? [Tell us](https://github.com/johnmorrisdotca/domino/issues/new?template=add-my-project.md).

どこかで使っていますか？ [お知らせください](https://github.com/johnmorrisdotca/domino/issues/new?template=add-my-project.md)。

### The family / 関連パッケージ

<!-- family:start (made by kazoku-family-readme from @johnmorrisdotca/kazoku-ui/family-template; change that, not this) -->
Domino is one of a family of small packages, all made for the same site. [See them all](https://johnmorrisdotca.github.io/).
Each is at [github.com/johnmorrisdotca](https://github.com/johnmorrisdotca) or [github.com/spxis](https://github.com/spxis). Each is MIT unless it says otherwise.

Domino は、同じサイトのために作られた小さなパッケージのファミリーの一つです。すべてのパッケージは[一覧ページ](https://johnmorrisdotca.github.io/)で見られます。どのパッケージも上の2つのアカウントのどちらかにあります。特に書かれていなければ、ライセンスは MIT です。

**Games / ゲーム**

- [Domino](https://github.com/johnmorrisdotca/domino) (ドミノ), [demo](https://johnmorrisdotca.github.io/domino/): dominoes and Mexican Train.
  ドミノとメキシカントレイン。
- [Gunjin](https://github.com/johnmorrisdotca/gunjin) (軍人), [demo](https://johnmorrisdotca.github.io/gunjin/): hidden-rank strategy games.
  駒の階級を隠して遊ぶ戦略ゲーム。
- [Hitotsu](https://github.com/johnmorrisdotca/hitotsu) (一つ), [demo](https://johnmorrisdotca.github.io/hitotsu/): a coloured-card shedding game.
  色つきのカードを出し切るゲーム。
- [Houseki](https://github.com/johnmorrisdotca/houseki) (宝石), [demo](https://johnmorrisdotca.github.io/houseki/): gem matching puzzles.
  宝石をそろえるパズル。
- [Jarajara](https://github.com/johnmorrisdotca/jarajara) (ジャラジャラ), [demo](https://johnmorrisdotca.github.io/jarajara/): mahjong tiles as SVG.
  SVG の麻雀牌。
- [Jirai](https://github.com/johnmorrisdotca/jirai) (地雷), [demo](https://johnmorrisdotca.github.io/jirai/): minesweeper with no guessing.
  当てずっぽうに頼らず解けるマインスイーパー。
- [Karakuri](https://github.com/johnmorrisdotca/karakuri) (からくり), [demo](https://johnmorrisdotca.github.io/karakuri/): eight hyper-casual puzzles.
  手軽に遊べる8種類のパズル。
- [Kazu](https://github.com/johnmorrisdotca/kazu) (数), [demo](https://johnmorrisdotca.github.io/kazu/): Sudoku and other number puzzles.
  ナンプレなどの数字パズル。
- [Korokoro](https://github.com/johnmorrisdotca/korokoro) (コロコロ), [demo](https://johnmorrisdotca.github.io/korokoro/): dice and their odds.
  ダイスと出目の確率。
- [Kumimoji](https://github.com/johnmorrisdotca/kumimoji) (組み文字), [demo](https://johnmorrisdotca.github.io/kumimoji/): a fast crossword tile game.
  文字タイルをクロスワードのように並べて速さを競うゲーム。
- [Kyuubu](https://github.com/johnmorrisdotca/kyuubu) (キューブ), [demo](https://johnmorrisdotca.github.io/kyuubu/): a cube puzzle, 2×2 to 7×7.
  回して遊ぶキューブパズル（2×2〜7×7）。
- [Meikyuu](https://github.com/johnmorrisdotca/meikyuu) (迷宮), [demo](https://johnmorrisdotca.github.io/meikyuu/): mazes on grids of many shapes.
  さまざまな形のマスで作る迷路。
- [Narabe](https://github.com/johnmorrisdotca/narabe) (並べ), [demo](https://johnmorrisdotca.github.io/narabe/): abstract board games on one engine.
  一つのエンジンで動くアブストラクトゲーム。
- [Sugoroku](https://github.com/johnmorrisdotca/sugoroku) (双六), [demo](https://johnmorrisdotca.github.io/sugoroku/): backgammon and its variants.
  バックギャモンとその派生ルール。
- [Suido](https://github.com/johnmorrisdotca/suido) (水道), [demo](https://johnmorrisdotca.github.io/suido/): a pipe puzzle.
  パイプをつなぐパズル。
- [Tenka](https://github.com/johnmorrisdotca/tenka) (天下), [demo](https://johnmorrisdotca.github.io/tenka/): a conquest game on a real map.
  実際の地図で遊ぶ征服ゲーム。
- [Tobiishi](https://github.com/johnmorrisdotca/tobiishi) (飛び石), [demo](https://johnmorrisdotca.github.io/tobiishi/): peg solitaire.
  ペグ・ソリティア。
- [Toranpu](https://github.com/johnmorrisdotca/toranpu) (トランプ), [demo](https://johnmorrisdotca.github.io/toranpu/): playing cards and solitaire.
  トランプとソリティア。
- [Tsunagi](https://github.com/johnmorrisdotca/tsunagi) (繋ぎ), [demo](https://johnmorrisdotca.github.io/tsunagi/): a connect-the-pairs puzzle.
  線をつなぐ論理パズル。

**Drawings / 図とイラスト**

- [Chizu](https://github.com/johnmorrisdotca/chizu) (地図), [demo](https://johnmorrisdotca.github.io/chizu/): maps of the world and its regions.
  世界と各地域の地図。
- [Dougu Sports](https://github.com/johnmorrisdotca/dougu-sports) (道具), [demo](https://johnmorrisdotca.github.io/dougu-sports/): sports emblems and gear as SVG.
  SVG のスポーツのエンブレムと用具。
- [Fuda Cards](https://github.com/johnmorrisdotca/fuda-cards) (札), [demo](https://johnmorrisdotca.github.io/fuda-cards/): frames for collectible cards.
  コレクション用のカード枠。
- [Hako Devices](https://github.com/johnmorrisdotca/hako-devices) (箱), [demo](https://johnmorrisdotca.github.io/hako-devices/): computer, phone and console drawings.
  コンピューター、携帯電話、ゲーム機の図。
- [Hata](https://github.com/johnmorrisdotca/hata) (旗), [demo](https://johnmorrisdotca.github.io/hata/): flags as SVG.
  SVG の旗。
- [Kamon Crests](https://github.com/johnmorrisdotca/kamon-crests) (家紋), [demo](https://johnmorrisdotca.github.io/kamon-crests/): Japanese family crests as SVG.
  日本の家紋を SVG で。
- [Koyomi Calendars](https://github.com/johnmorrisdotca/koyomi-calendars) (暦), [demo](https://johnmorrisdotca.github.io/koyomi-calendars/): calendar icons and calendars as SVG.
  SVG のカレンダーアイコンと月間カレンダー。
- [Kyogijo Stadiums](https://github.com/johnmorrisdotca/kyogijo-stadiums) (競技場), [demo](https://johnmorrisdotca.github.io/kyogijo-stadiums/): sports venues drawn to scale.
  縮尺どおりに描いた競技場。
- [Senshu Jerseys](https://github.com/johnmorrisdotca/senshu-jerseys) (選手), [demo](https://johnmorrisdotca.github.io/senshu-jerseys/): sports jerseys and kits as SVG.
  SVG のスポーツ用ジャージとユニフォーム。
- [Taisen Brackets](https://github.com/johnmorrisdotca/taisen-brackets) (対戦), [demo](https://johnmorrisdotca.github.io/taisen-brackets/): tournament brackets as SVG.
  SVG のトーナメント表。

**Look-ups / 辞典・データ**

- [Bushu](https://github.com/johnmorrisdotca/bushu) (部首), [demo](https://johnmorrisdotca.github.io/bushu/): find a kanji by its parts.
  漢字を部品から探す。
- [Darekana](https://github.com/johnmorrisdotca/darekana) (誰かな), [demo](https://johnmorrisdotca.github.io/darekana/): Japanese family names looked up.
  日本の名字を調べる。
- [Jisho](https://github.com/johnmorrisdotca/jisho) (辞書), [demo](https://johnmorrisdotca.github.io/jisho/): Japanese words and kanji.
  日本語の単語と漢字。
- [Kinshu](https://github.com/johnmorrisdotca/kinshu) (金種), [demo](https://johnmorrisdotca.github.io/kinshu/): currencies, cash and exchange rates.
  通貨、現金、為替レート。
- [Kotoba](https://github.com/johnmorrisdotca/kotoba) (言葉), [demo](https://johnmorrisdotca.github.io/kotoba/): word lists and word-game rules.
  単語リストとことば遊びのルール。
- [Kuni](https://github.com/johnmorrisdotca/kuni) (国), [demo](https://johnmorrisdotca.github.io/kuni/): countries and their regions.
  世界の国と行政区画。
- [Meigen Sports](https://github.com/johnmorrisdotca/meigen-sports) (名言), [demo](https://johnmorrisdotca.github.io/meigen-sports/): sports quotations and history.
  スポーツの名言と歴史。
- [Nanori](https://github.com/johnmorrisdotca/nanori) (名乗り), [demo](https://johnmorrisdotca.github.io/nanori/): Japanese names for test data.
  テストデータ用の日本人の名前。

**Text tools / テキストツール**

- [Address Plus](https://github.com/johnmorrisdotca/address-plus) (アドレスプラス), [demo](https://johnmorrisdotca.github.io/address-plus/): address parsing and formatting.
  住所の解析と整形。
- [Dokokana](https://github.com/johnmorrisdotca/dokokana) (どこかな), [demo](https://johnmorrisdotca.github.io/dokokana/): Japanese name search.
  日本人の名前の検索。
- [Hikidashi](https://github.com/johnmorrisdotca/hikidashi) (引き出し), [demo](https://johnmorrisdotca.github.io/hikidashi/): tools for Japanese text.
  日本語の文章に使える小さなツール。
- [Kirimoji](https://github.com/johnmorrisdotca/kirimoji) (切り文字), [demo](https://johnmorrisdotca.github.io/kirimoji/): a Japanese word splitter, with readings.
  日本語の文章の分かち書きと読み。
- [Korasiku](https://github.com/johnmorrisdotca/korasiku) (コラシック), [demo](https://johnmorrisdotca.github.io/korasiku/): many terms found in a text at once.
  文章の中の多くの語をまとめて検索。
- [Ludishtein](https://github.com/johnmorrisdotca/ludishtein) (ルーディシュタイン), [demo](https://johnmorrisdotca.github.io/ludishtein/): the closest word in a list.
  いちばん近い単語の検索。

**Developer tools / 開発ツール**

- [REST in Pieces](https://github.com/spxis/rest-in-pieces) (レスト・イン・ピーシーズ), [demo](https://spxis.github.io/rest-in-pieces/): seeded test data and REST APIs.
  シード値で再現できるテストデータと REST API。
- [SumiLabu Client](https://github.com/johnmorrisdotca/sumilabu-client) (スミラブ・クライアント), [demo](https://johnmorrisdotca.github.io/sumilabu-client/): a ticket and telemetry client.
  チケットとテレメトリーのクライアント。
- [Tane](https://github.com/johnmorrisdotca/tane) (種), [demo](https://johnmorrisdotca.github.io/tane/): seeded random numbers.
  シード値で再現できる乱数。

**Fonts / フォント**

- [Asanova](https://github.com/johnmorrisdotca/asanova) (アサノヴァ), [demo](https://johnmorrisdotca.github.io/asanova/): a single-case Latin and kana display font.
  欧文大文字とかなの見出し用書体。
- [Dotastra](https://github.com/johnmorrisdotca/dotastra) (ドタストラ), [demo](https://johnmorrisdotca.github.io/dotastra/): an alphabet of bars and dots.
  棒と点だけのアルファベットのフォント。
- [Kamon Font](https://github.com/johnmorrisdotca/kamon-font) (家紋フォント), [demo](https://johnmorrisdotca.github.io/kamon-font/): Japanese family crests as a font. Not on npm yet.
  日本の家紋を収録したフォント。npm ではまだ公開していません。
- [Microma JP](https://github.com/johnmorrisdotca/michroma-jp) (ミクロマ), [demo](https://johnmorrisdotca.github.io/michroma-jp/): a wide Latin and kana display font.
  横長の欧文・かなの見出し用書体。
- [Moji Editor](https://github.com/johnmorrisdotca/moji-editor) (文字エディター), [demo](https://johnmorrisdotca.github.io/moji-editor/): an open-source glyph editor.
  フォントの字形を描くオープンソースのエディター。

**Space Program X**

- [Chikyu Earth](https://github.com/johnmorrisdotca/chikyu-earth) (地球), [demo](https://johnmorrisdotca.github.io/chikyu-earth/): a line-drawn globe.
  線画の地球儀。
- [Hoshi Stars](https://github.com/johnmorrisdotca/hoshi-stars) (星), [demo](https://johnmorrisdotca.github.io/hoshi-stars/): stars, constellations and sky maps.
  恒星、星座、星図。
- [Uchusen Rockets](https://github.com/johnmorrisdotca/uchusen-rockets) (宇宙船), [demo](https://johnmorrisdotca.github.io/uchusen-rockets/): rocket drawings and 3D views.
  ロケットの図と3D表示。
- [Wakusei Planets](https://github.com/johnmorrisdotca/wakusei-planets) (惑星), [demo](https://johnmorrisdotca.github.io/wakusei-planets/): the Sun, planets and moons.
  太陽、惑星、衛星。


**This package is Domino.** All the demos share one header and footer and link to each other.

**このパッケージは Domino です。** デモはすべて同じヘッダーとフッターを使っていて、どのデモからもほかのデモに移れます。
<!-- family:end -->

## Guides / ガイド

Each guide has a Japanese twin in [docs/guides/ja](docs/guides/ja/getting-started.md).

各ガイドの日本語版は [docs/guides/ja](docs/guides/ja/getting-started.md) にあります。

| Guide / ガイド | What it covers / 内容 |
| --- | --- |
| [Getting started](docs/guides/getting-started.md) | Deal a seeded table and take one legal move.<br>シード付きで配り、合法な一手を進めます。 |
| [Read tiles and legal plays](docs/guides/rules.md) | Use canonical tile numbers and let the rules choose actions.<br>牌の数値を扱い、ルールから選べる手を読みます。 |
| [Let the computers play](docs/guides/computers.md) | Advance deterministic legal turns with an explicit host limit.<br>上限を設け、決定的な合法手で進めます。 |
| [Save and replay a game](docs/guides/saved-games.md) | Validate a recorded game by replaying its native moves.<br>記録された標準の手を再生して検証します。 |
| [Use the command line](docs/guides/cli.md) | Deal, play, check and replay through the same native rules.<br>同じ規則で配り、進め、検証・再生します。 |
| [Name seats and announce moves](docs/guides/words.md) | Use the package words for the state your table actually has.<br>現在の卓の状態をパッケージの言葉で案内します。 |
| [Sound loading and host controls](docs/guides/sounds.md) | Understand lazy recordings, mute and audio cleanup.<br>遅延読込、ミュート、音の後片付けを理解します。 |
| [Architecture and replay](docs/guides/architecture.md) | Follow immutable state and the authoritative move record.<br>不変の状態と正式な手の記録を確認します。 |
| [Troubleshooting and FAQ](docs/guides/troubleshooting.md) | Resolve refused setup, illegal moves and saved-game errors.<br>拒否された設定、不正な手、保存形式の問題を確認します。 |
| [Upgrading and moving a table](docs/guides/upgrading.md) | Keep saved-format versions and house rules explicit.<br>保存形式のバージョンと追加ルールを明示します。 |
| [Mexican Train, saved games and sounds](docs/guides/train-saves-and-sounds.md) | The rules of Mexican Train, saved games, a server that checks moves, and tile sounds.<br>メキシカントレインのルール、ゲームの保存、手を検証するサーバー、牌の音を説明します。 |
| [Frameworks, the command line and entry points](docs/guides/command-line-and-frameworks.md) | Using it in a framework, the table's words, the command line, entry points and the first calls to learn.<br>フレームワークでの使い方、卓の案内、コマンドライン、エントリーポイント、最初に覚える関数を説明します。 |
| [Plain HTML and CDNs](docs/guides/html-and-cdn.md) | One script tag from jsDelivr or unpkg.<br>jsDelivr か unpkg の script タグ1つで使います。 |
| [Vite and webpack](docs/guides/bundlers.md) | Install it and deal a table in a bundled project.<br>インストールして、バンドラーを使うプロジェクトで卓を配ります。 |
| [Embed in an iframe](docs/guides/embed-in-an-iframe.md) | A table to play, with no code of your own.<br>コードを書かずに、遊べる卓を置きます。 |
| [React, Vue, Svelte and Angular](docs/guides/frameworks.md) | Hold a game in each framework's state.<br>各フレームワークで、ゲームを状態として持ちます。 |
| [TypeScript and Node](docs/guides/typescript-and-node.md) | The types, and the rules on a server.<br>型定義と、サーバーでのルールの使い方です。 |

## Development / 開発

```sh
pnpm install
pnpm check              # Biome lint, strict types, build, Vitest coverage, package and size checks
pnpm test:coverage      # run Vitest and enforce the V8 coverage floor
pnpm test:cli           # the command line, run as a child process
pnpm test:package       # pack it as npm does, install it, import every entry and run the command
DOMINO_TEST_PORT=8501 pnpm test:demo  # Playwright interactions, screenshots and axe checks
pnpm test:readme        # run every example in this README against the built package
pnpm docs:site          # build the demo and docs in site/ for GitHub Pages
pnpm screenshots:readme # take the README's pictures from the built demo, in light and dark
```

Biome uses the published Kazoku UI preset with formatting disabled. Vitest enforces floors for lines, branches, functions and statements. Compare and update the Playwright screenshots in the `linux/amd64` image named in the CI demo job.

Biome は Kazoku UI の共有設定でコードを検査します（整形は無効です）。Vitest は行、分岐、関数、文のカバレッジが下限を下回らないかを確かめます。Playwright はデモとドキュメントを操作してスクリーンショットを比較し、axe でアクセシビリティを検査します。スクリーンショットの比較と更新には、CI のデモジョブで指定された `linux/amd64` イメージを使ってください。

## Contributing / 開発への参加

See [CONTRIBUTING.md](./CONTRIBUTING.md). A change to the rules must leave every game in the fixture dealing and playing
exactly as it did. Please follow the [code of conduct](./CODE_OF_CONDUCT.md).

[CONTRIBUTING.md](./CONTRIBUTING.md) をご覧ください。ルールを変える場合も、テスト用データのすべてのゲームで配られる牌と手の進み方が以前とまったく同じになる必要があります。[行動規範](./CODE_OF_CONDUCT.md)に沿って参加してください。

## Changes / 変更履歴

See [CHANGELOG.md](./CHANGELOG.md). The latest release, 1.2.1, corrects the French pip count.

[CHANGELOG.md](./CHANGELOG.md) をご覧ください。最新リリースの 1.2.1 では、フランス語での点数の表示を直しました。

## Licence / ライセンス

[MIT](./LICENSE) © John Morris. The tile sounds are Kenney's Casino Audio, CC0:
see [CREDITS.md](./CREDITS.md).

ライセンスは [MIT](./LICENSE)（© John Morris）です。牌の音は Kenney の Casino Audio（CC0）を使っています。[CREDITS.md](./CREDITS.md) をご覧ください。
