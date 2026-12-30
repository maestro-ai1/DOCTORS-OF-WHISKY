// IndexNow submitter. Bing asks sites NOT to use batch mode, so this sends one URL per request
// and only URLs that actually changed.
//
//   node scripts/seo-tools/indexnow.mjs                 URLs whose sitemap lastmod is within the last 3 days
//   node scripts/seo-tools/indexnow.mjs --days=7        wider window
//   node scripts/seo-tools/indexnow.mjs <url> [<url>]   exactly these URLs (full URLs or /paths/)
//   node scripts/seo-tools/indexnow.mjs --all           old behaviour: every sitemap URL, one request each (slow, avoid)
const B = 'https://doctorsofwhisky.com.au';
const key = 'dow-indexnow-key-2026';
const UA = { 'user-agent': 'Mozilla/5.0 Chrome/130' };
const args = process.argv.slice(2);
const days = Number((args.find((a) => a.startsWith('--days=')) || '--days=3').split('=')[1]);
const explicit = args.filter((a) => !a.startsWith('--')).map((a) => (a.startsWith('http') ? a : B + (a.startsWith('/') ? a : '/' + a)));

let urls = explicit;
if (!urls.length) {
  const idx = await (await fetch(B + '/sitemap.xml', { headers: UA })).text();
  const maps = [...idx.matchAll(/<loc>([^<]+)/g)].map((m) => m[1]);
  const cutoff = Date.now() - days * 86400000;
  const entries = [];
  for (const m of maps) {
    const x = await (await fetch(m, { headers: UA })).text();
    for (const u of x.matchAll(/<url><loc>([^<]+)<\/loc>(?:<lastmod>([^<]+)<\/lastmod>)?/g)) entries.push({ loc: u[1], lastmod: u[2] });
  }
  urls = args.includes('--all') ? entries.map((e) => e.loc) : entries.filter((e) => e.lastmod && Date.parse(e.lastmod) >= cutoff).map((e) => e.loc);
}
urls = [...new Set(urls)];
console.log('urls to submit:', urls.length);
if (!urls.length) console.log('nothing changed in the window; nothing sent');
let ok = 0, bad = 0;
for (const u of urls) {
  const q = `https://api.indexnow.org/indexnow?url=${encodeURIComponent(u)}&key=${key}&keyLocation=${encodeURIComponent(B + '/' + key + '.txt')}`;
  const r = await fetch(q, { headers: UA });
  if (r.status === 200 || r.status === 202) ok++; else { bad++; console.log(r.status, u); }
  await new Promise((res) => setTimeout(res, 300));
}
console.log(`sent ${ok}, failed ${bad}`);
