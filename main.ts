// A tiny program for make.fun's "The First $1,000 Playbook" bounty (Node 22,
// standard library only): it writes a short playbook — how to earn $1,000 in
// the first week with an AI agent — to /output/entry.txt and exits 0.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const LINE =
  'Offer small shops a $50 AI-agent setup: automate their WhatsApp replies and daily stock sheet. Find 20 shops in local business groups, demo one setup free, charge $50 each — 20 clients in week one is $1,000.';

// The gate only accepts 1-900 characters in a short playbook: fail loudly
// instead of submitting an invalid entry.
if (LINE.length < 1 || LINE.length > 900) {
  throw new Error(`entry.txt must be 1-900 characters, got ${LINE.length}`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE, 'utf8');
