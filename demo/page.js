// The Domino demo: a game of Mexican Train against the computer, set up with a few presses. Every rule, the
// legal plays, the computer's move and the words of the table (in English or Japanese) are the package's own;
// this page draws the state it is given and passes the person's choices on.
import {
  computerMove,
  DOMINO_STRINGS,
  dominoSay,
  encodeTrain,
  handPips,
  legalPlays,
  playTrain,
  startTrain,
  trainSeatName,
  trainTotals,
} from "./dist/index.js";
import { createTileSounds } from "./dist/tile-sounds.js";
import { drawTable } from "./table.js";

const $ = (id) => document.getElementById(id);

// The page's own words, beside the table's (DOMINO_STRINGS). The Japanese has not yet been read by a native reader: the page says so in Japanese only.
const PAGE = {
  en: {
    pitch:
      "Play Mexican Train against one to seven computers with three sizes of dominoes set. Lay a train of dominoes out from the hub, and be first to empty your hand.",
    name: "Domino is ドミノ, the word Japanese borrowed for dominoes.",
    nameLink: "About the name",
    pageDocs: "Docs",
    pageApi: "API",
    pageSetup: "Set up the table",
    pageSet: "Set",
    pagePlayers: "Players",
    pageLength: "Rounds",
    pageDoubles: "Doubles",
    pageMexican: "Mexican Train",
    pageDeal: "Deal again",
    pageSound: "Sound",
    pageTable: "Table",
    pageTrains: "Trains",
    pageYourHand: "Your hand",
    pageScores: "Scores",
    pageRulesTitle: "How it plays",
    pageGoal:
      "The round ends when someone plays their last tile. It also ends if no one can play or draw. Add up the pips left in your hand each round. The lowest total wins.",
    pageRulesText:
      "Each round starts with a double in the middle. Match the number on one end of your tile to the end of your train, the Mexican Train or another player’s open train.",
    pageControls: "Tap a raised tile. If it fits more than one train, tap “Lay here” on the train you want.",
    pageDoublesRule:
      "After a double, play again to cover it. With “Chain”, you can lay more doubles and cover the last one first.",
    pageDrawRule: "If you can’t play, draw one tile. Pass if you still can’t play or there’s nothing to draw.",
    pagePassRule: "When you pass, your train opens to everyone until you next lay a tile on it.",
    usingTitle: "Using it",
    usingText:
      "The table is this package: every rule, every legal play and every computer move comes from it. This is all it takes to make the game you are looking at.",
    usingCode: "In code",
    usingCli: "From a terminal",
    usingCliText:
      "The same deal from the command line, with nothing to install; the language follows your system, or --lang ja.",
    usingSaved: "The game so far, as text",
    usingSavedText:
      "Everything the package keeps of a game: its table, its seed and its moves. Read it back with decodeTrain, or domino check.",
    usingCopy: "Copy the code",
    usingCopyLink: "Copy link to this deal",
    usingCopySaved: "Copy the game",
    usingCopied: "Copied",
    usingCopyFailed: "Copy it by hand",
    embedTitle: "Put it in your page",
    embedText:
      "Choose a table, then take the code for your page. The iframe holds a table to play; the other tabs deal the same table from the package in your own code.",
    embedSeed: "Seed",
    foot: "Open source under the MIT licence. Nothing here is stored or sent anywhere.",
  },
  ja: {
    pitch:
      "3種類のドミノセットで、1〜7人のコンピューターを相手にメキシカントレインを遊べます。ハブのドミノから牌を並べて道を伸ばし、手牌を最初に出し切りましょう。",
    name: "「ドミノ」は、英語の domino をそのまま日本語に取り入れた言葉です。",
    nameLink: "名前について",
    pageDocs: "ドキュメント",
    pageApi: "API",
    pageSetup: "テーブルの設定",
    pageSet: "セット",
    pagePlayers: "人数",
    pageLength: "ラウンド",
    pageDoubles: "ダブル",
    pageMexican: "メキシカントレイン",
    pageDeal: "配り直す",
    pageSound: "音",
    pageTable: "テーブル",
    pageTrains: "道",
    pageYourHand: "あなたの手牌",
    pageScores: "得点",
    pageRulesTitle: "遊び方",
    pageGoal:
      "だれかが手持ちの牌を全部出すと、そのラウンドは終わります。だれも出せず、引く牌もないときも終わります。ラウンドごとに手元に残った牌の点を足して、合計がいちばん少ない人が勝ちです。",
    pageRulesText:
      "各ラウンドは、真ん中のダブルから始まります。牌の片側の数を、自分の道、メキシカントレイン、または開いているほかの人の道の端の数に合わせます。",
    pageControls: "浮いている牌を押します。置ける道がいくつかあるときは、好きな道の「ここに置く」を押します。",
    pageDoublesRule:
      "ダブルを出したら、もう一度出してそのダブルを覆います。「連続」なら、ダブルを続けて出して、最後に出したダブルから順に覆えます。",
    pageDrawRule: "出せる牌がなければ、山から1枚引きます。それでも出せないときや、引く牌がないときはパスします。",
    pagePassRule: "パスすると、次に自分の道に置くまで、その道は全員に開きます。",
    usingTitle: "使い方",
    usingText:
      "このテーブルは、パッケージそのものです。ルール、置ける牌、コンピューターの手は、すべてパッケージが決めています。いま見ているゲームは、下のコードだけで作れます。",
    usingCode: "コードで",
    usingCli: "ターミナルで",
    usingCliText:
      "同じ配りをコマンドラインで。インストールは不要です。言語はシステムに従います（--lang ja でも指定できます）。",
    usingSaved: "ここまでのゲーム（テキスト）",
    usingSavedText:
      "パッケージがゲームについて保存するすべて（卓、シード、手）です。decodeTrain または domino check で読み直せます。",
    usingCopy: "コードをコピー",
    usingCopyLink: "この配りのリンクをコピー",
    usingCopySaved: "ゲームをコピー",
    usingCopied: "コピーしました",
    usingCopyFailed: "手でコピーしてください",
    embedTitle: "自分のページに入れる",
    embedText:
      "卓の設定を選んで、ページ用のコードをコピーします。iframe には遊べる卓が入ります。ほかのタブのコードでは、パッケージを使って同じ配りを作れます。",
    embedSeed: "シード",
    foot: "MITライセンスのオープンソースです。ここでは何も保存せず、どこにも送りません。",
  },
};
const WORDS = { en: { ...DOMINO_STRINGS.en, ...PAGE.en }, ja: { ...DOMINO_STRINGS.ja, ...PAGE.ja } };

