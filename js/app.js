// Page rendering. Logic lives in logic.js (window.AIT), texts in content/*.js.
(function () {
  'use strict';
  const AIT = window.AIT;
  const ALL = window.CONTENT || {};
  const storage = (function () {
    try { return window.localStorage; } catch (e) { return null; }
  })();

  const state = {
    lang: AIT.loadLang(storage),
    progress: AIT.loadProgress(storage),
    category: null,
  };
  if (!ALL[state.lang]) state.lang = ALL.kk ? 'kk' : 'ru';

  const app = document.getElementById('app');
  const C = () => ALL[state.lang] || ALL.ru;
  const tr = (key, vars) => AIT.t(ALL[state.lang], ALL.ru, key, vars);

  function el(tag, attrs, ...children) {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k === 'class') n.className = v;
      else if (k === 'html') n.innerHTML = v; // only trusted texts from content/*.js
      else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v);
    }
    for (const c of children.flat()) {
      if (c == null || c === false) continue;
      n.append(c instanceof Node ? c : document.createTextNode(String(c)));
    }
    return n;
  }

  // ---------- copying ----------
  function selectText(node) {
    const r = document.createRange();
    r.selectNodeContents(node);
    const s = window.getSelection();
    s.removeAllRanges();
    s.addRange(r);
  }

  function copyBlock(text) {
    const pre = el('pre', { class: 'prompt-text' }, text);
    const status = el('span', { class: 'copy-status', 'aria-live': 'polite' });
    const btn = el('button', {
      type: 'button', class: 'btn btn-primary',
      onclick: async () => {
        try {
          if (!navigator.clipboard || !window.isSecureContext) throw new Error('no clipboard');
          await navigator.clipboard.writeText(text);
          btn.textContent = tr('copied');
          status.textContent = '';
          setTimeout(() => { btn.textContent = tr('copy'); }, 2000);
        } catch (e) {
          selectText(pre);
          status.textContent = tr('copyFallback');
        }
      },
    }, tr('copy'));
    return el('div', { class: 'copy-block' }, pre, el('div', { class: 'copy-row' }, btn, status));
  }

  // ---------- shared pieces ----------
  function progressBar() {
    const ready = C().steps.filter((s) => s.status === 'ready');
    const done = ready.filter((s) => state.progress.includes(s.id)).length;
    const pct = ready.length ? Math.round((done / ready.length) * 100) : 0;
    return el('div', { class: 'progress' },
      el('div', { class: 'progress-label' }, tr('progress', { done, total: ready.length })),
      el('div', { class: 'progress-track', role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-valuenow': pct },
        el('div', { class: 'progress-fill', style: `width:${pct}%` })));
  }

  // ---------- pages ----------
  function pageRoute() {
    const steps = C().steps;
    return [
      el('h1', {}, tr('navRoute')),
      el('p', { class: 'lead' }, tr('routeIntro')),
      progressBar(),
      el('ol', { class: 'route' }, steps.map((s, i) => {
        const done = state.progress.includes(s.id);
        const soon = s.status !== 'ready';
        const inner = [
          el('span', { class: 'route-num', 'aria-hidden': 'true' }, done ? '✓' : String(i + 1)),
          el('span', { class: 'route-body' },
            el('span', { class: 'route-title' }, s.title),
            el('span', { class: 'route-meta' }, soon ? tr('soon') : tr('minutes', { n: s.minutes }))),
        ];
        return el('li', { class: `route-item${done ? ' is-done' : ''}${soon ? ' is-soon' : ''}` },
          soon ? el('div', { class: 'route-link' }, inner)
               : el('a', { class: 'route-link', href: `#/step/${s.id}` }, inner));
      })),
    ];
  }

  function quizBlock(step) {
    return el('section', { class: 'card quiz' },
      el('h2', {}, tr('quiz')),
      step.quiz.map((q, qi) => {
        const feedback = el('p', { class: 'quiz-feedback', 'aria-live': 'polite' });
        const buttons = q.options.map((o, oi) => el('button', {
          type: 'button', class: 'quiz-option',
          onclick: () => {
            buttons.forEach((b, bi) => {
              b.disabled = true;
              if (bi === q.answer) b.classList.add('is-right');
            });
            if (oi !== q.answer) buttons[oi].classList.add('is-wrong');
            feedback.textContent = oi === q.answer ? tr('correct') : tr('wrong');
            feedback.className = `quiz-feedback ${oi === q.answer ? 'ok' : 'bad'}`;
          },
        }, o));
        return el('div', { class: 'quiz-q' },
          el('p', { class: 'quiz-question' }, `${qi + 1}. ${q.q}`),
          el('div', { class: 'quiz-options' }, buttons), feedback);
      }));
  }

  function pageStep(id) {
    const steps = C().steps;
    const i = steps.findIndex((s) => s.id === id);
    const step = steps[i];
    if (!step || step.status !== 'ready') return pageRoute();
    const done = state.progress.includes(step.id);

    const exampleText = el('pre', { class: 'example', hidden: true }, step.tryIt.example);
    const exampleBtn = el('button', {
      type: 'button', class: 'btn btn-ghost',
      onclick: () => {
        exampleText.hidden = !exampleText.hidden;
        exampleBtn.textContent = exampleText.hidden ? tr('showExample') : tr('hideExample');
      },
    }, tr('showExample'));

    const prev = steps.slice(0, i).reverse().find((s) => s.status === 'ready');
    const next = steps.slice(i + 1).find((s) => s.status === 'ready');

    return [
      el('p', { class: 'crumb' }, el('a', { href: '#/route' }, `← ${tr('backToRoute')}`)),
      el('p', { class: 'eyebrow' }, `${tr('stepLabel', { n: i + 1 })} · ${tr('minutes', { n: step.minutes })}`),
      el('h1', {}, step.title),
      el('article', { class: 'lesson', html: step.body }),
      el('section', { class: 'card try' },
        el('h2', {}, `✍️ ${tr('tryIt')}`),
        el('p', {}, tr('tryItHint')),
        copyBlock(step.tryIt.prompt),
        el('div', { class: 'try-actions' },
          el('a', { class: 'btn btn-ghost', href: 'https://claude.ai/new', target: '_blank', rel: 'noopener' }, `${tr('openClaude')} ↗`),
          exampleBtn),
        exampleText),
      quizBlock(step),
      el('button', {
        type: 'button', class: `btn btn-done${done ? ' is-done' : ''}`, 'aria-pressed': String(done),
        // Update the button in place so quiz answers and the open example stay on screen.
        onclick: (e) => {
          state.progress = AIT.toggleStep(storage, step.id, state.progress);
          const on = state.progress.includes(step.id);
          e.currentTarget.classList.toggle('is-done', on);
          e.currentTarget.setAttribute('aria-pressed', String(on));
          e.currentTarget.textContent = on ? tr('done') : tr('markDone');
        },
      }, done ? tr('done') : tr('markDone')),
      step.source ? el('p', { class: 'source' }, `${tr('source')}: `, el('a', { href: step.source, target: '_blank', rel: 'noopener' }, step.source)) : null,
      el('nav', { class: 'pager' },
        prev ? el('a', { class: 'btn btn-ghost', href: `#/step/${prev.id}` }, tr('prev')) : el('span'),
        next ? el('a', { class: 'btn btn-primary', href: `#/step/${next.id}` }, tr('next'))
             : el('a', { class: 'btn btn-ghost', href: '#/route' }, tr('backToRoute'))),
    ];
  }

  function pagePrompts() {
    const prompts = C().prompts;
    const cats = [...new Set(prompts.map((p) => p.category))];
    if (state.category && !cats.includes(state.category)) state.category = null;
    const shown = prompts.filter((p) => !state.category || p.category === state.category);
    const chip = (label, value) => el('button', {
      type: 'button', class: `chip${state.category === value ? ' is-active' : ''}`,
      'aria-pressed': String(state.category === value),
      onclick: () => { state.category = value; render(); },
    }, label);
    return [
      el('h1', {}, tr('navPrompts')),
      el('p', { class: 'lead' }, tr('promptsIntro')),
      el('div', { class: 'chips' }, chip(tr('allCategories'), null), cats.map((c) => chip(c, c))),
      el('div', { class: 'prompt-list' }, shown.map((p) =>
        el('section', { class: 'card prompt' },
          el('p', { class: 'eyebrow' }, p.category),
          el('h2', {}, p.title),
          copyBlock(p.text)))),
    ];
  }

  function pageWeek() {
    const w = C().week;
    return [
      el('p', { class: 'eyebrow' }, tr('weekLabel')),
      el('h1', {}, w.title),
      el('article', { class: 'lesson', html: w.body }),
      w.tryPrompt ? el('section', { class: 'card try' },
        el('h2', {}, `✍️ ${tr('tryIt')}`),
        copyBlock(w.tryPrompt),
        el('div', { class: 'try-actions' },
          el('a', { class: 'btn btn-ghost', href: 'https://claude.ai/new', target: '_blank', rel: 'noopener' }, `${tr('openClaude')} ↗`))) : null,
    ];
  }

  // ---------- frame ----------
  function renderChrome(page) {
    document.documentElement.lang = state.lang;
    document.title = tr('siteTitle');
    document.querySelectorAll('[data-ui]').forEach((n) => { n.textContent = tr(n.dataset.ui); });
    document.querySelectorAll('[data-lang]').forEach((b) => {
      const on = b.dataset.lang === state.lang;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
      b.disabled = !ALL[b.dataset.lang];
    });
    document.querySelectorAll('[data-page]').forEach((a) => {
      const on = a.dataset.page === page || (page === 'step' && a.dataset.page === 'route');
      a.classList.toggle('is-active', on);
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
  }

  // ---------- course announcement (closable window) ----------
  let announceEl = null;
  function closeAnnounce() {
    const a = C().announce;
    if (a) AIT.dismissAnnounce(storage, a.id);
    if (announceEl) { announceEl.remove(); announceEl = null; }
    document.removeEventListener('keydown', onAnnounceKey);
    renderReopen();
  }
  function onAnnounceKey(e) { if (e.key === 'Escape') closeAnnounce(); }
  function openAnnounce() {
    const a = C().announce;
    if (!a) return;
    if (announceEl) announceEl.remove();
    const closeBtn = el('button', { type: 'button', class: 'announce-close', 'aria-label': a.close, onclick: closeAnnounce }, '✕');
    const box = el('div', { class: 'announce-box', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'announce-title' },
      closeBtn,
      el('p', { class: 'eyebrow' }, a.label),
      el('h2', { id: 'announce-title', class: 'announce-title' }, a.title),
      el('p', { class: 'announce-sub' }, a.subtitle),
      el('ul', { class: 'announce-list' }, a.items.map((it) => el('li', {}, it))),
      a.solves ? el('h3', { class: 'announce-h' }, a.solvesTitle) : null,
      a.solves ? el('ul', { class: 'announce-points' }, a.solves.map((it) => el('li', {}, it))) : null,
      a.result ? el('h3', { class: 'announce-h' }, a.resultTitle) : null,
      a.result ? el('ul', { class: 'announce-points' }, a.result.map((it) => el('li', {}, it))) : null,
      a.ctaUrl ? el('a', { class: 'btn btn-primary announce-cta', href: a.ctaUrl, target: '_blank', rel: 'noopener' }, a.cta) : null);
    announceEl = el('div', { class: 'announce', onclick: (e) => { if (e.target === announceEl) closeAnnounce(); } }, box);
    document.body.append(announceEl);
    document.addEventListener('keydown', onAnnounceKey);
    closeBtn.focus();
    renderReopen();
  }
  function renderReopen() {
    const b = document.getElementById('reopen-announce');
    const a = C().announce;
    if (!b) return;
    b.hidden = !a || !!announceEl;
    if (a) b.textContent = a.reopen;
  }

  let lastHash = null;
  function render() {
    const route = AIT.parseRoute(location.hash, C().steps.map((s) => s.id));
    renderChrome(route.page);
    const nodes = route.page === 'step' ? pageStep(route.id)
      : route.page === 'prompts' ? pagePrompts()
      : route.page === 'week' ? pageWeek()
      : pageRoute();
    app.replaceChildren(...[].concat(nodes).filter(Boolean));
    if (lastHash !== location.hash) {
      window.scrollTo(0, 0);
      lastHash = location.hash;
    }
  }

  document.querySelectorAll('[data-lang]').forEach((b) => b.addEventListener('click', () => {
    if (!ALL[b.dataset.lang]) return;
    state.lang = b.dataset.lang;
    AIT.saveLang(storage, state.lang);
    state.category = null;
    render();
    if (announceEl) openAnnounce();
  }));
  document.getElementById('reopen-announce').addEventListener('click', openAnnounce);
  window.addEventListener('hashchange', render);
  render();
  const ann = C().announce;
  if (ann && !AIT.isAnnounceDismissed(storage, ann.id)) openAnnounce(); else renderReopen();
})();
