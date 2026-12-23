<script lang="ts">
  import { computerMove, playTrain, startTrain, tileWords, trainStatus } from "@johnmorrisdotca/domino";

  let game = $state.raw(startTrain(9, ["", "", ""], 2026, { length: "full", doubles: "one", mexican: "any" }, [false, true, true])!);
  const next = () => {
    game = playTrain(game, computerMove(game)) ?? game;
  };
</script>

<section style="max-width: 480px">
  <p role="status">{trainStatus(game, "en", 0)}</p>
  <p>{game.hands[0]!.map(tileWords).join(" ")}</p>
  <button type="button" disabled={game.phase === "finished"} onclick={next}>Next move</button>
</section>
