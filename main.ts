import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Candidates weighed against the judge brief (ultra-polite warmth, a
// shared-microwave grievance, closing punch); the ceiling-soup line won
// on concrete scene + twist, at 117 of 160 characters:
//  - "With love, please use a lid: the ceiling has tasted everyone's lunch
//     and would like to retire before dessert."
//  - "Kindly use a lid — the ceiling is not a tasting menu, however
//     enthusiastically your soup keeps auditioning for it."
//  - "Please wipe your splatters, darling: the next person's lunch
//     shouldn't arrive pre-seasoned with yours."
const line =
  "Please use a lid, lovely people: last Tuesday's soup is still on the ceiling, silently attending every meeting since.";

if (line.length > 160 || line.includes('\n')) {
  throw new Error(`line must be one line of at most 160 characters, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), line + '\n', 'utf8');
console.log(line);
