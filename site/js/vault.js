// Locked course content: encrypted with AES-GCM, opened with a personal access code.
// The content key is wrapped separately for every code, so one code can be revoked
// without touching the others. Works in the browser (window.VAULT) and in Node (scripts, tests).
(function (root) {
  'use strict';

  const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // no 0/O, 1/I
  const PREFIX = 'GOOG';
  const ITERATIONS = 250000;

  const subtle = () => {
    const c = root.crypto || (typeof globalThis !== 'undefined' ? globalThis.crypto : null);
    if (!c || !c.subtle) throw new Error('no-webcrypto');
    return c.subtle;
  };
  const rand = (n) => (root.crypto || globalThis.crypto).getRandomValues(new Uint8Array(n));

  const enc = new TextEncoder();
  const dec = new TextDecoder();

  function toB64(bytes) {
    let s = '';
    for (const b of bytes) s += String.fromCharCode(b);
    return btoa(s);
  }
  function fromB64(s) {
    const bin = atob(s);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }
  const toHex = (bytes) => [...bytes].map((b) => b.toString(16).padStart(2, '0')).join('');

  // "goog 7k3p qx9m" -> "GOOG-7K3P-QX9M"; anything malformed -> null
  function normalizeCode(input) {
    const raw = String(input || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
    const body = raw.startsWith(PREFIX) ? raw.slice(PREFIX.length) : raw;
    if (body.length !== 8) return null;
    for (const ch of body) if (!ALPHABET.includes(ch)) return null;
    return `${PREFIX}-${body.slice(0, 4)}-${body.slice(4)}`;
  }

  function newCode() {
    const bytes = rand(8);
    let body = '';
    for (const b of bytes) body += ALPHABET[b % ALPHABET.length];
    return `${PREFIX}-${body.slice(0, 4)}-${body.slice(4)}`;
  }

  async function codeId(code) {
    const h = await subtle().digest('SHA-256', enc.encode(`ait-id:${code}`));
    return toHex(new Uint8Array(h)).slice(0, 10);
  }

  async function codeKey(code, salt) {
    const base = await subtle().importKey('raw', enc.encode(code), 'PBKDF2', false, ['deriveKey']);
    return subtle().deriveKey(
      { name: 'PBKDF2', hash: 'SHA-256', salt, iterations: ITERATIONS },
      base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
  }

  // content: any JSON-able object; codes: array of access codes
  async function seal(content, codes) {
    const keyBytes = rand(32);
    const key = await subtle().importKey('raw', keyBytes, 'AES-GCM', false, ['encrypt']);
    const iv = rand(12);
    const data = new Uint8Array(await subtle().encrypt({ name: 'AES-GCM', iv }, key, enc.encode(JSON.stringify(content))));
    const salt = rand(16);
    const wraps = [];
    for (const raw of codes) {
      const code = normalizeCode(raw);
      if (!code) throw new Error(`bad code: ${raw}`);
      const wiv = rand(12);
      const wkey = await codeKey(code, salt);
      const wrapped = new Uint8Array(await subtle().encrypt({ name: 'AES-GCM', iv: wiv }, wkey, keyBytes));
      wraps.push({ id: await codeId(code), iv: toB64(wiv), key: toB64(wrapped) });
    }
    return { v: 1, iter: ITERATIONS, salt: toB64(salt), iv: toB64(iv), data: toB64(data), wraps };
  }

  // Resolves to the content, or rejects with Error('bad-code').
  async function open(box, input) {
    const code = normalizeCode(input);
    if (!code || !box) throw new Error('bad-code');
    const id = await codeId(code);
    const w = (box.wraps || []).find((x) => x.id === id);
    if (!w) throw new Error('bad-code');
    try {
      const wkey = await codeKey(code, fromB64(box.salt));
      const keyBytes = await subtle().decrypt({ name: 'AES-GCM', iv: fromB64(w.iv) }, wkey, fromB64(w.key));
      const key = await subtle().importKey('raw', keyBytes, 'AES-GCM', false, ['decrypt']);
      const plain = await subtle().decrypt({ name: 'AES-GCM', iv: fromB64(box.iv) }, key, fromB64(box.data));
      return JSON.parse(dec.decode(plain));
    } catch (e) {
      throw new Error('bad-code');
    }
  }

  const VAULT = { normalizeCode, newCode, seal, open, PREFIX };
  root.VAULT = VAULT;
  if (typeof module !== 'undefined' && module.exports) module.exports = VAULT;
})(typeof window !== 'undefined' ? window : globalThis);
