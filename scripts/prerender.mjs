// Writes the rendered page into dist/index.html so it reads without JavaScript.
import { readFile, writeFile, rm } from 'node:fs/promises';
import { render } from '../.ssr/entry-server.js';

const file = new URL('../dist/index.html', import.meta.url);
const html = await readFile(file, 'utf8');
if (!html.includes('<!--app-->')) throw new Error('dist/index.html has no <!--app--> marker');
await writeFile(file, html.replace('<!--app-->', () => render()));
await rm(new URL('../.ssr', import.meta.url), { recursive: true, force: true });
console.log('prerendered dist/index.html');
