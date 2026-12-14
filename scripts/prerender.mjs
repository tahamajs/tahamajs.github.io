import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import * as esbuild from 'esbuild';

const rootDir = process.cwd();
const dataJson = JSON.parse(fs.readFileSync(path.join(rootDir, 'data.json'), 'utf8'));

const res = await esbuild.build({
  entryPoints: [path.join(rootDir, 'src/ssr.jsx')],
  bundle: true,
  platform: 'node',
  format: 'cjs',
  write: false,
  jsx: 'automatic',
  loader: { '.js': 'jsx', '.jsx': 'jsx' },
});

const code = res.outputFiles[0].text;
const mod = { exports: {} };
const require = createRequire(import.meta.url);
const fn = new Function('exports', 'require', 'module', code);
fn(mod.exports, require, mod);

const renderedHtml = mod.exports.renderApp(dataJson);

const indexPath = path.join(rootDir, 'index.html');
const html = fs.readFileSync(indexPath, 'utf8');
const startMarker = '<!--SSR_START-->';
const endMarker = '<!--SSR_END-->';
const startIdx = html.indexOf(startMarker);
const endIdx = html.indexOf(endMarker);

if (startIdx === -1 || endIdx === -1) {
  throw new Error('Missing <!--SSR_START--> / <!--SSR_END--> markers in index.html');
}

const nextHtml =
  html.slice(0, startIdx + startMarker.length) +
  `<div id="root">${renderedHtml}</div>` +
  html.slice(endIdx);

fs.writeFileSync(indexPath, nextHtml, 'utf8');
console.log(`Pre-rendered ${renderedHtml.length} chars into index.html`);
