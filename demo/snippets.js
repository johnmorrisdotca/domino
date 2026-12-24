// The code of "Put it in your page" for the choices made, one text for each way a page is made. No imports: the
// panel and a test read it, and the files in examples/ hold the same text at the usual choices.
const SITE = "https://johnmorrisdotca.github.io/domino/";
const CDN = "https://cdn.jsdelivr.net/npm/@johnmorrisdotca/domino@1/dist/index.js";
const PACKAGE = "@johnmorrisdotca/domino";
const NAMES = "computerMove, playTrain, startTrain, tileWords, trainStatus";

export const USUAL = {
  set: 9,
  players: 3,
  length: "full",
  doubles: "one",
  mexican: "any",
  seed: 2026,
  size: 480,
  lang: "en",
};

export const NEXT_WORDS = { en: "Next move", ja: "次の手" };

/** The embed page's address for these choices: `base` is "" for this site's own copy. */
export function embedAddress(choices, base = SITE) {
  const { set, players, length, doubles, mexican, seed, lang } = choices;
  const query = new URLSearchParams({ set, players, length, doubles, mexican, seed, lang });
  return `${base}embed.html?${query}`;
}

export const frameHeight = (players) => 420 + players * 80;

const start = ({ set, players, length, doubles, mexican, seed }) => {
  const names = Array.from({ length: players }, () => '""').join(", ");
  const computers = Array.from({ length: players }, (_, at) => at !== 0).join(", ");
  const options = `{ length: "${length}", doubles: "${doubles}", mexican: "${mexican === "own-first" ? "ownFirst" : "any"}" }`;
  return `startTrain(${set}, [${names}], ${seed}, ${options}, [${computers}])`;
};

const html = (choices) => `<div style="max-width: ${choices.size}px">
  <p id="status" role="status"></p>
  <p id="hand"></p>
  <button type="button" id="next">${NEXT_WORDS[choices.lang]}</button>
</div>
<script type="module">
  import { ${NAMES} } from "${CDN}";

  let game = ${start(choices)};
  const draw = () => {
    document.querySelector("#status").textContent = trainStatus(game, "${choices.lang}", 0);
    document.querySelector("#hand").textContent = game.hands[0].map(tileWords).join(" ");
    document.querySelector("#next").disabled = game.phase === "finished";
  };
  document.querySelector("#next").addEventListener("click", () => {
    game = playTrain(game, computerMove(game)) ?? game;
    draw();
  });
  draw();
</script>`;

const module = (choices) => `import { ${NAMES} } from "${PACKAGE}";

let game = ${start(choices)}!;
const table = document.querySelector<HTMLElement>("#domino")!;
table.style.maxWidth = "${choices.size}px";
table.innerHTML = '<p role="status"></p><p></p><button type="button">${NEXT_WORDS[choices.lang]}</button>';
const [status, hand] = table.querySelectorAll("p");
const button = table.querySelector("button")!;
const draw = () => {
  status!.textContent = trainStatus(game, "${choices.lang}", 0);
  hand!.textContent = game.hands[0]!.map(tileWords).join(" ");
  button.disabled = game.phase === "finished";
};
button.addEventListener("click", () => {
  game = playTrain(game, computerMove(game)) ?? game;
  draw();
});
draw();`;

const react = (choices) => `import { ${NAMES} } from "${PACKAGE}";
import { useState } from "react";

export function Table() {
  const [game, setGame] = useState(() => ${start(choices)}!);
  const next = () => setGame((now) => playTrain(now, computerMove(now)) ?? now);
  return (
    <section style={{ maxWidth: ${choices.size} }}>
      <p role="status">{trainStatus(game, "${choices.lang}", 0)}</p>
      <p>{game.hands[0]!.map(tileWords).join(" ")}</p>
      <button type="button" onClick={next} disabled={game.phase === "finished"}>
        ${NEXT_WORDS[choices.lang]}
      </button>
    </section>
  );
}`;

const vue = (choices) => `<script setup lang="ts">
import { ${NAMES} } from "${PACKAGE}";
import { shallowRef } from "vue";

const game = shallowRef(${start(choices)}!);
const next = () => {
  game.value = playTrain(game.value, computerMove(game.value)) ?? game.value;
};
</script>

<template>
  <section style="max-width: ${choices.size}px">
    <p role="status">{{ trainStatus(game, "${choices.lang}", 0) }}</p>
    <p>{{ game.hands[0]!.map(tileWords).join(" ") }}</p>
    <button type="button" :disabled="game.phase === 'finished'" @click="next">${NEXT_WORDS[choices.lang]}</button>
  </section>
</template>`;

const svelte = (choices) => `<script lang="ts">
  import { ${NAMES} } from "${PACKAGE}";

  let game = $state.raw(${start(choices)}!);
  const next = () => {
    game = playTrain(game, computerMove(game)) ?? game;
  };
</script>

<section style="max-width: ${choices.size}px">
  <p role="status">{trainStatus(game, "${choices.lang}", 0)}</p>
  <p>{game.hands[0]!.map(tileWords).join(" ")}</p>
  <button type="button" disabled={game.phase === "finished"} onclick={next}>${NEXT_WORDS[choices.lang]}</button>
</section>`;

const angular = (choices) => `import { Component, signal } from "@angular/core";
import { ${NAMES} } from "${PACKAGE}";

@Component({
  selector: "app-table",
  standalone: true,
  template: \`<section style="max-width: ${choices.size}px">
    <p role="status">{{ status() }}</p>
    <p>{{ hand() }}</p>
    <button type="button" [disabled]="game().phase === 'finished'" (click)="next()">${NEXT_WORDS[choices.lang]}</button>
  </section>\`,
})
export class TableComponent {
  game = signal(${start(choices)}!);
  status = () => trainStatus(this.game(), "${choices.lang}", 0);
  hand = () => this.game().hands[0]!.map(tileWords).join(" ");
  next() {
    this.game.update((now) => playTrain(now, computerMove(now)) ?? now);
  }
}`;

const iframe = (choices, base) => `<iframe
  src="${embedAddress(choices, base).replace(/&/g, "&amp;")}"
  title="Mexican Train: Domino"
  width="${choices.size}"
  height="${frameHeight(choices.players)}"
  loading="lazy"
  style="border: 0; max-width: 100%"
></iframe>`;

const WRITERS = { html, module, react, vue, angular, svelte, iframe };

export const snippet = (kind, choices, base = SITE) => WRITERS[kind](choices, base);
