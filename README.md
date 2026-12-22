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

Domino は、ドミノのルールをシンプルなデータと関数で扱います。セットや牌、どの牌がつながるかを扱えます。2〜8人の卓でハブのダブルから道を伸ばし、空いた席にはコンピューターが入れます。ゲームはシードと手の記録だけで表せるため、どの端末でも同じように再生でき、1行のテキストとして保存できます。卓の画面はサイトごとに作るので、Domino 自体に画面はありません。ルール、案内、音を提供します。[デモ](https://johnmorrisdotca.github.io/domino/)は Domino で作った卓で、インストールせずに遊べます。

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
  pass. See [Sounds](#sounds--音).
  <br>**牌の音**は必要に応じて鳴らせます。牌を置く音、引く音、混ぜる音と、パスで卓をたたく音があります。[音](#sounds--音)をご覧ください。
- **A command line**: deal a seed, play a game out, read a kept game back. See
  [The command line](#the-command-line--コマンドライン).
  <br>**コマンドライン**では、シードから牌を配り、ゲームを最後まで進め、保存したゲームを読み込めます。[コマンドライン](#the-command-line--コマンドライン)をご覧ください。
- **No dependencies, and no drawing.** Plain functions over plain data.
  <br>**依存パッケージはなく、描画も行いません。** シンプルなデータと関数で使えます。


### What's in it / デモで見る機能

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

### Install under another name / 別の名前でインストール

```sh
npm install dominoes@npm:@johnmorrisdotca/domino
```

```ts no-check
import { everyTile } from "dominoes";
console.log(everyTile(9).length);
```

### Install / インストール

```sh
npm install @johnmorrisdotca/domino
# or: pnpm add @johnmorrisdotca/domino
# or: yarn add @johnmorrisdotca/domino
```

It is ES modules only, with its types included, and needs Node 22 or later outside a browser. A page with no bundler can import it from a CDN (`@1` is the major version): see the first example under [Examples](#examples--使用例).

ES モジュール専用で、型定義も同梱しています。ブラウザー以外では Node 22 以降が必要です。バンドラーを使わないページでは CDN から読み込めます（`@1` はメジャーバージョンです）。[使用例](#examples--使用例)の最初の例をご覧ください。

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

### 4. From a terminal / 4. ターミナルから使う

See [The command line](#the-command-line--コマンドライン).
See [The command line](#the-command-line--コマンドライン). There is no React, Vue, Svelte or Angular component, on purpose: a table is a
screen, and every site draws its own. Domino gives it the rules, the words and
the sounds, and [In a framework](#in-a-framework--フレームワークで使う) holds a game in each one's state.

[コマンドライン](#the-command-line--コマンドライン)をご覧ください。
[コマンドライン](#the-command-line--コマンドライン)をご覧ください。画面に表示する卓はサイトごとに作るので、React、Vue、Svelte、Angular 用のコンポーネントはあえて用意していません。Domino はルール、案内、音を提供します。[フレームワークで使う](#in-a-framework--フレームワークで使う)では、それぞれの状態にゲームを持たせる方法を示します。

### In a framework / フレームワークで使う

Domino has no component of its own, on purpose: a table is a screen, and every site draws its own. What every framework needs is the same, a game held in state and one function that applies a move, and each is a few lines. `playTrain` returns `null` for a move the rules refuse, so a handler can ignore it.

卓の画面はサイトごとに作るので、Domino 自体にはあえてコンポーネントを用意していません。どのフレームワークでも必要なのは、状態として持つゲームと、手を適用する関数1つです。どちらも数行で書けます。ルールで認められない手には `playTrain` が `null` を返すため、ハンドラーでその手を無視できます。

#### React

```jsx
import { useState } from "react";
import { computerMove, legalPlays, playTrain, startTrain, tileWords, trainStatus } from "@johnmorrisdotca/domino";

export function Table() {
  const [game, setGame] = useState(() => startTrain(9, ["You", "", ""], 2026, undefined, [false, true, true]));
  const lay = ({ tile, train }) => setGame((now) => playTrain(now, { kind: "play", tile, train }) ?? now);
  return (
    <section>
      <p role="status">{trainStatus(game, "en", 0)}</p>
      {game.toPlay === 0 && legalPlays(game).map((play) => (
        <button key={`${play.tile}-${play.train}`} onClick={() => lay(play)}>{tileWords(play.tile)} on train {play.train}</button>
      ))}
      {game.toPlay !== 0 && <button onClick={() => setGame((now) => playTrain(now, computerMove(now)) ?? now)}>Let the computer move</button>}
    </section>
  );
}
```

#### Vue

```vue
<script setup>
import { shallowRef } from "vue";
import { computerMove, legalPlays, playTrain, startTrain, tileWords, trainStatus } from "@johnmorrisdotca/domino";

const game = shallowRef(startTrain(9, ["You", "", ""], 2026, undefined, [false, true, true]));
const lay = (move) => { game.value = playTrain(game.value, move) ?? game.value; };
</script>

<template>
  <p role="status">{{ trainStatus(game, "en", 0) }}</p>
  <button v-for="play in game.toPlay === 0 ? legalPlays(game) : []" :key="`${play.tile}-${play.train}`" @click="lay({ kind: 'play', ...play })">
    {{ tileWords(play.tile) }} on train {{ play.train }}
  </button>
  <button v-if="game.toPlay !== 0" @click="lay(computerMove(game))">Let the computer move</button>
</template>
```

#### Svelte

```svelte
<script>
  import { computerMove, legalPlays, playTrain, startTrain, tileWords, trainStatus } from "@johnmorrisdotca/domino";

  let game = startTrain(9, ["You", "", ""], 2026, undefined, [false, true, true]);
  const lay = (move) => { game = playTrain(game, move) ?? game; };
</script>

<p role="status">{trainStatus(game, "en", 0)}</p>
{#if game.toPlay === 0}
  {#each legalPlays(game) as play}
    <button on:click={() => lay({ kind: "play", ...play })}>{tileWords(play.tile)} on train {play.train}</button>
  {/each}
{:else}
  <button on:click={() => lay(computerMove(game))}>Let the computer move</button>
{/if}
```

#### Angular

```ts no-check
import { Component, signal } from "@angular/core";
import { computerMove, legalPlays, playTrain, startTrain, trainStatus } from "@johnmorrisdotca/domino";

@Component({
  selector: "app-table",
  standalone: true,
  template: `<p role="status">{{ status() }}</p><button (click)="computer()">Let the computer move</button>`,
})
export class TableComponent {
  game = signal(startTrain(9, ["You", "", ""], 2026, undefined, [false, true, true])!);
  status = () => trainStatus(this.game(), "en", 0);
  computer() { this.game.update((now) => playTrain(now, computerMove(now)) ?? now); }
}
```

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

### Keep a game and read it back / ゲームを保存して読み込む

A game is its table, its seed and its moves, so the saved text is short, and what is read back is made again by playing every move through the rules. A changed save is `null`.

ゲームは卓の設定、シード、手の記録で表せるので、保存するテキストは短く済みます。読み込むときは、すべての手をルールに沿って再生してゲームを組み立て直します。書き換えられた保存データには `null` が返ります。

```ts
import { computerMove, decodeTrain, encodeTrain, playTrain, startTrain } from "@johnmorrisdotca/domino";

let game = startTrain(12, ["You", "", "", ""], 2026, undefined, [false, true, true, true])!;
game = playTrain(game, computerMove(game))!;

const kept = encodeTrain(game);
console.log(kept);
console.log(decodeTrain(kept)?.last);                                   // the same game, and its last move
console.log(decodeTrain(kept.replace('"seed":2026', '"seed":2027')));   // a changed seed no longer makes these moves: null
```

```text
{"v":1,"set":12,"options":{"length":"full","doubles":"one","mexican":"any"},"seed":2026,"players":["You","","",""],"computers":[false,true,true,true],"moves":"p156.0"}
{ seat: 0, move: { kind: 'play', tile: 156, train: 0 } }
null
```

### A server that checks every move / すべての手を検証するサーバー

The client sends a move and the server holds the saved text. `decodeTrain` trusts nothing it reads, and `playTrain` refuses a move the rules do not allow, so the server never has to believe the client.

クライアントは一手を送り、サーバーは保存用のテキストを持ちます。`decodeTrain` は読み込んだ内容をそのまま信頼せず、`playTrain` はルールで認められない手を拒みます。そのため、サーバーはクライアントが送る内容を信用する必要がありません。

```ts
import { decodeTrain, encodeTrain, legalPlays, playTrain, startTrain, type TrainMove } from "@johnmorrisdotca/domino";

const saved = encodeTrain(startTrain(12, ["Ann", "Ben"], 5)!);   // what the database holds

/** The new saved text, or null when the save is not a game or the move is not a legal one. */
function accept(saved: string, move: TrainMove): string | null {
  const game = decodeTrain(saved);
  const next = game === null ? null : playTrain(game, move);
  return next === null ? null : encodeTrain(next);
}

const game = decodeTrain(saved)!;
const legal = legalPlays(game)[0]!;
console.log(accept(saved, { kind: "play", tile: legal.tile, train: legal.train })?.endsWith(`"moves":"p${legal.tile}.${legal.train}"}`));
console.log(accept(saved, { kind: "draw" }));                      // a draw while a tile fits: refused
console.log(accept("not a game", { kind: "pass" }));               // refused
```

```text
true
null
null
```

### The words of a table, in two languages / 2言語での卓の案内

The package says what the rules have already decided, in a sentence a page can put in an `aria-live` region: whose turn it is, what was just laid, who is who.

このパッケージは、ルールで決まった内容を、ページの `aria-live` 領域に置ける文で伝えます。誰の番か、どの牌が置かれたか、各席が誰かを案内できます。

```ts
import { computerMove, playTrain, startTrain, trainNews, trainSeatName, trainStatus } from "@johnmorrisdotca/domino";

let game = startTrain(9, ["You", "", ""], 7, undefined, [false, true, true])!;
console.log(trainStatus(game, "en", 0), "|", trainStatus(game, "ja", 0));
game = playTrain(game, computerMove(game))!;
console.log(trainNews(game, "en", 0));
console.log(trainSeatName(game, 1, "en", 0), "|", trainSeatName(game, 1, "ja", 0));
```

```text
Your turn. Tap a tile to lay it. | あなたの番です。牌をタップして置きます。
You laid 9–7 on Your train.
Computer 2 | コンピューター2
```

### The command line, and the same thing from code / コマンドラインとコードからの呼び出し

`domino check` reads a saved game back through the rules and says where it stands, and `domino replay` says every move in words. `runCli` is the whole command line as a pure function, so the same text comes back from a test or a server.

`domino check` は保存したゲームをルールに沿って読み込み、現在の状態を伝えます。`domino replay` はすべての手を文章にします。`runCli` はコマンドラインの全機能をまとめた純粋な関数です。テストやサーバーから呼び出しても、同じテキストが返ります。

```sh
npx @johnmorrisdotca/domino check '{"v":1,"set":9,"options":{"length":"short","doubles":"chain","mexican":"ownFirst"},"seed":7,"players":["Ann","Ben",""],"computers":[false,false,true],"moves":""}'
```

```text
Double-nine, 3 players, seed 7, 5 rounds; moves made: 0
Round 1 of 5 is being played; Ann is to play.
```

```ts
import { runCli } from "@johnmorrisdotca/domino";

const result = runCli(["deal", "--seed", "7", "--players", "2", "--set", "9"]);
console.log(result.code, result.out.split("\n")[0]);
console.log(runCli(["check", "{}"]));   // exit code 1: what was asked for could not be done
```

```text
0 Double-nine, 2 players, seed 7
{
  code: 1,
  out: '',
  err: 'domino: that is not a game these rules can play out again\n'
}
```

### Tile sounds that wait for a tap / タップしてから鳴る牌の音

A browser lets a page make sound only after somebody has touched it, and a muted table never downloads the recordings. The player is silent until asked, and nothing throws where there is no audio.

ブラウザーでページが音を鳴らせるのは、誰かがページを操作してからです。ミュート中の卓では録音をダウンロードしません。音の再生機能は呼び出されるまで無音で、音声が使えない環境でも例外を出しません。

```ts no-run
import { createTileSounds } from "@johnmorrisdotca/domino/tile-sounds";

const sounds = createTileSounds({ muted: true, volume: 0.6 });   // nothing is fetched yet
document.querySelector("#sound")!.addEventListener("click", () => {
  sounds.setMuted(false);
  sounds.play("shuffle");               // the first sound fetches the recordings
});
sounds.play("lay");                     // a tile laid: silent while muted
```

## Mexican Train

A hub double in the middle, a train out of it for every player, and one more,
the Mexican Train, that anybody may add to. Rounds count down from the set's
highest double, the hub, to the blank; whoever goes out first ends the round, and
the fewest pips over the whole game wins.

中央にハブのダブルを置き、そこから各プレイヤーの道と、誰でも牌を置ける共用のメキシカントレインを伸ばします。ラウンドのハブはセットで一番大きいダブルから始まり、ダブルの数字を1つずつ下げて、最後に目のないダブルを使います。先に手牌を出し切った人がラウンドを終わらせ、ゲーム全体の合計点が最も少ない人が勝ちます。

- **Sets**: double-nine (55 tiles), double-twelve (91, the usual one) and
  double-fifteen (136), with the hand size for each set and number of players.
  <br>**セット**はダブルナイン（55枚）、ダブルトゥエルブ（一般的なセットで91枚）、ダブルフィフティーン（136枚）です。手牌の枚数はセットとプレイヤーの人数で決まります。
- **House rules**, as options: `length` (`full`, every round, or `short`),
  `doubles` (`one`: a double laid must be covered next, or `chain`), and
  `mexican` (`any`: anyone may start the Mexican Train, or `ownFirst`).
  <br>**追加ルール**はオプションで指定します。`length` はラウンド数（全ラウンドの `full`、または `short`）、`doubles` はダブルの扱い（置いたダブルを次の手で覆う `one`、または `chain`）、`mexican` はメキシカントレインを始める条件（誰でも始められる `any`、または `ownFirst`）です。
- **Trains open and close**: a player who cannot lay draws, and if still stuck
  marks their train open for everyone until they next lay on it.
  <br>**道の開放と閉鎖。** 置ける牌がなければ山から1枚引きます。それでも置けなければ、自分の道に開放の印を付けます。次に自分がその道に牌を置くまでは、誰でも置けます。
- **A blocked round** ends when nobody can lay and nothing is left to draw.
  <br>**行き詰まったラウンド**は、誰も牌を置けず、山にも牌が残っていないときに終わります。
- **A computer player** (`computerMove`) that lays its longest run on its own
  train and plays doubles well, in a few milliseconds.
  <br>**コンピューター**（`computerMove`）は、自分の道に手牌を最も長くつなげる並べ方を選び、ダブルをうまく使います。手を選ぶのにかかるのは数ミリ秒です。
- **Saved games**: `encodeTrain` and `decodeTrain` write and read a game as
  text, and reading trusts nothing: every move is played again through the
  rules, and a changed save is refused.
  <br>**ゲームの保存。** `encodeTrain` と `decodeTrain` はゲームをテキストにして保存し、読み込みます。読み込んだ内容をそのまま信頼せず、すべての手をルールに沿って再生します。書き換えられた保存データは受け付けません。

A tile is a number, `a × 16 + b` with `a ≤ b` (`TRAIN_PIP_BASE`), so a hand is
an array of numbers and a game is plain data that can be stored or sent as it is.

牌は `a ≤ b` のとき `a × 16 + b` で表す数値です（`TRAIN_PIP_BASE`）。手牌は数値の配列になり、ゲームはそのまま保存したり送ったりできるシンプルなデータになります。

## Saved games / ゲームの保存

A kept game is JSON: the version, the set, the options, the seed, the names,
which seats are computers, and the moves. A move is a few characters:
`p<tile>.<train>` for a tile laid (the tile as its number, the train by seat,
the Mexican Train last), `d` for a draw, `x` for a pass and `n` for the next
round dealt. The game in *In 30 seconds*, after its one move, is:

保存したゲームは JSON で、バージョン、セット、設定、シード、席名、コンピューターの席、手の記録が入ります。一手は数文字で表します。牌を置く手は `p<tile>.<train>` で、牌は数値、道は席順の番号で表し、メキシカントレインは最後です。引く手は `d`、パスは `x`、次のラウンドを配る手は `n` です。「30秒で始める」のゲームを一手進めると、次のようになります。

```json
{"v":1,"set":12,"options":{"length":"full","doubles":"one","mexican":"any"},"seed":2026,"players":["You","","",""],"computers":[false,true,true,true],"moves":"p156.0"}
```

Nothing else is kept: hands, trains and the boneyard are made again from the
seed (`replayTrain`), so what is read back is exactly the game those moves make,
or nothing at all. Every game in `src/mexicanTrain/train.fixture.json` was kept by
people on itsutsu.com before the move to this package, and is dealt and played
again exactly by the tests.

保存するのはここまでです。手牌、道、山はシードから組み立て直す（`replayTrain`）ので、読み込むと手を進めたとおりのゲームが戻ります。再現できなければ何も戻りません。`src/mexicanTrain/train.fixture.json` にあるゲームはすべて、このパッケージに移る前に itsutsu.com で遊んだ人が保存したものです。テストでは、それらを同じように配ってプレイし直します。

## The command line / コマンドライン

```sh
npm install -g @johnmorrisdotca/domino    # then `domino`, or use npx with nothing installed
```

```text
Usage: domino <command> [options]

Dominoes and Mexican Train: the same deal for the same seed, on every machine.

  domino deal --seed 2026 --players 4      the deal a seed makes: every hand, and the hub double
  domino play --seed 2026 --players 4      a game played out by computers, with its scores
  domino play --seed 2026 --moves          ...and every move, in words
  domino play --seed 2026 --save           ...and the saved game, as text
  domino check "<saved game>"              read a saved game back through the rules, and say where it stands
  domino replay "<saved game>"             every move of a saved game, in words

Options:
      --set <9|12|15>        the set, by its highest double (12 unless said)
      --players <2..8>       how many sit at the table (4 unless said)
  -s, --seed <n>             a whole number (one is drawn, and named on standard error, unless given)
      --length <full|short>  every round, or half of them (full unless said)
      --doubles <one|chain>  cover each double at once, or chain doubles (one unless said)
      --mexican <any|own-first>
                             the Mexican Train open to all, or only once you have laid on your own
      --moves                play: print every move
      --save                 play: print the saved game on the last line
      --stdin                check, replay: read the saved game from standard input
  -j, --json                 print JSON (format 1) for deal, play and check
      --lang <en|ja|fr>      English, Japanese or French (default: your system's)
  -h, --help                 this help
  -v, --version              the version

Exit codes: 0 done, 1 what was asked for could not be done (a saved game the
rules refuse), 2 the command was wrong.
```

```sh
$ domino deal --seed 2026 --players 3 --set 9
Double-nine, 3 players, seed 2026
Round 1 of 10, hub double 9
Computer 1: 3-0 4-2 4-3 6-3 6-6 7-7 8-4 8-7 9-4 9-5
Computer 2: 1-1 2-0 2-1 5-0 5-1 7-3 7-4 8-0 8-2 8-6
Computer 3: 0-0 2-2 3-3 5-4 7-1 7-2 7-5 9-1 9-2 9-3
Boneyard: 24 tiles
$ domino play --seed 2026 --players 3 --set 9 --length short
Double-nine, 3 players, seed 2026, 5 rounds; moves made: 277
Hub    Computer 1  Computer 2  Computer 3
9              23          51          0*
8              11          0*          16
7              0*          58          27
6              54          0*           0
5              0*           8          14
Total          88         117          57

Winner: Computer 3 with 57 pips.
```

In the table of scores a `*` marks the seat that played out. The language
follows `--lang`, then `LC_ALL`, `LC_MESSAGES` and `LANG`, then the system's.
A seed that is not given is drawn and named on standard error, so the run can
be repeated. The command line is run as a child process on Linux, macOS and
Windows in CI.

得点表の `*` は、手牌を出し切った席を示します。言語は `--lang`、`LC_ALL`、`LC_MESSAGES`、`LANG`、システム設定の順で決まります。シードを省略すると自動で選んで標準エラーに表示するので、同じ実行を再現できます。CI では Linux、macOS、Windows でコマンドラインを子プロセスとして実行します。

From code, the whole command line is one pure function:

コードからは、コマンドラインの全機能を1つの純粋な関数として呼び出せます。

```ts
import { runCli } from "@johnmorrisdotca/domino";

runCli(["deal", "--seed", "2026", "--players", "3", "--set", "9"]);   // { code: 0, out: "Double-nine, 3 players, …", err: "" }
```

## Sounds / 音

Recordings for a table to play: the tiles shuffled, one drawn, one laid, and a
knock on the table for a pass. Nothing sounds unless a table asks, and nothing is
fetched until the first sound.

卓で鳴らせる録音には、牌を混ぜる音、1枚引く音、1枚置く音、パスで卓をたたく音があります。卓が再生を求めたときだけ鳴り、最初の音を鳴らすまで読み込みません。

```ts no-check
import { createTileSounds } from "@johnmorrisdotca/domino/tile-sounds";

const sounds = createTileSounds();           // silent until asked: nothing is fetched yet
sounds.play("shuffle");
sounds.play("draw", { count: 7, gap: 120 });  // seven tiles drawn, one after another
sounds.play("lay");                          // a tile laid on a train
sounds.play("knock");                        // a pass
muteButton.onclick = () => sounds.setMuted(!sounds.muted);
```

| Kind / 種類 | What it is / 内容 |
| --- | --- |
| `shuffle` | the tiles stirred face down<br>裏向きの牌を混ぜる音 |
| `draw` | a tile taken from the boneyard; `{ count }` takes several, one every `gap` milliseconds<br>山から1枚引く音。`{ count }` を指定すると、`gap` ミリ秒ごとに1枚ずつ、複数枚を引く音が鳴ります。 |
| `lay` | a tile set down on a train<br>道に牌を置く音 |
| `knock` | a rap on the table: a pass<br>パスで卓を軽くたたく音 |

- **What they really are.** The recordings are poker chips, from Kenney's
  [Casino Audio](https://kenney.nl/assets/casino-audio) (CC0), because that is the
  nearest recorded click of a hard tile on a table that is free to use. They are
  not dominoes, and [CREDITS.md](./CREDITS.md) says so, names each file
  and what was done to it.
  <br>**音の正体。** 録音は [Casino Audio](https://kenney.nl/assets/casino-audio)（CC0）のポーカーチップの音です。自由に使える録音の中で、硬い牌が卓に当たる音に最も近いため使っています。ドミノ牌の音ではないこと、各ファイルの名前と編集内容は [CREDITS.md](./CREDITS.md) に記載しています。
- **What it costs.** The player is small, and the recordings are a few tens of
  kilobytes of AAC in a module of their own (`@johnmorrisdotca/domino/sounds`),
  fetched by the first sound and never before: a muted table never downloads them.
  <br>**再生にかかる容量。** 再生機能は小さく、録音は数十キロバイトの AAC で、専用モジュール（`@johnmorrisdotca/domino/sounds`）に入っています。読み込むのは最初の音を鳴らすときで、ミュート中の卓ではダウンロードしません。
- **A browser only lets a page make sound after somebody has touched it**, so a
  sound asked for by code before any tap is silent.
  <br>**ブラウザーでページが音を鳴らせるのは、誰かがページを操作してからです。** タップ前にコードから再生を求めても音は鳴りません。
- If the recordings cannot be fetched or decoded, a short sound made in the
  browser stands in. Nothing throws where there is no audio, as on a server.
  <br>録音を読み込めないかデコードできないときは、ブラウザーで作った短い音を代わりに鳴らします。サーバーなど、音声が使えない環境でも例外は出ません。
- Options of `createTileSounds`: `muted` (start muted), `volume` (0 to 1; 0.6
  unless said), `load` (where the recordings come from) and `window` (the window
  to make sound in, or `null` for silence). The demo's table has a **Sound**
  switch, off until pressed.
  <br>`createTileSounds` のオプションは、`muted`（最初はミュート）、`volume`（0〜1、省略時は0.6）、`load`（録音の読み込み先）、`window`（音を鳴らすウィンドウ。無音にするなら `null`）です。デモの卓には **音** の切り替えボタンがあり、押すまでは音が鳴りません。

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


### Entry points / エントリーポイント

| Entry / エントリーポイント | What it holds / 内容 |
| --- | --- |
| `@johnmorrisdotca/domino` | The dominoes, the rules of Mexican Train, the computer player, saved games, the words and the command line<br>ドミノ牌、メキシカントレインのルール、コンピューター、ゲームの保存、卓の案内、コマンドライン |
| `@johnmorrisdotca/domino/tile-sounds` | `createTileSounds`: the sounds player, silent until asked<br>`createTileSounds` は、呼び出されるまで無音の再生機能です。 |
| `@johnmorrisdotca/domino/sounds` | `TILE_SOUND_DATA`: the recordings as base64 AAC, fetched by the first sound<br>`TILE_SOUND_DATA` は base64 で表した AAC の録音で、最初に音を鳴らすときに読み込まれます。 |

### The calls to learn first / 最初に覚える関数

| Call / 関数の呼び出し | What it does / 役割 |
| --- | --- |
| `startTrain(set, players, seed, options, computers)` | A new game<br>新しいゲーム |
| `legalPlays(game)` | Every tile you may lay now, and on which train<br>いま置けるすべての牌と、それぞれを置ける道 |
| `playTrain(game, move)` | The game after a move, or `null`<br>一手進めたゲーム、または `null` |
| `computerMove(game)` | A move for whoever is to play<br>次に手を進める席の一手 |
| `encodeTrain(game)` and `decodeTrain(text)` | A game as text, and back<br>ゲームのテキストへの変換と読み込み |
| `trainStatus(game, language, seat)` | One sentence on whose turn it is<br>誰の番かを伝える一文 |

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
  <br>**タップできる範囲。** デモで手牌は幅76ピクセル、高さ46ピクセルで、ボタンの高さは44ピクセル以上です。卓は幅390ピクセルのスマートフォン画面に収まります。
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

[構成ガイド](docs/guides/architecture.md)では、純粋な関数で書いたルール、変更しない状態、手をつないだ履歴、保存したゲームの再生について説明しています。ファイルごとのソース構成も載せています。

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
Domino is one of forty-three packages, each made for the same site, each at
[github.com/johnmorrisdotca](https://github.com/johnmorrisdotca) or [github.com/spxis](https://github.com/spxis). The code of every one is MIT.

**Games — board**

- [Domino](https://github.com/johnmorrisdotca/domino) (ドミノ), [demo](https://johnmorrisdotca.github.io/domino/): dominoes and Mexican Train.
- [Gunjin](https://github.com/johnmorrisdotca/gunjin) (軍人), [demo](https://johnmorrisdotca.github.io/gunjin/): hidden-rank strategy games.
- [Narabe](https://github.com/johnmorrisdotca/narabe) (並べ), [demo](https://johnmorrisdotca.github.io/narabe/): abstract board games, one engine.
- [Sugoroku](https://github.com/johnmorrisdotca/sugoroku) (双六), [demo](https://johnmorrisdotca.github.io/sugoroku/): backgammon and its variants.
- [Tenka](https://github.com/johnmorrisdotca/tenka) (天下), [demo](https://johnmorrisdotca.github.io/tenka/): world conquest on a real map.

**Games — cards & tiles**

- [Fuda Cards](https://github.com/johnmorrisdotca/fuda-cards) (札), [demo](https://johnmorrisdotca.github.io/fuda-cards/): collectible card frames.
- [Hitotsu](https://github.com/johnmorrisdotca/hitotsu) (一つ), [demo](https://johnmorrisdotca.github.io/hitotsu/): a colour-card shedding game.
- [Jarajara](https://github.com/johnmorrisdotca/jarajara) (ジャラジャラ), [demo](https://johnmorrisdotca.github.io/jarajara/): mahjong tiles as SVG.
- [Kumimoji](https://github.com/johnmorrisdotca/kumimoji) (組み文字), [demo](https://johnmorrisdotca.github.io/kumimoji/): a crossword tile race.
- [Toranpu](https://github.com/johnmorrisdotca/toranpu) (トランプ), [demo](https://johnmorrisdotca.github.io/toranpu/): playing cards and solitaires.

**Games — puzzles**

- [Houseki](https://github.com/johnmorrisdotca/houseki) (宝石), [demo](https://johnmorrisdotca.github.io/houseki/): gem matching puzzles.
- [Jirai](https://github.com/johnmorrisdotca/jirai) (地雷), [demo](https://johnmorrisdotca.github.io/jirai/): minesweeper with no guessing.
- [Karakuri](https://github.com/johnmorrisdotca/karakuri) (からくり), [demo](https://johnmorrisdotca.github.io/karakuri/): eight hyper-casual puzzles.
- [Kazu](https://github.com/johnmorrisdotca/kazu) (数), [demo](https://johnmorrisdotca.github.io/kazu/): Sudoku and other number puzzles.
- [Kyuubu](https://github.com/johnmorrisdotca/kyuubu) (キューブ), [demo](https://johnmorrisdotca.github.io/kyuubu/): a turning cube, 2×2 to 7×7.
- [Meikyuu](https://github.com/johnmorrisdotca/meikyuu) (迷宮), [demo](https://johnmorrisdotca.github.io/meikyuu/): mazes on many grids.
- [Suido](https://github.com/johnmorrisdotca/suido) (水道), [demo](https://johnmorrisdotca.github.io/suido/): a pipe puzzle.
- [Tobiishi](https://github.com/johnmorrisdotca/tobiishi) (飛び石), [demo](https://johnmorrisdotca.github.io/tobiishi/): peg solitaire.
- [Tsunagi](https://github.com/johnmorrisdotca/tsunagi) (繋ぎ), [demo](https://johnmorrisdotca.github.io/tsunagi/): a line-joining logic puzzle.

**Games — dice & random**

- [Korokoro](https://github.com/johnmorrisdotca/korokoro) (コロコロ), [demo](https://johnmorrisdotca.github.io/korokoro/): dice and their odds.
- [Tane](https://github.com/johnmorrisdotca/tane) (種), [demo](https://johnmorrisdotca.github.io/tane/): seeded random numbers.

**Language**

- [Bushu](https://github.com/johnmorrisdotca/bushu) (部首), [demo](https://johnmorrisdotca.github.io/bushu/): find a kanji by its parts.
- [Hikidashi](https://github.com/johnmorrisdotca/hikidashi) (引き出し), [demo](https://johnmorrisdotca.github.io/hikidashi/): small Japanese text tools.
- [Jisho](https://github.com/johnmorrisdotca/jisho) (辞書), [demo](https://johnmorrisdotca.github.io/jisho/): Japanese words and kanji.
- [Kotoba](https://github.com/johnmorrisdotca/kotoba) (言葉), [demo](https://johnmorrisdotca.github.io/kotoba/): word lists and word-game rules.
- [Nanori](https://github.com/johnmorrisdotca/nanori) (名乗り), [demo](https://johnmorrisdotca.github.io/nanori/): Japanese names for test data.

**Space Program X**

- [Chikyu Earth](https://github.com/johnmorrisdotca/chikyu-earth) (地球), [demo](https://johnmorrisdotca.github.io/chikyu-earth/): a line-drawn globe.
- [Hoshi Stars](https://github.com/johnmorrisdotca/hoshi-stars) (星), [demo](https://johnmorrisdotca.github.io/hoshi-stars/): stars, constellations and sky maps.
- [Uchusen Rockets](https://github.com/johnmorrisdotca/uchusen-rockets) (宇宙船), [demo](https://johnmorrisdotca.github.io/uchusen-rockets/): rockets as drawings and 3D.
- [Wakusei Planets](https://github.com/johnmorrisdotca/wakusei-planets) (惑星), [demo](https://johnmorrisdotca.github.io/wakusei-planets/): the Sun, planets and moons.

**Geography & data**

- [address-plus](https://github.com/johnmorrisdotca/address-plus) (アドレスプラス), [demo](https://johnmorrisdotca.github.io/address-plus/): addresses in seven countries.
- [Chizu](https://github.com/johnmorrisdotca/chizu) (地図), [demo](https://johnmorrisdotca.github.io/chizu/): maps of the world and its regions.
- [Hako Devices](https://github.com/johnmorrisdotca/hako-devices) (箱), [demo](https://johnmorrisdotca.github.io/hako-devices/): computers, phones and consoles, drawn.
- [Hata](https://github.com/johnmorrisdotca/hata) (旗), [demo](https://johnmorrisdotca.github.io/hata/): flags as SVG.
- [Koyomi Calendars](https://github.com/johnmorrisdotca/koyomi-calendars) (暦), [demo](https://johnmorrisdotca.github.io/koyomi-calendars/): calendar icons and months as SVG.
- [Kuni](https://github.com/johnmorrisdotca/kuni) (国), [demo](https://johnmorrisdotca.github.io/kuni/): countries and their regions.

**Sports**

- [Dougu Sports](https://github.com/johnmorrisdotca/dougu-sports) (道具), [demo](https://johnmorrisdotca.github.io/dougu-sports/): sports emblems and gear as SVG.
- [Kyogijo Stadiums](https://github.com/johnmorrisdotca/kyogijo-stadiums) (競技場), [demo](https://johnmorrisdotca.github.io/kyogijo-stadiums/): sports venues drawn to scale.
- [Meigen Sports](https://github.com/johnmorrisdotca/meigen-sports) (名言), [demo](https://johnmorrisdotca.github.io/meigen-sports/): sports quotations and history.
- [Senshu Jerseys](https://github.com/johnmorrisdotca/senshu-jerseys) (選手), [demo](https://johnmorrisdotca.github.io/senshu-jerseys/): sports jerseys and kits as SVG.
- [Taisen Brackets](https://github.com/johnmorrisdotca/taisen-brackets) (対戦), [demo](https://johnmorrisdotca.github.io/taisen-brackets/): tournament brackets as SVG.

**Emblems & heraldry**

- [Kamon Crests](https://github.com/johnmorrisdotca/kamon-crests) (家紋), [demo](https://johnmorrisdotca.github.io/kamon-crests/): Japanese family crests as SVG.

**Developer tools**

- [REST in Pieces](https://github.com/spxis/rest-in-pieces) (レスト・イン・ピーシーズ), [demo](https://spxis.github.io/rest-in-pieces/): seeded test data and REST APIs.


**This package is Domino.** The demos of all forty-three share one header and footer, so each links the rest.
<!-- family:end -->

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

Biome は Kazoku UI の共有設定でコードを検査します。Vitest は行・分岐・関数・文のカバレッジ下限を検証します。Playwright はデモとドキュメントを操作し、CI と同じ Linux イメージでスクリーンショットを比較します。アクセシビリティは axe で検査します。
整形は無効にしています。スクリーンショットの比較と更新には、CI のデモジョブで指定された `linux/amd64` イメージを使ってください。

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

ライセンスは [MIT](./LICENSE) で、著作権者は上記のとおりです。牌の音は上記の Casino Audio の CC0 素材です。[CREDITS.md](./CREDITS.md) をご覧ください。
