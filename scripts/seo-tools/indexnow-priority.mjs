// Submit only the priority URLs in docs/indexing-priority.txt to IndexNow (Bing, Yandex, etc.). Usage: node scripts/seo-tools/indexnow-priority.mjs [--dry]
import fs from 'node:fs';
const B = 'https://doctorsofwhisky.com.au';
const key = 'dow-indexnow-key-2026';
const ua = { 'user-agent': 'Mozilla/5.0 Chrome/130' };
const want = fs.readFileSync(new URL('../../docs/indexing-priority.txt', import.meta.url), 'utf8').split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#'));
const idx = await (await fetch(B + '/sitemap.xml', { headers: ua })).text();
const inMap = new Set();
for (const m of [...idx.matchAll(/<loc>([^<]+)/g)].map((x) => x[1])) {
  const x = await (await fetch(m, { headers: ua })).text();
  for (const u of x.matchAll(/<url><loc>([^<]+)/g)) inMap.add(u[1]);
}
const urls = [], skipped = [];
for (const p of want) { const u = B + p; (inMap.has(u) ? urls : skipped).push(u); }
console.log('priority', want.length, '| in live sitemap', urls.length, '| skipped (not in sitemap)', skipped);
if (process.argv.includes('--dry')) process.exit(0);
for (const ep of ['https://api.indexnow.org/IndexNow', 'https://www.bing.com/indexnow']) {
  const r = await fetch(ep, { method: 'POST', headers: { 'content-type': 'application/json; charset=utf-8' }, body: JSON.stringify({ host: 'doctorsofwhisky.com.au', key, keyLocation: `${B}/${key}.txt`, urlList: urls }) });
  console.log(ep, r.status, (await r.text()).slice(0, 200));
}
