// The table as a page shows it: the status, the trains, your hand and the buttons. The demo and the embed page both draw with it.
import {
  endsOf,
  laidEnds,
  legalPlays,
  mexicanOf,
  openEnd,
  trainMoves,
  trainName,
  trainNews,
  trainStatus,
} from "./dist/index.js";

const $ = (id) => document.getElementById(id);

/** One tile as an element: its two ends as numbers on a divided face. */
function tile(a, b, { button = false, laid = false } = {}) {
  const el = document.createElement(button ? "button" : "span");
  el.className = `tile${laid ? " laid" : ""}`;
  if (button) el.type = "button";
  el.dataset.ends = `${a}-${b}`;
  if (a === b) el.dataset.double = "true";
  const left = document.createElement("b");
  left.textContent = String(a);
  const divide = document.createElement("i");
  const right = document.createElement("b");
  right.textContent = String(b);
  el.append(left, " ", divide, " ", right);
  return el;
}

export function drawTable(game, { lang, t, chosen, onTile, onMove, onAgain }) {
  const mine = game.toPlay === 0 && game.phase === "playing";
  const legal = mine ? legalPlays(game) : [];
  const moves = game.phase === "finished" ? [] : trainMoves(game);
  const mexican = mexicanOf(game);

  $("info").textContent =
    `${t("round", { n: game.round + 1, total: game.rounds, engine: game.engine })} · ${t("boneyard", { n: game.boneyard.length })}`;

  // The status line: whose move it is, and what is wanted of a person. Choosing which train a tile goes on is the page's own step.
  $("status").textContent =
    mine && chosen !== null && moves[0]?.kind === "play" ? t("yourTurnChoose") : trainStatus(game, lang, 0);
  // What just happened.
  $("news").textContent = trainNews(game, lang, 0);

  // The trains: every seat's own, then the Mexican Train.
  const canLayTo = new Set(chosen === null ? [] : legal.filter((one) => one.tile === chosen).map((one) => one.train));
  const rows = game.trains.map((train, index) => {
    const row = document.createElement("div");
    row.className = "train";
    row.dataset.train = String(index);
    row.dataset.open = String(train.open);
    row.dataset.turn = String(game.phase === "playing" && game.toPlay === index);
    const head = document.createElement("div");
    head.className = "train-head";
    const name = document.createElement("b");
    name.textContent = trainName(game, index, lang, 0);
    const meta = document.createElement("span");
    meta.textContent =
      index === mexican
        ? t("open")
        : `${t("tilesLeft", { n: game.hands[index].length })} · ${t(train.open ? "open" : "closed")}`;
    head.append(name, meta);
    const line = document.createElement("div");
    line.className = "train-line";
    line.append(tile(game.engine, game.engine, { laid: true }));
    for (const one of train.laid) {
      const [from, to] = laidEnds(one);
      line.append(tile(from, to, { laid: true }));
    }
    const end = document.createElement("span");
    end.className = "need";
    end.textContent = t("needs", { n: openEnd(game, index) });
    line.append(end);
    if (canLayTo.has(index)) {
      const lay = document.createElement("button");
      lay.type = "button";
      lay.className = "fam-button lay";
      lay.dataset.primary = "true";
      lay.dataset.testid = "lay";
      lay.textContent = t("layHere");
      lay.addEventListener("click", () => onMove({ kind: "play", tile: chosen, train: index }));
      line.append(lay);
    }
    row.append(head, line);
    return row;
  });
  $("trains").replaceChildren(...rows);

  // Your hand, the tiles that may be laid lifted.
  const hand = [...game.hands[0]].sort((x, y) => {
    const [xl, xh] = endsOf(x);
    const [yl, yh] = endsOf(y);
    return xh - yh || xl - yl;
  });
  $("hand").replaceChildren(
    ...hand.map((domino) => {
      const [low, high] = endsOf(domino);
      const button = tile(high, low, { button: true });
      const playable = legal.some((one) => one.tile === domino);
      button.disabled = !playable;
      button.dataset.playable = String(playable);
      if (chosen === domino) button.setAttribute("aria-pressed", "true");
      button.addEventListener("click", () => onTile(domino));
      return button;
    }),
  );

  // The buttons the situation wants.
  const bar = [];
  const press = (label, move, strong = false) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "fam-button";
    if (strong) button.dataset.primary = "true";
    button.textContent = label;
    button.addEventListener("click", () => onMove(move));
    bar.push(button);
  };
  if (game.phase === "roundOver") press(t("nextRound"), { kind: "next" }, true);
  else if (game.phase === "finished") {
    const again = document.createElement("button");
    again.type = "button";
    again.className = "fam-button";
    again.dataset.primary = "true";
    again.textContent = t("again");
    again.addEventListener("click", onAgain);
    bar.push(again);
  } else if (mine && moves[0]?.kind === "draw") press(t("draw"), { kind: "draw" }, true);
  else if (mine && moves[0]?.kind === "pass") press(t("pass"), { kind: "pass" }, true);
  $("moves").replaceChildren(...bar);
}
