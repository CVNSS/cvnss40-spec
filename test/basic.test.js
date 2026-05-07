'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const cvnss = require('../src');

test('cvnss40-spec: demo encode/decode pipeline works', () => {
  const input = 'Xoài tứ quý Thạnh Hải - lô 2026-A01';
  const encoded = cvnss.encode(input);
  assert.equal(encoded, 'Xojl tux qyj Thahr Haiz - loy 2026-A01');
  assert.equal(cvnss.decode(encoded), input);
});

test('cvnss40-spec: deterministic ID exists', () => {
  const id = cvnss.makeId('Xoài tứ quý Thạnh Hải - lô 2026-A01', 'BT');
  assert.match(id, /^BT-/);
});
