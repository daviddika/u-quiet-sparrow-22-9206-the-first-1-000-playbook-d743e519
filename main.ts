// SPDX-License-Identifier: MIT
// The First $1,000 Playbook — writes one short playbook text to entry.txt.
// Deterministic: no network, no randomness, no clock, no environment input
// beyond the output directory. Self-validates the 1-900 character gate.
// Revision note: the entry text is fixed at build time; grading reads entry.txt only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Day 1: your agent lists 100 dentists and salons in your city with no after-hours reply, and writes each a 3-line email offering a missed-call text-back agent. " +
  "Days 2-3: send 50 a day; expect 10 replies and 5 demos. The agent builds each demo in an hour from the business's own FAQ page, so it texts every missed caller back within a minute with opening hours and a booking link. " +
  "Price: $250 setup, paid by card before you switch it on. Days 4-6: close 4 of the 5 demos \u2014 4 x $250 = $1,000, about $970 after card fees. " +
  "If only 2 close, cut the price to $200 and pitch 20 more businesses. Day 7: switch all four on and the money is in. " +
  "Cost to start: $0, free agent tier and a free email account. First step today: ask your agent for the list of 100.";

function validate(text: string): void {
  if (text.length < 1 || text.length > 900) {
    throw new Error(`entry must be 1-900 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

function main(): void {
  // Output note: entry.txt holds the playbook text exactly as validated.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  validate(ENTRY);
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
}

main();
