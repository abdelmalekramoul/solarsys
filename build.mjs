// Turns src/ into the ready-to-install game in dist/. The maps already live in dist/assets and are left alone.
import { build, context } from 'esbuild';
import { copyFileSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';

const serve = process.argv.includes('--serve');
const { version } = JSON.parse(readFileSync('package.json', 'utf8'));
const common = { bundle: true, target: 'es2022', minify: !serve, sourcemap: serve ? 'inline' : false, legalComments: 'none', define: { VERSION: JSON.stringify(version) }, jsx: 'automatic', jsxImportSource: 'preact', logLevel: 'info' };
const entries = {
  ...common,
  entryPoints: { game: 'src/main.tsx', ground: 'src/terrain/worker.ts', background: 'src/extension/background.ts' },
  outdir: 'dist', format: 'iife',
};

mkdirSync('dist/fonts', { recursive: true });
for (const f of readdirSync('static')) if (f !== 'manifest.json') copyFileSync(`static/${f}`, `dist/${f}`);
for (const [pkg, w] of [['b612', 400], ['b612', 700], ['b612-mono', 400], ['b612-mono', 700]]) copyFileSync(`node_modules/@fontsource/${pkg}/files/${pkg}-latin-${w}-normal.woff2`, `dist/fonts/${pkg}-${w}.woff2`);
// the version number is set in package.json only
writeFileSync('dist/manifest.json', JSON.stringify({ ...JSON.parse(readFileSync('static/manifest.json', 'utf8')), version }, null, 2) + '\n');

if (serve) {
  const c = await context(entries);
  await c.watch();
  const s = await c.serve({ servedir: 'dist', port: 5173 });
  console.log(`Open http://localhost:${s.port}`);
} else {
  await build(entries);
  console.log('Done. Load the "dist" folder in your browser.');
}
