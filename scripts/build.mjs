// Assemble the deployable site into dist/ (static: no bundling needed).
// Version 1 is the root pages + assets/; version 2 is the single-page app in v2/.
import { cp, mkdir, readdir, rm, writeFile } from 'node:fs/promises';

const out = 'dist';
await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
for (const f of await readdir('.')) {
  if (f.endsWith('.html')) await cp(f, `${out}/${f}`);
}
await cp('assets', `${out}/assets`, { recursive: true });
await cp('v2', `${out}/v2`, { recursive: true });
await writeFile(`${out}/.nojekyll`, '');
console.log(`Built ${out}/`);
