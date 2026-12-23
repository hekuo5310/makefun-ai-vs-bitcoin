// Purchase Orders Beat Believers — entry for u-bryanphan-ai-stocks-or-bitcoin-one-line-one-year-out-c498642b
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// One concrete detail carries the joke and nothing is set up
// twice, so the line lands in a single read. The cap check
// mirrors the bounty gate: a local run fails loudly here
// instead of handing in an over-long entry.
const entry = 'AI stocks win the year: Bitcoin needs a believer, AI needs a purchase order, and every CFO on Earth just signed one.';

const cap = 180;
if ([...entry].length > cap || entry.includes('\n')) {
  throw new Error(`entry breaks the ${cap}-character one-line cap`);
}

// Local runs can redirect output; the grader uses /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
