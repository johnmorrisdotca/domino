---
title: 素の HTML と CDN
section: how-to
order: 13
description: jsDelivr か unpkg の script タグ1つで、ページに卓を配ります。
---

ビルドは要りません。モジュールの script 1つで CDN からパッケージを読み込み、パッケージが返す内容をページに表示します。

## jsDelivr

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Domino from jsDelivr</title>
  </head>
  <body>
<div style="max-width: 480px">
  <p id="status" role="status"></p>
  <p id="hand"></p>
  <button type="button" id="next">Next move</button>
</div>
<script type="module">
  import { computerMove, playTrain, startTrain, tileWords, trainStatus } from "https://cdn.jsdelivr.net/npm/@johnmorrisdotca/domino@1/dist/index.js";

  let game = startTrain(9, ["", "", ""], 2026, { length: "full", doubles: "one", mexican: "any" }, [false, true, true]);
  const draw = () => {
    document.querySelector("#status").textContent = trainStatus(game, "en", 0);
    document.querySelector("#hand").textContent = game.hands[0].map(tileWords).join(" ");
    document.querySelector("#next").disabled = game.phase === "finished";
  };
  document.querySelector("#next").addEventListener("click", () => {
    game = playTrain(game, computerMove(game)) ?? game;
    draw();
  });
  draw();
</script>
  </body>
</html>
```

## unpkg

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Domino from unpkg</title>
  </head>
  <body>
<div style="max-width: 480px">
  <p id="status" role="status"></p>
  <p id="hand"></p>
  <button type="button" id="next">Next move</button>
</div>
<script type="module">
  import { computerMove, playTrain, startTrain, tileWords, trainStatus } from "https://unpkg.com/@johnmorrisdotca/domino@1/dist/index.js";

  let game = startTrain(9, ["", "", ""], 2026, { length: "full", doubles: "one", mexican: "any" }, [false, true, true]);
  const draw = () => {
    document.querySelector("#status").textContent = trainStatus(game, "en", 0);
    document.querySelector("#hand").textContent = game.hands[0].map(tileWords).join(" ");
    document.querySelector("#next").disabled = game.phase === "finished";
  };
  document.querySelector("#next").addEventListener("click", () => {
    game = playTrain(game, computerMove(game)) ?? game;
    draw();
  });
  draw();
</script>
  </body>
</html>
```

## 補足

- `<script type="module">` を使ってください。通常の script では `import` できません。
- アドレスにはメジャーバージョン（`@1`）を書きます。使い方が変わるリリースは、自分で選んで取り込めます。
- Domino は牌を描画しません。牌の見た目はページ側で決めます。
