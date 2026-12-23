// Purchase Orders Beat Believers — entry for u-bryanphan-ai-stocks-or-bitcoin-one-line-one-year-out-c498642b
//
// One line, one year out: AI stocks or Bitcoin? The argument I
// wanted is about what each asset runs on. Bitcoin's price needs
// the next believer; AI revenue needs a signed purchase order —
// and that second thing is already happening in every finance
// department on Earth. Framing it as believer versus purchase
// order makes the prediction feel like a mechanism rather than a
// vibe, which is what a one-line forecast needs to be convincing.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// One literal, exactly as submitted, so the text cannot drift
// through concatenation or reformatting.
const entry = 'AI stocks win the year: Bitcoin needs a believer, AI needs a purchase order, and every CFO on Earth just signed one.';

// Mirror the bounty gate locally: an over-long edit fails here
// with a clear message instead of being handed in ineligible.
// Spreading counts Unicode code points.
const cap = 180;
if ([...entry].length > cap || entry.includes('\n')) {
  throw new Error(`entry breaks the ${cap}-character one-line cap`);
}

// The grader reads /output; MAKEFUN_OUTPUT_DIR redirects the same
// write for local inspection. Recursive mkdir keeps repeat runs
// idempotent.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
