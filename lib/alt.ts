import type { Product } from '@/lib/types';

/** "pack" for cases, cans and blocks, "bottle" for everything else, so alt text describes what is in the photo. */
export const itemNoun = (p: Pick<Product, 'name' | 'size'>) => (/\b(cans?|case|block|pack|carton)\b/i.test(`${p.name} ${p.size}`) ? 'pack' : 'bottle');

const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();

/**
 * Alt text = the product name once (plus the size and style only when the name does not already say them), the noun,
 * and the focus keyword when the name does not already contain it. No repeated words.
 */
export const productAlt = (p: Product, keyword?: string) => {
  const name = p.name.replace(/\s+/g, ' ').trim();
  const nn = norm(name);
  const size = norm(p.size || '');
  const style = p.style || p.subCategory || '';
  const parts = [name];
  if (size && !nn.includes(size)) parts.push(p.size);
  if (style && !nn.includes(norm(style))) parts.push(style);
  parts.push(itemNoun(p));
  const base = parts.join(' ');
  const kw = (keyword ?? p.primaryKeyword ?? '').trim();
  return kw && !norm(base).includes(norm(kw)) ? `${base} - ${kw}` : base;
};
