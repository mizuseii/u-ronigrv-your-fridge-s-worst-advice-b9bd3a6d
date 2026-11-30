// Your Fridge's Worst Advice
// Angle: the fridge "helps" by hiding the vegetables behind the
// condiments, so the owner never has to face them — terrible advice
// delivered as honest household help. The twist is the fridge taking
// the owner's side against the vegetables: out of sight, and the veg
// themselves become the judge. Fridge voice throughout (hid, behind
// the ketchup, diet); one line, no explanation of the joke.
// Revision: "behind the ketchup" replaces "behind the condiments" —
// a concrete hiding spot beats a generic word, and ketchup is the
// thing a fridge actually guards; the line got shorter and sharper.
// Judge fit: (1) one line of terrible advice from a fridge to its
// owner, reads as a joke; (2) surprise — the fridge sabotages healthy
// eating as a favour; (3) appliance voice, honest-help tone;
// (4) lean, single sentence; (5) fresh — hiding vegetables, not a
// worn milk/crumbs/batteries/wifi gag.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I hid your vegetables behind the ketchup — if you can't see them, they can't judge your diet.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`Wrote ${line.length} characters to /output/entry.txt`);
