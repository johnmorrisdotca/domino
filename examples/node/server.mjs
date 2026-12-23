// A server keeps a game as text, and takes a move only if the rules allow it. No DOM, no browser globals.
import { computerMove, decodeTrain, encodeTrain, playTrain, startTrain } from "@johnmorrisdotca/domino";

const saved = encodeTrain(startTrain(9, ["", "", ""], 2026));
const game = decodeTrain(saved);
console.log(playTrain(game, computerMove(game)) !== null, decodeTrain("{}"));
