---
title: Vite と webpack
section: how-to
order: 14
description: パッケージをインストールして、Vite か webpack のプロジェクトで牌を配ります。
---

まずインストールします。

```sh
npm install @johnmorrisdotca/domino
```

## Vite

ページです。

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Domino with Vite</title>
  </head>
  <body>
    <div id="domino"></div>
    <script type="module" src="./main.ts"></script>
  </body>
</html>
```

スクリプトです。Vite は設定なしでこの入口をビルドできます。

```ts no-check
import { computerMove, playTrain, startTrain, tileWords, trainStatus } from "@johnmorrisdotca/domino";

let game = startTrain(9, ["", "", ""], 2026, { length: "full", doubles: "one", mexican: "any" }, [false, true, true])!;
const table = document.querySelector<HTMLElement>("#domino")!;
table.style.maxWidth = "480px";
table.innerHTML = '<p role="status"></p><p></p><button type="button">Next move</button>';
const [status, hand] = table.querySelectorAll("p");
const button = table.querySelector("button")!;
const draw = () => {
  status!.textContent = trainStatus(game, "en", 0);
  hand!.textContent = game.hands[0]!.map(tileWords).join(" ");
  button.disabled = game.phase === "finished";
};
button.addEventListener("click", () => {
  game = playTrain(game, computerMove(game)) ?? game;
  draw();
});
draw();
```

## webpack

入口のファイルです。要素は DOM で作るので、HTML は要りません。

```js no-check
import { computerMove, playTrain, startTrain, tileWords, trainStatus } from "@johnmorrisdotca/domino";

let game = startTrain(9, ["", "", ""], 2026, { length: "full", doubles: "one", mexican: "any" }, [false, true, true]);
const status = document.createElement("p");
status.setAttribute("role", "status");
const hand = document.createElement("p");
const button = document.createElement("button");
button.type = "button";
button.textContent = "Next move";
const draw = () => {
  status.textContent = trainStatus(game, "en", 0);
  hand.textContent = game.hands[0].map(tileWords).join(" ");
  button.disabled = game.phase === "finished";
};
button.addEventListener("click", () => {
  game = playTrain(game, computerMove(game)) ?? game;
  draw();
});
document.body.append(status, hand, button);
draw();
```

設定ファイルです。

```js no-check
import { fileURLToPath } from "node:url";

export default {
  mode: "production",
  entry: "./src/index.js",
  output: { path: fileURLToPath(new URL("./dist", import.meta.url)), filename: "main.js" },
};
```
