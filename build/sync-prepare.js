// Prepara o pacote de entrada que o sync de design (/design-sync) usa.
// Rodar a partir da raiz do repositório: node build/sync-prepare.js
// 1. Gera .ds-sync/entry/index.es.js-compatível: manifesto package.json e barrel de tipos index.d.ts.
// 2. Copia styles.css, tokens/, fonts/, assets/ e os CSS de componentes para .ds-sync/entry/.
// 3. Achata styles.css num único ds.css (imports embutidos; fontes e imagens com caminho ./fonts/ e ./assets/).
// Depois: esbuild do bundle, o conversor (package-build.mjs) e a cópia de assets/ para ds-bundle/assets.
const fs = require('fs');
const path = require('path');

const root = process.cwd();
const entry = path.join(root, '.ds-sync', 'entry');
fs.mkdirSync(entry, { recursive: true });

// 1. manifesto e barrel de tipos
fs.writeFileSync(path.join(entry, 'package.json'), JSON.stringify({
  name: 'quebrando-a-banca-ds', version: '0.0.0', private: true,
  module: './index.es.js', types: './index.d.ts',
}, null, 2) + '\n');

const files = [];
(function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p); else if (p.endsWith('.jsx')) files.push(p);
  }
})(path.join(root, 'components'));

const seen = new Set();
const out = [];
for (const f of files.sort()) {
  const src = fs.readFileSync(f, 'utf8');
  for (const m of src.matchAll(/^export\s+function\s+([A-Z][A-Za-z0-9]*)\s*\(/gm)) {
    if (seen.has(m[1])) continue;
    seen.add(m[1]);
    const rel = path.relative(entry, f).replace(/\\/g, '/').replace(/\.jsx$/, '');
    out.push(`export { ${m[1]} } from '${rel}';`);
  }
}
fs.writeFileSync(path.join(entry, 'index.d.ts'), out.join('\n') + '\n');

// 2. cópias para a pasta do pacote
const copy = (src, dst) => fs.cpSync(path.join(root, src), path.join(entry, dst), { recursive: true });
fs.rmSync(path.join(entry, 'tokens'), { recursive: true, force: true });
fs.rmSync(path.join(entry, 'fonts'), { recursive: true, force: true });
fs.rmSync(path.join(entry, 'assets'), { recursive: true, force: true });
fs.rmSync(path.join(entry, 'components'), { recursive: true, force: true });
fs.copyFileSync(path.join(root, 'styles.css'), path.join(entry, 'styles.css'));
copy('tokens', 'tokens');
copy('fonts', 'fonts');
copy('assets', 'assets');
fs.mkdirSync(path.join(entry, 'components'), { recursive: true });
fs.copyFileSync(path.join(root, 'components', 'components.css'), path.join(entry, 'components', 'components.css'));
fs.copyFileSync(path.join(root, 'components', 'modules.css'), path.join(entry, 'components', 'modules.css'));

// 3. achatar styles.css em ds.css
const seenCss = new Set();
function inline(file) {
  if (seenCss.has(file)) return '';
  seenCss.add(file);
  const dir = path.dirname(file);
  let css = fs.readFileSync(file, 'utf8');
  css = css.replace(/@import\s+url\(['"]?([^'")]+)['"]?\)\s*;/g, (_, rel) => inline(path.join(dir, rel)));
  css = css.replace(/url\(['"]?\.\.\/fonts\//g, "url('./fonts/");
  css = css.replace(/url\(['"]\.\/fonts\//g, "url('./fonts/");
  css = css.replace(/url\(['"]?\.\.\/assets\//g, "url('./assets/");
  return `/* ${path.relative(entry, file).replace(/\\/g, '/')} */\n` + css + '\n';
}
const flat = inline(path.join(entry, 'styles.css'));
fs.writeFileSync(path.join(entry, 'ds.css'), flat);

console.log(`barrel: ${out.length} exports · ds.css: ${Buffer.byteLength(flat)} bytes`);
