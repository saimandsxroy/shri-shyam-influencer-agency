import fs from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';

const __filename = fileURLToPath(import.meta.url);
const clientRoot = path.resolve(path.dirname(__filename), '..');
const distDir = path.join(clientRoot, 'dist');
const ssrDir = path.join(clientRoot, 'dist-ssr');
const indexPath = path.join(distDir, 'index.html');
const serverEntryPath = path.join(ssrDir, 'entry-server.js');

async function prerender() {
  if (!fs.existsSync(indexPath)) {
    throw new Error(`Missing built index.html at ${indexPath}`);
  }
  if (!fs.existsSync(serverEntryPath)) {
    throw new Error(`Missing SSR bundle at ${serverEntryPath}`);
  }

  const { render } = await import(pathToFileURL(serverEntryPath).href);
  const appHtml = await render();
  if (!appHtml || !appHtml.includes('<h1')) {
    throw new Error('SSR prerender output did not contain expected HTML content.');
  }

  const template = fs.readFileSync(indexPath, 'utf8');
  const rootMarker = '<div id="root"></div>';
  if (!template.includes(rootMarker)) {
    throw new Error('Could not find <div id="root"></div> placeholder in dist/index.html');
  }

  const output = template.replace(rootMarker, `<!--email_off--><div id="root">${appHtml}</div><!--/email_off-->`);
  fs.writeFileSync(indexPath, output, 'utf8');
  fs.rmSync(ssrDir, { recursive: true, force: true });

  console.log(`Prerendered dist/index.html (${Buffer.byteLength(output)} bytes, root HTML ${Buffer.byteLength(appHtml)} bytes)`);
}

prerender().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