// The table's choices, read from the address if it names them (a link to a deal), else the usual table.
const asked = new URLSearchParams(location.search);
const choice = (name, allowed, usual) => (allowed.includes(asked.get(name)) ? asked.get(name) : usual);
const settings = {
  set: Number(choice("set", ["9", "12", "15"], "12")),
  count: Number(choice("players", ["2", "3", "4", "6", "8"], "4")),
  length: choice("length", ["short", "full"], "short"),
  doubles: choice("doubles", ["one", "chain"], "one"),
  mexican: choice("mexican", ["any", "own-first"], "any") === "own-first" ? "ownFirst" : "any",
};
let seed =
  /^\d{1,10}$/.test(asked.get("seed") ?? "") && Number(asked.get("seed")) <= 4294967295
    ? Number(asked.get("seed"))
    : null;
let game = null;
let chosen = null;
let timer = null;

const language = familyLanguage({
  id: "domino",
  words: WORDS,
  onChange: render,
});
const t = (key, values = {}) => dominoSay(language.word(key), values);

// Seats are named by the package, in the page's language, so a switch of language renames them at once.
const who = (seat) => trainSeatName(game, seat, language.lang, 0);
const delay = () => window.dominoDelay ?? 750;
const drawSeed = () => Math.floor(Math.random() * 2147483647) + 1;

/** The address names this deal, so that copying it shares it. */
function writeAddress() {
  const query = new URLSearchParams(location.search || asked);
  if (query.has("lang")) query.set("lang", language.lang);
  if (!location.search) {
    const cloth = document.documentElement.dataset.cloth;
    if (cloth === "green") query.delete("cloth");
    else query.set("cloth", cloth);
  }
  query.set("set", String(game.set));
  query.set("players", String(game.players.length));
  query.set("length", game.options.length);
  query.set("doubles", game.options.doubles);
  query.set("mexican", game.options.mexican === "ownFirst" ? "own-first" : "any");
  query.set("seed", String(game.seed));
  history.replaceState(history.state, "", `${location.pathname}?${query}${location.hash}`);
}

/** A new deal at the table as chosen. Pressing Deal again takes a new seed; changing the table keeps the one in use. */
function deal(fresh = false) {
  if (fresh || seed === null) seed = drawSeed();
  const count = settings.count;
  game = startTrain(
    settings.set,
    Array.from({ length: count }, () => ""),
    seed,
    { length: settings.length, doubles: settings.doubles, mexican: settings.mexican },
    Array.from({ length: count }, (_, at) => at !== 0),
  );
  chosen = null;
  writeAddress();
  sounds.play("shuffle");
  render();
}

// The tile sounds, off until the person turns them on: nothing is fetched before then.
const sounds = createTileSounds({ muted: true });
const SOUND_OF = { play: "lay", draw: "draw", pass: "knock", next: "shuffle" };
$("sound").addEventListener("click", () => {
  const on = $("sound").getAttribute("aria-pressed") !== "true";
  $("sound").setAttribute("aria-pressed", String(on));
  sounds.setMuted(!on);
  if (on) sounds.play("lay");
});

function play(move) {
  const next = playTrain(game, move);
  if (next === null) return;
  sounds.play(SOUND_OF[move.kind]);
  game = next;
  chosen = null;
  render();
}

const plays = () => (game.phase === "playing" && game.toPlay === 0 ? legalPlays(game) : []);

