'use strict';

const fs = require('fs');
const csstree = require('css-tree');

const files = process.argv.slice(2);
if (files.length === 0) {
  console.error('usage: node qa/check-css.js file.css ...');
  process.exit(2);
}

let failed = 0;
for (const file of files) {
  const css = fs.readFileSync(file, 'utf8');
  try {
    csstree.parse(css, { filename: file, positions: true });
    console.log('ok ' + file);
  } catch (err) {
    failed++;
    const where = err.line ? 'line ' + err.line + ': ' : '';
    console.error(file + ': ' + where + err.message);
  }
}

process.exit(failed === 0 ? 0 : 1);
