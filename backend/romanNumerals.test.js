'use strict';

// Minimal assertion-based tests (no external framework) to keep things simple.
// Structure:
// - Valid cases: ensure correct numeric output
// - Invalid character: rejects non-Roman symbols
// - Invalid subtractive: rejects disallowed ascending pairs
// - Non-descending by unit: rejects sequences where a later unit increases value
// - Repetition and range rules: enforce classical constraints (≤3999, repeats)

const assert = require('node:assert/strict');
const { romanToInt } = require('./romanNumerals');

const cases = [
  ['III', 3],
  ['IV', 4],
  ['IX', 9],
  ['LVIII', 58],
  ['MCMXCIV', 1994],
  ['XL', 40],
  ['MMXXV', 2025],
  ['CDXLIV', 444],
  ['CM', 900],
  ['XIX', 19],
  ['MMMCMXCIX', 3999], // upper bound
];

let passed = 0;
for (const [roman, expected] of cases) {
  const got = romanToInt(roman);
  assert.equal(got, expected, `Expected ${roman} -> ${expected}, got ${got}`);
  passed++;
}

// invalid char test
let threw = false;
try { romanToInt('ABC'); } catch { threw = true; }
assert.equal(threw, true, 'Should throw for invalid characters');

// invalid subtractive/ascending combos
const invalids = ['IL', 'IC', 'ID', 'IM', 'XD', 'XM', 'VX', 'LC', 'DM'];
for (const s of invalids) {
  let bad = false;
  try { romanToInt(s); } catch { bad = true; }
  assert.equal(bad, true, `Should throw for invalid pattern: ${s}`);
}

// invalid overall non-descending by unit (e.g., IV(4) then D(500) increases)
const nonDesc = ['IVDCM', 'IXM', 'XLCD'];
for (const s of nonDesc) {
  let bad = false;
  try { romanToInt(s); } catch { bad = true; }
  assert.equal(bad, true, `Should throw for non-descending sequence: ${s}`);
}

// repetition rules: I/X/C/M ≤ 3; V/L/D cannot repeat
for (const s of ['IIII', 'XXXX', 'CCCC', 'MMMM', 'VV', 'LL', 'DD']) {
  let bad = false;
  try { romanToInt(s); } catch { bad = true; }
  assert.equal(bad, true, `Should throw for repetition rule violation: ${s}`);
}

// range beyond 3999 should fail (strict classical form)
for (const s of ['MMMM', 'MMMMCMXCIX']) {
  let bad = false;
  try { romanToInt(s); } catch { bad = true; }
  assert.equal(bad, true, `Should throw for out-of-range value: ${s}`);
}

// casing/whitespace should be rejected by strict validator
for (const s of ['cm', '  xix  ', ' iV ']) {
  let bad = false;
  try { romanToInt(s); } catch { bad = true; }
  assert.equal(bad, true, `Should throw for invalid casing/whitespace: ${s}`);
}

console.log(`All tests passed (${passed} cases).`);


