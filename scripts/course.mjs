#!/usr/bin/env node
// Закрытый курс «Сертификаты Google»: выдача кодов доступа и шифрование материалов.
//
//   node scripts/course.mjs add "Имя Фамилия"   — выдать код новому учителю
//   node scripts/course.mjs remove "Имя Фамилия" — забрать доступ
//   node scripts/course.mjs list                — все, у кого есть доступ
//   node scripts/course.mjs build               — заново зашифровать материалы
//
// Открытый текст курса и список кодов лежат в папке private/ — она НЕ попадает
// в GitHub (.gitignore). На сайт уходит только зашифрованный site/content/google.locked.js.
// После add / remove / правки текста курса — опубликуйте сайт: bash scripts/publish.sh
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const VAULT = require('../site/js/vault.js');
const { validateCourse } = require('../site/js/course-check.js');

const root = fileURLToPath(new URL('../', import.meta.url));
const ACCESS = root + 'private/access.json';
const SOURCE = root + 'private/google-course.mjs';
const OUT = root + 'site/content/google.locked.js';

function loadAccess() {
  if (!existsSync(ACCESS)) return [];
  return JSON.parse(readFileSync(ACCESS, 'utf8'));
}
function saveAccess(list) {
  mkdirSync(root + 'private', { recursive: true });
  writeFileSync(ACCESS, JSON.stringify(list, null, 2) + '\n');
}

// Авторы пишут правильный ответ где удобно (часто первым) — перед шифрованием варианты
// перемешиваются. Порядок зависит только от текста вопроса, поэтому не прыгает между сборками.
function shuffleAnswers(course) {
  const seedOf = (s) => { let h = 2166136261; for (const ch of s) h = Math.imul(h ^ ch.codePointAt(0), 16777619); return h >>> 0; };
  const shuffle = (q) => {
    let seed = seedOf(q.q);
    const rnd = () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 2 ** 32; };
    const order = q.options.map((_, i) => i);
    for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
    q.answer = order.indexOf(q.answer);
    q.options = order.map((i) => q.options[i]);
  };
  for (const m of course.modules) {
    for (const l of m.lessons) (l.quiz || []).forEach(shuffle);
    (m.test || []).forEach(shuffle);
  }
}

async function build() {
  if (!existsSync(SOURCE)) throw new Error(`нет файла с текстом курса: ${SOURCE}`);
  const course = (await import(pathToFileURL(SOURCE).href + `?t=${Date.now()}`)).default;
  shuffleAnswers(course);
  const errors = validateCourse(course);
  if (errors.length) throw new Error('ошибки в тексте курса:\n- ' + errors.join('\n- '));
  const access = loadAccess();
  const box = await VAULT.seal(course, access.map((a) => a.code));
  writeFileSync(OUT, '// Зашифровано скриптом scripts/course.mjs — не править вручную.\nwindow.GOOGLE_LOCKED = ' + JSON.stringify(box) + ';\n');
  console.log(`Курс зашифрован: ${course.modules.length} модуля, кодов доступа: ${access.length}.`);
}

const [cmd, ...rest] = process.argv.slice(2);
const name = rest.join(' ').trim();
const access = loadAccess();

if (cmd === 'add') {
  if (!name) throw new Error('укажите имя: node scripts/course.mjs add "Имя Фамилия"');
  if (access.some((a) => a.name === name)) throw new Error(`у «${name}» уже есть код — смотрите list`);
  const code = VAULT.newCode();
  access.push({ name, code, added: new Date().toISOString().slice(0, 10) });
  saveAccess(access);
  await build();
  console.log(`\nКод для «${name}»: ${code}\nОтправьте его учителю и опубликуйте сайт: bash scripts/publish.sh`);
} else if (cmd === 'remove') {
  const left = access.filter((a) => a.name !== name);
  if (left.length === access.length) throw new Error(`«${name}» не найден — смотрите list`);
  saveAccess(left);
  await build();
  console.log(`Доступ «${name}» закрыт. Опубликуйте сайт: bash scripts/publish.sh`);
} else if (cmd === 'list') {
  if (!access.length) console.log('Кодов пока нет.');
  for (const a of access) console.log(`${a.code}  ${a.name}  (с ${a.added})`);
} else if (cmd === 'build') {
  await build();
} else {
  console.log(readFileSync(fileURLToPath(import.meta.url), 'utf8').split('\n').slice(1, 12).join('\n').replace(/^\/\/ ?/gm, ''));
}
