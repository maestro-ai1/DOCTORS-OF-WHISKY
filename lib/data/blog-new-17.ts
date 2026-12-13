import { newGuide } from '@/lib/data/blog-new-helpers';
import { item, priced, price, named, s, qa, DELIVERY, SAVE, MIN, FREE, FEE, HEALTH, wiki } from '@/lib/data/blog-buyer-helpers';

// Scheduled batch of 5, 13 December 2026 (blog every 2 days).
const D = { date: 'December 13, 2026', updated: '2026-12-13' };
const ORDER = `The minimum order is ${MIN} AUD. Delivery is ${FEE} AUD under ${FREE} AUD and free from ${FREE} AUD. ${SAVE}. Orders are for adults aged 18 and over, and someone of legal age needs to receive the parcel. Read the [shipping page](/shipping/) and the [refund policy](/refund-policy/) before you check out.`;
const SCOTCH = '/shop/whisky/collection/scotch-whisky/';
const AUSSIE = '/shop/whisky/collection/australian-whisky/';
const CINNAMON = '/shop/spirit/collection/cinnamon-liqueur/';
const LIQUEUR = '/shop/spirit/collection/liqueur/';
const COFFEE = '/shop/spirit/collection/coffee-liqueur/';
const PILSNER = '/shop/beer-premix-wine/collection/pilsner/';
const GERMAN = '/shop/beer-premix-wine/collection/german-beer/';
const LAGER = '/shop/beer-premix-wine/collection/lager/';
const IMPORTED = '/shop/beer-premix-wine/collection/imported-beer/';
const MIXERS = '/shop/other/collection/mixers-water-condiments/';

const nm = (slug: string) => item(slug).name;
const per100 = (slug: string, ml: number) => '$' + ((item(slug).price / ml) * 100).toFixed(2);
const perUnit = (slug: string, n: number) => '$' + (item(slug).price / n).toFixed(2);

const SH = 'smokehead-high-voltage-islay-single-malt-whisky';
const SR = 'smokehead-rum-revel-islay-single-malt-whisky';
const ARD = 'ardbeg-smoketrails-manzanilla-limited-edition-single-malt-scotch-whisky';
const LAG = 'lagavulin-8-year-old-scotch-whisky';

const FB1 = 'fireball-1l-cinnamon-liqueur';
const FB2 = 'fireball-200ml-cinnamon-liqueur';
const FB5 = 'fireball-50ml-cinnamon-liqueur';
const FBW = 'fireball-whisky';
const FBC = 'fireball-collectors-limited-edition-cinnamon-liqueur';

const CG = 'carlsberg-green-pilsner-beer-case-cans';
const PU = 'pilsner-urquell-imported-beer-case-cans';
const GR = 'grolsch-premium-pilsner-imported-beer-case-cans';
const WA = 'warsteiner-german-pilsner-imported-beer-case-bottles';

const SC = 'sullivans-cove-american-oak-old-and-rare-single-malt-whisky';
const SW = 'starward-nova';
const SW2 = 'starward-two-fold';
const LK = 'dark-lark-2026-australian-whisky';

const JG = 'jagermeister-herbal-liqueur';
const JG1 = 'jagermeister-herbal-liqueur-1l';
const JGC = 'jagermeister-cold-brew-coffee-liqueur-1l';
const JGO = 'jagermeister-orange-orange-liqueur';

