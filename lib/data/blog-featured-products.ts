/** Hand-picked products shown in the "Shop" strip near the top of a blog post.
 *  Keyed by blog slug. Unknown product slugs are ignored. Posts not listed fall back
 *  to the first products of the post's related subcategory. */
export const BLOG_FEATURED_PRODUCTS: Record<string, string[]> = {
  'how-long-does-champagne-last': ['veuve-clicquot-yellow-label-nv-champagne', 'laurent-perrier-la-cuvee-brut-champagne-nv', 'moet-and-chandon-brut-imperial-nv-rose'],
  'don-julio-vs-patron-tequila-compared': ['don-julio-blanco-don-julio', 'patron-silver-patron', 'don-julio-anejo-don-julio'],
  'vodka-brands-absolut-skyy-titos-how-to-choose': ['absolut-swedish-vodka', 'grey-goose-700ml-french-vodka', 'belvedere-700-polish-vodka'],
  'best-tequila-for-margaritas': ['espolon-blanco', 'don-julio-blanco-don-julio', 'patron-silver-patron'],
  'grey-goose-vs-belvedere-vodka-compared': ['grey-goose-700ml-french-vodka', 'belvedere-700-polish-vodka'],
  'pure-blonde-beer-guide': ['pure-blonde-ultra-low-carb-lager-case-4-x-6-pack-bottles'],
  'cointreau-cocktails': ['cointreau-orange-liqueur', 'cointreau-triple-sec-liqueur-1l'],
};
