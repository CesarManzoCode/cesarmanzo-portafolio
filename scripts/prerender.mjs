/* Writes the built site as static HTML: one file per route, each with its own
   title and description. Runs after `vite build`, on its output in dist/. */
process.env.NODE_ENV ??= 'production';

import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'vite';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const ssrDir = join(root, 'dist-ssr');

await build({
  root,
  logLevel: 'warn',
  build: { ssr: 'src/entry-server.tsx', outDir: ssrDir, emptyOutDir: true, copyPublicDir: false },
});

const entry = (await readdir(ssrDir)).find((f) => /^entry-server\.m?js$/.test(f));
if (!entry) throw new Error('prerender: server entry was not built');
const { render, routes } = await import(pathToFileURL(join(ssrDir, entry)).href);

const template = await readFile(join(dist, 'index.html'), 'utf8');

const escapeText = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const escapeAttr = (s) => escapeText(s).replace(/"/g, '&quot;');

function replaceOnce(source, pattern, replacement) {
  if (!pattern.test(source)) throw new Error(`prerender: template has no match for ${pattern}`);
  return source.replace(pattern, () => replacement);
}

function page(path) {
  const { html, title, description } = render(path);
  let out = template;
  out = replaceOnce(out, /<title>[\s\S]*?<\/title>/, `<title>${escapeText(title)}</title>`);
  out = replaceOnce(out, /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/, `<meta name="description" content="${escapeAttr(description)}" />`);
  out = replaceOnce(out, /<div id="root"><\/div>/, `<div id="root">${html}</div>`);
  return out;
}

async function write(file, contents) {
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, contents);
}

for (const path of routes()) {
  await write(path === '/' ? join(dist, 'index.html') : join(dist, path, 'index.html'), page(path));
}

// Any other URL gets the not-found page, served with a 404 status.
await write(join(dist, '404.html'), page('/404'));

await rm(ssrDir, { recursive: true, force: true });
console.log(`prerender: ${routes().length + 1} pages`);
