import { startTrain, type TrainGame, tileWords } from "@johnmorrisdotca/domino";

const game: TrainGame = startTrain(9, ["", "", ""], 2026)!;
console.log(game.hands[0]!.map(tileWords).length, game.set);

// @ts-expect-error a set is a number, not a word
const wrong: string = game.set;
console.log(typeof wrong);
