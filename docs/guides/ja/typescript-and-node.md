---
title: TypeScript と Node
section: how-to
order: 17
description: パッケージの型を使い、DOM のないサーバーでルールを動かします。
---

TypeScript の型定義はパッケージに含まれています。ルールは純粋な関数なので、Node、Deno、Bun、Worker、ブラウザーのどこでも同じ結果になります。

```ts
import { startTrain, type TrainGame, tileWords } from "@johnmorrisdotca/domino";

const game: TrainGame = startTrain(9, ["", "", ""], 2026)!;
console.log(game.hands[0]!.map(tileWords).length, game.set);

// @ts-expect-error a set is a number, not a word
const wrong: string = game.set;
console.log(typeof wrong);
```

`@ts-expect-error` は、間違った型をコンパイラーが受け付けないことを示すためのものです。

## サーバーで使う

サーバーに DOM は要りません。保存したゲームをルールに沿って読み込み、ルールで認められる手だけを受け付けます。

```mjs
// A server keeps a game as text, and takes a move only if the rules allow it. No DOM, no browser globals.
import { computerMove, decodeTrain, encodeTrain, playTrain, startTrain } from "@johnmorrisdotca/domino";

const saved = encodeTrain(startTrain(9, ["", "", ""], 2026));
const game = decodeTrain(saved);
console.log(playTrain(game, computerMove(game)) !== null, decodeTrain("{}"));
```
