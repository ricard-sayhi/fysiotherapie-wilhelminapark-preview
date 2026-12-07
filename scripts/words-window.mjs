// Dev helper: list the text visible in a 900px window from y on a page at 1440 wide.
//   node scripts/words-window.mjs <url> <y>
import { chromium } from 'playwright';

const [url, y0] = process.argv.slice(2);
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.emulateMedia({ reducedMotion: 'reduce' });
await p.goto(url);
await p.waitForTimeout(500);
const out = await p.evaluate((y0) => {
  const res = [];
  let words = 0;
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let n;
  while ((n = w.nextNode())) {
    const t = n.textContent.trim();
    if (!t || !n.parentElement) continue;
    const r = n.parentElement.getBoundingClientRect();
    const y = r.top + scrollY;
    if (y >= y0 && y < y0 + 900 && r.width) {
      res.push(`${Math.round(y)} ${t.slice(0, 70)}`);
      words += t.split(/\s+/).length;
    }
  }
  return { H: document.documentElement.scrollHeight, res, words };
}, Number(y0));
console.log('height', out.H, 'words', out.words);
console.log(out.res.join('\n'));
await b.close();
