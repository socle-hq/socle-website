// Usage: node check.mjs <address> [--pages /,/about/] [--widths 390,1440] [--themes light,dark] [--out folder] [--no-pictures]
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';

const args = process.argv.slice(2);
const option = (name, fallback) => {
  const i = args.indexOf('--' + name);
  return i < 0 ? fallback : args[i + 1];
};
const base = args[0];
if (!base || base.startsWith('--')) {
  console.error('Give the address of the site, for example http://localhost:8080');
  process.exit(2);
}
let playwright;
for (const from of [join(process.cwd(), 'package.json'), import.meta.url]) {
  try { playwright = createRequire(from)('playwright'); break; } catch {}
}
if (!playwright) {
  console.error('Playwright is not installed in this project.');
  process.exit(2);
}

const pages = option('pages', '/').split(',');
const widths = option('widths', '320,360,390,768,834,844,1024,1440,1920,2560').split(',').map(Number);
const themes = option('themes', 'light,dark').split(',');
const out = option('out', 'screens');
const pictures = !args.includes('--no-pictures');
if (pictures) mkdirSync(out, { recursive: true });

function inspect() {
  const found = [];
  const seen = (e) => e.checkVisibility({ opacityProperty: true, visibilityProperty: true }) && e.getBoundingClientRect().width > 1;
  const name = (e) => `<${e.tagName.toLowerCase()}> "${(e.innerText || e.alt || e.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ').slice(0, 50)}"`;
  const clipped = (e) => {
    for (let p = e.parentElement; p && p !== document.body; p = p.parentElement) if (getComputedStyle(p).overflowX !== 'visible') return true;
    for (let p = e; p; p = p.parentElement) if (getComputedStyle(p).clipPath !== 'none') return true;
    return false;
  };
  const width = document.documentElement.clientWidth;
  const targets = [...document.querySelectorAll('button, [role=button], a, input, select')].filter((e) => seen(e) && getComputedStyle(e).display !== 'inline');
  const centre = (r) => [(r.left + r.right) / 2, (r.top + r.bottom) / 2];
  // WCAG 2.5.8: a small target is fine when a 24 px circle around it touches no other target.
  const crowded = (e) => {
    const [x, y] = centre(e.getBoundingClientRect());
    return targets.some((o) => {
      if (o === e || o.contains(e) || e.contains(o)) return false;
      const r = o.getBoundingClientRect();
      return Math.hypot(Math.max(r.left - x, 0, x - r.right), Math.max(r.top - y, 0, y - r.bottom)) < 12;
    });
  };
  if (document.documentElement.scrollWidth > width) found.push('overflow: the page moves sideways');

  for (const e of document.querySelectorAll('body *')) {
    if (!seen(e) || e.closest('svg')) continue;
    const box = e.getBoundingClientRect();
    if ((box.right > width + 1 || box.left < -1) && box.bottom > 0 && !clipped(e)) found.push('overflow: ' + name(e));
    if (e.matches('img') && e.complete && !e.naturalWidth) found.push('image: ' + (e.currentSrc || e.src));
    if (width < 900 && targets.includes(e) && (box.height < 24 || box.width < 24) && crowded(e)) found.push('small: ' + name(e));

    const own = [...e.childNodes].some((n) => n.nodeType === 3 && n.data.trim());
    if (!own) continue;
    const style = getComputedStyle(e);
    if (style.overflowX !== 'visible' && style.overflowX !== 'auto' && style.overflowX !== 'scroll' && e.scrollWidth > e.clientWidth + 1) found.push('cut: ' + name(e));

    // Read the text word by word to know which line each word is on.
    const words = [];
    const walker = document.createTreeWalker(e, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (!seen(node.parentElement)) continue;
      for (const m of node.data.matchAll(/\S+/g)) {
        const range = document.createRange();
        range.setStart(node, m.index);
        range.setEnd(node, m.index + m[0].length);
        const lines = [...range.getClientRects()].filter((r) => r.width > 0);
        if (!lines.length) continue;
        words.push({ text: m[0], bottom: Math.round(lines.at(-1).bottom), left: lines.at(-1).left, right: lines.at(-1).right });
        if (/\p{L}-\p{L}/u.test(m[0]) && new Set(lines.map((r) => Math.round(r.top))).size > 1) found.push(`hyphen: "${m[0]}" in ${name(e)}`);
      }
    }
    const short = e.matches('h1, h2, h3, h4, button, a') || (words.length > 2 && words.length < 14);
    const last = words.at(-1);
    if (words.length > 1 && getComputedStyle(e).display !== 'inline') {
      const lines = [];
      for (const w of words) {
        const line = lines.find((l) => Math.abs(l.bottom - w.bottom) < 6);
        if (line) { line.left = Math.min(line.left, w.left); line.right = Math.max(line.right, w.right); } else lines.push({ ...w });
      }
      const box = e.parentElement;
      const inner = getComputedStyle(box);
      const free = box.clientWidth - parseFloat(inner.paddingLeft) - parseFloat(inner.paddingRight);
      const needed = lines.reduce((sum, l) => sum + l.right - l.left, 0) * 1.05;
      const letters = words.reduce((sum, w) => sum + w.text.length + 1, 0) / lines.length;
      const title = e.matches('h1, h2, h3, h4');
      if (title && lines.length > 3) found.push(`tall: ${lines.length} lines, ${name(e)}`);
      if (lines.length > 1 && inner.display === 'block' && !e.querySelector('br')) {
        if (needed < free) found.push('room: ' + name(e));
        else if (!title && lines.length > 2 && letters < 50 && box.clientWidth > e.getBoundingClientRect().width * 1.35) found.push(`narrow: ${Math.round(letters)} letters a line, ${name(e)}`);
      }
    }
    const above = words.filter((w) => w.bottom < (last?.bottom ?? 0) - 6);
    const isAlone = short && above.length > 1 && above.length === words.length - 1;
    // A long word that fills a good part of the line does not look lost.
    const widest = Math.max(...above.map((w) => w.right)) - Math.min(...above.map((w) => w.left));
    if (isAlone && last.right - last.left < widest * 0.4) found.push(`alone: "${last.text}" in ${name(e)}`);
  }
  return [...new Set(found)];
}

