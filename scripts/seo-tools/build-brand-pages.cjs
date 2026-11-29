// Builds lib/data/brand-pages.ts: one brand hub page per stocked brand (/brands/<slug>/), each owning one unique primary keyword.
//   node scripts/seo-tools/build-brand-pages.cjs [--dry-run]
// Source: Semrush bank (KD <= 29, Transactional/Commercial), the live catalogue, and the primaries already used by other pages.
// Primary = highest-volume Transactional keyword that names the brand; a Commercial keyword is used when it is far bigger
// (golden-rule exception for high-volume keywords). Secondary = next 5 highest-volume Transactional/Commercial keywords.
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..', '..');
const A = path.resolve(ROOT, '..', 'SEO Analysis');
const BANK = path.resolve(ROOT, '..', 'Whisky Keywords Bank', '_SUMMARY', 'keyword-bank-summary-vol50plus.csv');
const DRY = process.argv.includes('--dry-run');

const t = fs.readFileSync(path.join(ROOT, 'lib/data/products.ts'), 'utf8');
const s = t.indexOf('= [', t.indexOf('export const PRODUCTS')) + 2;
const products = JSON.parse(t.slice(s, t.indexOf('\n];', s) + 2));
const map = JSON.parse(fs.readFileSync(path.join(A, 'mapping-v2.json'), 'utf8'));
const home = JSON.parse(fs.readFileSync(path.join(A, 'home-seo.json'), 'utf8'));

const norm = (x) => x.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
const MOD = new Set('buy online price prices cost cheap cheapest australia australian au sale order shop delivery deal deals specials best bottle bottles pack the of and 1l 700ml 750ml litre 1 700 750 ml l for gift whisky whiskey vodka gin rum tequila wine beer champagne cognac liqueur scotch bourbon single malt'.split(' '));
function parse(line) { const o = []; let c = '', q = false; for (let i = 0; i < line.length; i++) { const ch = line[i]; if (q) { if (ch === '"') { if (line[i + 1] === '"') { c += '"'; i++; } else q = false; } else c += ch; } else if (ch === '"') q = true; else if (ch === ',') { o.push(c); c = ''; } else c += ch; } o.push(c); return o; }
const BLOCK = /( and| or| with| for| the| of| to)$|\b(bws|liquorland|dan murphy|murphys?|coles|aldi|iga|woolworths|near me|pizza|menu|hotel|recipe|recipes|calories|percentage|alcohol content)\b/;
// STALE_KD: keywords whose refreshed Semrush KD (29 Nov 2026) is above 29, so the older bank row no longer qualifies
const STALE_KD = new Set(['kraken rum', 'ouzo', 'limoncello']);
const K = fs.readFileSync(BANK, 'utf8').replace(/^﻿/, '').split(/\r?\n/).slice(1).filter(Boolean).map((l) => {
  const p = parse(l);
  return { kw: p[0], raw: p[1], intent: p[2], vol: +p[3], kd: p[4] === '' ? null : +p[4] };
}).filter((k) => k.kd != null && k.kd <= 29 && /^(Transactional|Commercial)$/.test(k.intent) && /^[a-z0-9 ]+$/.test(k.kw) && !BLOCK.test(k.kw))
  .filter((k) => !STALE_KD.has(k.kw))
  .map((k) => ({ ...k, w: k.kw.split(' ') }))
  .filter((k) => new Set(k.w).size === k.w.length);

// WIDE_SECONDARY: also read the live Semrush exports (header-based) so secondaries use recent keywords
const BANKDIR = path.resolve(ROOT, '..', 'Whisky Keywords Bank');
for (const f of fs.readdirSync(BANKDIR).filter((x) => /^Live-Semrush.*\.csv$/i.test(x))) {
  const L = fs.readFileSync(path.join(BANKDIR, f), 'utf8').replace(/^\uFEFF/, '').split(/\r?\n/);
  const H = parse(L[0]).map((x) => x.toLowerCase());
  const ki = H.indexOf('keyword'), ii = H.indexOf('intent'), vi = H.indexOf('volume'), di = H.findIndex((x) => x.startsWith('keyword difficulty') || x === 'kd');
  for (const l of L.slice(1)) {
    if (!l) continue; const p = parse(l);
    const k = { kw: p[ki], raw: p[ii], intent: /Transactional/.test(p[ii] || '') ? 'Transactional' : /Commercial/.test(p[ii] || '') ? 'Commercial' : p[ii], vol: +p[vi], kd: p[di] === '' || p[di] == null ? null : +p[di] };
    if (!k.kw || k.kd == null || k.kd > 29 || !/^(Transactional|Commercial)$/.test(k.intent) || !/^[a-z0-9 ]+$/.test(k.kw) || BLOCK.test(k.kw)) continue;
    k.w = k.kw.split(' '); if (new Set(k.w).size !== k.w.length) continue;
    if (!K.some((x) => x.kw === k.kw)) K.push(k);
  }
}

