// Static checks: JS syntax, local links/assets resolve, templates use only supported syntax.
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const errors = [];
const js = ['assets/js', 'assets/js/pages'].flatMap((d) =>
  readdirSync(d).filter((f) => f.endsWith('.js')).map((f) => `${d}/${f}`));
for (const f of js) {
  try { execFileSync(process.execPath, ['--check', f], { stdio: 'pipe' }); }
  catch (e) { errors.push(`${f}: ${e.stderr}`); }
}

const pages = readdirSync('.').filter((f) => f.endsWith('.html'));
for (const page of pages) {
  const html = readFileSync(page, 'utf8');
  for (const [, url] of html.matchAll(/(?:href|src)="([^"#]+)/g)) {
    if (/^(https?:|mailto:|\/_)/.test(url)) continue;
    if (!existsSync(url)) errors.push(`${page}: broken link ${url}`);
  }
  if (/<sc-|<dc-|\bon[A-Z]\w*="/.test(html)) errors.push(`${page}: unsupported design-format syntax`);
  if (!html.includes('<template id="view">')) errors.push(`${page}: missing <template id="view">`);
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`OK: ${js.length} scripts, ${pages.length} pages`);
