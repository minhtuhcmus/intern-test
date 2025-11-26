'use strict';

/**
 * Convert a Roman numeral string to integer with validation.
 *
 * Rules enforced (classical subset):
 * - Symbols generally appear in descending order of value (M > D > C > L > X > V > I).
 * - Only these subtractive pairs are allowed:
 *   IV, IX, XL, XC, CD, CM
 *   (i.e., I before V/X; X before L/C; C before D/M)
 * - Any other ascending pair or subtractive attempt is invalid (e.g., IL, IC, XD, XM, VX, LC, DM).
 *
 * Parsing strategy:
 * - Walk the string left-to-right.
 * - At each step, form a "unit":
 *   - either a single symbol (V, L, D, I, X, C, M), or
 *   - one subtractive pair (e.g., IV where I < V and IV is allowed).
 * - Require that each unit's value is <= the previous unit's value to enforce overall descending order.
 *
 * Complexity:
 * - Time: O(n) overall (O(n) validation + O(n) conversion).
 * - Space: O(n) worst‑case due to regex match arrays during validation (otherwise O(1) auxiliary).
 * - Note: Validation comprises a constant number of O(n) scans (regex/tests),
 *   so total validation remains O(n), not O(n^2).
 *
 * Examples:
 * - "MCMXCIV" → 1994  (M=1000, CM=900, XC=90, IV=4; non-increasing by units)
 * - "IVDCM" → invalid (IV=4 then D=500 increases — violates descending order)
 *
 * @param {string} s
 * @returns {number}
 */
function romanToInt(roman) {
  // Expect strict, uppercase input without spaces; the validator enforces this.
  // If you need to accept flexible input (e.g., lowercase or whitespace),
  // normalize outside this function before calling it.
  if (!isValidRoman(roman)) {
      throw new Error("Invalid Roman numeral: " + roman);
  }

  const values = {
      I: 1,
      V: 5,
      X: 10,
      L: 50,
      C: 100,
      D: 500,
      M: 1000
  };

  let total = 0;

  for (let i = 0; i < roman.length; i++) {
      const current = values[roman[i]];
      const next = values[roman[i + 1]];

      if (next && current < next) {
          total += next - current;
          i++; // skip next because it's part of subtractive pair
      } else {
          total += current;
      }
  }

  return total;
}

function isValidRoman(roman) {
  // 1) Reject any character not in the Roman set.
  if (!/^[IVXLCDM]+$/.test(roman)) return false;

  // 2) Repetition constraints:
  //    - I, X, C, M can repeat at most 3 times in a row.
  //    - V, L, D cannot repeat.
  if (/IIII|XXXX|CCCC|MMMM/.test(roman)) return false;
  if (/VV|LL|DD/.test(roman)) return false;

  // 3) Only allow the classical subtractive pairs.
  const validSubtractive = ["IV", "IX", "XL", "XC", "CD", "CM"];

  //    Identify potential subtractive pairs and ensure they are in the whitelist.
  const subtractiveMatches = roman.match(/I[VXLCDM]|X[LCDM]|C[DM]/g) || [];
  for (const pair of subtractiveMatches) {
      if (pair.length === 2 && !validSubtractive.includes(pair)) {
          return false;
      }
  }

  // 4) Disallow "extended" subtractive sequences that would chain an increase:
  //    e.g., IVI, IXI, XLX, etc.
  if (/I[VX]I/.test(roman)) return false;
  if (/X[LC]X/.test(roman)) return false;
  if (/C[DM]C/.test(roman)) return false;

  // 5) Disallow follow-ups that still imply an increase after a subtractive unit:
  //    e.g., IVV, IXX, XCC, CCD, etc.
  if (/I[VX]{2}/.test(roman)) return false;
  if (/X[LC]{2}/.test(roman)) return false;
  if (/C[DM]{2}/.test(roman)) return false;

  // 6) Final strict check:
  //    - This canonical regex covers 1..3999 precisely, matching:
  //      M{0,3}                → thousands (0..3000)
  //      (CM|CD|D?C{0,3})      → hundreds (900, 400, 0..300 with optional D)
  //      (XC|XL|L?X{0,3})      → tens     (90, 40, 0..30 with optional L)
  //      (IX|IV|V?I{0,3})      → ones     (9, 4, 0..3 with optional V)
  const strictRomanRegex =
      /^M{0,3}(CM|CD|D?C{0,3})(XC|XL|L?X{0,3})(IX|IV|V?I{0,3})$/;

  return strictRomanRegex.test(roman);
}

module.exports = { romanToInt };

// CLI usage: node romanNumerals.js MCMXCIV
if (require.main === module) {
  const input = process.argv[2] ?? '';
  try {
    const num = romanToInt(input);
    console.log(num);
  } catch (e) {
    console.error('Error:', e.message);
    process.exit(1);
  }
}


