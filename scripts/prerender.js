// Renders every route to static HTML so crawlers and link previews receive
// real content (and per-page <head> tags) without executing JavaScript.
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const distDir = resolve(root, 'dist');
const serverDir = resolve(root, 'dist-server');

const { render, paths } = await import(
  pathToFileURL(resolve(serverDir, 'entry-server.js')).href
);

const template = await readFile(resolve(distDir, 'index.html'), 'utf8');
const rootMarker = '<div id="root"></div>';
const headMarker = '<!--seo-->';
for (const m of [rootMarker, headMarker]) {
  if (!template.includes(m))
    throw new Error(`Marker missing in template: ${m}`);
}

for (const path of paths()) {
  const { html, head } = render(path);
  const page = template
    .replace(headMarker, head)
    .replace(rootMarker, `<div id="root" data-path="${path}">${html}</div>`);

  let file;
  if (path === '/') file = 'index.html';
  else if (path === '/404') file = '404.html';
  else file = `${path.slice(1)}/index.html`;

  const out = resolve(distDir, file);
  await mkdir(dirname(out), { recursive: true });
  await writeFile(out, page);
  console.log(`prerendered ${path.padEnd(34)} -> ${file}`);
}

await rm(serverDir, { recursive: true, force: true });
