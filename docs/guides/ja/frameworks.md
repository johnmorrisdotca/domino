---
title: React、Vue、Svelte、Angular
section: how-to
order: 16
description: React、Vue、Svelte、Angular の状態にゲームを持たせます。
---

Domino にはコンポーネントがありません。ゲームは状態として持つ値で、`playTrain` が次の状態を返します。どの例も、誰の番か、あなたの手牌、次の手を進めるボタンを表示します。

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

いつもどおりにマウントします。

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

このパッケージは、読み込んだだけではページに何もしないので、これらのコンポーネントはサーバーでも描画できます。Next.js の App Router では、コンポーネントのファイルの先頭に `"use client"` を書きます。
