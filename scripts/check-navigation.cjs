const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const pages = ['index.html', 'pengalaman.html', 'proyek.html', 'prestasi.html', 'dokumentasi.html'];
for (const page of pages) {
  const html = fs.readFileSync(page, 'utf8');
  const nav = html.match(/<nav\b[^>]*class="site-nav"[^>]*>([\s\S]*?)<\/nav>/)?.[1];
  assert(nav, `${page}: main navigation exists`);
  for (const target of pages) assert(nav.includes(`href="${target}"`), `${page}: links to ${target}`);
  assert(nav.includes('href="index.html#kontak"'), `${page}: contact link`);
  assert(nav.includes(`aria-current="page" href="${page}"`), `${page}: active page`);
  assert(html.includes('data-language-toggle'), `${page}: language switch`);
  assert(html.includes('data-theme-toggle'), `${page}: theme switch`);
  assert(html.includes('assets/js/theme.js'), `${page}: theme script`);
  for (const target of pages) assert(fs.existsSync(path.join(process.cwd(), target)));
  console.log(`PASS ${page}: page links, active state, contact, language and theme switches`);
}
const documentation = fs.readFileSync('dokumentasi.html', 'utf8');
for (const [, target] of documentation.matchAll(/(?:href|src)="([^"]+)"/g)) {
  if (/^(https?:|#)/.test(target)) continue;
  const [pathAndQuery, anchor] = target.split('#');
  const file = pathAndQuery.split('?')[0];
  assert(fs.existsSync(file), `dokumentasi.html: missing ${file}`);
  if (anchor) {
    const destination = fs.readFileSync(file, 'utf8');
    assert(destination.includes(`id="${anchor}"`), `dokumentasi.html: missing ${target}`);
  }
}
assert((documentation.match(/class="documentation-card"/g) || []).length === 12, 'dokumentasi.html: twelve documentation groups');
console.log('PASS dokumentasi.html: all local document and image links resolve');
