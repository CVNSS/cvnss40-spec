'use strict';

const crypto = require('crypto');

const DEMO_MAP = new Map([
  ['Xoài', 'Xojl'],
  ['xoài', 'xojl'],
  ['tứ', 'tux'],
  ['quý', 'qyj'],
  ['Thạnh', 'Thahr'],
  ['Hải', 'Haiz'],
  ['lô', 'loy'],
  ['Bến', 'Benx'],
  ['Tre', 'Tre'],
  ['GIS', 'GIS'],
  ['RFID', 'RFID'],
  ['AI', 'AI'],
  ['IoT', 'IoT']
]);

const REVERSE_MAP = new Map(Array.from(DEMO_MAP.entries()).map(([k, v]) => [v.toLowerCase(), k]));

function normalizeText(text) {
  return String(text ?? '').normalize('NFC').replace(/\s+/g, ' ').trim();
}

function encodeToken(token) {
  return DEMO_MAP.get(token) || token;
}

function encode(text) {
  return normalizeText(text).split(/(\s+|[-,.;:!?()[\]{}])/g).map(t => {
    if (!t || /^\s+$/.test(t) || /^[-,.;:!?()[\]{}]$/.test(t)) return t;
    return encodeToken(t);
  }).join('');
}

function decodeToken(token) {
  return REVERSE_MAP.get(token.toLowerCase()) || token;
}

function decode(text) {
  return normalizeText(text).split(/(\s+|[-,.;:!?()[\]{}])/g).map(t => {
    if (!t || /^\s+$/.test(t) || /^[-,.;:!?()[\]{}]$/.test(t)) return t;
    return decodeToken(t);
  }).join('');
}

function shortHash(text, length = 12) {
  return crypto.createHash('sha256').update(normalizeText(text), 'utf8').digest('hex').slice(0, length).toUpperCase();
}

function makeId(text, prefix = 'CVNSS') {
  const cvnss = encode(text);
  const slug = cvnss.toUpperCase().replace(/[^A-Z0-9]+/g, '-').replace(/^-|-$/g, '');
  return `${prefix}-${slug}-${shortHash(text, 10)}`;
}

function khdOf(cvnssToken) {
  const marker = String(cvnssToken || '').slice(-1).toLowerCase();
  const tones = {
    j: 'sac', l: 'huyen', z: 'hoi', s: 'nga', r: 'nang',
    b: 'sac+non', d: 'huyen+non', q: 'hoi+non', g: 'nga+non', f: 'nang+non',
    x: 'sac+trang/moc', k: 'huyen+trang/moc', v: 'hoi+trang/moc', w: 'nga+trang/moc', h: 'nang+trang/moc',
    y: 'ngang+non', o: 'ngang+trang/moc', p: 'disambiguator'
  };
  return tones[marker] ? { marker, tone: tones[marker] } : null;
}

function toIR(text, domain = 'general') {
  const normalized = normalizeText(text);
  const cvnss = encode(normalized);
  const tokens = cvnss.split(/(\s+)/).filter(t => t.trim()).map((token, index) => {
    const khd = khdOf(token);
    return {
      index,
      cvnss: token,
      cqn: decode(token),
      stem: khd ? token.slice(0, -1) : token,
      khd,
      domain,
      type: /^[A-Z0-9-]+$/.test(token) ? 'raw_or_code' : 'word'
    };
  });
  return { normalized, cvnss, tokens, metadata: { domain, tokenCount: tokens.length } };
}

module.exports = { normalizeText, encode, decode, shortHash, makeId, khdOf, toIR };
