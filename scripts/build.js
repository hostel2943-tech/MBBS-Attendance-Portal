const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const source = path.join(root, 'index.html');
const outputDir = path.join(root, 'www');

if (!fs.existsSync(source)) {
  throw new Error('index.html was not found in the repository root.');
}

fs.mkdirSync(outputDir, { recursive: true });
fs.copyFileSync(source, path.join(outputDir, 'index.html'));

console.log('Website copied to www/index.html');
