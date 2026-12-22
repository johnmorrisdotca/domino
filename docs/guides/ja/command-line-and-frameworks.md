---
title: フレームワーク、コマンドライン、エントリーポイント
section: how-to
order: 12
description: フレームワークでの使い方、卓の案内、コマンドライン、エントリーポイント、最初に覚える関数を説明します。
---

## フレームワークで使う

卓の画面はサイトごとに作るので、Domino 自体にはあえてコンポーネントを用意していません。どのフレームワークでも必要なのは、状態として持つゲームと、手を適用する関数1つです。どちらも数行で書けます。ルールで認められない手には `playTrain` が `null` を返すため、ハンドラーでその手を無視できます。

### React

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

### Vue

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

### Svelte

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

### Angular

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

## 2言語での卓の案内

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

## コマンドラインとコードからの呼び出し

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

## 別の名前でインストール

```sh
npm install dominoes@npm:@johnmorrisdotca/domino
```

```ts no-check
import { everyTile } from "dominoes";
console.log(everyTile(9).length);
```

## 4. ターミナルから使う

[コマンドライン](command-line-and-frameworks.md#コマンドライン)をご覧ください。画面に表示する卓はサイトごとに作るので、React、Vue、Svelte、Angular 用のコンポーネントはあえて用意していません。Domino はルール、案内、音を提供します。[フレームワークで使う](command-line-and-frameworks.md#フレームワークで使う)では、各フレームワークの状態にゲームを持たせる方法を紹介しています。

## コマンドライン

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

得点表の `*` は、手牌を出し切った席を示します。言語は `--lang`、`LC_ALL`、`LC_MESSAGES`、`LANG`、システム設定の順で決まります。シードを省略すると自動で選んで標準エラーに表示するので、同じ実行を再現できます。CI では Linux、macOS、Windows でコマンドラインを子プロセスとして実行します。

コードからは、コマンドラインの全機能を1つの純粋な関数として呼び出せます。

```ts
import { runCli } from "@johnmorrisdotca/domino";

runCli(["deal", "--seed", "2026", "--players", "3", "--set", "9"]);   // { code: 0, out: "Double-nine, 3 players, …", err: "" }
```

## エントリーポイント

| エントリーポイント | 内容 |
| --- | --- |
| `@johnmorrisdotca/domino` | ドミノ牌、メキシカントレインのルール、コンピューター、ゲームの保存、卓の案内、コマンドライン |
| `@johnmorrisdotca/domino/tile-sounds` | `createTileSounds` は、呼び出されるまで無音の再生機能です。 |
| `@johnmorrisdotca/domino/sounds` | `TILE_SOUND_DATA` は base64 で表した AAC の録音で、最初に音を鳴らすときに読み込まれます。 |

## 最初に覚える関数

| 関数の呼び出し | 役割 |
| --- | --- |
| `startTrain(set, players, seed, options, computers)` | 新しいゲーム |
| `legalPlays(game)` | いま置けるすべての牌と、それぞれを置ける道 |
| `playTrain(game, move)` | 一手進めたゲーム、または `null` |
| `computerMove(game)` | 次に手を進める席の一手 |
| `encodeTrain(game)` and `decodeTrain(text)` | ゲームのテキストへの変換と読み込み |
| `trainStatus(game, language, seat)` | 誰の番かを伝える一文 |
