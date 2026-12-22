---
title: Mexican Train, saved games and sounds
section: how-to
order: 11
description: The rules of Mexican Train, saved games, a server that checks moves, and tile sounds.
---

## Mexican Train

A hub double in the middle, a train out of it for every player, and one more,
the Mexican Train, that anybody may add to. Rounds count down from the set's
highest double, the hub, to the blank; whoever goes out first ends the round, and
the fewest pips over the whole game wins.

- **Sets**: double-nine (55 tiles), double-twelve (91, the usual one) and
  double-fifteen (136), with the hand size for each set and number of players.
- **House rules**, as options: `length` (`full`, every round, or `short`),
  `doubles` (`one`: a double laid must be covered next, or `chain`), and
  `mexican` (`any`: anyone may start the Mexican Train, or `ownFirst`).
- **Trains open and close**: a player who cannot lay draws, and if still stuck
  marks their train open for everyone until they next lay on it.
- **A blocked round** ends when nobody can lay and nothing is left to draw.
- **A computer player** (`computerMove`) that lays its longest run on its own
  train and plays doubles well, in a few milliseconds.
- **Saved games**: `encodeTrain` and `decodeTrain` write and read a game as
  text, and reading trusts nothing: every move is played again through the
  rules, and a changed save is refused.

A tile is a number, `a × 16 + b` with `a ≤ b` (`TRAIN_PIP_BASE`), so a hand is
an array of numbers and a game is plain data that can be stored or sent as it is.

## Saved games

A kept game is JSON: the version, the set, the options, the seed, the names,
which seats are computers, and the moves. A move is a few characters:
`p<tile>.<train>` for a tile laid (the tile as its number, the train by seat,
the Mexican Train last), `d` for a draw, `x` for a pass and `n` for the next
round dealt. The game in the README's [In 30 seconds](../../README.md#in-30-seconds--30秒で始める), after its one move, is:

```json
{"v":1,"set":12,"options":{"length":"full","doubles":"one","mexican":"any"},"seed":2026,"players":["You","","",""],"computers":[false,true,true,true],"moves":"p156.0"}
```

Nothing else is kept: hands, trains and the boneyard are made again from the
seed (`replayTrain`), so what is read back is exactly the game those moves make,
or nothing at all. Every game in `src/mexicanTrain/train.fixture.json` was kept by
people on itsutsu.com before the move to this package, and is dealt and played
again exactly by the tests.

## Sounds

Recordings for a table to play: the tiles shuffled, one drawn, one laid, and a
knock on the table for a pass. Nothing sounds unless a table asks, and nothing is
fetched until the first sound.

```ts no-check
import { createTileSounds } from "@johnmorrisdotca/domino/tile-sounds";

const sounds = createTileSounds();           // silent until asked: nothing is fetched yet
sounds.play("shuffle");
sounds.play("draw", { count: 7, gap: 120 });  // seven tiles drawn, one after another
sounds.play("lay");                          // a tile laid on a train
sounds.play("knock");                        // a pass
muteButton.onclick = () => sounds.setMuted(!sounds.muted);
```

| Kind | What it is |
| --- | --- |
| `shuffle` | the tiles stirred face down |
| `draw` | a tile taken from the boneyard; `{ count }` takes several, one every `gap` milliseconds |
| `lay` | a tile set down on a train |
| `knock` | a rap on the table: a pass |

- **What they really are.** The recordings are poker chips, from Kenney's
  [Casino Audio](https://kenney.nl/assets/casino-audio) (CC0), because that is the
  nearest recorded click of a hard tile on a table that is free to use. They are
  not dominoes, and [CREDITS.md](../../CREDITS.md) says so, names each file
  and what was done to it.
- **What it costs.** The player is small, and the recordings are a few tens of
  kilobytes of AAC in a module of their own (`@johnmorrisdotca/domino/sounds`),
  fetched by the first sound and never before: a muted table never downloads them.
- **A browser only lets a page make sound after somebody has touched it**, so a
  sound asked for by code before any tap is silent.
- If the recordings cannot be fetched or decoded, a short sound made in the
  browser stands in. Nothing throws where there is no audio, as on a server.
- Options of `createTileSounds`: `muted` (start muted), `volume` (0 to 1; 0.6
  unless said), `load` (where the recordings come from) and `window` (the window
  to make sound in, or `null` for silence). The demo's table has a **Sound**
  switch, off until pressed.

## Tile sounds that wait for a tap

A browser lets a page make sound only after somebody has touched it, and a muted table never downloads the recordings. The player is silent until asked, and nothing throws where there is no audio.

```ts no-run
import { createTileSounds } from "@johnmorrisdotca/domino/tile-sounds";

const sounds = createTileSounds({ muted: true, volume: 0.6 });   // nothing is fetched yet
document.querySelector("#sound")!.addEventListener("click", () => {
  sounds.setMuted(false);
  sounds.play("shuffle");               // the first sound fetches the recordings
});
sounds.play("lay");                     // a tile laid: silent while muted
```

## Keep a game and read it back

A game is its table, its seed and its moves, so the saved text is short, and what is read back is made again by playing every move through the rules. A changed save is `null`.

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

## A server that checks every move

The client sends a move and the server holds the saved text. `decodeTrain` trusts nothing it reads, and `playTrain` refuses a move the rules do not allow, so the server never has to believe the client.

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
