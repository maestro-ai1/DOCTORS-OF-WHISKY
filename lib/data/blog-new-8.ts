import { newGuide } from '@/lib/data/blog-new-helpers';
import { picks, priced, price, DELIVERY, SAVE, MIN, FREE, FEE, HEALTH, wiki } from '@/lib/data/blog-buyer-helpers';

// Buyer guides, 5 December 2026, batch 4. Primaries are unused Commercial keywords (KD <= 28) from the keyword bank.
const D = { date: 'December 5, 2026', updated: '2026-12-05' };
const COGNAC = '/shop/spirit/collection/cognac-brandy/';
const SPARKLING = '/shop/beer-premix-wine/collection/sparkling/';
const PROSECCO = '/shop/beer-premix-wine/collection/prosecco/';
const CHAMPAGNE = '/shop/beer-premix-wine/collection/champagne/';
const SAUV = '/shop/beer-premix-wine/collection/sauvignon-blanc/';
const GRIGIO = '/shop/beer-premix-wine/collection/pinot-grigio/';
const RUM = '/shop/spirit/collection/white-rum/';

export const NEW_GUIDES_8 = [
  newGuide({
    ...D,
    slug: 'cheap-cognac-australia',
    title: 'Cheap Cognac and Brandy: Good Bottles Without the Premium Price',
    seoTitle: 'Cheap Cognac and Brandy Worth Buying',
    excerpt: 'Looking for cheap cognac in Australia? Compare VS cognac, armagnac and calvados by current price, learn what VS and VSOP mean and mix them with confidence.',
    category: 'Buying Guide',
    image: '/images/blog/cheap-cognac-australia.webp',
    primaryKeyword: 'cheap cognac',
    relatedSubcategory: 'cognac-brandy',
    lead: 'Cheap cognac is a relative idea, because real cognac carries the cost of grapes, double distillation and years in French oak. The good news is that entry bottles are very drinkable, and neighbouring French brandies can give you more age for similar money. This guide compares our lower priced options and shows how to use them.',
    takeaways: [
      `Entry cognac: Naud VS at ${price('naud-vs-cognac-brandy')} and Hennessy VS at ${price('hennessy-vs-cognac')}.`,
      `A 12 year old armagnac is ${price('janneau-12-year-old-grand-armagnac')}.`,
      'VS means at least two years in oak; VSOP at least four.',
      `${DELIVERY}.`,
    ],
    sections: [
      picks('Which cheap cognac bottles are worth buying?', `These are the lower priced cognacs in our [cognac and brandy collection](${COGNAC}).`, [
        ['naud-vs-cognac-brandy', 'A fresh, fruity VS from a smaller house, good in long drinks.'],
        ['hennessy-vs-cognac', 'The best known VS, with a firm oak and fruit style that holds up in cocktails.'],
        ['courvoisier-vs-cognac', 'A soft, floral leaning VS.'],
        ['martell-blue-swift-cognac-brandy', 'A cognac spirit drink finished in bourbon casks, sweet and smooth.'],
      ]),
      picks('Which other French brandies offer value?', 'Armagnac and calvados are different regions with their own rules, and often give more age or character for the money.', [
        ['janneau-12-year-old-grand-armagnac', 'A 12 year old armagnac with dried fruit and spice.'],
        ['calvados-papidoux-xo-cognac-brandy', 'Apple brandy from Normandy with an XO label.'],
      ]),
      {
        heading: 'What do VS, VSOP and XO mean?',
        paragraphs: [
          'The letters describe the youngest brandy in a cognac blend. VS has spent at least two years in oak, VSOP at least four and XO at least ten. Many blends contain much older components than the minimum.',
          `If your budget allows one step up, ${priced('courvoisier-vsop-1l-cognac-brandy')} gives a full litre of VSOP, and ${priced('hennessy-vsop-cognac-brandy')} is the classic choice. Our [cognac versus brandy guide](/blog/cognac-vs-brandy-explained/) covers the differences.`,
        ],
      },
      {
        heading: 'How should you mix an affordable cognac?',
        paragraphs: [
          'Try cognac with tonic or ginger ale over plenty of ice, with a slice of orange. A Sidecar uses 45ml cognac, 20ml orange liqueur and 20ml lemon juice. A Sazerac or an Old Fashioned made with cognac is also excellent.',
          `${priced('cointreau-orange-liqueur')} completes the Sidecar.`,
        ],
      },
      {
        heading: 'Why is cognac dearer than other brandy?',
        paragraphs: [
          'Cognac may only come from a defined area of France, from permitted grapes, double distilled in copper pot stills and aged in oak. Roughly nine litres of wine go into each litre of the spirit, and stock ages for years before sale.',
          'Brandy from elsewhere has fewer restrictions, which is why prices vary so much.',
        ],
      },
      {
        heading: 'Are miniatures a cheap way to try cognac?',
        paragraphs: [
          `${priced('martell-vsop-30ml-cognac-brandy')} lets you taste a VSOP before buying a bottle. It is a small outlay but a high price per litre, so treat it as a sample.`,
          `The minimum order is ${MIN} AUD, so add miniatures alongside a full bottle.`,
        ],
      },
      {
        heading: 'How do you serve it after dinner?',
        paragraphs: [
          'Pour 30ml into a tulip glass and let it sit for a few minutes. Hold the bowl gently if the room is cool. Dark chocolate, dried figs and hard cheese are easy matches.',
          'Sealed or opened, cognac keeps well upright and out of the light, though an opened bottle is best within a year or so.',
        ],
      },
      {
        heading: 'How can you pay less at checkout?',
        paragraphs: [
          `${SAVE}. Orders of ${FREE} AUD or more ship free; below that delivery is ${FEE} AUD.`,
          'Compare the size on each listing, since 500ml, 700ml and litre bottles all appear in this category.',
        ],
      },
      {
        heading: "How do you choose between VS cognac, armagnac and calvados?",
        paragraphs: [
          "Start with the drink you have in mind. For a long drink with tonic or ginger ale, and for a classic Sidecar, a VS cognac is the natural pick. For slow sipping after a meal, an aged armagnac usually offers more dried fruit and spice for the money. For apple desserts, pork dishes or a change of pace, calvados brings an orchard flavour that grape brandy cannot.",
          "Think about who is drinking as well. A familiar cognac name is reassuring in a gift, while armagnac and calvados suit someone curious who already owns the obvious bottle.",
          "If you only buy one, take the VS cognac: it is the most flexible of the three and the easiest to finish.",
        ],
      },
    ],
    faqs: [
      { question: 'What is a good cheap cognac?', answer: `${priced('naud-vs-cognac-brandy')} and ${priced('hennessy-vs-cognac')} are dependable. See the [Hennessy page](/brands/hennessy/).` },
      { question: 'Is armagnac cheaper than cognac?', answer: `It can offer more age for similar money. Compare in the [brandy collection](${COGNAC}).` },
      { question: 'Can you drink VS cognac neat?', answer: `Yes, although it shines in mixed drinks. [Martell](/brands/martell/) offers softer styles.` },
      { question: 'What does VSOP mean?', answer: `Very Superior Old Pale: at least four years in oak. Browse the [cognac collection](${COGNAC}).` },
      { question: 'Is delivery free?', answer: `From ${FREE} AUD. See [shipping](/shipping/).` },
    ],
    outbound: [wiki('Cognac', 'Cognac'), { text: 'Bureau National Interprofessionnel du Cognac', url: 'https://www.cognac.fr/' }, HEALTH],
  }),

  newGuide({
    ...D,
    slug: 'good-australian-sparkling-wine',
    title: 'Good Australian Sparkling Wine and Prosecco to Buy Now',
    seoTitle: 'Good Australian Sparkling Wine and Prosecco',
    excerpt: 'Find good Australian sparkling wine and prosecco at current prices, from King Valley bubbles to Tasmanian brut, with serving tips and how many to order.',
    category: 'Buying Guide',
    image: '/images/blog/good-australian-sparkling-wine.webp',
    primaryKeyword: 'good australian sparkling wine',
    relatedSubcategory: 'sparkling',
    lead: 'Good Australian sparkling wine covers a wide range, from crisp King Valley prosecco to traditional method bottles from cool climates. Prices stay friendly at the everyday end, which makes it an easy choice for summer and celebrations. Here are the bottles we recommend, with current prices and honest notes on style.',
    takeaways: [
      `King Valley prosecco starts at ${price('brown-brothers-king-valley-prosecco-nv')}.`,
      `Chandon Rosé NV is ${price('chandon-rose-nv')}.`,
      'Cool regions such as Tasmania suit crisp, elegant sparkling wine.',
      `The minimum order is ${MIN} AUD, so sparkling is usually bought by the half dozen.`,
    ],
    sections: [
      picks('Which Australian prosecco is good value?', `Prosecco is fresh, fruity and made for early drinking. See the [prosecco collection](${PROSECCO}).`, [
        ['brown-brothers-king-valley-prosecco-nv', 'From a long standing Victorian family producer, with pear and citrus notes.'],
        ['de-bortoli-king-valley-prosecco', 'Crisp and lively, an easy party pour.'],
        ['tempus-two-varietal-prosecco', 'A fruit forward style in smart packaging.'],
        ['tread-softly-prosecco', 'A light, dry leaning option.'],
      ]),
      picks('Which sparkling wines are a step up?', `Browse these in the [sparkling collection](${SPARKLING}).`, [
        ['chandon-rose-nv', 'A rosé with red berry fruit and a creamy finish.'],
        ['chandon-garden-spritz-nv', 'Sparkling wine blended with an orange bitters, ready to pour over ice.'],
        ['mumm-tasmania-brut-prestige-nv', 'A Tasmanian brut with fine acidity.'],
      ]),
      {
        heading: 'What do the labels brut, NV and traditional method mean?',
        paragraphs: [
          'Brut means dry. NV means non vintage, a blend across years for a consistent house style. Traditional method means the second fermentation happens in the bottle, which builds fine bubbles and bready flavours. Prosecco is usually made with the second fermentation in tank, which keeps fruit fresh.',
          'Prosecco in Australia is made from the grape long known by that name; it is distinct from Italian wine sold under the protected regional name.',
        ],
      },
      {
        heading: 'Which regions should you look for?',
        paragraphs: [
          'The King Valley in Victoria is closely associated with Australian prosecco. Tasmania and the Yarra Valley are known for cooler climate sparkling wine made from chardonnay and pinot noir.',
          'Region is a useful clue to style, though the producer matters just as much.',
        ],
      },
      {
        heading: 'How much sparkling wine do you need?',
        paragraphs: [
          'A 750ml bottle gives about six glasses of 125ml. For a toast, allow one glass a person. For a two hour event where sparkling is the main drink, plan around half a bottle for each adult, and offer water and alcohol free options.',
          'Order early so the bottles can rest and chill before the day.',
        ],
      },
      {
        heading: 'How should you serve and store it?',
        paragraphs: [
          'Chill to about 6 to 8°C, a few hours in the fridge. Hold the cork firmly, twist the bottle rather than the cork and point it away from people. Pour into tulip glasses to keep the bubbles.',
          'Our [guide to how long champagne lasts](/blog/how-long-does-champagne-last/) applies to keeping opened sparkling wine too: use a proper stopper and drink within a day or two.',
        ],
      },
      {
        heading: 'Should you choose champagne instead?',
        paragraphs: [
          `Champagne comes only from the French region and costs more. For a milestone, ${priced('laurent-perrier-la-cuvee-brut-champagne-nv')} or ${priced('veuve-clicquot-yellow-label-nv-champagne')} are classic steps up from the [champagne collection](${CHAMPAGNE}).`,
          'For spritzes and large gatherings, Australian sparkling is the sensible choice.',
        ],
      },
      {
        heading: 'What will the order cost to deliver?',
        paragraphs: [
          `${DELIVERY}. ${SAVE}.`,
          'A mix of a few styles often reaches the minimum and gives guests a choice.',
        ],
      },
      {
        heading: "Which food suits Australian sparkling wine?",
        paragraphs: [
          "Dry sparkling wine is one of the most food friendly drinks you can pour. Its acidity cuts through fried food, so it works with fish and chips, tempura and salt and pepper squid. It is also very good with oysters, prawns and soft cheeses.",
          "Prosecco, with its pear and apple fruit, suits antipasto, melon with prosciutto and light salads. A rosé sparkling has a little more weight and can carry charcuterie, salmon or a summer berry dessert, provided the dessert is not much sweeter than the wine.",
          "For a celebration cake, choose a sweeter style or serve the dry bubbles with the savoury course instead, because very sweet food makes a dry wine taste sharp.",
        ],
      },
    ],
    faqs: [
      { question: 'What is a good Australian sparkling wine under $20?', answer: `${priced('brown-brothers-king-valley-prosecco-nv')} and ${priced('de-bortoli-king-valley-prosecco')} are both under that. See [prosecco](${PROSECCO}).` },
      { question: 'Is Chandon Australian?', answer: `Chandon’s Australian wines are made in the Yarra Valley. See the [Chandon page](/brands/chandon/).` },
      { question: 'Is prosecco the same as champagne?', answer: `No. They differ in grape, place and usually method. Compare the [champagne collection](${CHAMPAGNE}).` },
      { question: 'How many glasses in a bottle?', answer: `About six of 125ml. Order from the [sparkling range](${SPARKLING}).` },
      { question: 'Is delivery free for sparkling wine?', answer: `From ${FREE} AUD. See [shipping](/shipping/).` },
    ],
    outbound: [{ text: 'Wine Australia', url: 'https://www.wineaustralia.com/' }, wiki('Australian_wine', 'Australian wine'), HEALTH],
  }),

  newGuide({
    ...D,
    slug: 'cheap-bubbly-guide',
    title: 'Cheap Bubbly for Parties: Prosecco and Sparkling That Drink Well',
    seoTitle: 'Cheap Bubbly for Parties That Drinks Well',
    excerpt: 'Planning a party with cheap bubbly? See current prosecco prices from under twenty dollars, work out how many bottles you need and make easy spritzes.',
    category: 'Party Guide',
    image: '/images/blog/cheap-bubbly-guide.webp',
    primaryKeyword: 'cheap bubbly',
    relatedSubcategory: 'prosecco',
    lead: 'Cheap bubbly earns its keep at weddings, office parties and long summer lunches, where the point is a cold, lively glass in every hand. Prosecco is the obvious choice at the lower end. This guide lists current prices, gives a simple quantity plan and shows how to make a modest bottle feel festive.',
    takeaways: [
      `Our lowest priced prosecco here is Nua at ${price('nua-nv-prosecco')}.`,
      'Allow about six glasses from each 750ml bottle.',
      'Serve very cold and open just before pouring.',
      `Free delivery from ${FREE} AUD, minimum order ${MIN} AUD.`,
    ],
    sections: [
      picks('Which cheap bubbly bottles are worth it?', `All are in our [prosecco collection](${PROSECCO}).`, [
        ['nua-nv-prosecco', 'Italian, light and apple fresh, a good base for spritzes.'],
        ['brown-brothers-king-valley-prosecco-nv', 'A Victorian prosecco with a little more fruit.'],
        ['tempus-two-varietal-prosecco', 'A presentable bottle for the table.'],
        ['de-bortoli-king-valley-prosecco', 'Crisp, dry leaning and reliable.'],
      ]),
      {
        heading: 'How many bottles of bubbly should you buy?',
        paragraphs: [
          'For a welcome drink, allow one glass per guest: 50 guests need about nine bottles. For a three hour party where bubbly is the main drink, plan around three glasses each, or about one bottle for every two guests.',
          `At ${price('brown-brothers-king-valley-prosecco-nv')} a bottle, a dozen bottles is an easy way to cover a medium gathering and pass the ${MIN} AUD minimum.`,
        ],
      },
      {
        heading: 'How do you make cheap bubbly feel special?',
        paragraphs: [
          'An Aperol style spritz is three parts prosecco, two parts bitter aperitif and one part soda over ice with orange. A mimosa is equal parts bubbly and orange juice. A few frozen berries in the glass add colour for very little cost.',
          'Our [prosecco guide to spritzes and mimosas](/blog/prosecco-guide-aperol-spritz-rose-mimosa/) has more recipes.',
        ],
      },
      {
        heading: 'How cold should it be?',
        paragraphs: [
          'Aim for about 6 to 8°C. Chill bottles for at least three hours, or twenty to thirty minutes in an ice bucket with water. Do not leave sealed bottles in a freezer, where they can burst.',
          'Open bottles as you need them. Flat bubbly is the real waste at parties.',
        ],
      },
      picks('What if you want a step up for the toast?', 'Serve the party pour from prosecco and keep something better for the main toast.', [
        ['chandon-rose-nv', 'A rosé sparkling that looks celebratory.'],
        ['pol-roger-brut-reserve-nv-gift-box-375ml', 'A half bottle of champagne for two people to share.'],
        ['laurent-perrier-la-cuvee-brut-champagne-nv', 'A classic champagne for the couple or the guest of honour.'],
      ]),
      {
        heading: 'Is sweeter or drier better for a crowd?',
        paragraphs: [
          'Prosecco labelled extra dry is actually slightly sweeter than brut. A mixed crowd often enjoys that style, while brut suits food and people who prefer a crisp finish.',
          'If in doubt, offer one of each and a good non alcoholic option.',
        ],
      },
      {
        heading: 'What about alcohol and hosting?',
        paragraphs: [
          'A 125ml glass of sparkling wine at around 11 to 12% is roughly one standard drink or a little more. Serve food early, keep water in reach and arrange transport home.',
          'Do not top up glasses automatically; it makes it hard for guests to keep count.',
        ],
      },
      {
        heading: 'How does ordering work for events?',
        paragraphs: [
          `${DELIVERY}. ${SAVE}.`,
          'Order at least a week ahead of an event and make sure an adult can sign for the delivery.',
        ],
      },
      {
        heading: "How do you set up a simple bubbly bar?",
        paragraphs: [
          "Put the bottles in a tub of ice and water, which chills faster and holds temperature better than ice alone. Set out glasses, a jug of orange juice, a bitter aperitif, soda and a bowl of sliced fruit, with a short card showing the two recipes. Guests can then serve themselves and you are not stuck behind a table.",
          "Keep a towel and a few bottle stoppers nearby, and open one bottle of each style at a time. Nominate someone to watch the ice, since it disappears quickly in summer.",
          "Always give non drinkers an equally good option, such as sparkling water with fruit and mint in the same glassware, so nobody feels left out of the toast.",
        ],
      },
    ],
    faqs: [
      { question: 'What is the cheapest bubbly here?', answer: `At the time of writing, ${priced('nua-nv-prosecco')} is among the lowest. See [prosecco](${PROSECCO}).` },
      { question: 'Is cheap bubbly good for spritzes?', answer: `Yes, it is ideal. Compare bottles in the [sparkling collection](${SPARKLING}).` },
      { question: 'How many bottles for 30 guests?', answer: `About five for a toast, or fifteen for a longer party. Order from the [prosecco range](${PROSECCO}).` },
      { question: 'Should bubbly be stored upright?', answer: `Upright is fine for short term storage. For bigger occasions see the [champagne collection](${CHAMPAGNE}).` },
      { question: 'What does delivery cost?', answer: `${FEE} AUD under ${FREE} AUD and free above. See [shipping](/shipping/).` },
    ],
    outbound: [wiki('Prosecco', 'Prosecco'), wiki('Sparkling_wine', 'Sparkling wine'), HEALTH],
  }),

  newGuide({
    ...D,
    slug: 'good-white-wine-guide',
    title: 'Good White Wine on a Budget: Sauvignon Blanc and Pinot Grigio',
    seoTitle: 'Good White Wine on a Budget in Australia',
    excerpt: 'Choose a good white wine without overspending: Australian and New Zealand style sauvignon blanc and pinot grigio at current prices, with food matches.',
    category: 'Buying Guide',
    image: '/images/blog/good-white-wine-guide.webp',
    primaryKeyword: 'good white wine',
    relatedSubcategory: 'sauvignon-blanc',
    lead: 'A good white wine for everyday drinking should be clean, balanced and enjoyable with food, and it does not need to cost much. Sauvignon blanc and pinot grigio are the two easiest places to start. This guide compares current prices from our shelves and matches each style to meals and occasions.',
    takeaways: [
      `Sauvignon blanc starts at ${price('gentleman-s-duel-south-australian-sauvignon-blanc')} a bottle.`,
      `Pinot grigio starts at ${price('three-trails-south-eastern-australian-pinot-grigio')}.`,
      'Sauvignon blanc is zesty and aromatic; pinot grigio is lighter and more neutral.',
      `The minimum order is ${MIN} AUD, which suits a mixed dozen.`,
    ],
    sections: [
      picks('Which sauvignon blanc is a good white wine to try?', `Zesty, aromatic and great chilled. See the [sauvignon blanc collection](${SAUV}).`, [
        ['gentleman-s-duel-south-australian-sauvignon-blanc', 'A South Australian bottle at a very low price, good for casual meals.'],
        ['alexander-hill-premium-selection-sauvignon-blanc-big-rivers-riverina', 'A Riverina sauvignon blanc with easy tropical fruit.'],
        ['charlotte-s-inlet-adelaide-hills-sauvignon-blanc', 'From the cooler Adelaide Hills, with brighter citrus.'],
        ['vine-hill-mclaren-vale-sauvignon-blanc-2021', 'A McLaren Vale vintage wine with riper fruit.'],
        ['giesen-estate-sauvignon-blanc', 'A New Zealand producer known for a punchy, passionfruit led style.'],
      ]),
      picks('Which pinot grigio is worth buying?', `Softer and subtler, a safe choice for a mixed table. See the [pinot grigio collection](${GRIGIO}).`, [
        ['three-trails-south-eastern-australian-pinot-grigio', 'Light and crisp for aperitifs.'],
        ['farmer-and-the-scientist-heathcote-pinot-grigio-2021', 'A Heathcote wine with more texture and interest.'],
      ]),
      {
        heading: 'Which food goes with each white wine?',
        paragraphs: [
          'Sauvignon blanc suits goat cheese, green vegetables, oysters and Thai herbs. Pinot grigio is excellent with grilled fish, light pasta, chicken salad and antipasto.',
          'As a rule, keep the wine at least as lively as the sauce. A very rich cream dish usually wants something fuller, such as chardonnay.',
        ],
      },
      {
        heading: 'What makes a white wine good at a low price?',
        paragraphs: [
          'Look for freshness, clean fruit and balance between acid and sweetness. Young vintages are usually best for these two grapes, which are made to be drunk early.',
          'A higher price often buys a more specific region and lower yields, which can mean more concentrated flavour. Our [white wine styles guide](/blog/white-wine-styles-explained/) explains the main grapes.',
        ],
      },
      {
        heading: 'How should you chill and serve it?',
        paragraphs: [
          'Serve light whites at about 7 to 10°C. If a wine is too cold, the aroma closes up, so let it sit a few minutes in the glass. Use a medium sized glass and fill it no more than a third to a half.',
          'Most Australian white wines are sealed with a screw cap, which makes opening and resealing simple.',
        ],
      },
      {
        heading: 'How long does an opened bottle last?',
        paragraphs: [
          'Re cap it, put it back in the fridge and drink it within about three days. After that, it loses aroma and may taste flat or sharp, though it can still go into cooking.',
          'A standard drink is 10 grams of alcohol; a 750ml bottle of white wine often contains seven or more. Check the label.',
        ],
      },
      {
        heading: 'How do you buy white wine in quantity?',
        paragraphs: [
          `At these prices, a mixed dozen is an easy way to meet the minimum. ${DELIVERY}.`,
          `${SAVE}. Try two styles and reorder the one that disappears first.`,
        ],
      },
      {
        heading: "How do you pick white wine for a group?",
        paragraphs: [
          "Buy more of the gentler style and less of the sharper one. Pinot grigio rarely offends anyone, while sauvignon blanc has a strong aroma that some people love and others avoid. A split of about half and half works for most lunches, and you can adjust after seeing what empties first.",
          "For quantity, allow about five or six glasses from each bottle and roughly half a bottle per wine drinker over a long meal. Keep the spare bottles cold and unopened so that anything left over can wait for another day.",
          "If the menu is spicy, choose a wine with ripe fruit rather than very high acid, and serve it well chilled.",
        ],
      },
    ],
    faqs: [
      { question: 'What is a good white wine under $15?', answer: `${priced('charlotte-s-inlet-adelaide-hills-sauvignon-blanc')} and ${priced('three-trails-south-eastern-australian-pinot-grigio')} both qualify. See [sauvignon blanc](${SAUV}).` },
      { question: 'Is pinot grigio sweet?', answer: `It is usually dry. Compare bottles in the [pinot grigio collection](${GRIGIO}).` },
      { question: 'Which white wine suits seafood?', answer: `Both styles here; sauvignon blanc for oysters. Browse the [range](${SAUV}).` },
      { question: 'How many standard drinks in a bottle?', answer: `Often seven or more. Read our [standard drinks guide](/blog/how-many-standard-drinks-in-a-bottle-of-wine/).` },
      { question: 'Is wine delivery free?', answer: `From ${FREE} AUD. See [shipping](/shipping/).` },
    ],
    outbound: [{ text: 'Wine Australia', url: 'https://www.wineaustralia.com/' }, wiki('Sauvignon_blanc', 'Sauvignon blanc'), HEALTH],
  }),

  newGuide({
    ...D,
    slug: 'best-white-rum-for-cocktails',
    title: 'Best White Rum for Mojitos and Daiquiris: Prices and Styles',
    seoTitle: 'Best White Rum for Mojitos and Daiquiris',
    excerpt: 'Find the best white rum for your cocktails, from Bacardi and Captain Morgan to Saint James and Probitas, with current prices, recipes and serving advice.',
    category: 'Buying Guide',
    image: '/images/blog/best-white-rum-for-cocktails.webp',
    primaryKeyword: 'best white rum',
    relatedSubcategory: 'white-rum',
    lead: 'The best white rum depends on what you are making. A mojito full of mint and soda asks for something clean and light, while a daiquiri has so few ingredients that a characterful rum transforms it. This guide compares the white rums we sell by style and current price, with reliable recipes for each.',
    takeaways: [
      `Light mixing rums start around ${price('bacardi-blanca-200-white-rum')} to ${price('bacardi-carta-blanca-white-rum')}.`,
      `Characterful options include Probitas at ${price('probitas-white-rum')}.`,
      'Daiquiris show the rum; mojitos forgive a lighter bottle.',
      `${DELIVERY}.`,
    ],
    sections: [
      picks('Which is the best white rum for mixing?', `For mojitos, rum and cola and punch. See the [white rum collection](${RUM}).`, [
        ['bacardi-blanca-200-white-rum', 'A clean, light rum at the lowest price in this list.'],
        ['captain-morgan-white-rum', 'Smooth and neutral, easy with fruit juice.'],
        ['bacardi-carta-blanca-white-rum', 'The classic Cuban style mixer, dry with a hint of vanilla.'],
      ]),
      picks('Which white rums have the most character?', 'These reward simple drinks where the spirit leads.', [
        ['saint-james-brut-de-colonne-white-rum', 'A Martinique agricole rum made from fresh cane juice, grassy and vivid.'],
        ['probitas-white-rum', 'A blend of pot and column still rums with ripe fruit and real texture.'],
      ]),
      {
        heading: 'How do you make a daiquiri and a mojito?',
        paragraphs: [
          'Daiquiri: shake 60ml white rum, 30ml fresh lime juice and 20ml sugar syrup hard with ice, then fine strain into a chilled glass.',
          'Mojito: gently press mint with 20ml sugar syrup and 25ml lime juice, add 50ml rum and crushed ice, stir and top with soda. Do not shred the mint, which turns bitter.',
        ],
      },
      {
        heading: 'What is the difference between molasses rum and agricole?',
        paragraphs: [
          'Most rum is distilled from molasses, a by-product of sugar making, and tends to be round and sweet smelling. Rhum agricole is distilled from fresh sugar cane juice, mostly in the French Caribbean, and tastes greener and more earthy.',
          'Our [white, spiced and dark rum guide](/blog/white-spiced-dark-rum-guide/) compares the wider family.',
        ],
      },
      {
        heading: 'Is white rum aged?',
        paragraphs: [
          'Many white rums are aged for a time and then filtered to remove colour; others are bottled unaged. Clear does not necessarily mean young.',
          'The still type and the fermentation affect flavour at least as much as the time in oak.',
        ],
      },
      {
        heading: 'How much rum do you need for a party?',
        paragraphs: [
          'A 700ml bottle makes about fourteen mojitos at 50ml, or eleven daiquiris at 60ml. For a crowd, a rum punch made ahead is quicker than shaking individual drinks.',
          'Buy limes generously; they run out before the rum does.',
        ],
      },
      picks('What if you prefer spiced rum?', 'Spiced rum has added flavours and a sweeter profile, best with cola or ginger beer.', [
        ['bacardi-oakheart-spiced-rum', 'A lightly spiced rum with smoky oak notes.'],
      ]),
      {
        heading: 'What will you pay for delivery?',
        paragraphs: [
          `The minimum order is ${MIN} AUD. Delivery is ${FEE} AUD below ${FREE} AUD and free above. ${SAVE}.`,
          'Two mixing rums and a bottle with more character is a useful home bar order.',
        ],
      },
      {
        heading: "Which fresh ingredients matter most in rum cocktails?",
        paragraphs: [
          "Lime juice squeezed on the day makes the biggest difference. Bottled juice tastes flat or bitter and no rum can hide it. Make a sugar syrup by dissolving equal parts sugar and hot water, then keep it in the fridge and use it within a few weeks.",
          "Ice matters too. Use plenty of fresh, hard ice for shaking, and crushed ice for a mojito. Mint should be bright and unbruised; slap the leaves gently between your palms before adding them to release the aroma.",
          "Taste before serving. Limes vary in sharpness, so a few extra drops of syrup or juice can bring a drink into balance without changing the recipe.",
        ],
      },
    ],
    faqs: [
      { question: 'What is the best white rum for a mojito?', answer: `${priced('bacardi-carta-blanca-white-rum')} is a classic. See the [Bacardi page](/brands/bacardi/).` },
      { question: 'What is the best white rum for a daiquiri?', answer: `A characterful one such as ${priced('probitas-white-rum')}.` },
      { question: 'Which white rum is cheapest?', answer: `Here it is ${priced('bacardi-blanca-200-white-rum')} among these. Browse [white rum](${RUM}).` },
      { question: 'Can you drink white rum neat?', answer: `Yes, especially agricole and pot still blends from the [white rum range](${RUM}).` },
      { question: 'Is delivery free?', answer: `From ${FREE} AUD. See [shipping](/shipping/).` },
    ],
    outbound: [wiki('Rum', 'Rum'), wiki('Rhum_agricole', 'Rhum agricole'), HEALTH],
  }),
];
