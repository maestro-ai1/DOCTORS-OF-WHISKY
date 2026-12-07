import { PRODUCTS } from '@/lib/data/products';
import { SHOP_RULES } from '@/lib/config';

const money = (n: number) => '$' + n.toLocaleString('en-AU');

export function item(slug: string) {
  const p = PRODUCTS.find((x) => x.slug === slug);
  if (!p) throw new Error(`Blog product not found: ${slug}`);
  return p;
}

/** Linked product name plus its current price, read from the catalogue so a repricing never leaves a stale figure in a post. */
export const priced = (slug: string) => {
  const p = item(slug);
  return `[${p.name}](/shop/${p.category}/${p.slug}/) (${money(p.price)} AUD, ${p.size})`;
};

export const price = (slug: string) => money(item(slug).price);

/** A section of recommended bottles: one paragraph per bottle, price first, then the reason to choose it. */
export function picks(heading: string, intro: string, list: [slug: string, note: string][]) {
  return { heading, paragraphs: [intro, ...list.map(([slug, note]) => `${priced(slug)}. ${note}`)] };
}

export const DELIVERY = `Delivery is a flat ${money(SHOP_RULES.shippingFee)} AUD and free from ${money(SHOP_RULES.freeShippingThreshold)} AUD, with a ${money(SHOP_RULES.minOrder)} AUD minimum order`;
export const SAVE = `Paying with Bitcoin or USDT takes ${SHOP_RULES.cryptoDiscountPercent}% off the bottles`;
export const MIN = money(SHOP_RULES.minOrder);
export const FREE = money(SHOP_RULES.freeShippingThreshold);
export const FEE = money(SHOP_RULES.shippingFee);

export const HEALTH = { text: 'Australian Department of Health: alcohol', url: 'https://www.health.gov.au/topics/alcohol' };
export const wiki = (page: string, label: string) => ({ text: `Wikipedia: ${label}`, url: `https://en.wikipedia.org/wiki/${page}` });

/** Name and link only: used where the catalogue's pack-size label is unreliable. */
export const named = (slug: string) => {
  const p = item(slug);
  return `[${p.name}](/shop/${p.category}/${p.slug}/)`;
};

export const s = (heading: string, ...paragraphs: string[]) => ({ heading, paragraphs });
export const qa = (question: string, answer: string) => ({ question, answer });
