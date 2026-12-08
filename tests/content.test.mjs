import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadAll } from './helpers.mjs';

const { AIT, CONTENT } = loadAll();
const clone = (o) => JSON.parse(JSON.stringify(o));
const eq = (a, b) => assert.deepEqual(clone(a), b);

test('ru content is valid', () => {
  eq(AIT.validateContent(CONTENT.ru), []);
});

test('ready step without quiz is an error', () => {
  const c = clone(CONTENT.ru);
  const s = c.steps.find((x) => x.status === 'ready');
  delete s.quiz;
  assert.ok(AIT.validateContent(c).length > 0);
});

test('quiz answer out of range is an error', () => {
  const c = clone(CONTENT.ru);
  const s = c.steps.find((x) => x.status === 'ready');
  s.quiz[0].answer = s.quiz[0].options.length;
  assert.ok(AIT.validateContent(c).length > 0);
});

test('duplicate step or prompt id is an error', () => {
  const c = clone(CONTENT.ru);
  c.steps[1].id = c.steps[0].id;
  assert.ok(AIT.validateContent(c).length > 0);
  const d = clone(CONTENT.ru);
  d.prompts[1].id = d.prompts[0].id;
  assert.ok(AIT.validateContent(d).length > 0);
});

test('compareLangs detects differences', () => {
  eq(AIT.compareLangs(CONTENT.ru, CONTENT.ru), []);
  const c = clone(CONTENT.ru);
  c.steps.pop();
  delete c.ui[Object.keys(c.ui)[0]];
  assert.ok(AIT.compareLangs(CONTENT.ru, c).length >= 2);
});

for (const lang of ['kk', 'en']) {
  test(`${lang} content is valid and matches ru`, (t) => {
    if (!CONTENT[lang]) return t.skip(`${lang} not written yet`);
    eq(AIT.validateContent(CONTENT[lang]), []);
    eq(AIT.compareLangs(CONTENT.ru, CONTENT[lang]), []);
  });
}

test('every screenshot used in lessons exists', async () => {
  const { existsSync } = await import('node:fs');
  const { fileURLToPath } = await import('node:url');
  const site = fileURLToPath(new URL('../site/', import.meta.url));
  for (const lang of Object.keys(CONTENT)) {
    for (const s of CONTENT[lang].steps) {
      for (const m of String(s.body || '').matchAll(/src="([^"]+)"/g)) {
        assert.ok(existsSync(site + m[1].split('?')[0]), `${lang}/${s.id}: missing ${m[1]}`);
      }
    }
  }
});

test('announcement is the same in every language', () => {
  const ids = Object.values(CONTENT).map((c) => c.announce && c.announce.id);
  assert.ok(ids[0], 'ru has an announcement');
  assert.ok(ids.every((x) => x === ids[0]), `ids differ: ${ids}`);
  for (const c of Object.values(CONTENT)) {
    assert.ok(c.announce.title && Array.isArray(c.announce.items) && c.announce.items.length >= 3);
  }
});

test('announcement lists what AI solves and what teachers get, same size in every language', () => {
  const sizes = Object.values(CONTENT).map((c) => {
    const a = c.announce;
    assert.ok(a.solvesTitle && a.resultTitle, 'titles present');
    return `${a.solves.length}/${a.result.length}`;
  });
  assert.ok(sizes.every((x) => x === sizes[0]) && sizes[0] === '5/4', `sizes: ${sizes}`);
});
