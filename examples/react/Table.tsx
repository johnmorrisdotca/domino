import { computerMove, playTrain, startTrain, tileWords, trainStatus } from "@johnmorrisdotca/domino";
import { useState } from "react";

export function Table() {
  const [game, setGame] = useState(() => startTrain(9, ["", "", ""], 2026, { length: "full", doubles: "one", mexican: "any" }, [false, true, true])!);
  const next = () => setGame((now) => playTrain(now, computerMove(now)) ?? now);
  return (
    <section style={{ maxWidth: 480 }}>
      <p role="status">{trainStatus(game, "en", 0)}</p>
      <p>{game.hands[0]!.map(tileWords).join(" ")}</p>
      <button type="button" onClick={next} disabled={game.phase === "finished"}>
        Next move
      </button>
    </section>
  );
}
