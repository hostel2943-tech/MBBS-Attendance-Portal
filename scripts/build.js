
const fs = require('node:fs');
const path = require('node:path');
const esbuild = require('esbuild');

const root = path.resolve(__dirname, '..');
const source = path.join(root, 'index.html');
const outputDir = path.join(root, 'www');

async function build() {
  if (!fs.existsSync(source)) {
    throw new Error('index.html was not found in the repository root.');
  }

  fs.mkdirSync(outputDir, { recursive: true });

  let html = fs.readFileSync(source, 'utf8');

  // Expose the existing popup-closing function to the native Back listener.
  const modalFunction = 'function closeTopModal(fromHistory=false){';
  if (!html.includes('window.__mbbsCloseTopModal')) {
    if (!html.includes(modalFunction)) {
      throw new Error('Could not find closeTopModal() in index.html.');
    }

    html = html.replace(
      modalFunction,
      'window.__mbbsCloseTopModal = () => closeTopModal();\n  ' + modalFunction
    );
  }

  // Load the bundled native Back-button handler after the page scripts.
  if (!html.includes('back-button.js')) {
    html = html.replace(
      '</body>',
      '  <script src="./back-button.js"></script>\n</body>'
    );
  }

  fs.writeFileSync(path.join(outputDir, 'index.html'), html);

  await esbuild.build({
    entryPoints: [path.join(root, 'scripts', 'back-button.js')],
    bundle: true,
    platform: 'browser',
    format: 'iife',
    outfile: path.join(outputDir, 'back-button.js')
  });

  console.log('Website and native Back-button handler built successfully.');
}

build().catch(error => {
  console.error(error);
  process.exit(1);
});
