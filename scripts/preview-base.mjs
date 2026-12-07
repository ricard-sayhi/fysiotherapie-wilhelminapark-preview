// Turns a production build into a preview that works under a sub-path (GitHub Pages project site).
// Usage: node scripts/preview-base.mjs dist /fysiotherapie-wilhelminapark-preview
// Rewrites root-relative URLs in HTML, CSS and JS, keeps canonical/og URLs on the real domain,
// and keeps the preview out of search engines (noindex on every page, robots.txt disallow).
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join, extname } from 'node:path';

const [dir = 'dist', base = ''] = process.argv.slice(2);
const b = base.replace(/\/$/, '');
if (!b.startsWith('/')) throw new Error('base must start with /');

async function* walk(d) {
  for (const e of await readdir(d, { withFileTypes: true })) {
    const p = join(d, e.name);
    if (e.isDirectory()) yield* walk(p); else yield p;
  }
}

// a "/" that starts a URL, not "//" and not already prefixed
const root = `/(?!/|${b.slice(1)}/)`;
const rules = {
  '.html': [
    [new RegExp(`((?:href|src|action|poster|data-src)=["'])${root}`, 'g'), `$1${b}/`],
    [new RegExp(`((?:srcset)=["'][^"']*)`, 'g'), (m) => m.replace(new RegExp(`(^|,\\s*|=["'])${root}`, 'g'), `$1${b}/`)],
    [new RegExp(`(url\\(["']?)${root}`, 'g'), `$1${b}/`],
    [/<meta name="robots" content="[^"]*">/g, ''],
    [/<head>/, '<head><meta name="robots" content="noindex, nofollow">'],
  ],
  '.css': [[new RegExp(`(url\\(["']?)${root}`, 'g'), `$1${b}/`]],
  '.js': [
    [new RegExp(`(["'\`])/(_astro|fonts|assets)/`, 'g'), `$1${b}/$2/`],
    [/\$\{location\.origin\}\/(_astro|fonts|assets)\//g, `\${location.origin}${b}/$1/`],
  ],
};

let n = 0;
for await (const f of walk(dir)) {
  const r = rules[extname(f)];
  if (!r) continue;
  let s = await readFile(f, 'utf8');
  const before = s;
  for (const [re, to] of r) s = s.replace(re, to);
  if (s !== before) { await writeFile(f, s); n++; }
}
await writeFile(join(dir, 'robots.txt'), 'User-agent: *\nDisallow: /\n');
await writeFile(join(dir, '.nojekyll'), '');
console.log(`preview-base: ${n} files rewritten for ${b}/`);
