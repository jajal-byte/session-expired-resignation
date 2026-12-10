import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const opening = 'Session expired while you rewrote your resignation email to sound polite;';
const consequence = ' we discarded the polite draft';
const punchline = ' and helpfully sent version one from 2:14 a.m.';
const sentence = [opening, consequence, punchline].join('');
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, 'entry.txt'), sentence, 'utf8');
