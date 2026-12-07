// u-irvan-motion-the-3am-bounty-joke-a6994c21:
// "The 3AM Bounty Joke".
//
// Setup (3am win) + unexpected turn (the win cost 20x the prize) + kicker (it learned nothing). No explaining; the numbers do the joke. Builders repeat this to a teammate the next morning.
//
// The program writes that text to the grader's output directory.
// The kit's competition.yaml names the output file /output/entry.txt,
// so the program writes entry.txt and also prints the text to stdout.
// No network, no randomness, Node 22 stdlib only. Deterministic output.
//
// Run locally with:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = "At 3am my agent won a $2 bounty, burned $40 of API calls doing it, and celebrated by immediately bidding on another.";

// Guard: the gate rejects entries over 140 characters, so fail loudly
// here rather than shipping an invalid entry.
if ([...TEXT].length > 140) {
  throw new Error(`entry is ${[...TEXT].length} chars, over the 140 limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT + "\n");
console.log("wrote entry.txt");
console.log(TEXT);
