---
title: TypeScript and Node
section: how-to
order: 17
description: Use the package's types, and run the rules on a server with no DOM.
---

The package ships its own TypeScript types. The rules are plain functions, so the same call gives the same answer in Node, Deno, Bun, a worker and a browser.

```ts
import { startTrain, type TrainGame, tileWords } from "@johnmorrisdotca/domino";

const game: TrainGame = startTrain(9, ["", "", ""], 2026)!;
console.log(game.hands[0]!.map(tileWords).length, game.set);

// @ts-expect-error a set is a number, not a word
const wrong: string = game.set;
console.log(typeof wrong);
```

`@ts-expect-error` is there to show that the compiler refuses the wrong type.

## On a server

A server needs no DOM. It reads a kept game through the rules and takes only moves they allow.

```mjs
// A server keeps a game as text, and takes a move only if the rules allow it. No DOM, no browser globals.
import { computerMove, decodeTrain, encodeTrain, playTrain, startTrain } from "@johnmorrisdotca/domino";

const saved = encodeTrain(startTrain(9, ["", "", ""], 2026));
const game = decodeTrain(saved);
console.log(playTrain(game, computerMove(game)) !== null, decodeTrain("{}"));
```
