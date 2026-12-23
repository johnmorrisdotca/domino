---
title: Plain HTML and CDNs
section: how-to
order: 13
description: Deal a table on a plain page with one script tag from jsDelivr or unpkg.
---

A page needs no build step: one module script imports the package from a CDN, and the page draws what the package says.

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

## Notes

- Use `<script type="module">`. A classic script cannot `import`.
- The address names the major version (`@1`), so a release that changes what you use is one you choose.
- Domino has no drawing of its own: how the tiles look is your page's business.
