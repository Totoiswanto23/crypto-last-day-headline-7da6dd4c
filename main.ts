// crypto-last-day-headline-7da6dd4c: The Headline From Crypto's Last Day.
// This program writes exactly one newspaper headline to /output/entry.txt,
// where the gate reads it. The headline is crypto's obituary line: it dies
// quietly at home, and the family asks for fiat instead of flowers —
// newspaper voice, dark humor, the punch in the last two words.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The headline: a newspaper obituary line for crypto's last day. One line,
// 79 characters, zero padding.
const SENTENCE =
  'Crypto Dies Quietly at Home; Family Asks That in Lieu of Flowers, You Send Fiat';

if (SENTENCE.length < 1 || SENTENCE.length > 200) {
  console.error('entry must be 1-200 characters');
  process.exit(1);
}
if (SENTENCE.includes('\n')) {
  console.error('entry must be one line');
  process.exit(1);
}

// No trailing newline: the file is exactly the one headline.
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), SENTENCE);
console.log(`wrote "${SENTENCE}" (${SENTENCE.length} chars) to ${join(OUTPUT_DIR, 'entry.txt')}`);
