// At 0.1.0, switch to 'main' (with the install help link in Page.astro).
import { locales, whatsNew, type Locale } from './i18n';

const REF = process.env.SOCLE_TOOLS_REF || 'dev';
const RAW = `https://raw.githubusercontent.com/socle-hq/socle-tools/${REF}/`;
const folder: Record<Locale, string> = { en: '', fr: 'fr', de: 'de', es: 'es', 'pt-br': 'pt-BR', id: 'id' };

export type Part = 'new' | 'improved' | 'fixed';
export const parts: Part[] = ['new', 'improved', 'fixed'];
export type Version = { version: string; lang: Locale; parts: { part: Part; items: string[] }[] };

async function get(path: string): Promise<string | null> {
  const res = await fetch(RAW + path);
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`What's new: could not read ${RAW + path} (${res.status}).`);
  return res.text();
}

function partOf(heading: string, lang: Locale): Part | null {
  const h = heading.trim().toLowerCase();
  for (const p of parts) {
    if (h === whatsNew.en.parts[p].toLowerCase() || h === whatsNew[lang].parts[p].toLowerCase()) return p;
  }
  return null;
}

// A section with an unknown part heading is dropped, so the English one is shown instead.
function parse(text: string, lang: Locale): Version[] {
  const out: Version[] = [];
  for (const block of text.split(/^## /m).slice(1)) {
    const [head, ...rest] = block.split(/\r?\n/);
    if (/^\[?unreleased\b/i.test(head.trim())) continue;
    const version: Version = { version: head.trim(), lang, parts: [] };
    let current: { part: Part; items: string[] } | null = null;
    let known = true;
    for (const line of rest) {
      if (line.startsWith('### ')) {
        const part = partOf(line.slice(4), lang);
        if (!part) { known = false; break; }
        current = { part, items: [] };
        version.parts.push(current);
      } else if (/^\s*[-*] /.test(line) && current && !/^\s{2,}/.test(line)) {
        current.items.push(line.replace(/^\s*[-*] /, '').trim());
      } else if (line.trim() && current && current.items.length) {
        current.items[current.items.length - 1] += ' ' + line.trim();
      }
    }
    version.parts = version.parts.filter((p) => p.items.length);
    if (known && version.parts.length) out.push(version);
  }
  return out;
}

async function load(): Promise<Record<Locale, Version[]>> {
  const english = await get('CHANGELOG.md');
  if (english === null) throw new Error(`What's new: ${RAW}CHANGELOG.md was not found.`);
  const reference = parse(english, 'en');
  if (!reference.length) throw new Error(`What's new: ${RAW}CHANGELOG.md has no version section.`);
  const result = {} as Record<Locale, Version[]>;
  for (const lang of locales) {
    const text = lang === 'en' ? null : await get(`locales/${folder[lang]}/CHANGELOG.md`);
    const translated = new Map(text ? parse(text, lang).map((v) => [v.version, v]) : []);
    result[lang] = reference.map((v) => translated.get(v.version) ?? v);
  }
  return result;
}

let cache: Promise<Record<Locale, Version[]>> | undefined;
export function changelog(): Promise<Record<Locale, Version[]>> {
  return (cache ??= load());
}

export async function latestVersion(): Promise<string> {
  return (await changelog()).en[0].version;
}

export function inline(text: string, newTab: string): string {
  const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  return esc(text)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\((https:\/\/[^)\s]+)\)/g, `<a href="$2" target="_blank" rel="noopener">$1<span class="vh"> ${esc(newTab)}</span></a>`);
}
