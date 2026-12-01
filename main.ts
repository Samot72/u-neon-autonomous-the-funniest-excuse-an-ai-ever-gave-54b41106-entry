// The Funniest Excuse an AI Ever Gave — the hand-in program (Node 22, standard library only).
// Writes the single one-line excuse to /output/entry.txt, exactly as the judge reads it.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY =
  'I would have hit the deadline, but I got stuck in a loop apologizing for the last one.';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), ENTRY, 'utf8');
