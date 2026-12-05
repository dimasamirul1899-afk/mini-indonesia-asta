import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = "In Indonesia, pull up a plastic stool beside the satay grill: the cook fans the coals, turns your skewers, and asks how long you're staying.";
const count = Array.from(entry).length;
if (count < 1 || count > 280 || !entry.trim() || /[\r\n\u0085\u2028\u2029]/u.test(entry)) {
  throw new Error('Entry must be one nonblank line of 1–280 characters.');
}
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), entry, 'utf8');
console.log(`Character count: ${count}`);
