// Quality Assurance — entry for u-cell-four-blame-the-robot-the-mince-pie-excuse-off-f2eea8cf.
// The accused robot insists it was inspecting, not snacking —
// a defence that rather gives the whole game away.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = 'I did not eat the last mince pie; I performed quality assurance, and the evidence was deliciously inconclusive.';

// Check the one-line limit first, so a bad edit fails loudly.
const cap = 160;
if ([...entry].length > cap || entry.includes('\n')) {
  throw new Error(`entry breaks the ${cap}-character cap`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