// COMPETITOR_GAP: merge the Semrush Keyword Gap export (2026-11-27) when present (fresh keywords, KD <= 29, Transactional/Commercial)
const GAP = path.join(ROOT, '.image-work', 'recv-gap1.json');
if (fs.existsSync(GAP)) {
  const V = (x) => { x = String(x).replace(/,/g, ''); return /K$/i.test(x) ? Math.round(parseFloat(x) * 1000) : +x; };
  for (const r of JSON.parse(fs.readFileSync(GAP, 'utf8'))) {
    const kw = (r[1] || '').toLowerCase(); const it = r[2] || '';
    const intent = /\bT\b/.test(it) ? 'Transactional' : /\bC\b/.test(it) ? 'Commercial' : null;
    const kd = +r[9];
    if (!kw || !intent || !(kd <= 29) || !/^[a-z0-9 ]+$/.test(kw) || BLOCK.test(kw)) continue;
    const k = { kw, raw: it, intent, vol: V(r[8]), kd, w: kw.split(' ') };
    if (new Set(k.w).size === k.w.length && !K.some((x) => x.kw === kw)) K.push(k);
  }
}
// every primary already owned by another page
const used = new Set();
// (product-level primaries do not block a brand hub: the hub takes the brand head term and the product falls back to its own name)
for (const g of ['categories', 'subcategories', 'pages']) for (const e of map[g] || []) { const p = e.primary || e.fallbackPrimary; if (p) used.add(p.kw); }
// curated landing pages
['buy tequila online', 'smirnoff liquor', 'absolut vodka', 'buy absolut vodka', 'gin gifts australia', 'whisky gift pack', 'whisky sale'].forEach((k) => used.add(k));