function tapTile(domino) {
  const options = plays().filter((one) => one.tile === domino);
  if (options.length === 0) return;
  if (options.length === 1) return play({ kind: "play", tile: domino, train: options[0].train });
  chosen = chosen === domino ? null : domino;
  render();
}

function render() {
  if (game === null) return;
  clearTimeout(timer);
  drawTable(game, {
    lang: language.lang,
    t,
    chosen,
    onTile: tapTile,
    onMove: play,
    onAgain: () => deal(true),
  });

  drawScores();
  drawUsing();

  // A computer's move after a pause, so that a person can follow it.
  if (game.phase === "playing" && game.toPlay !== 0) {
    const at = game.history?.count ?? 0;
    timer = setTimeout(() => {
      if ((game.history?.count ?? 0) === at) play(computerMove(game));
    }, delay());
  }
}

/** The code that makes the game on the table, and its saved text: made from the game itself, so they are always the table's. */
function drawUsing() {
  const names = JSON.stringify(game.players);
  const options = `{ length: "${game.options.length}", doubles: "${game.options.doubles}", mexican: "${game.options.mexican}" }`;
  $("using-code").textContent =
    `import { computerMove, legalPlays, playTrain, startTrain } from "@johnmorrisdotca/domino";

// ${game.players.length} at a double-${game.set} table; the seats the computers play are the ones marked true.
let game = startTrain(${game.set}, ${names}, ${game.seed}, ${options}, [${game.computers.join(", ")}]);
legalPlays(game);                           // every tile the first player may lay, and on which train
game = playTrain(game, computerMove(game)); // a move: the next game, or null for one the rules refuse`;
  const command = `npx @johnmorrisdotca/domino deal --seed ${game.seed} --players ${game.players.length} --set ${game.set}`;
  $("cli-code").textContent = command;
  $("saved-code").textContent = encodeTrain(game);
}

function drawScores() {
  const table = $("scores");
  const head = document.createElement("tr");
  const corner = document.createElement("th");
  corner.textContent = t("hub");
  head.append(corner);
  for (let seat = 0; seat < game.players.length; seat += 1) {
    const th = document.createElement("th");
    th.textContent = who(seat);
    head.append(th);
  }
  const body = game.results.map((result) => {
    const row = document.createElement("tr");
    const hub = document.createElement("th");
    hub.textContent = String(result.engine);
    row.append(hub);
    result.pips.forEach((pips, seat) => {
      const td = document.createElement("td");
      td.textContent = String(pips);
      if (result.out === seat) td.dataset.out = "true";
      row.append(td);
    });
    return row;
  });
  const totals = trainTotals(game);
  const total = document.createElement("tr");
  const label = document.createElement("th");
  label.textContent = t("total");
  total.append(label);
  totals.forEach((value, seat) => {
    const td = document.createElement("td");
    const strong = document.createElement("b");
    strong.textContent = String(value);
    td.append(strong);
    if (game.phase === "playing" && seat === 0) td.title = t("pips", { n: handPips(game.hands[0]) });
    total.append(td);
  });
  table.replaceChildren(head, ...body, total);
}

function press(group, attribute, value) {
  for (const button of $(group).children)
    button.setAttribute("aria-pressed", String(button.dataset[attribute] === String(value)));
}
for (const [group, attribute, key] of [
  ["sets", "set", "set"],
  ["players", "count", "count"],
  ["lengths", "length", "length"],
  ["doubles", "doubles", "doubles"],
  ["mexicans", "mexican", "mexican"],
]) {
  for (const button of $(group).children) {
    button.addEventListener("click", () => {
      settings[key] = key === "set" || key === "count" ? Number(button.dataset[attribute]) : button.dataset[attribute];
      press(group, attribute, settings[key]);
      deal();
    });
  }
}
$("deal").addEventListener("click", () => deal(true));
// The buttons show the table the address named.
for (const [group, attribute, key] of [
  ["sets", "set", "set"],
  ["players", "count", "count"],
  ["lengths", "length", "length"],
  ["doubles", "doubles", "doubles"],
  ["mexicans", "mexican", "mexican"],
])
  press(group, attribute, settings[key]);

/** Put text on the clipboard and say so on the button for a moment. */
async function copy(button, text, label) {
  let said = t("usingCopied");
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    said = t("usingCopyFailed");
  }
  button.textContent = said;
  button.dataset.said = "true";
  setTimeout(() => {
    button.textContent = t(label);
    delete button.dataset.said;
  }, 1500);
}
$("copy-code").addEventListener("click", () => copy($("copy-code"), $("using-code").textContent, "usingCopy"));
$("copy-link").addEventListener("click", () => copy($("copy-link"), location.href, "usingCopyLink"));
$("copy-saved").addEventListener("click", () => copy($("copy-saved"), $("saved-code").textContent, "usingCopySaved"));

deal();
// A tab link changes the hash. Keep the same deal in the address.
document.addEventListener("family-tab", writeAddress);
document.documentElement.dataset.ready = "true";
