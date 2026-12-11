import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { existsSync, readFileSync } from 'node:fs';
import vm from 'node:vm';

const require = createRequire(import.meta.url);
const VAULT = require('../site/js/vault.js');

test('codes: generated codes are valid, normalization is forgiving', () => {
  const c = VAULT.newCode();
  assert.match(c, /^GOOG-[A-Z2-9]{4}-[A-Z2-9]{4}$/);
  assert.equal(VAULT.normalizeCode(c.toLowerCase().replace(/-/g, ' ')), c);
  assert.equal(VAULT.normalizeCode('GOOG-0000-1111'), null); // 0 and 1 are not used
  assert.equal(VAULT.normalizeCode('abc'), null);
});

test('seal/open: every listed code opens, others do not', async () => {
  const a = VAULT.newCode();
  const b = VAULT.newCode();
  const box = await VAULT.seal({ hello: 'мир' }, [a, b]);
  assert.deepEqual(await VAULT.open(box, a), { hello: 'мир' });
  assert.deepEqual(await VAULT.open(box, b.toLowerCase()), { hello: 'мир' });
  await assert.rejects(VAULT.open(box, VAULT.newCode()), /bad-code/);
  await assert.rejects(VAULT.open(box, 'не код'), /bad-code/);
  assert.ok(!JSON.stringify(box).includes('мир'));
});

test('published locked course is not readable without a code', () => {
  const p = new URL('../site/content/google.locked.js', import.meta.url);
  if (!existsSync(p)) return;
  const ctx = { window: {} };
  vm.createContext(ctx);
  vm.runInContext(readFileSync(p, 'utf8'), ctx);
  const box = ctx.window.GOOGLE_LOCKED;
  assert.ok(box && box.data && Array.isArray(box.wraps));
  assert.ok(!/Gemini|урок/i.test(box.data));
});
