// Buyer-intent blog posts (owner order 5 Dec 2026): unused Transactional/Commercial primary, KD <= 28, from the bank.
// Secondaries and tags: T first, then C, then I/N, by volume. Then run: node scripts/apply-keywords-v2.mjs
const fs = require('fs'), path = require('path');
const A = path.resolve(__dirname, '..', '..', '..', 'SEO Analysis');
const BANK = path.resolve(__dirname, '..', '..', '..', 'Whisky Keywords Bank', '_SUMMARY', 'keyword-bank-summary-vol50plus.csv');
function parse(line) { const o = []; let c = '', q = false; for (let i = 0; i < line.length; i++) { const ch = line[i]; if (q) { if (ch === '"') { if (line[i + 1] === '"') { c += '"'; i++; } else q = false; } else c += ch; } else if (ch === '"') q = true; else if (ch === ',') { o.push(c); c = ''; } else c += ch; } o.push(c); return o; }
const rows = fs.readFileSync(BANK, 'utf8').replace(/^﻿/, '').split(/\r?\n/).slice(1).filter(Boolean).map((l) => { const p = parse(l); return { kw: p[0], intent: p[2], vol: +p[3], kd: p[4] === '' ? null : +p[4] }; }).filter((r) => r.kd != null && r.kd <= 28 && /^[a-z0-9 ]+$/.test(r.kw));
const BS = JSON.parse(fs.readFileSync(path.join(A, 'blog-seo.json'), 'utf8'));
const POSTS = JSON.parse(fs.readFileSync(path.join(__dirname, 'blog-tc-posts.json'), 'utf8'));
const used = new Set();
// A page's primary or secondary keyword is never also a blog target (shared tags are allowed).
const walk = (x) => { if (!x || typeof x !== 'object') return; for (const [k, v] of Object.entries(x)) { if (k === 'primary' || k === 'fallbackPrimary' || k === 'secondary') for (const e of [].concat(v)) { if (!e) continue; used.add(String(e.kw || e).toLowerCase()); } else walk(v); } };
for (const f of ['mapping-v2.json', 'home-seo.json', 'page-seo.json']) walk(JSON.parse(fs.readFileSync(path.join(A, f), 'utf8')));
for (const [slug, v] of Object.entries(BS)) if (!POSTS.some((p) => p[0] === slug)) { used.add(v.primary); (v.secondary || []).forEach((k) => used.add(k)); }
const rank = (i) => (/^Transactional/.test(i) ? 0 : /^Commercial/.test(i) ? 1 : 2);
const order = (a, b) => rank(a.intent) - rank(b.intent) || b.vol - a.vol;
const allPrimaries = new Set([...Object.values(BS).map((v) => v.primary), ...POSTS.map((p) => p[1])]);
for (const [slug, primary, include, exclude] of POSTS) {
  const row = rows.find((r) => r.kw === primary);
  if (!row) throw new Error('primary not in bank at KD <= 28: ' + primary);
  const clash = Object.entries(BS).find(([s, v]) => s !== slug && v.primary === primary);
  if (clash) throw new Error(`primary "${primary}" already used by ${clash[0]}`);
  const re = new RegExp(include), no = exclude ? new RegExp(exclude) : null;
  const pool = rows.filter((r) => re.test(r.kw) && !(no && no.test(r.kw)) && !allPrimaries.has(r.kw) && !used.has(r.kw)).sort(order);
  const secondary = pool.slice(0, 15).map((r) => r.kw);
  const tags = pool.slice(15, 35).map((r) => r.kw);
  secondary.forEach((k) => used.add(k));
  BS[slug] = { primary, primarySource: `Semrush AU keyword bank 2026-09-28 (${row.intent}, KD ${row.kd})`, vol: row.vol, kd: row.kd, secondary, tags };
  console.log(slug, `| ${row.intent} ${row.vol}/${row.kd} | sec ${secondary.length} tags ${tags.length} |`, secondary.slice(0, 6).join(', '));
}
fs.writeFileSync(path.join(A, 'blog-seo.json'), JSON.stringify(BS));
