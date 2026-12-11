// Pure logic of the site: content checks, routes, progress, language.
// Works in the browser (window.AIT) and in Node tests.
(function (root) {
  'use strict';

  function validateContent(c) {
    const errors = [];
    if (!c || typeof c !== 'object') return ['content is missing'];
    if (!c.ui || typeof c.ui !== 'object') errors.push('ui is missing');
    if (!Array.isArray(c.steps)) errors.push('steps is not an array');
    if (!Array.isArray(c.prompts)) errors.push('prompts is not an array');
    if (!c.week || !c.week.title || !c.week.body) errors.push('week is incomplete');
    if (errors.length) return errors;

    const seen = new Set();
    for (const s of c.steps) {
      if (!s.id || !s.title) errors.push('step without id/title');
      if (seen.has(s.id)) errors.push(`duplicate step id ${s.id}`);
      seen.add(s.id);
      if (s.status !== 'ready' && s.status !== 'soon') errors.push(`step ${s.id}: bad status`);
      if (s.status !== 'ready') continue;
      if (!s.body) errors.push(`step ${s.id}: no body`);
      if (!s.tryIt || !s.tryIt.prompt || !s.tryIt.example) errors.push(`step ${s.id}: no tryIt`);
      if (!Array.isArray(s.quiz) || s.quiz.length < 2 || s.quiz.length > 3) {
        errors.push(`step ${s.id}: quiz must have 2-3 questions`);
        continue;
      }
      s.quiz.forEach((q, i) => {
        const ok = Array.isArray(q.options) && Number.isInteger(q.answer) &&
          q.answer >= 0 && q.answer < q.options.length;
        if (!q.q || !ok) errors.push(`step ${s.id}: quiz ${i} is broken`);
      });
    }

    const pseen = new Set();
    for (const p of c.prompts) {
      if (!p.id || !p.title || !p.text || !p.category) errors.push('prompt is incomplete');
      if (pseen.has(p.id)) errors.push(`duplicate prompt id ${p.id}`);
      pseen.add(p.id);
    }
    return errors;
  }

  function compareLangs(base, other) {
    const errors = [];
    const ids = (arr) => (arr || []).map((x) => x.id).join(',');
    if (ids(base.steps) !== ids(other.steps)) errors.push('step ids differ');
    if (ids(base.prompts) !== ids(other.prompts)) errors.push('prompt ids differ');
    const status = (arr) => (arr || []).map((x) => x.status).join(',');
    if (status(base.steps) !== status(other.steps)) errors.push('step statuses differ');
    for (const k of Object.keys(base.ui || {})) {
      if (!other.ui || !(k in other.ui)) errors.push(`ui key missing: ${k}`);
    }
    return errors;
  }

  const LANGS = ['kk', 'en', 'ru']; // order on the site; first is the default
  const PROGRESS_KEY = 'ait-progress';
  const LANG_KEY = 'ait-lang';

  function parseRoute(hash, stepIds) {
    const parts = String(hash || '').replace(/^#\/?/, '').split('/');
    const page = parts[0];
    if (page === 'step' && (stepIds || []).includes(parts[1])) return { page: 'step', id: parts[1] };
    if (page === 'prompts' || page === 'week') return { page };
    if (page === 'google') return { page: 'google', mod: parts[1] || null, id: parts[2] || null };
    return { page: 'route' };
  }

  // Storage may be null or throw (private mode): never let that break the site.
  function read(storage, key) {
    try { return storage ? storage.getItem(key) : null; } catch (e) { return null; }
  }
  function write(storage, key, value) {
    try { if (storage) storage.setItem(key, value); } catch (e) { /* ignore */ }
  }

  function loadProgress(storage) {
    const raw = read(storage, PROGRESS_KEY);
    if (raw == null) return [];
    try {
      const v = JSON.parse(raw);
      return Array.isArray(v) ? v.filter((x) => typeof x === 'string') : [];
    } catch (e) { return []; }
  }

  // `current` is the list the page already holds; storage is only a copy of it.
  function toggleStep(storage, id, current) {
    const list = Array.isArray(current) ? current.slice() : loadProgress(storage);
    const i = list.indexOf(id);
    if (i >= 0) list.splice(i, 1); else list.push(id);
    write(storage, PROGRESS_KEY, JSON.stringify(list));
    return list;
  }

  function loadLang(storage) {
    const v = read(storage, LANG_KEY);
    return LANGS.includes(v) ? v : LANGS[0];
  }
  function saveLang(storage, lang) {
    if (LANGS.includes(lang)) write(storage, LANG_KEY, lang);
  }

  function t(content, fallback, key, vars) {
    const pick = (c) => (c && c.ui && typeof c.ui[key] === 'string' ? c.ui[key] : null);
    let s = pick(content) ?? pick(fallback) ?? key;
    for (const [k, v] of Object.entries(vars || {})) s = s.split(`{${k}}`).join(String(v));
    return s;
  }

  const ANNOUNCE_KEY = 'ait-announce-closed';
  function isAnnounceDismissed(storage, id) {
    return read(storage, ANNOUNCE_KEY) === id;
  }
  function dismissAnnounce(storage, id) {
    write(storage, ANNOUNCE_KEY, id);
  }

  const AIT = { validateContent, compareLangs, parseRoute, loadProgress, toggleStep, loadLang, saveLang, t, LANGS,
    isAnnounceDismissed, dismissAnnounce };
  root.AIT = AIT;
  if (typeof module !== 'undefined' && module.exports) module.exports = AIT;
})(typeof window !== 'undefined' ? window : globalThis);
