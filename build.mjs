// Turns the source in src/ into a ready-to-install extension in dist/
import { execSync } from 'node:child_process';
import { cpSync, rmSync, readFileSync, writeFileSync } from 'node:fs';

rmSync('dist', { recursive: true, force: true });
cpSync('static', 'dist', { recursive: true });
cpSync('node_modules/three/build/three.min.js', 'dist/three.min.js');
execSync('npx tsc -p tsconfig.json', { stdio: 'inherit' });
execSync('npx tsc src/extension/background.ts --target ES2020 --outDir dist', { stdio: 'inherit' });
// the version number is set in package.json only
const { version } = JSON.parse(readFileSync('package.json', 'utf8'));
const manifest = JSON.parse(readFileSync('dist/manifest.json', 'utf8'));
writeFileSync('dist/manifest.json', JSON.stringify({ ...manifest, version }, null, 2));
console.log('Done. Load the "dist" folder in your browser.');
