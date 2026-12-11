import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadAll, memoryStorage } from './helpers.mjs';

const { AIT } = loadAll();
const plain = (o) => JSON.parse(JSON.stringify(o));
const eq = (a, b) => assert.deepEqual(plain(a), b);
const ids = ['s1', 's2'];

test('parseRoute: known pages and steps', () => {
  eq(AIT.parseRoute('#/step/s2', ids), { page: 'step', id: 's2' });
  eq(AIT.parseRoute('#/prompts', ids), { page: 'prompts' });
  eq(AIT.parseRoute('#/week', ids), { page: 'week' });
  eq(AIT.parseRoute('#/route', ids), { page: 'route' });
});

test('parseRoute: google course pages', () => {
  eq(AIT.parseRoute('#/google', ids), { page: 'google', mod: null, id: null });
  eq(AIT.parseRoute('#/google/gemini', ids), { page: 'google', mod: 'gemini', id: null });
  eq(AIT.parseRoute('#/google/l1/test', ids), { page: 'google', mod: 'l1', id: 'test' });
});

test('parseRoute: unknown falls back to route', () => {
  eq(AIT.parseRoute('#/step/xyz', ids), { page: 'route' });
  eq(AIT.parseRoute('', ids), { page: 'route' });
  eq(AIT.parseRoute('#/abc', ids), { page: 'route' });
  eq(AIT.parseRoute(undefined, ids), { page: 'route' });
});

test('progress: toggle twice returns to empty and persists', () => {
  const st = memoryStorage();
  eq(AIT.toggleStep(st, 's1'), ['s1']);
  eq(AIT.loadProgress(st), ['s1']);
  eq(AIT.toggleStep(st, 's1'), []);
});

test('progress: broken or missing storage is safe', () => {
  eq(AIT.loadProgress(memoryStorage({ 'ait-progress': 'не json' })), []);
  eq(AIT.loadProgress(memoryStorage({ 'ait-progress': '{"a":1}' })), []);
  eq(AIT.loadProgress(null), []);
  eq(AIT.toggleStep(null, 's1'), ['s1']);
  const throwing = { getItem() { throw new Error('denied'); }, setItem() { throw new Error('denied'); } };
  eq(AIT.loadProgress(throwing), []);
  eq(AIT.toggleStep(throwing, 's1'), ['s1']);
  assert.equal(AIT.loadLang(throwing), 'kk');
  AIT.saveLang(throwing, 'kk');
});

test('progress: without storage, toggling works on the current list', () => {
  let list = AIT.toggleStep(null, 'a', []);
  list = AIT.toggleStep(null, 'b', list);
  eq(list, ['a', 'b']);
  list = AIT.toggleStep(null, 'b', list);
  eq(list, ['a']);
});

test('language: default is kk, order is kk, en, ru', () => {
  assert.deepEqual([...AIT.LANGS], ['kk', 'en', 'ru']);
});

test('language: load/save with validation', () => {
  const st = memoryStorage();
  assert.equal(AIT.loadLang(st), 'kk');
  AIT.saveLang(st, 'kk');
  assert.equal(AIT.loadLang(st), 'kk');
  assert.equal(AIT.loadLang(memoryStorage({ 'ait-lang': 'de' })), 'kk');
  assert.equal(AIT.loadLang(null), 'kk');
});

test('t: falls back to ru, then to key', () => {
  const ru = { ui: { a: 'А', b: 'Б {n}' } };
  const kk = { ui: { a: 'Ә' } };
  assert.equal(AIT.t(kk, ru, 'a'), 'Ә');
  assert.equal(AIT.t(kk, ru, 'b', { n: 3 }), 'Б 3');
  assert.equal(AIT.t(kk, ru, 'zzz'), 'zzz');
  assert.equal(AIT.t(undefined, ru, 'a'), 'А');
});

test('announcement: dismissed per id, safe without storage', () => {
  const st = memoryStorage();
  assert.equal(AIT.isAnnounceDismissed(st, 'a1'), false);
  AIT.dismissAnnounce(st, 'a1');
  assert.equal(AIT.isAnnounceDismissed(st, 'a1'), true);
  assert.equal(AIT.isAnnounceDismissed(st, 'a2'), false);
  assert.equal(AIT.isAnnounceDismissed(null, 'a1'), false);
  AIT.dismissAnnounce(null, 'a1');
});
