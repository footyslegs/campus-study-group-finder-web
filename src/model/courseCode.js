'use strict';

/** Two to four letters, optional spaces, then exactly four digits. */
const VALID_CODE = /^([A-Za-z]{2,4})\s*(\d{4})$/;

/**
 * Tells whether text is a course code such as "COMP 4420" or "cs3211".
 *
 * @param {string} text the text to check
 * @returns {boolean} true if the text is two to four letters followed by four digits
 */
function isValid(text) {
  return typeof text === 'string' && VALID_CODE.test(text.trim());
}

/**
 * Rewrites a course code in its standard form: upper case letters, one
 * space, then the digits. For example "comp4420" becomes "COMP 4420".
 *
 * @param {string} text the course code to rewrite
 * @returns {string} the course code in standard form
 * @throws {Error} if the text is not a valid course code
 */
function normalize(text) {
  if (!isValid(text)) {
    throw new Error('course code must look like COMP 4420');
  }
  const [, letters, digits] = VALID_CODE.exec(text.trim());
  return `${letters.toUpperCase()} ${digits}`;
}

module.exports = { isValid, normalize };
