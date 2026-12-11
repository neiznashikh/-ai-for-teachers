// Checks the structure of the locked course (scripts/course.mjs runs it before encrypting).
(function (root) {
  'use strict';

  function checkQuestions(list, where, min, errors) {
    if (!Array.isArray(list) || list.length < min) {
      errors.push(`${where}: нужно минимум ${min} вопроса`);
      return;
    }
    list.forEach((q, i) => {
      const ok = q && q.q && Array.isArray(q.options) && q.options.length >= 2 &&
        Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length;
      if (!ok) errors.push(`${where}: вопрос ${i + 1} сломан`);
    });
  }

  function validateCourse(c) {
    const errors = [];
    if (!c || !c.title || !c.intro) return ['нет title / intro'];
    if (!Array.isArray(c.modules) || !c.modules.length) return ['нет modules'];
    const mids = new Set();
    for (const m of c.modules) {
      const mw = `модуль ${m.id}`;
      if (!m.id || !m.title || !m.short || !m.about) errors.push(`${mw}: нет id/title/short/about`);
      if (mids.has(m.id)) errors.push(`${mw}: повтор id`);
      mids.add(m.id);
      if (!Array.isArray(m.lessons) || !m.lessons.length) { errors.push(`${mw}: нет уроков`); continue; }
      const lids = new Set(['test']);
      for (const l of m.lessons) {
        const lw = `${mw} / урок ${l.id}`;
        if (!l.id || !l.title || !l.body || !l.minutes) errors.push(`${lw}: нет id/title/body/minutes`);
        if (lids.has(l.id)) errors.push(`${lw}: повтор id (или занятое имя test)`);
        lids.add(l.id);
        if (l.kind === 'exam') continue;
        if (!l.practice || !l.practice.text) errors.push(`${lw}: нет practice.text`);
        checkQuestions(l.quiz, lw, 2, errors);
      }
      checkQuestions(m.test, `${mw} / пробный тест`, 10, errors);
      (m.test || []).forEach((q, i) => { if (!q.why) errors.push(`${mw} / пробный тест: вопрос ${i + 1} без объяснения why`); });
    }
    return errors;
  }

  const api = { validateCourse };
  root.COURSECHECK = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
