import { mkdirSync, writeFileSync } from "node:fs";

// The Alarm Clock's Funniest Excuse — one line, at most 100 characters,
// spoken by the clock itself as its excuse for failing to wake its owner.
// Final pick after scoring three candidates against the judge's brief
// (funniest clock-voiced excuse, first-read twist, fresh take on snooze
// material): the clock insists it DID ring — the owner's own snoring
// harmonized with its beeping and the two accidentally became a lullaby,
// which is causally why the owner kept sleeping. Defensive, musical,
// and entirely the owner's fault.
const EXCUSE: string =
  "I rang at 7, but your snoring harmonized with my beeping and we accidentally became a lullaby.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
console.log(`wrote ${EXCUSE.length} chars`);
