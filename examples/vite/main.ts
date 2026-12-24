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
