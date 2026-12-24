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
