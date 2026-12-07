import { chromium } from 'playwright';
const [sp, out] = process.argv.slice(2);
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
await p.goto('file://' + sp + '/og.html'); await p.waitForTimeout(400);
await p.screenshot({ path: out + '/og.jpg', type: 'jpeg', quality: 86 });
for (const s of [180, 32, 512]) {
  const q = await b.newPage({ viewport: { width: s, height: s } });
  await q.goto('file://' + process.cwd() + '/public/favicon.svg');
  await q.screenshot({ path: out + (s === 180 ? '/apple-touch-icon.png' : s === 32 ? '/favicon-32.png' : '/icon-512.png'), omitBackground: true });
}
await b.close();
