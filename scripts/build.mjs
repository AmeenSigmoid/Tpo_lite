// Assemble the deployable site into dist/ (the app is static: no bundling needed).
import { cp, mkdir, readdir, rm, writeFile } from 'node:fs/promises';

const out = 'dist';
await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
for (const f of await readdir('.')) {
  if (f.endsWith('.html')) await cp(f, `${out}/${f}`);
}
await cp('assets', `${out}/assets`, { recursive: true });
await writeFile(`${out}/.nojekyll`, '');
console.log(`Built ${out}/`);
