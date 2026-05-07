'use strict';

const cvnss = require('../src');

const input = process.argv.slice(2).join(' ') || 'Xoài tứ quý Thạnh Hải - lô 2026-A01';

console.log('# CVNSS4.0 Technical Specification');
console.log('INPUT :', input);
console.log('CVNSS :', cvnss.encode(input));
console.log('DECODE:', cvnss.decode(cvnss.encode(input)));
console.log('ID    :', cvnss.makeId(input, 'BT'));
console.log('IR    :');
console.log(JSON.stringify(cvnss.toIR(input, 'spec'), null, 2));
