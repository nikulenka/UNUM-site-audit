/** Поиск бинарника Chromium: CHROME_PATH, системный Chrome, иначе скачанный Playwright. */
import { existsSync, readdirSync, statSync } from 'node:fs';
import { homedir } from 'node:os';
import path from 'node:path';

const SYSTEM = [
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
];

/** Рекурсивно найти исполняемый файл внутри каталога сборки Chromium. */
function findBinary(dir, depth = 0) {
  if (depth > 6 || !existsSync(dir)) return null;
  let entries;
  try { entries = readdirSync(dir, { withFileTypes: true }); } catch { return null; }

  for (const e of entries) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) {
      const found = findBinary(p, depth + 1);
      if (found) return found;
    } else if (e.isFile() && /^(Google Chrome for Testing|Chromium|Google Chrome|chrome|headless_shell)$/.test(e.name)) {
      try { if (statSync(p).mode & 0o111) return p; } catch { /* нет прав — пропускаем */ }
    }
  }
  return null;
}

export function findChrome() {
  if (process.env.CHROME_PATH && existsSync(process.env.CHROME_PATH)) return process.env.CHROME_PATH;
  for (const p of SYSTEM) if (existsSync(p)) return p;

  const cache = process.env.PLAYWRIGHT_BROWSERS_PATH || path.join(homedir(), 'Library/Caches/ms-playwright');
  if (!existsSync(cache)) return null;

  const dirs = readdirSync(cache)
    .filter((d) => /^chromium-\d+$/.test(d))
    .sort((a, b) => Number(b.split('-')[1]) - Number(a.split('-')[1]));

  for (const d of dirs) {
    const found = findBinary(path.join(cache, d));
    if (found) return found;
  }
  return null;
}
