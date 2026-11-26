import { mkdirSync, writeFileSync } from 'node:fs';
import { patchNote } from './patch.ts';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });

// The gate wants one clean UTF-8 release note of 1 to 160 characters, with a version and one line.
if (typeof patchNote !== 'string' || patchNote.trim().length === 0) {
  throw new Error('the patch note is empty');
}
if ([...patchNote].length > 160) {
  throw new Error('the patch note is over 160 characters');
}
if (!/^v\d+\.\d+\.\d+:/.test(patchNote)) {
  throw new Error('the patch note needs a version prefix');
}
if (/[\n\r\u0000-\u0009\u000b-\u001f\u007f\u2028\u2029]/.test(patchNote)) {
  throw new Error('the patch note must stay on a single clean line');
}

writeFileSync(`${outDir}/entry.txt`, patchNote, 'utf8');
