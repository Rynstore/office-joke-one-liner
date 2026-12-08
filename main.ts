// The One-Sentence Office Joke-Off — make.fun entry (Node 22, standard library only).
// Your program writes one text to /output/entry.txt: one original office-life joke,
// a single sentence, 1 to 199 characters. Outside the grader's container,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const JOKE =
  "Our manager finally unmuted himself in the stand-up, and it turned out he'd been talking to his cat for three weeks.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });

// Gate check (matches the competition rules): one sentence, 1–199 chars.
if (JOKE.length < 1 || JOKE.length > 199 || JOKE.split('.').filter(Boolean).length !== 1) {
  throw new Error(`Joke must be one sentence of 1-199 characters, got ${JOKE.length} chars.`);
}
writeFileSync(join(out, 'entry.txt'), JOKE, 'utf8');
console.log(`Wrote ${JOKE.length}-character joke to ${join(out, 'entry.txt')}`);
