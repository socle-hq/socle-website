// Makes the "How it works" screens, in every language, from the app's prototype and the app's own translations.
// node scripts/screens.mjs <prototype.html> <socle-tools>/locales
import { createRequire } from 'node:module';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = resolve(import.meta.dirname, '..');
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const sharp = require(`${root}/node_modules/.pnpm/node_modules/sharp`);
const [prototype, localesDir] = process.argv.slice(2);
const langs = { en: 'en', fr: 'fr', de: 'de', es: 'es', 'pt-br': 'pt-BR', id: 'id' };
const comma = (lang) => lang !== 'en';
const megabyte = (lang) => (lang === 'fr' ? 'Mo' : 'MB');

function messages(folder) {
  const out = {};
  let key = null;
  for (const line of readFileSync(`${localesDir}/${folder}/main.ftl`, 'utf8').split('\n')) {
    const m = line.match(/^([a-z][\w-]*) = ?(.*)$/);
    if (m) { key = m[1]; out[key] = m[2]; } else if (key && /^\s+\S/.test(line)) out[key] += '\n' + line; else key = null;
  }
  return (id, args = {}) => {
    let text = out[id];
    if (text === undefined) throw new Error(`${folder}: no ${id}`);
    if (text.includes('->')) text = text.match(/\*\[\w+\]\s*(.*)/)[1];
    return text.trim().replace(/\{ \$(\w+) \}/g, (_, name) => args[name]);
  };
}

function texts(lang) {
  const m = messages(langs[lang]);
  const pdfs = m('dropped-kind-pdf', { count: 3 });
  const size = (pages, mb) => `${m('file-pages', { count: pages })} · ${comma(lang) ? mb.replace('.', ',') : mb} ${megabyte(lang)}`;
  return {
    'Drop your files here': m('home-drop-title'),
    'PDF, images or video. Nothing leaves this computer.': m('home-drop-description'),
    'Choose files': m('home-choose-files'),
    or: m('home-or'),
    'Make a PDF smaller': m('home-shortcut-compress-pdf'),
    'iPhone photos to JPG': m('home-shortcut-convert-images'),
    'Video for a message': m('home-shortcut-compress-video'),
    'Save a video from a link': m('home-shortcut-download-video'),
    placeholder: m('home-search-placeholder'),
    'What do you want to do?': m('dropped-title'),
    Cancel: m('dropped-cancel'),
    '5 files ready': m('dropped-files-ready', { count: 3 }),
    '3 PDFs · 2 images (HEIC)': pdfs,
    'For the 3 PDFs': m('dropped-for-kind', { kind: pdfs, count: 3 }),
    ...Object.fromEntries([['Merge PDF', 'Combine PDFs in order', 'merge-pdf'], ['Split PDF', 'Extract pages', 'split-pdf'], ['Compress PDF', 'Smaller for email', 'compress-pdf'], ['PDF to images', 'PNG, JPG or WEBP', 'pdf-images'], ['Images to PDF', 'One page per image', 'images-pdf']]
      .flatMap(([name, desc, id]) => [[name, m(`tool-${id}-name`)], [desc, m(`tool-${id}-description`)]])),
    Files: m('files-title'),
    'Add PDFs': m('add-pdfs'),
    Level: m('compress-level'),
    Light: m('level-light'), 'Best quality, smaller saving': m('pdf-level-light-hint'),
    Recommended: m('level-recommended'), 'Much smaller, pages stay sharp': m('pdf-level-recommended-hint'),
    Strong: m('level-strong'), 'Smallest size, images softer': m('pdf-level-strong-hint'),
    'Saved next to the originals, never overwritten': m('output-folder'),
    Change: m('output-folder-change'),
    'Compress 3 PDFs': m('compress-pdf-cta', { count: 3 }),
    '12 pages · 18.4 MB': size(12, '18.4'), '48 pages · 4.9 MB': size(48, '4.9'), '2 pages · 1.3 MB': size(2, '1.3'),
  };
}