const browser = await playwright.chromium.launch();
const problems = new Map();
const jobs = pages.flatMap((page) => themes.map((theme) => ({ page, theme })));
async function check({ page, theme }) {
  const tab = await browser.newPage({ colorScheme: theme, reducedMotion: 'reduce' });
  const add = (text, width) => {
    const key = `${page}  ${text}`;
    if (!problems.has(key)) problems.set(key, new Set());
    problems.get(key).add(width);
  };
  let current = widths[0];
  tab.on('pageerror', (e) => add('error: ' + e.message, current));
  for (const width of widths) {
    current = width;
    await tab.setViewportSize({ width, height: width === 844 ? 390 : 900 });
    const answer = await tab.goto(new URL(page, base).href, { waitUntil: 'load' });
    if (!answer.ok()) { add(`error: the page answers ${answer.status()}`, width); break; }
    // Scroll once so that images loaded on demand are there.
    await tab.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 700) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 20)); }
      scrollTo(0, 0);
      await document.fonts.ready;
    });
    for (const text of await tab.evaluate(inspect)) add(text, width);
    if (pictures) await tab.screenshot({ path: join(out, `${page.replace(/\W+/g, '-').replace(/^-|-$/g, '') || 'home'}-${width}-${theme}.png`), fullPage: true });
  }
  await tab.close();
}
await Promise.all([1, 2, 3, 4].map(async () => { while (jobs.length) await check(jobs.shift()); }));
await browser.close();

for (const [text, at] of [...problems].sort()) console.log(`${text}  [${[...at].sort((a, b) => a - b).join(', ')}]`);
console.log(`\n${problems.size} to look at. ${pages.length} pages, ${widths.length} widths, ${themes.join(' and ')}.${pictures ? ' Pictures: ' + out : ''}`);
