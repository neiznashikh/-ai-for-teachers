import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadAll } from './helpers.mjs';

const { AIT, CONTENT } = loadAll();
const clone = (o) => JSON.parse(JSON.stringify(o));

test('ru content is valid', () => {
  assert.deepEqual(AIT.validateContent(CONTENT.ru), []);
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
  assert.deepEqual(AIT.compareLangs(CONTENT.ru, CONTENT.ru), []);
  const c = clone(CONTENT.ru);
  c.steps.pop();
  delete c.ui[Object.keys(c.ui)[0]];
  assert.ok(AIT.compareLangs(CONTENT.ru, c).length >= 2);
});

for (const lang of ['kk', 'en']) {
  test(`${lang} content is valid and matches ru`, (t) => {
    if (!CONTENT[lang]) return t.skip(`${lang} not written yet`);
    assert.deepEqual(AIT.validateContent(CONTENT[lang]), []);
    assert.deepEqual(AIT.compareLangs(CONTENT.ru, CONTENT[lang]), []);
  });
}
