import { readFile, rm, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const rootDir = process.cwd();
const distDir = resolve(rootDir, 'dist');
const ssrDir = resolve(rootDir, 'dist-ssr');
const indexHtmlPath = resolve(distDir, 'index.html');
const ssrEntryPath = resolve(ssrDir, 'entry-server.js');

async function prerender() {
  const { render } = await import(pathToFileURL(ssrEntryPath).href);
  const appHtml = render();
  const template = await readFile(indexHtmlPath, 'utf-8');

  const marker = '<div id="root"></div>';
  if (!template.includes(marker)) {
    throw new Error(`Could not find ${marker} in ${indexHtmlPath}`);
  }

  const prerenderedHtml = template.replace(
    marker,
    `<div id="root">${appHtml}</div>`
  );

  await writeFile(indexHtmlPath, prerenderedHtml, 'utf-8');
  await rm(ssrDir, { recursive: true, force: true });

  console.log(
    `Prerendered dist/index.html (${Buffer.byteLength(prerenderedHtml, 'utf-8')} bytes)`
  );
}

prerender().catch((error) => {
  console.error('Prerender failed:', error);
  process.exit(1);
});

