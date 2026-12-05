'use strict';

/*
 * JavaScript has no compile step, so this is the "compiles with no errors"
 * check for CI: it parses every source and test file with `node --check`
 * and fails if any of them has a syntax error.
 */

const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const root = path.join(__dirname, '..');
const folders = ['src', 'test', 'scripts'];

/**
 * Lists every .js file inside a folder, including its subfolders.
 *
 * @param {string} folder the folder to look in
 * @returns {string[]} the full path of each JavaScript file found
 */
function listScripts(folder) {
  return fs.readdirSync(folder, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(folder, entry.name);
    if (entry.isDirectory()) {
      return listScripts(full);
    }
    return entry.name.endsWith('.js') ? [full] : [];
  });
}

const files = folders
  .map((folder) => path.join(root, folder))
  .filter((folder) => fs.existsSync(folder))
  .flatMap(listScripts);
const broken = files.filter((file) => spawnSync(process.execPath, ['--check', file], { stdio: 'inherit' }).status !== 0);

if (broken.length > 0) {
  console.error(`${broken.length} file(s) have syntax errors.`);
  process.exit(1);
}
console.log(`Checked ${files.length} files, no syntax errors.`);
