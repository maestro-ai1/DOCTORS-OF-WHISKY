// Blog hero images (1600x900) composed from our own product photos on a plain backdrop. Usage: node scripts/seo-tools/make-blog-heroes.cjs [slug ...]
const fs = require('fs'), path = require('path'), ts = require('typescript'), sharp = require('sharp');
const root = path.resolve(__dirname, '..', '..');
const m = { exports: {} };
new Function('module', 'exports', 'require', ts.transpileModule(fs.readFileSync(path.join(root, 'lib/data/products.ts'), 'utf8'), { compilerOptions: { module: 1, target: 9 } }).outputText)(m, m.exports, () => ({}));
const HEROES = JSON.parse(fs.readFileSync(path.join(__dirname, 'blog-heroes.json'), 'utf8'));
const W = 1600, H = 900;
const backdrop = Buffer.from(`<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg"><rect width="100%" height="100%" fill="#f6f1e7"/><rect y="${H - 90}" width="100%" height="90" fill="#e4d8c3"/><rect y="${H - 94}" width="100%" height="4" fill="#d4af37"/></svg>`);
(async () => {
  const only = process.argv.slice(2);
  for (const [slug, items] of Object.entries(HEROES)) {
    if (only.length && !only.includes(slug)) continue;
    const cell = Math.floor((W - 120) / items.length);
    const layers = [];
    for (let i = 0; i < items.length; i++) {
      const p = m.exports.PRODUCTS.find((x) => x.slug === items[i]);
      if (!p) throw new Error('no product ' + items[i]);
      const trimmed = await sharp(path.join(root, 'public', p.images[0])).flatten({ background: '#fff' }).trim({ threshold: 12 }).toBuffer();
      const img = await sharp(trimmed).resize({ width: cell - 30, height: 740, fit: 'inside' }).toBuffer({ resolveWithObject: true });
      layers.push({ input: img.data, left: Math.round(60 + i * cell + (cell - img.info.width) / 2), top: H - 60 - img.info.height, blend: 'multiply' });
    }
    await sharp(backdrop).composite(layers).webp({ quality: 84 }).toFile(path.join(root, 'public/images/blog', slug + '.webp'));
    console.log('ok', slug);
  }
})();