// Runs in the page: keeps the part to show, translates it and centres it in a frame of the app's background.
function stage({ screen, phone, words, ratio }) {
  const $ = (s) => document.querySelector(s);
  const page = screen === 'home' ? $('.home') : $('.page');
  if (screen === 'home') { $('.browse').remove(); page.querySelector('.sr-only').remove(); if (phone) $('.quick').remove(); }
  if (screen === 'dropped') {
    page.querySelector('.alert').remove();
    const second = page.querySelectorAll('.section-label')[1];
    second.nextElementSibling.remove(); second.remove();
    if (phone) { page.querySelector('.ph').remove(); page.querySelector('.drop').remove(); }
    // The app's own hover style.
    [...page.querySelectorAll('.tool')].find((t) => t.textContent.includes('Compress PDF')).style.background = 'var(--surface-sunken)';
  }
  if (screen === 'compress-pdf') {
    page.querySelector('.ph').previousElementSibling?.remove();
    if (phone) { page.querySelector('.ph').remove(); page.querySelector('.panel').remove(); page.querySelector('.tool-layout').style.gridTemplateColumns = '1fr'; }
  }
  const left = [];
  const walk = document.createTreeWalker(page, NodeFilter.SHOW_TEXT);
  while (walk.nextNode()) {
    const text = walk.currentNode.data.trim();
    if (!text) continue;
    if (text in words) walk.currentNode.data = walk.currentNode.data.replace(text, words[text]);
    else if (!/^(\d|⌘|K|[\w-]+\.pdf)$/.test(text)) left.push(text);
  }
  const input = page.querySelector('input');
  if (input) { input.placeholder = words.placeholder; input.style.textOverflow = 'ellipsis'; }

  let bg = page, color;
  do { color = getComputedStyle(bg).backgroundColor; bg = bg.parentElement; } while (color === 'rgba(0, 0, 0, 0)');
  const frame = document.createElement('div');
  document.body.append(frame);
  frame.append(page);
  Object.assign(page.style, { width: phone ? '362px' : screen === 'home' ? '760px' : '868px', maxWidth: 'none', minHeight: '0', padding: '0', margin: '0' });
  const height = page.offsetHeight, width = page.offsetWidth;
  const H = phone ? 500 : Math.ceil(Math.max(screen === 'home' ? height + 64 : 598, (width + 96) / ratio));
  const W = phone ? 410 : Math.round(H * ratio);
  // The two screens of step 2 share their top edge, so the title does not jump between them.
  const top = phone || screen === 'home' ? (H - height) / 2 : 32;
  Object.assign(frame.style, { position: 'fixed', left: 0, top: 0, width: `${W}px`, height: `${H}px`, zIndex: 9999, background: color, boxSizing: 'border-box', paddingLeft: `${(W - width) / 2}px`, paddingTop: `${top}px`, overflow: 'hidden' });
  const rect = (s) => { const r = page.querySelector(s).getBoundingClientRect(); return [r.left / W, r.top / H, r.width / W, r.height / H].map((n) => +(n * 100).toFixed(2)); };
  return { W, H, height, left, zones: screen === 'home' ? { box: rect('.launch'), icon: rect('.big-ico') } : null };
}

const names = { home: 'home', dropped: 'choose', 'compress-pdf': 'compress' };
const zones = {};
const browser = await chromium.launch();
const jobs = Object.keys(langs).flatMap((lang) => Object.keys(names).flatMap((screen) => ['light', 'dark'].flatMap((theme) => [false, true].map((phone) => ({ lang, screen, theme, phone })))));
async function work() {
  for (let job; (job = jobs.shift()); ) {
    const { lang, screen, theme, phone } = job;
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, reducedMotion: 'reduce' });
    await context.addInitScript((t) => localStorage.setItem('socle-screens-theme', t), theme);
    const page = await context.newPage();
    await page.goto(`${pathToFileURL(resolve(prototype))}#${screen}`);
    const r = await page.evaluate(stage, { screen, phone, words: texts(lang), ratio: 1860 / 1040 });
    if (r.left.length) throw new Error(`${lang} ${screen}: not translated: ${r.left.join(' | ')}`);
    if (r.height > r.H - 24) console.warn(`${lang} ${screen}${phone ? ' phone' : ''}: ${r.height}px does not fit ${r.H}px`);
    await page.evaluate(() => document.fonts.ready);
    const png = await page.screenshot({ clip: { x: 0, y: 0, width: r.W, height: r.H } });
    mkdirSync(`${root}/public/assets/screens/${lang}`, { recursive: true });
    await sharp(png).resize(phone ? { width: 820, height: 1000 } : { width: 1488, height: 832 }).webp({ quality: 82, effort: 6 })
      .toFile(`${root}/public/assets/screens/${lang}/${names[screen]}${phone ? '-phone' : ''}-${theme}.webp`);
    if (r.zones) (zones[lang] ??= {})[phone ? 'phone' : 'wide'] = r.zones;
    await context.close();
  }
}
await Promise.all([work(), work(), work(), work()]);
await browser.close();
writeFileSync(`${root}/src/screens.json`, JSON.stringify(Object.fromEntries(Object.keys(langs).map((l) => [l, { wide: zones[l].wide, phone: zones[l].phone }])), null, 1) + '\n');
