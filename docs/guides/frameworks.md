---
title: React, Vue, Svelte and Angular
section: how-to
order: 16
description: Hold a game in the state of React, Vue, Svelte or Angular.
---

Domino has no component of its own: a game is a value you hold in state, and `playTrain` returns the next one. Each example shows whose turn it is, your hand, and a button that makes the next move.

## React

`Table.tsx`

```tsx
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
```

Mount it as usual.

```tsx
import { createRoot } from "react-dom/client";
import { Table } from "./Table";

createRoot(document.getElementById("root")!).render(<Table />);
```

## Vue

`Table.vue`

```vue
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
```

```ts no-check
import { createApp } from "vue";
import Table from "./Table.vue";

createApp(Table).mount("#app");
```

## Svelte

`Table.svelte` (Svelte 5)

```svelte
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
```

```ts no-check
import { mount } from "svelte";
import Table from "./Table.svelte";

mount(Table, { target: document.getElementById("app")! });
```

## Angular

`table.component.ts`

```ts no-check
import { Component, signal } from "@angular/core";
import { computerMove, playTrain, startTrain, tileWords, trainStatus } from "@johnmorrisdotca/domino";

@Component({
  selector: "app-table",
  standalone: true,
  template: `<section style="max-width: 480px">
    <p role="status">{{ status() }}</p>
    <p>{{ hand() }}</p>
    <button type="button" [disabled]="game().phase === 'finished'" (click)="next()">Next move</button>
  </section>`,
})
export class TableComponent {
  game = signal(startTrain(9, ["", "", ""], 2026, { length: "full", doubles: "one", mexican: "any" }, [false, true, true])!);
  status = () => trainStatus(this.game(), "en", 0);
  hand = () => this.game().hands[0]!.map(tileWords).join(" ");
  next() {
    this.game.update((now) => playTrain(now, computerMove(now)) ?? now);
  }
}
```

```ts no-check
import "@angular/compiler";
import { provideZonelessChangeDetection } from "@angular/core";
import { bootstrapApplication } from "@angular/platform-browser";
import { TableComponent } from "./table.component";

void bootstrapApplication(TableComponent, { providers: [provideZonelessChangeDetection()] });
```

## Next.js, Nuxt, SvelteKit

The package touches nothing in the page when it is imported, so these components render on a server too. In Next.js's App Router the component file starts with `"use client"`.
