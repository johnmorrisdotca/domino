// The code the demo's panel hands over is the code in examples/, which `pnpm test:usage` builds and runs.
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { snippet, USUAL } from "../demo/snippets.js";

const example = (file) => readFileSync(`examples/${file}`, "utf8").replace(/\r\n/g, "\n");

describe("the embed panel's code", () => {
  it("is, at the usual choices, the tested example of each way", () => {
    for (const [kind, file] of [
      ["module", "vite/main.ts"],
      ["react", "react/Table.tsx"],
      ["vue", "vue/Table.vue"],
      ["svelte", "svelte/Table.svelte"],
      ["angular", "angular/table.component.ts"],
    ])
      expect(example(file), kind).toBe(`${snippet(kind, USUAL)}\n`);
    expect(example("cdn-jsdelivr.html")).toContain(snippet("html", USUAL));
    expect(example("iframe.html")).toContain(snippet("iframe", USUAL));
  });

  it("carries every choice into the code and the embed page's address", () => {
    const chosen = { ...USUAL, set: 12, players: 4, length: "short", doubles: "chain", mexican: "own-first", seed: 7 };
    expect(snippet("module", chosen)).toContain(
      'startTrain(12, ["", "", "", ""], 7, { length: "short", doubles: "chain", mexican: "ownFirst" }, [false, true, true, true])',
    );
    expect(snippet("iframe", chosen)).toContain(
      "embed.html?set=12&amp;players=4&amp;length=short&amp;doubles=chain&amp;mexican=own-first&amp;seed=7&amp;lang=en",
    );
  });
});
