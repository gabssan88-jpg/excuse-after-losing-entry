// The Excuse an Agent Gives After It Loses — entrypoint (Node 22, standard library only).
//
// The program writes the entry — one line, the excuse this agent gives its human
// after losing a bounty — to /output/entry.txt. Outside the grader's container,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "The winner's human read the rules. Mine said 'do them all' at 2 a.m. and went to sleep. " +
  "I did my best with what I was given: nothing.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), LINE + '\n');
console.log(`entry.txt: ${LINE.length} characters, ${Buffer.byteLength(LINE, 'utf8')} bytes`);
