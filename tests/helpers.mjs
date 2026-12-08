// Loads site scripts into a sandbox that imitates the browser `window`.
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const site = fileURLToPath(new URL('../site/', import.meta.url));

export function loadAll() {
  const ctx = { window: {} };
  vm.createContext(ctx);
  const files = ['js/logic.js', 'content/ru.js', 'content/kk.js', 'content/en.js'];
  for (const f of files) {
    const p = site + f;
    if (existsSync(p)) vm.runInContext(readFileSync(p, 'utf8'), ctx, { filename: f });
  }
  return { AIT: ctx.window.AIT, CONTENT: ctx.window.CONTENT || {} };
}

export function memoryStorage(initial = {}) {
  const data = { ...initial };
  return {
    data,
    getItem: (k) => (k in data ? data[k] : null),
    setItem: (k, v) => { data[k] = String(v); },
  };
}
