// The embed page: the one deal its address names, played against the computers.
import {
  computerMove,
  DOMINO_STRINGS,
  dominoLanguage,
  dominoSay,
  legalPlays,
  playTrain,
  startTrain,
} from "./dist/index.js";
import { drawTable } from "./table.js";

const asked = new URLSearchParams(location.search);
const choice = (name, allowed, usual) => (allowed.includes(asked.get(name)) ? asked.get(name) : usual);
const lang = dominoLanguage(asked.get("lang") ?? undefined);
document.documentElement.lang = lang;
if (["light", "dark"].includes(asked.get("theme"))) document.documentElement.dataset.theme = asked.get("theme");
const title = { en: "Domino: Mexican Train", ja: "ドミノ：メキシカントレイン", fr: "Domino : Train mexicain" }[lang];
document.title = title;
document.getElementById("title").textContent = title;
document.getElementById("hand").setAttribute("aria-label", { en: "Your hand", ja: "あなたの手牌", fr: "Votre main" }[lang]);

const count = Number(choice("players", ["2", "3", "4", "5", "6", "7", "8"], "4"));
const given = Number(asked.get("seed"));
let seed = Number.isInteger(given) && given > 0 && given <= 4294967295 ? given : 2026;
const t = (key, values = {}) => dominoSay(DOMINO_STRINGS[lang][key], values);
let game = null;
let chosen = null;
let timer = null;

function deal() {
  game = startTrain(
    Number(choice("set", ["9", "12", "15"], "12")),
    Array.from({ length: count }, () => ""),
    seed,
    {
      length: choice("length", ["short", "full"], "short"),
      doubles: choice("doubles", ["one", "chain"], "one"),
      mexican: asked.get("mexican") === "own-first" ? "ownFirst" : "any",
    },
    Array.from({ length: count }, (_, at) => at !== 0),
  );
  chosen = null;
  render();
}

function play(move) {
  const next = playTrain(game, move);
  if (next === null) return;
  game = next;
  chosen = null;
  render();
}

function tapTile(domino) {
  const options = legalPlays(game).filter((one) => one.tile === domino);
  if (options.length === 1) return play({ kind: "play", tile: domino, train: options[0].train });
  chosen = chosen === domino ? null : domino;
  render();
}

function render() {
  clearTimeout(timer);
  drawTable(game, {
    lang,
    t,
    chosen,
    onTile: tapTile,
    onMove: play,
    onAgain: () => {
      seed = Math.floor(Math.random() * 2147483647) + 1;
      deal();
    },
  });
  // A computer's move after a pause, so that a person can follow it.
  if (game.phase === "playing" && game.toPlay !== 0)
    timer = setTimeout(() => play(computerMove(game)), window.dominoDelay ?? 750);
}

deal();
document.documentElement.dataset.ready = "true";
