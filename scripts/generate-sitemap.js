import { SitemapStream, streamToPromise } from 'sitemap';
import { readFile, writeFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const projects = JSON.parse(
  await readFile(
    resolve(root, 'src/components/portfolio/projects.json'),
    'utf8'
  )
);

const lastmod = new Date().toISOString().slice(0, 10);
const sitemap = new SitemapStream({ hostname: 'https://syahreza.my.id' });

// Section routes (/about, /projects, ...) canonicalise to "/", so only the
// home page and the standalone project pages are listed.
sitemap.write({ url: '/', lastmod, changefreq: 'monthly', priority: 1.0 });
for (const p of projects.filter((x) => x.slug && x.detail)) {
  sitemap.write({
    url: `/projects/${p.slug}`,
    lastmod,
    changefreq: 'yearly',
    priority: 0.7,
  });
}
sitemap.end();

const xml = (await streamToPromise(sitemap)).toString();
await writeFile(resolve(root, 'public/sitemap.xml'), xml);
console.log('sitemap.xml written');