// brands that already have their own collection or are not real brands
// Keywords read from Semrush AU (Domain/Keyword Overview, 2026-10-25) that the Sep-28 bank export does not carry.
const EXTRA = {
  Heineken: [{ kw: 'heineken', raw: 'Transactional', intent: 'Transactional', vol: 6600, kd: 26 }],
  // Semrush AU Keyword Overview, 2026-10-26: brand head terms (Commercial, KD <= 29)
  'Veuve Clicquot': [{ kw: 'veuve clicquot', raw: 'Commercial', intent: 'Commercial', vol: 14800, kd: 22 }, { kw: 'veuve clicquot price', raw: 'Transactional', intent: 'Transactional', vol: 390, kd: 17 }],
  Hennessy: [{ kw: 'hennessy', raw: 'Commercial', intent: 'Commercial', vol: 12100, kd: 26 }, { kw: 'hennessy vsop', raw: 'Commercial', intent: 'Commercial', vol: 3600, kd: 17 }],
  Jameson: [{ kw: 'jameson', raw: 'Commercial', intent: 'Commercial', vol: 4400, kd: 16 }, { kw: 'jameson whiskey price', raw: 'Transactional', intent: 'Transactional', vol: 390, kd: 14 }],
  Bollinger: [{ kw: 'bollinger champagne', raw: 'Commercial', intent: 'Commercial', vol: 4400, kd: 20 }],
  Espolon: [{ kw: 'espolon tequila', raw: 'Commercial', intent: 'Commercial', vol: 2400, kd: 17 }],
  Casamigos: [{ kw: 'casamigos', raw: 'Commercial', intent: 'Commercial', vol: 1900, kd: 17 }],
  'Crown Royal': [{ kw: 'crown royal', raw: 'Commercial', intent: 'Commercial', vol: 1900, kd: 19 }],
  Starward: [{ kw: 'starward', raw: 'Navigational', intent: 'Navigational', vol: 1900, kd: 19 }],
  'Moet & Chandon': [{ kw: 'moet', raw: 'Commercial', intent: 'Commercial', vol: 8100, kd: 24 }, { kw: 'moet champagne', raw: 'Commercial', intent: 'Commercial', vol: 5400, kd: 27 }, { kw: 'moet and chandon champagne', raw: 'Commercial', intent: 'Commercial', vol: 1000, kd: 28 }, { kw: 'moet and chandon price', raw: 'Transactional', intent: 'Transactional', vol: 170, kd: 13 }],
  Glenmorangie: [{ kw: 'glenmorangie', raw: 'Navigational', intent: 'Navigational', vol: 4400, kd: 24 }, { kw: 'glenmorangie signet', raw: 'Transactional', intent: 'Transactional', vol: 1600, kd: 14 }, { kw: 'glenmorangie 12', raw: 'Informational', intent: 'Informational', vol: 2400, kd: 17 }],
  // Semrush AU refreshed 2026-11-28 (Update metrics): head terms that are larger than the current hub primary
  Fireball: [{ kw: 'fireball', raw: 'Transactional', intent: 'Transactional', vol: 14800, kd: 24 }],
  Hibiki: [{ kw: 'hibiki', raw: 'Commercial', intent: 'Commercial', vol: 3600, kd: 12 }],
  'Wild Turkey': [{ kw: 'wild turkey', raw: 'Commercial', intent: 'Commercial', vol: 5400, kd: 22 }],
  Bacardi: [{ kw: 'bacardi', raw: 'Navigational', intent: 'Navigational', vol: 6600, kd: 26 }],
  Chandon: [{ kw: 'chandon', raw: 'Transactional', intent: 'Transactional', vol: 8100, kd: 28 }],
  Mumm: [{ kw: 'mumm champagne', raw: 'Informational', intent: 'Informational', vol: 9900, kd: 19 }],
  'Canadian Club': [{ kw: 'canadian club', raw: 'Informational', intent: 'Informational', vol: 14800, kd: 20 }],
  Glenlivet: [{ kw: 'glenlivet', raw: 'Navigational', intent: 'Navigational', vol: 2900, kd: 22 }],
  // Kraken: live hub since Oct. Refreshed 29 Nov 2026: 9,900 / KD 32 (just over 29). Kept to avoid a dead URL; owner decision pending.
  Kraken: [{ kw: 'kraken rum', raw: 'Transactional', intent: 'Transactional', vol: 9900, kd: 32 }],
  Taittinger: [{ kw: 'taittinger', raw: 'Commercial', intent: 'Commercial', vol: 1000, kd: 17 }],
  'Pol Roger': [{ kw: 'pol roger', raw: 'Commercial', intent: 'Commercial', vol: 1300, kd: 11 }],
  'Captain Morgan': [{ kw: 'captain morgan', raw: 'Commercial', intent: 'Commercial', vol: 5400, kd: 14 }],
};
const SKIP = new Set(['Amaro', 'Baileys', 'Patron', 'Don Julio', 'Grey Goose', 'Belvedere', 'Smirnoff', 'Absolut', 'Jose Cuervo', 'Lark', 'Absinthe', 'Russian Vodka', 'Vodka Premix', 'Little', 'Penfolds', 'Sheridans', 'Courvoisier']);
const by = {};
for (const p of products) (by[p.brand] ||= []).push(p);
const slugify = (x) => x.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// model keywords stay on their product page: a hub secondary must not be a product primary
const prodPrim = new Set((map.products || []).map((e) => e.primary && e.primary.kw).filter(Boolean));
const rows = [];
for (const [brand, list] of Object.entries(by)) {
  if (SKIP.has(brand) || list.filter((p) => !p.images[0].endsWith(".svg")).length < 3) continue; // hub needs 3+ real-photo products
  const bt = ({ 'Moet & Chandon': ['moet'] }[brand]) || norm(brand).split(' ').filter((x) => x.length > 2 && x !== 'the'); // the searched head term is just 'moet'; 'the' is filler
  if (!bt.length) continue;
  const cand = [...(EXTRA[brand] || []).map((k) => ({ ...k, w: k.kw.split(' ') })), ...K].filter((k) => bt.every((x) => k.w.includes(x)) && k.w.every((x) => bt.includes(x) || MOD.has(x) || /^\d+$/.test(x)));
  { const seenKw = new Set(); for (let i = 0; i < cand.length; i++) { if (seenKw.has(cand[i].kw)) cand.splice(i--, 1); else seenKw.add(cand[i].kw); } } // EXTRA (fresh Semrush) wins over the bank
  if (!cand.length) continue;
  const best = (arr) => arr.slice().sort((a, b) => b.vol - a.vol);
  const T = best(cand.filter((k) => k.intent === 'Transactional' && !used.has(k.kw)));
  const C = best(cand.filter((k) => k.intent === 'Commercial' && !used.has(k.kw)));
  const N = best(cand.filter((k) => k.intent === 'Navigational' && !used.has(k.kw)));
  let primary = T[0] || null;
  if (C[0] && (!primary || (C[0].vol >= 1000 && C[0].vol >= primary.vol * 2.5))) primary = C[0]; // high-volume exception
  const I0 = best(cand.filter((k) => k.intent === 'Informational' && !used.has(k.kw)))[0]; // owner exception: a very large brand head term may be Informational
  if (I0 && I0.vol >= 5000 && (!primary || I0.vol >= primary.vol * 2.5)) primary = I0;
  if (N[0] && N[0].vol >= 1000 && (!primary || N[0].vol >= primary.vol * 2.5)) primary = N[0]; // brand head term exception
  if (!primary || primary.vol < 300) continue;
  const btS = bt.filter((x) => x !== 'the');
  const pool = [...cand, ...K.filter((k) => btS.length && btS.every((x) => k.w.includes(x)))];
  const seenS = new Set();
  const wide = pool.filter((k) => { if (seenS.has(k.kw)) return false; seenS.add(k.kw); return true; });
  const JUNK_SEC = /\b(winery|vineyard|ron|gh|booze|liquor|cellar door|tour|tours|jobs|stock price|share price|logo|wikipedia|company|costume|vx|moet an|drink price|champagne moet|reserve woodford)\b|\b(and|a|the|for|of|in)$|^whisky the |^heineken \d$|^(and|drink|the) |champagner|moet at|uisque|(spiced|black) rum kraken$| and (coffee|chandon)|^kraken whiskey|alkohol|alcohol volume|chartreuse wine|alcohol$/;
  const rest = best(wide.filter((k) => !JUNK_SEC.test(k.kw) && k.kw !== primary.kw && !used.has(k.kw) && !prodPrim.has(k.kw) && !(brand === 'Chandon' && /moet/.test(k.kw)) && k.vol >= 100 && /^(Transactional|Commercial)$/.test(k.intent))).slice(0, 5);
  if (rest.length < 3) { const more = best(wide.filter((k) => !JUNK_SEC.test(k.kw) && k.kw !== primary.kw && !used.has(k.kw) && !prodPrim.has(k.kw) && !(brand === 'Chandon' && /moet/.test(k.kw)) && k.vol >= 50 && k.vol < 100 && /^(Transactional|Commercial)$/.test(k.intent))); rest.push(...more.slice(0, 3 - rest.length)); }
  rows.push({ brand, slug: slugify(brand), n: list.length, primary, secondary: rest });
}
rows.sort((a, b) => b.primary.vol - a.primary.vol);
// uniqueness between brand pages
const taken = new Set();
const out = [];
for (const r of rows) {
  if (taken.has(r.primary.kw)) continue;
  taken.add(r.primary.kw);
  r.secondary = r.secondary.filter((k) => !taken.has(k.kw));
  r.secondary.forEach((k) => taken.add(k.kw));
  out.push(r);
}
// product pages that held a brand head term lose it (they fall back to their own name as primary, so the hub owns the keyword)
const hubKw = new Set([...out.map((r) => r.primary.kw), ...out.flatMap((r) => r.secondary.map((k) => k.kw))]);
let cleared = 0;
for (const e of map.products || []) { const p = e.primary || e.fallbackPrimary; if (p && hubKw.has(p.kw)) { console.log('product primary moved to hub:', e.slug, '->', p.kw); if (!DRY) { delete e.primary; delete e.fallbackPrimary; cleared++; } } }
if (!DRY && cleared) fs.writeFileSync(path.join(A, 'mapping-v2.json'), JSON.stringify(map));
console.log(out.length + ' brand pages');
out.forEach((r) => console.log(r.brand.padEnd(18), String(r.n).padStart(2), '|', r.primary.kw, r.primary.vol + '/' + r.primary.kd, r.primary.intent[0], '|', r.secondary.map((k) => k.kw + ' ' + k.vol).join('; ')));
if (!DRY) {
  const data = out.map((r) => ({
    slug: r.slug, brand: r.brand,
    primary: { kw: r.primary.kw, vol: r.primary.vol, kd: r.primary.kd, intent: r.primary.intent },
    secondary: r.secondary.map((k) => ({ kw: k.kw, vol: k.vol, kd: k.kd, intent: k.intent })),
  }));
  fs.writeFileSync(path.join(ROOT, 'lib/data/brand-pages.ts'),
    '// GENERATED by scripts/seo-tools/build-brand-pages.cjs from the Semrush bank (KD <= 29) and the catalogue - do not edit by hand.\n' +
    '// One brand hub page per stocked brand: /brands/<slug>/ owns one unique primary keyword plus 5 secondary keywords.\n' +
    'export interface BrandPageSeo { slug: string; brand: string; primary: { kw: string; vol: number; kd: number; intent: string }; secondary: { kw: string; vol: number; kd: number; intent: string }[] }\n' +
    'export const BRAND_PAGES: BrandPageSeo[] = ' + JSON.stringify(data, null, 1) + ';\n');
  console.log('wrote lib/data/brand-pages.ts');
}
