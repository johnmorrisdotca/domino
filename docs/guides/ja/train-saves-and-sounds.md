---
title: メキシカントレイン、ゲームの保存、音
section: how-to
order: 11
description: メキシカントレインのルール、ゲームの保存、手を検証するサーバー、牌の音を説明します。
---

## Mexican Train

中央にハブのダブルを置き、そこから各プレイヤーの道と、誰でも牌を置ける共用のメキシカントレインを伸ばします。ラウンドのハブはセットで一番大きいダブルから始まり、ダブルの数字を1つずつ下げて、最後に目のないダブルを使います。先に手牌を出し切った人がラウンドを終わらせ、ゲーム全体の合計点が最も少ない人が勝ちます。

- **セット**はダブルナイン（55枚）、ダブルトゥエルブ（一般的なセットで91枚）、ダブルフィフティーン（136枚）です。手牌の枚数はセットとプレイヤーの人数で決まります。
- **追加ルール**はオプションで指定します。`length` はラウンド数（全ラウンドの `full`、または `short`）、`doubles` はダブルの扱い（置いたダブルを次の手で覆う `one`、または `chain`）、`mexican` はメキシカントレインを始める条件（誰でも始められる `any`、または `ownFirst`）です。
- **道の開放と閉鎖。** 置ける牌がなければ山から1枚引きます。それでも置けなければ、自分の道に開放の印を付けます。次に自分がその道に牌を置くまでは、誰でも置けます。
- **行き詰まったラウンド**は、誰も牌を置けず、山にも牌が残っていないときに終わります。
- **コンピューター**（`computerMove`）は、自分の道に手牌を最も長くつなげる並べ方を選び、ダブルをうまく使います。手を選ぶのにかかるのは数ミリ秒です。
- **ゲームの保存。** `encodeTrain` と `decodeTrain` はゲームをテキストにして保存し、読み込みます。読み込んだ内容をそのまま信頼せず、すべての手をルールに沿って再生します。書き換えられた保存データは受け付けません。

牌は `a ≤ b` のとき `a × 16 + b` で表す数値です（`TRAIN_PIP_BASE`）。手牌は数値の配列になり、ゲームはそのまま保存したり送ったりできるシンプルなデータになります。

## ゲームの保存

保存したゲームは JSON で、バージョン、セット、設定、シード、席名、コンピューターの席、手の記録が入ります。一手は数文字で表します。牌を置く手は `p<tile>.<train>` で、牌は数値、道は席順の番号で表し、メキシカントレインは最後です。引く手は `d`、パスは `x`、次のラウンドを配る手は `n` です。README の[30秒で始める](../../../README.md#in-30-seconds--30秒で始める)のゲームを一手進めると、次のようになります。

```json
{"v":1,"set":12,"options":{"length":"full","doubles":"one","mexican":"any"},"seed":2026,"players":["You","","",""],"computers":[false,true,true,true],"moves":"p156.0"}
```

保存するのはここまでです。手牌、道、山はシードから組み立て直す（`replayTrain`）ので、読み込むと手を進めたとおりのゲームが戻ります。再現できなければ何も戻りません。`src/mexicanTrain/train.fixture.json` にあるゲームはすべて、このパッケージに移る前に itsutsu.com で遊んだ人が保存したものです。テストでは、それらを同じように配ってプレイし直します。

## 音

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

| 種類 | 内容 |
| --- | --- |
| `shuffle` | 裏向きの牌を混ぜる音 |
| `draw` | 山から1枚引く音。`{ count }` を指定すると、`gap` ミリ秒ごとに1枚ずつ、複数枚を引く音が鳴ります。 |
| `lay` | 道に牌を置く音 |
| `knock` | パスで卓を軽くたたく音 |

- **音の正体。** 録音は [Casino Audio](https://kenney.nl/assets/casino-audio)（CC0）のポーカーチップの音です。自由に使える録音の中で、硬い牌が卓に当たる音に最も近いため使っています。ドミノ牌の音ではないこと、各ファイルの名前と編集内容は [CREDITS.md](../../../CREDITS.md) に記載しています。
- **データの大きさ。** 再生機能は小さく、録音は数十キロバイトの AAC で、専用モジュール（`@johnmorrisdotca/domino/sounds`）に入っています。読み込むのは最初の音を鳴らすときで、ミュート中の卓ではダウンロードしません。
- **ブラウザーでページが音を鳴らせるのは、誰かがページを操作してからです。** タップ前にコードから再生を求めても音は鳴りません。
- 録音を読み込めないかデコードできないときは、ブラウザーで作った短い音を代わりに鳴らします。サーバーなど、音声が使えない環境でも例外は出ません。
- `createTileSounds` のオプションは、`muted`（最初はミュート）、`volume`（0〜1、省略時は0.6）、`load`（録音の読み込み先）、`window`（音を鳴らすウィンドウ。無音にするなら `null`）です。デモの卓には **音** の切り替えボタンがあり、押すまでは音が鳴りません。

## タップしてから鳴る牌の音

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

## ゲームを保存して読み込む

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

## すべての手を検証するサーバー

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