export const NEW_GUIDES_17 = [
  newGuide({
    ...D,
    slug: 'smokehead-shop-guide',
    title: 'Smokehead Shop: Buy Smokehead Islay Whisky Online',
    seoTitle: 'Smokehead Shop: Buy Smokehead Whisky Online',
    excerpt: 'Smokehead shop guide: High Voltage and Rum Revel Islay single malts, current prices, taste, how to serve peated whisky and how to buy online in Australia.',
    category: 'Buying Guide',
    image: '/images/blog/smokehead-shop-guide.webp',
    primaryKeyword: 'smokehead shop',
    relatedSubcategory: 'scotch-whisky',
    lead: `If you are looking for a Smokehead shop that delivers across Australia, this is the page to start with. We stock two Smokehead Islay single malts: ${nm(SH)} at ${price(SH)} and ${nm(SR)} at ${price(SR)}, both 700ml. Smokehead is a bold, smoky Islay whisky that has built a loyal following among peat lovers who want big flavour without a collector price tag. This guide explains what Smokehead is, how the two bottles differ, what to expect in the glass, how to serve it, and how ordering works.`,
    takeaways: [
      `Smokehead High Voltage Islay single malt is ${price(SH)} and Smokehead Rum Revel is ${price(SR)}, both 700ml.`,
      'Both are peated Islay single malts, so expect smoke, brine and pepper rather than soft vanilla.',
      'Rum Revel adds a sweeter, rounder rum cask finish; High Voltage is the more intense bottle.',
      `One bottle is above the ${MIN} AUD minimum order, and two bottles clear the ${FREE} AUD free delivery line.`,
    ],
    sections: [
      s('What is Smokehead?',
        `Smokehead is a brand of Islay single malt Scotch whisky from Ian Macleod Distillers. The label deliberately leaves the distillery unnamed, which keeps the focus on the style: heavily peated malt from the island of Islay, bottled to taste like a bonfire on a salty beach. In our [Scotch whisky collection](${SCOTCH}) it sits alongside better known Islay names, usually at a friendlier price.`,
        'The packaging is dark and dramatic, with a skull and flames motif, so it looks as bold as it tastes. That attitude is part of the appeal for younger whisky drinkers who want something with character.'),
      s('Which Smokehead bottles do we stock?',
        `${priced(SH)} is the stronger, more intense bottle. ${priced(SR)} is the sweeter, rounder expression finished in rum casks. Both are 700ml and both are real catalogue products with photos and current prices, so what you see on the product page is what ships.`,
        'If you only buy one bottle, pick High Voltage if you want the full smoke experience and Rum Revel if you want smoke softened by sweetness.'),
      s('What does Smokehead High Voltage taste like?',
        'High Voltage is the bold one. Expect a wall of peat smoke first, then sea salt, black pepper, charred wood and a trace of citrus peel. It has a long, drying, ashy finish that stays in the mouth.',
        'Because it is intense, add a few drops of water to open it up. A splash of water often releases fruit and sweetness that the heat hides at first.'),
      s('What does Smokehead Rum Revel taste like?',
        'Rum Revel keeps the Islay smoke but wraps it in dark sugar, toffee and tropical fruit from the rum cask finish. The smoke is still there, but it sits behind the sweetness rather than in front of it.',
        'This is the easier bottle for someone moving over from bourbon, spiced rum or a sweeter Speyside malt who wants to try peat without being overwhelmed.'),
      s('Why do people love peated whisky?',
        `Peated whisky is made from barley dried over burning peat, which gives the spirit its smoky, medicinal and maritime character. It is a love it or leave it style, and those who love it tend to collect several bottles. If you want to explore the style further, the [Scotch whisky collection](${SCOTCH}) also includes ${named(LAG)} at ${price(LAG)} and ${named(ARD)} at ${price(ARD)}.`,
        'Peat level is measured in phenol parts per million. Islay malts are usually the most heavily peated in Scotland, which is why they are so recognisable.'),
      s('How should you drink Smokehead?',
        'Pour a small measure neat into a tulip glass or a Glencairn, let it sit for a minute, and sip slowly. Add water a few drops at a time. Ice dulls the smoke and the aroma, so use one large cube at most.',
        'A smoky highball with soda and a twist of lemon is a good summer serve, and a peated old fashioned made with Rum Revel is a great winter drink.'),
      s('What food goes with smoky whisky?',
        'Smoky Islay whisky pairs well with salty, rich or briny food: oysters, smoked salmon, blue cheese, aged cheddar, charcuterie and barbecued meat. Dark chocolate with a little sea salt is a classic match for Rum Revel.',
        'Try a small tasting at home with a cheese board. Taste the cheese, sip the whisky, and notice how the smoke softens and the sweetness comes forward.'),
      s('Smokehead High Voltage or Rum Revel: which is better value?',
        `High Voltage is ${price(SH)} and Rum Revel is ${price(SR)}. That works out at ${per100(SH, 700)} and ${per100(SR, 700)} per 100ml. High Voltage costs more because it is the stronger, more intense bottle, while Rum Revel is the cheaper way into the brand.`,
        'Value depends on what you like. A bottle you finish and enjoy is always better value than a bargain you leave on the shelf.'),
      s('Is Smokehead a good gift?',
        'Yes, for the right person. It suits a friend who already likes smoky whisky or someone who enjoys bold flavours in general. For a gift for a beginner, the softer Rum Revel is the safer pick. The dramatic packaging means it looks impressive without extra wrapping.',
        `Add a pair of Glencairn glasses or a small bag of dark chocolate to turn a single bottle into a complete gift. A bottle at this price also lands above the ${MIN} AUD minimum order on its own.`),
      s('How does Smokehead compare with other Islay whisky?',
        `Many famous Islay bottles are older, rarer and priced accordingly. Smokehead is a younger, punchier style with no age statement and a lower price. It is a good way to find out whether you like the Islay style before you spend more on a collector bottle from the [Scotch whisky collection](${SCOTCH}).`,
        'If you like Smokehead, the next step is to try a few other Islay distilleries side by side and compare how each handles smoke, salt and sweetness.'),
      s('How should you store an open bottle?',
        'Keep the bottle upright, sealed and out of sunlight. Peated whisky holds its flavour well, and an open bottle is usually fine for a year or more if it is at least half full.',
        'Pour it into a smaller bottle once it falls below a third full if you plan to keep it for a long time.'),
      s('How does ordering work?', ORDER,
        `Spirits are heavy and glass is fragile, so choose a delivery address where an adult can sign for the parcel. ${DELIVERY}.`),
    ],
    faqs: [
      qa('Where can you buy Smokehead in Australia?', `Online from Doctors of Whisky: ${priced(SH)} and ${priced(SR)}. See the [Scotch whisky collection](${SCOTCH}).`),
      qa('How much is Smokehead?', `${price(SH)} for High Voltage and ${price(SR)} for Rum Revel, both 700ml.`),
      qa('Is Smokehead very smoky?', 'Yes. Both bottles are peated Islay single malts. Rum Revel is softer and sweeter than High Voltage.'),
      qa('How should you drink Smokehead?', 'Neat with a few drops of water, or in a smoky highball or old fashioned. Avoid too much ice.'),
      qa('Is delivery free?', `From ${FREE} AUD. Below that, delivery is ${FEE} AUD and the minimum order is ${MIN} AUD.`),
    ],
    outbound: [wiki('Islay_whisky', 'Islay whisky'), wiki('Peat', 'Peat'), HEALTH],
  }),

  newGuide({
    ...D,
    slug: 'fire-ball-fireball-guide',
    title: 'Fire Ball: Fireball Cinnamon Whisky Price and Guide',
    seoTitle: 'Fire Ball: Fireball Cinnamon Whisky Price Guide',
    excerpt: 'Fire Ball explained: what Fireball cinnamon whisky is, 50ml, 200ml and 1L prices, how to drink it, easy cocktails and how to buy it online in Australia.',
    category: 'Buying Guide',
    image: '/images/blog/fire-ball-fireball-guide.webp',
    primaryKeyword: 'fire ball',
    relatedSubcategory: 'cinnamon-liqueur',
    lead: `Fire Ball, usually written Fireball, is the cinnamon flavoured whisky that turned into a party staple. Shoppers type it as two words, fire ball, or as fire cinnamon whiskey, and they all mean the same fiery, sweet bottle. We list ${nm(FB5)} at ${price(FB5)}, ${nm(FB2)} at ${price(FB2)} and ${nm(FB1)} at ${price(FB1)}, plus ${nm(FBW)} at ${price(FBW)}. This guide covers what it is, how it tastes, which size to buy, how to drink it and how ordering works.`,
    takeaways: [
      `Fireball sizes in our range: 50ml ${price(FB5)}, 200ml ${price(FB2)}, 1L ${price(FB1)}, and a 700ml bottle at ${price(FBW)}.`,
      'It is a sweet cinnamon flavoured whisky liqueur that is designed to be drunk cold.',
      'It works as a shot, over ice, with apple cider, with cola and in dessert drinks.',
      `A single mini is under the ${MIN} AUD minimum order, so combine bottles to check out.`,
    ],
    sections: [
      s('What is Fire Ball?',
        `Fireball is a cinnamon flavoured whisky based drink that tastes of hot cinnamon sweets. It started in Canada and became hugely popular through bars and parties because it is easy to drink cold and impossible to mistake for anything else. Our range sits in the [cinnamon liqueur collection](${CINNAMON}) and also appears on the [Fireball brand page](/brands/fireball/).`,
        'People often search for fire cinnamon whiskey when they do not remember the brand name, but the red bottle with the flame logo is easy to spot on a shelf.'),
      s('Which Fireball sizes do we stock?',
        `${priced(FB5)} is the mini shot size. ${priced(FB2)} is a handy flask sized bottle. ${priced(FB1)} is the party size, and ${priced(FBW)} is the standard 700ml. There is also ${named(FBC)} at ${price(FBC)} for collectors.`,
        'All of these are real catalogue items, with the price read directly from the catalogue, so the figures on this page match the product pages.'),
      s('How much does Fireball cost?',
        `The 1L bottle is ${price(FB1)} and the 700ml bottle is ${price(FBW)}. Per 100ml that is ${per100(FB1, 1000)} and ${per100(FBW, 700)}. The 200ml bottle is ${price(FB2)}, or ${per100(FB2, 200)} per 100ml, and the 50ml mini is ${price(FB5)}.`,
        'Small sizes always cost more per millilitre, so buy a bigger bottle if you are serving a group and a mini only if you want a single taste.'),
      s('What does Fireball taste like?',
        'It tastes like cinnamon candy with a warm kick and a sweet whisky backbone. The nose is cinnamon and caramel, the palate is sweet and spicy, and the finish is a long, tingling heat that fades slowly.',
        'It is not a traditional whisky in the Scotch or bourbon sense. Think of it as a flavoured liqueur that happens to start with whisky.'),
      s('How do you drink Fireball?',
        'The most common serve is a chilled shot straight from the freezer. Keep the bottle in the freezer or fridge and pour it cold. It is also very good over ice with a slice of orange, or mixed into drinks as a spicy sweetener.',
        'Fireball is sweet and strong, so go slowly. A small glass with ice lasts longer than a shot and tastes better.'),
      s('What are the best Fireball mixers and cocktails?',
        `Try Fireball with apple cider for an easy autumn drink, with cola for a spicy cinnamon coke, or with ginger beer for a hot and cold mule style serve. For a warm drink, add a measure to hot apple juice with a cinnamon stick. You will find [mixers and soda](${MIXERS}) to match on our site.`,
        'A classic party serve is the Fireball and cider shot, and a more grown up version is a Fireball sour with lemon juice and a dash of bitters.'),
      s('Fireball and dessert',
        'A little Fireball poured over vanilla ice cream gives a hot cinnamon sundae. It is also good in hot chocolate, apple pie sauce and whipped cream. Use a small amount and taste as you go.',
        'These ideas work best with the 200ml bottle, which is enough for a few desserts without leaving a big bottle open for months.'),
      s('Is Fireball whisky or a liqueur?',
        `The catalogue lists Fireball as a cinnamon liqueur, and the product name ${named(FBW)} uses the word whisky because it is made with whisky and flavoured with cinnamon. The strength is lower than a standard whisky, so check the label for the exact percentage.`,
        `If you want to see the other sweet and spiced liqueurs, browse the [liqueur collection](${LIQUEUR}).`),
      s('Which size should you buy?',
        `For a party of six or more, ${named(FB1)} is the sensible bottle. For a smaller gathering, ${named(FBW)} is easier to store. For a gift, the 200ml bottle is a fun stocking filler, and the 50ml is the trial size.`,
        'Remember that the minimum order applies to the whole order, not to a single item, so you can mix sizes freely.'),
      s('Is Fireball a good gift?',
        'Fireball is a good party gift, a fun Christmas stocking filler and a safe pick for anyone who enjoys sweet drinks. The Collectors Limited Edition suits fans who like the bottle as much as the drink.',
        'Add a pack of cinnamon candy or a bottle of apple cider and you have a ready made party kit.'),
      s('How should you store Fireball?',
        'Store it upright, sealed, in the fridge or freezer if you like it cold, or in a cool cupboard if not. Sugar based liqueurs are stable but can lose punch after a year or more once open.',
        'The sweetness means it can leave a sticky ring on the neck of the bottle, so wipe it after pouring.'),
      s('How does ordering work?', ORDER,
        `${DELIVERY}. Add a second bottle or a mixer to reach the minimum.`),
    ],
    faqs: [
      qa('How much is Fireball?', `${priced(FB5)}, ${priced(FB2)}, ${priced(FBW)} and ${priced(FB1)}.`),
      qa('What is Fire Ball made of?', 'It is a cinnamon flavoured whisky based liqueur, sweet and spicy, usually served cold.'),
      qa('How do you drink Fireball?', 'Chilled as a shot, over ice, or mixed with cider, cola or ginger beer.'),
      qa('Which size is best for a party?', `The 1L bottle at ${price(FB1)}. See the [cinnamon liqueur collection](${CINNAMON}).`),
      qa('Is delivery free?', `From ${FREE} AUD. Below that, delivery is ${FEE} AUD and the minimum order is ${MIN} AUD.`),
    ],
    outbound: [wiki('Fireball_Cinnamon_Whisky', 'Fireball Cinnamon Whisky'), wiki('Cinnamon', 'Cinnamon'), HEALTH],
  }),

  newGuide({
    ...D,
    slug: 'pils-pilsner-guide',
    title: 'Pils Pilsner: Beer Style, Cases and Prices Explained',
    seoTitle: 'Pils Pilsner: Beer Style, Cases and Prices',
    excerpt: 'Pils pilsner guide: what the style is, how it tastes, case prices for Carlsberg, Pilsner Urquell, Grolsch and Warsteiner, and how to serve and buy online.',
    category: 'Buying Guide',
    image: '/images/blog/pils-pilsner-guide.webp',
    primaryKeyword: 'pils pilsner',
    relatedSubcategory: 'pilsner',
    lead: `Pils pilsner is one of the most popular beer styles in the world: pale, crisp, bitter at the edges and very refreshing when it is cold. We stock four pils beers by the case: ${nm(CG)} at ${price(CG)}, ${nm(PU)} at ${price(PU)}, ${nm(GR)} at ${price(GR)} and ${nm(WA)} at ${price(WA)}. This guide explains the style, how the four cases compare, what each tastes like, how to serve pils beer and how to order.`,
    takeaways: [
      `Case prices: Carlsberg ${price(CG)}, Pilsner Urquell ${price(PU)}, Grolsch ${price(GR)}, Warsteiner ${price(WA)}.`,
      `Cost per beer works out at about ${perUnit(CG, 24)}, ${perUnit(PU, 24)}, ${perUnit(GR, 24)} and ${perUnit(WA, 24)} respectively.`,
      'A pilsner is a pale lager with a noble hop bitterness, a clean malt body and a dry finish.',
      `Every case is above the ${MIN} AUD minimum order, and two cases clear the ${FREE} AUD free delivery line.`,
    ],
    sections: [
      s('What is a pils pilsner?',
        `Pilsner, often shortened to pils, is a pale lager first brewed in the Czech town of Plzen in the 1840s. It is brewed with pale malt, a soft water supply and spicy, floral hops, then fermented cold and lagered for several weeks. The result is a clear, golden beer with a dry bitterness. Browse every case in the [pilsner collection](${PILSNER}).`,
        'Pils is the short name used in Germany and the Netherlands, and the two words are used for the same style in Australia. If you search pils beer you will mostly find the same bottles and cans.'),
      s('Which pilsner cases do we stock?',
        `${priced(CG)}, ${priced(PU)} and ${priced(GR)} are 24 can cases of 500ml. ${priced(WA)} is a case of 24 bottles of 330ml. Each is a real catalogue item with a photo and a current price.`,
        `There are other imports in the [imported beer collection](${IMPORTED}) and more German styles in the [German beer collection](${GERMAN}).`),
      s('How much does a case of pilsner cost?',
        `Carlsberg Green is ${price(CG)}, Pilsner Urquell is ${price(PU)}, Grolsch is ${price(GR)} and Warsteiner is ${price(WA)}. Divide by 24 and you get roughly ${perUnit(CG, 24)}, ${perUnit(PU, 24)}, ${perUnit(GR, 24)} and ${perUnit(WA, 24)} a beer.`,
        'Remember that Warsteiner bottles are 330ml and the cans are 500ml, so the cans give you more beer per case. Compare price per litre if you want a fair comparison.'),
      s('What does Pilsner Urquell taste like?',
        'Pilsner Urquell is the original pilsner. Expect a toasty, bready malt base, a rounded caramel note and a firm, spicy hop bitterness from Saaz hops. The finish is crisp and slightly sweet.',
        'It is richer than most pale lagers, which is why many beer lovers call it the benchmark for the style.'),
      s('What does Carlsberg Green taste like?',
        'Carlsberg Green is lighter and easier to drink. It has a gentle grainy sweetness, light hop and a clean finish. It suits a hot day, a barbecue or a long afternoon.',
        'This is the lowest priced case of the three 500ml cans, so it works well for a crowd.'),
      s('What does Grolsch taste like?',
        'Grolsch is a Dutch premium pilsner with a smooth, slightly fruity malt, a gentle hop bitterness and a bright finish. It is a little fuller than the average lager and pairs well with food.',
        'The cans are 500ml, so a case holds a large amount of beer. Share it around.'),
      s('What does Warsteiner taste like?',
        'Warsteiner is a German pils, bright and crisp with a dry, slightly herbal hop finish. The 330ml bottles are perfect for slow sipping with a meal.',
        `If you like German pils, explore the [German beer collection](${GERMAN}) for other styles.`),
      s('How do you serve pils beer?',
        'Serve it cold, at around 4 to 6 degrees, in a clean tall glass. Pour down the side for the first half, then straighten the glass to build a white head of foam. Cold pilsner is good, but over chilled beer hides flavour.',
        'A good head releases hop aroma and keeps the beer fresh in the glass. Rinse the glass with cold water first.'),
      s('What food goes with pilsner?',
        'Pilsner is one of the most food friendly beers. It suits fish and chips, schnitzel, grilled sausages, pizza, fried chicken, spicy Asian dishes and salty snacks.',
        'The bitterness cuts through fat and the carbonation cleans the palate between bites, so it works with rich meals.'),
      s('How does pilsner compare with other lagers?',
        `A pilsner is a type of pale lager with more hop bitterness and flavour than a standard mainstream lager. If you prefer something lighter, browse the [lager collection](${LAGER}). If you want more flavour, pilsner is a good step up.`,
        'Many of the best known European beers are pilsners, so you will likely recognise the taste.'),
      s('How should you store beer?',
        'Keep cases in a cool, dark place, away from direct sunlight. Light and heat damage beer and give it a skunky smell. Cans protect from light better than clear bottles.',
        'Drink pilsner fresh. Unlike some strong ales, it does not improve with age.'),
      s('How does ordering work?', ORDER,
        'Cases are heavy, so choose a delivery address where someone can receive them. Combine two cases for free delivery.'),
    ],
    faqs: [
      qa('What is pils pilsner?', 'A pale, crisp lager first brewed in Plzen, with spicy hop bitterness and a dry finish.'),
      qa('How much is a case of pilsner?', `${priced(CG)}, ${priced(PU)}, ${priced(GR)} and ${priced(WA)}.`),
      qa('Is pils the same as pilsner?', 'Yes. Pils is the short name for pilsner, a pale lager style.'),
      qa('How cold should pilsner be?', 'About 4 to 6 degrees Celsius, poured into a clean glass.'),
      qa('Is delivery free?', `From ${FREE} AUD. Below that, delivery is ${FEE} AUD and the minimum order is ${MIN} AUD.`),
    ],
    outbound: [wiki('Pilsner', 'Pilsner'), wiki('Pilsner_Urquell', 'Pilsner Urquell'), HEALTH],
  }),

  newGuide({
    ...D,
    slug: 'sullivans-cove-australia-guide',
    title: 'Sullivans Cove Australia: Tasmanian Whisky Guide and Price',
    seoTitle: 'Sullivans Cove Australia: Tasmanian Whisky Guide',
    excerpt: 'Sullivans Cove Australia guide: the Tasmanian distillery, the American Oak Old and Rare single malt, its price, taste, how to serve it and how to buy online.',
    category: 'Buying Guide',
    image: '/images/blog/sullivans-cove-australia-guide.webp',
    primaryKeyword: 'sullivans cove australia',
    relatedSubcategory: 'australian-whisky',
    lead: `Sullivans Cove Australia is the name most Australian collectors search when they want the most famous single malt from Tasmania. We stock ${nm(SC)} at ${price(SC)} for the 700ml bottle. This is a rare, high end Australian whisky, so this guide explains who Sullivans Cove is, what Old and Rare means, what to expect in the glass, how it compares with other Australian single malts we sell, and how to buy it safely online.`,
    takeaways: [
      `Sullivans Cove American Oak Old and Rare single malt is ${price(SC)} for 700ml.`,
      'Sullivans Cove is a Tasmanian distillery in Hobart, one of the first licensed in Australia in modern times.',
      `Other Australian single malts in our range start much lower, for example ${nm(SW)} at ${price(SW)}.`,
      `A single bottle is above the ${MIN} AUD minimum and above the ${FREE} AUD free delivery line.`,
    ],
    sections: [
      s('What is Sullivans Cove?',
        `Sullivans Cove is a distillery in Hobart, Tasmania, founded in the 1990s on the back of the revival of Tasmanian distilling. It is known for small batch single malts, matured in a mix of casks and bottled without chill filtering or colouring. In our [Australian whisky collection](${AUSSIE}) it is the top shelf name.`,
        'Many whisky fans say Sullivans Cove put Australian whisky on the world map after one of its bottles won a World Whiskies Awards trophy for best single malt in 2014.'),
      s('Why search for Sullivans Cove Australia?',
        'Shoppers add the word Australia because they want a local retailer with local delivery, rather than an overseas auction listing. Buying from an Australian shop means no import duties, no international shipping and a clear returns process.',
        `We deliver across Australia and read prices from the catalogue each time the page is built. You can browse the full [Australian whisky collection](${AUSSIE}) to see the range.`),
      s('Which Sullivans Cove bottle do we stock?',
        `${priced(SC)}. The name tells you the cask type: American oak, the same wood used for bourbon barrels, which tends to give vanilla, coconut and honey flavours. Old and Rare is a limited bottling, which is why the price is high.`,
        'Always check the product page for the stock level and the current price before you order.'),
      s('What does Sullivans Cove taste like?',
        'Expect rich vanilla, toffee, coconut, dried fruit and baking spice, followed by a long warming finish with oak and a hint of citrus peel. It is full bodied, creamy and complex, with a lot to explore in each sip.',
        'Because the whisky is bottled at a higher strength, give it a few minutes in the glass and add water drop by drop to see how the aromas change.'),
      s('How should you serve it?',
        'Serve it neat in a Glencairn or tulip glass, at room temperature. Add a few drops of still water if you want to soften the alcohol. Do not add ice or mixers to a bottle at this level.',
        'Pour a small measure, wait a minute, and take your time. Rare whisky rewards patience.'),
      s('How does it compare with other Australian whisky?',
        `Starward is a more approachable range. For example ${named(SW)} is ${price(SW)} and ${named(SW2)} is ${price(SW2)}. Lark is another famous Tasmanian name, and ${named(LK)} is ${price(LK)}. Sullivans Cove sits well above these in price because it is rarer and more collectable.`,
        'If you are new to Australian single malt, start with one of the lower priced bottles and work up to Sullivans Cove when you know what you like.'),
      s('Is Sullivans Cove worth the price?',
        `At ${price(SC)} it is a serious purchase. You are paying for rarity, awards, cask quality and the story of the Tasmanian distillery. It is best suited to collectors, special occasions and gifts for serious whisky drinkers.`,
        'If your goal is simply to enjoy a good Australian whisky every week, a lower priced bottle gives better value per pour.'),
      s('Is it a good gift?',
        'It is one of the best gifts for a whisky collector. The bottle is rare, the brand is respected, and it comes with a story. Add a pair of Glencairn glasses for a complete present.',
        'For milestone birthdays, retirements or weddings, a bottle like this is a memorable choice.'),
      s('How should you store a rare bottle?',
        'Store it upright, away from light and heat, in a cool cupboard or cabinet. Unlike wine, whisky should stay upright so the spirit does not touch the cork.',
        'If you plan to keep it unopened as an investment, keep the box and the receipt, and do not display it in sunlight.'),
      s('How safe is buying online?',
        `Doctors of Whisky is a Sydney based online bottle shop. Bottles are packed carefully, and delivery needs an adult signature. Read the [shipping page](/shipping/) for courier details and the [refund policy](/refund-policy/) for what happens if a parcel arrives damaged.`,
        'Always inspect the parcel on arrival and report any damage quickly with photos.'),
      s('How does ordering work?', ORDER,
        `${DELIVERY}. One bottle of Sullivans Cove already clears the minimum order and the free delivery threshold.`),
    ],
    faqs: [
      qa('Where can you buy Sullivans Cove in Australia?', `Online from Doctors of Whisky: ${priced(SC)}. See the [Australian whisky collection](${AUSSIE}).`),
      qa('How much is Sullivans Cove?', `${price(SC)} for the American Oak Old and Rare 700ml bottle.`),
      qa('Where is Sullivans Cove made?', 'In Hobart, Tasmania, Australia.'),
      qa('How should you drink it?', 'Neat, at room temperature, with a few drops of water if you like. Avoid ice and mixers.'),
      qa('Is delivery free?', `Yes for this bottle, because it is above ${FREE} AUD. Below that, delivery is ${FEE} AUD and the minimum order is ${MIN} AUD.`),
    ],
    outbound: [wiki('Tasmania', 'Tasmania'), wiki('Australian_whisky', 'Australian whisky'), HEALTH],
  }),

  newGuide({
    ...D,
    slug: 'jagermeister-drink-price-guide',
    title: 'Jagermeister Drink Price: 700ml and 1L Bottle Guide',
    seoTitle: 'Jagermeister Drink Price: 700ml and 1L Guide',
    excerpt: 'Jagermeister drink price guide: 700ml and 1L bottle prices, cost per 100ml, cold brew coffee and orange editions, how to serve it and how to order online.',
    category: 'Buying Guide',
    image: '/images/blog/jagermeister-drink-price-guide.webp',
    primaryKeyword: 'jagermeister drink price',
    relatedSubcategory: 'liqueur',
    lead: `The Jagermeister drink price on our site is ${price(JG)} for the 700ml bottle and ${price(JG1)} for the 1L bottle. We also stock ${nm(JGC)} at ${price(JGC)} and ${nm(JGO)} at ${price(JGO)}. Whether you call it Jager, Jagermeister or just the green bottle with the stag, this herbal liqueur is a party staple. This guide covers the prices, the cost per 100ml, how it tastes, how to serve it ice cold and how to order.`,
    takeaways: [
      `Jagermeister 700ml is ${price(JG)} and the 1L bottle is ${price(JG1)}.`,
      `Per 100ml that is ${per100(JG, 700)} for the 700ml and ${per100(JG1, 1000)} for the 1L.`,
      `Cold Brew Coffee 1L is ${price(JGC)} and the Orange edition is ${price(JGO)}.`,
      `One bottle clears the ${MIN} AUD minimum order, and free delivery starts at ${FREE} AUD.`,
    ],
    sections: [
      s('What is Jagermeister?',
        `Jagermeister is a German herbal liqueur made with 56 herbs, fruits, roots and spices, aged in oak and bottled at 35 percent. It was created in Wolfenbuttel in 1935, and the stag logo comes from Saint Hubertus, the patron saint of hunters. Our range sits in the [liqueur collection](${LIQUEUR}) and on the [Jagermeister brand page](/brands/jagermeister/).`,
        'It is bittersweet, with notes of liquorice, anise, citrus peel and warming spice. Many people shorten the name to Jager, so searches such as jager bottle are common.'),
      s('How much is Jagermeister?',
        `The 700ml Jagermeister Herbal Liqueur is ${price(JG)} and the 1L bottle is ${price(JG1)} on our site. The prices come from the catalogue and are updated when the catalogue changes, so the product page always shows the live figure.`,
        'Always check the product page on the day you order. Promotions and supplier changes can move prices.'),
      s('Is the 1L bottle cheaper per millilitre?',
        `Not always. The 700ml bottle works out at ${per100(JG, 700)} per 100ml and the 1L at ${per100(JG1, 1000)}. The best size depends on the current prices, so do this simple calculation before you buy and choose the lower figure.`,
        'Also consider how fast you pour. A bottle that sits open for a year is not saving you money.'),
      s('Which Jagermeister bottles do we stock?',
        `${priced(JG)} and ${priced(JG1)} are the classic herbal bottles. ${priced(JGC)} is the coffee flavoured edition, and ${priced(JGO)} is the orange flavoured edition. Each is a real catalogue item.`,
        `If you like the coffee edition, see the [coffee liqueur collection](${COFFEE}) for other options.`),
      s('What does Jagermeister taste like?',
        'Jagermeister tastes sweet and herbal, with liquorice, cherry, orange peel and a spicy finish. It is thick and syrupy at room temperature and much more refreshing ice cold.',
        'People who love it describe it as complex. People who dislike it often say it tastes like cough syrup, which is a sign of its strong herbal character.'),
      s('How do you serve Jagermeister?',
        'The classic serve is ice cold, straight from the freezer. Keep the bottle in the freezer and pour it into small chilled glasses. The cold thickens the liqueur and softens the sweetness.',
        'You can also serve it over ice with a slice of orange or a twist of lemon, which opens up the herbal aromas.'),
      s('What are the best Jager drinks?',
        `Try it with cola for a Jager and Coke, with ginger beer and lime for a Jager mule, or topped with energy drink as a party serve. For something simpler, pour it over ice with a squeeze of lime. [Mixers and soda](${MIXERS}) are available on our site.`,
        'A hot drink works well too. Add a measure to hot apple juice with a cinnamon stick for winter evenings.'),
      s('What about Jagermeister Cold Brew Coffee?',
        `${named(JGC)} blends the herbal spirit with cold brew coffee. It is sweeter and less bitter than the original, and it works well over ice, in an espresso martini or with milk. At ${price(JGC)} for 1L it is a good bottle for a party.`,
        'The coffee flavour suits dessert time and brunch cocktails more than shots.'),
      s('What about Jagermeister Orange?',
        `${named(JGO)} adds a bright orange flavour. At ${price(JGO)} for 700ml it is a good mixer for tonic or soda, and a fun gift for fans of the original.`,
        'Serve it cold with plenty of ice and a slice of orange.'),
      s('Is Jagermeister a good gift?',
        'Yes. The bottle is recognisable and fun, and it suits birthday parties and group gifts. A 1L bottle plus a set of shot glasses makes a good party present.',
        'Add the cold brew edition for variety.'),
      s('How should you store it?',
        'Store it upright. It keeps well in the freezer or in a cool cupboard. High sugar and alcohol mean it stays stable for years, although flavour fades slowly once open.',
        'Do not worry if it turns thick in the freezer. That is normal.'),
      s('How does ordering work?', ORDER,
        `${DELIVERY}. A 1L bottle sits well above the minimum order.`),
    ],
    faqs: [
      qa('How much is Jagermeister?', `${priced(JG)} and ${priced(JG1)}.`),
      qa('What is in Jagermeister?', 'A blend of 56 herbs, fruits, roots and spices, aged in oak, bottled at 35 percent.'),
      qa('How do you drink Jagermeister?', 'Ice cold as a shot, over ice, or mixed with cola, ginger beer or lime.'),
      qa('Do you stock flavoured Jagermeister?', `Yes: ${named(JGC)} and ${named(JGO)}.`),
      qa('Is delivery free?', `From ${FREE} AUD. Below that, delivery is ${FEE} AUD and the minimum order is ${MIN} AUD.`),
    ],
    outbound: [wiki('J%C3%A4germeister', 'Jagermeister'), wiki('Herbal_liqueur', 'Herbal liqueur'), HEALTH],
  }),
];
