// The demo's "Put it in your page": kazoku-ui's embed panel, filled with this game's choices and code.
import "@johnmorrisdotca/kazoku-ui/embed-panel/define";
import { computerMove, playTrain, startTrain, tileWords, trainStatus } from "./dist/index.js";
import { embedAddress, NEXT_WORDS, snippet, USUAL } from "./snippets.js";

const panel = document.getElementById("embed-panel");
const options = document.getElementById("embed-options");
const seed = document.getElementById("embed-seed");
const lang = () => (document.documentElement.lang === "ja" ? "ja" : "en");
const choices = { ...USUAL };

const now = () => ({ ...choices, lang: lang() });

/** The picture the code makes: the same deal, its status, your hand and a button for the next move. */
function preview() {
  const at = now();
  let game = startTrain(
    at.set,
    Array.from({ length: at.players }, () => ""),
    at.seed,
    { length: at.length, doubles: at.doubles, mexican: at.mexican === "own-first" ? "ownFirst" : "any" },
    Array.from({ length: at.players }, (_, seat) => seat !== 0),
  );
  // The panel draws the picture inside its own shadow, where the page's stylesheet does not reach.
  const box = document.createElement("div");
  box.style.cssText = "display: grid; gap: 12px; align-content: start; padding: 12px; overflow-wrap: anywhere";
  const status = document.createElement("p");
  const hand = document.createElement("p");
  const next = document.createElement("button");
  next.type = "button";
  next.style.cssText = "font: inherit; min-height: 48px";
  next.textContent = NEXT_WORDS[at.lang];
  const draw = () => {
    status.textContent = trainStatus(game, at.lang, 0);
    hand.textContent = game.hands[0].map(tileWords).join(" ");
    next.disabled = game.phase === "finished";
  };
  next.addEventListener("click", () => {
    game = playTrain(game, computerMove(game)) ?? game;
    draw();
  });
  draw();
  box.append(status, hand, next);
  return box;
}

function refresh() {
  panel.setAttribute("lang", lang());
  for (const group of options.querySelectorAll("[data-choice]"))
    for (const button of group.children)
      button.setAttribute("aria-pressed", String(button.dataset.value === String(choices[group.dataset.choice])));
  panel.openHref = embedAddress(now(), "");
  panel.update();
}

for (const group of options.querySelectorAll("[data-choice]")) {
  const name = group.dataset.choice;
  for (const button of group.children)
    button.addEventListener("click", () => {
      choices[name] = name === "set" || name === "players" ? Number(button.dataset.value) : button.dataset.value;
      refresh();
    });
}
seed.addEventListener("input", () => {
  const value = seed.valueAsNumber;
  if (!Number.isInteger(value) || value < 1 || value > 2147483647) return;
  choices.seed = value;
  refresh();
});

panel.generate = ({ kind, size, preview: picture }) =>
  snippet(kind, { ...choices, size, lang: lang() }, picture ? "" : undefined);
panel.preview = ({ kind }) => (kind === "iframe" ? undefined : preview());
panel.credits = () =>
  lang() === "ja" ? "Domino は MIT ライセンスのオープンソースです。" : "Domino is open source under the MIT licence.";
new MutationObserver(refresh).observe(document.documentElement, { attributeFilter: ["lang"] });
refresh();
