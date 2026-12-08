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

  const AIT = { validateContent, compareLangs };
  root.AIT = AIT;
  if (typeof module !== 'undefined' && module.exports) module.exports = AIT;
})(typeof window !== 'undefined' ? window : globalThis);
