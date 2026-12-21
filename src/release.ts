export const releases = 'https://github.com/socle-hq/socle-tools/releases/latest';

// Fixed names published with every release by socle-tools' release.yml.
export const files = {
  windows: 'Socle-Tools-windows-x64-setup.exe',
  macArm: 'Socle-Tools-mac-apple-silicon.dmg',
  macIntel: 'Socle-Tools-mac-intel.dmg',
  linux: 'Socle-Tools-linux-x86_64.AppImage',
} as const;

export const fileUrl = (name: string) => `${releases}/download/${name}`;

// Asking for the first byte only: the reply gives the total size without downloading the file.
// No size (GitHub down, file missing) only hides the size; the build goes on.
async function sizeOf(name: string): Promise<number | null> {
  try {
    const res = await fetch(fileUrl(name), { headers: { Range: 'bytes=0-0' }, signal: AbortSignal.timeout(20000) });
    const total = Number(res.headers.get('content-range')?.split('/')[1]);
    await res.body?.cancel();
    return res.ok && total > 0 ? total : null;
  } catch {
    return null;
  }
}

let cache: Promise<Record<keyof typeof files, number | null>> | undefined;
export function sizes() {
  return (cache ??= (async () => {
    const keys = Object.keys(files) as (keyof typeof files)[];
    const values = await Promise.all(keys.map((k) => sizeOf(files[k])));
    for (const [i, k] of keys.entries()) if (values[i] === null) console.warn(`No size for ${files[k]}.`);
    return Object.fromEntries(keys.map((k, i) => [k, values[i]])) as Record<keyof typeof files, number | null>;
  })());
}
