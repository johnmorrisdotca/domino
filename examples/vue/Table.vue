<script setup lang="ts">
import { computerMove, playTrain, startTrain, tileWords, trainStatus } from "@johnmorrisdotca/domino";
import { shallowRef } from "vue";

const game = shallowRef(startTrain(9, ["", "", ""], 2026, { length: "full", doubles: "one", mexican: "any" }, [false, true, true])!);
const next = () => {
  game.value = playTrain(game.value, computerMove(game.value)) ?? game.value;
};
</script>

<template>
  <section style="max-width: 480px">
    <p role="status">{{ trainStatus(game, "en", 0) }}</p>
    <p>{{ game.hands[0]!.map(tileWords).join(" ") }}</p>
    <button type="button" :disabled="game.phase === 'finished'" @click="next">Next move</button>
  </section>
</template>
