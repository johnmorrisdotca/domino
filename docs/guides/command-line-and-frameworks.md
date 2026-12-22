---
title: Frameworks, the command line and entry points
section: how-to
order: 12
description: Using it in a framework, the table's words, the command line, entry points and the first calls to learn.
---

## In a framework

Domino has no component of its own, on purpose: a table is a screen, and every site draws its own. What every framework needs is the same, a game held in state and one function that applies a move, and each is a few lines. `playTrain` returns `null` for a move the rules refuse, so a handler can ignore it.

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

## The words of a table, in two languages

The package says what the rules have already decided, in a sentence a page can put in an `aria-live` region: whose turn it is, what was just laid, who is who.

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

## The command line, and the same thing from code

`domino check` reads a saved game back through the rules and says where it stands, and `domino replay` says every move in words. `runCli` is the whole command line as a pure function, so the same text comes back from a test or a server.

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

## Install under another name

```sh
npm install dominoes@npm:@johnmorrisdotca/domino
```

```ts no-check
import { everyTile } from "dominoes";
console.log(everyTile(9).length);
```

## 4. From a terminal

See [The command line](command-line-and-frameworks.md#the-command-line). There is no React, Vue, Svelte or Angular component, on purpose: a table is a
screen, and every site draws its own. Domino gives it the rules, the words and
the sounds, and [In a framework](command-line-and-frameworks.md#in-a-framework) holds a game in each one's state.

## The command line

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

From code, the whole command line is one pure function:

```ts
import { runCli } from "@johnmorrisdotca/domino";

runCli(["deal", "--seed", "2026", "--players", "3", "--set", "9"]);   // { code: 0, out: "Double-nine, 3 players, …", err: "" }
```

## Entry points

| Entry | What it holds |
| --- | --- |
| `@johnmorrisdotca/domino` | The dominoes, the rules of Mexican Train, the computer player, saved games, the words and the command line |
| `@johnmorrisdotca/domino/tile-sounds` | `createTileSounds`: the sounds player, silent until asked |
| `@johnmorrisdotca/domino/sounds` | `TILE_SOUND_DATA`: the recordings as base64 AAC, fetched by the first sound |

## The calls to learn first

| Call | What it does |
| --- | --- |
| `startTrain(set, players, seed, options, computers)` | A new game |
| `legalPlays(game)` | Every tile you may lay now, and on which train |
| `playTrain(game, move)` | The game after a move, or `null` |
| `computerMove(game)` | A move for whoever is to play |
| `encodeTrain(game)` and `decodeTrain(text)` | A game as text, and back |
| `trainStatus(game, language, seat)` | One sentence on whose turn it is |
