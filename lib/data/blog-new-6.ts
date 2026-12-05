import { newGuide } from '@/lib/data/blog-new-helpers';
import { picks, priced, price, DELIVERY, SAVE, MIN, FREE, FEE, HEALTH, wiki } from '@/lib/data/blog-buyer-helpers';

// Buyer guides, 5 December 2026, batch 2. Primaries are unused Transactional keywords (KD <= 28) from the keyword bank.
const D = { date: 'December 5, 2026', updated: '2026-12-05' };
const SCOTCH = '/shop/whisky/collection/scotch-whisky/';
const BOURBON = '/shop/whisky/collection/bourbon/';
const BLANCO = '/shop/spirit/collection/white-tequila/';
const GOLD = '/shop/spirit/collection/gold-tequila/';
const COFFEE = '/shop/spirit/collection/coffee-liqueur/';
const BAILEYS = '/shop/spirit/collection/baileys-irish-cream/';

export const NEW_GUIDES_6 = [
  newGuide({
    ...D,
    slug: 'tequila-on-sale-australia',
    title: 'Tequila on Sale in Australia: Prices, Styles and Smart Buys',
    seoTitle: 'Tequila on Sale Australia: Prices and Smart Buys',
    excerpt: 'Comparing tequila on sale? See current blanco and reposado prices, learn what 100% agave means and pick the right bottle for margaritas or sipping.',
    category: 'Buying Guide',
    image: '/images/blog/tequila-on-sale-australia.webp',
    primaryKeyword: 'tequila on sale',
    relatedSubcategory: 'white-tequila',
    lead: 'A search for tequila on sale mixes very different drinks together: budget gold mixers, 100% agave blancos and aged bottles meant for sipping. They are priced differently for good reasons. This guide sets out what each style is, shows current prices from our catalogue and helps you decide which bottle is a real bargain for the way you drink.',
    takeaways: [
      `Mixing tequila starts around ${price('jose-cuervo-gold-gold-tequila')} for 700ml.`,
      `Well known 100% agave blancos sit around ${price('espolon-blanco')} to ${price('don-julio-blanco-don-julio')}.`,
      'Blanco is unaged or briefly rested; reposado and añejo spend time in oak.',
      `${DELIVERY}.`,
    ],
    sections: [
      {
        heading: 'What should a tequila on sale label tell you?',
        paragraphs: [
          'Read the agave statement first. A bottle marked 100% agave is made entirely from blue Weber agave sugars. A tequila without that statement may be a mixto, which must still get most of its fermentable sugar from agave but can include other sugars. Mixtos are usually cheaper and are mostly used in mixed drinks.',
          'Then check the age class, the size and the alcohol percentage. Tequila can only be called tequila if it is made in the designated area of Mexico, which includes the whole state of Jalisco and parts of a few others.',
        ],
      },
      picks('Which tequilas are good value for margaritas?', `A margarita needs a tequila with enough agave character to stand up to lime and orange liqueur. Most of these are in our [blanco tequila collection](${BLANCO}) or [gold tequila collection](${GOLD}).`, [
        ['jose-cuervo-gold-gold-tequila', 'A familiar gold tequila and the lowest priced full bottle in this list, suited to party jugs.'],
        ['rio-grande-chilli-tequila', 'A chilli flavoured option for spicy margaritas without muddling fresh chilli.'],
        ['espolon-blanco', 'A 100% agave blanco with a bright, peppery style, a favourite value choice for cocktails.'],
        ['casamigos-tequila-blanco-tequila', 'A softer, sweeter leaning blanco that is easy to like.'],
      ]),
      picks('Which aged tequilas are worth buying for sipping?', 'Time in oak adds vanilla, caramel and spice. These are best neat or over one large ice cube.', [
        ['espolon-reposado', 'An approachable reposado that still works in a Paloma.'],
        ['casamigos-tequila-reposado', 'Smooth and vanilla forward.'],
        ['don-julio-reposado-don-julio', 'A widely respected reposado with a gentle oak finish.'],
        ['don-julio-anejo-don-julio', 'An añejo for drinkers who normally choose aged rum or whisky.'],
      ]),
      {
        heading: 'What is the difference between blanco, reposado and añejo?',
        paragraphs: [
          'Blanco, also called plata or silver, is bottled unaged or after a very short rest. It shows the most raw agave flavour. Reposado is rested in oak for at least two months and less than a year. Añejo is aged for at least one year, and extra añejo for three years or more.',
          'Gold or joven tequila is often a blanco with colour added, or a blend of blanco and aged tequila. Colour alone does not show age, which is why the words on the label matter more than the shade in the bottle.',
        ],
      },
      {
        heading: 'Is a premium blanco worth the higher price?',
        paragraphs: [
          `${priced('tequila-fortaleza-blanco')} is made in small volumes using traditional methods and is bought for sipping and for simple serves where the agave can be tasted. ${priced('padre-azul-tequila-blanco')} is also presented as a gift worthy bottle.`,
          'If you mostly make frozen margaritas with plenty of sweet mix, you are unlikely to taste the difference. Spend more when the drink is simple enough to let the tequila show.',
        ],
      },
      {
        heading: 'How do you make a margarita without overspending?',
        paragraphs: [
          'Shake 45ml tequila, 20ml orange liqueur and 25ml fresh lime juice hard with ice, then strain into a glass with a salted rim. Adjust with a little sugar syrup if your limes are sharp. A good orange liqueur matters nearly as much as the tequila.',
          `${priced('cointreau-orange-liqueur')} is the classic partner. Our [tequila for margaritas guide](/blog/best-tequila-for-margaritas/) compares bottles in more detail.`,
        ],
      },
      {
        heading: 'How can you save on a tequila order?',
        paragraphs: [
          `${SAVE}. Combine tequila with the orange liqueur you will need anyway, and you are more likely to pass the ${FREE} AUD free delivery level; below it the fee is ${FEE} AUD.`,
          'For a party, a 700ml bottle makes about 15 margaritas at 45ml each. Count guests before you buy, and keep the limes fresh, because bottled juice changes the drink more than a cheaper tequila does.',
        ],
      },
      {
        heading: 'What should you watch for in a cheap listing?',
        paragraphs: [
          'Check whether the price is for a 50ml miniature, a 700ml bottle or a litre. Confirm the exact expression, since blanco, reposado and special editions from one brand often look alike. Be wary of any listing that does not name the producer.',
          'Once opened, store tequila upright, away from sunlight, and finish it within several months for the brightest flavour.',
        ],
      },
    ],
    faqs: [
      { question: 'Where is tequila on sale online in Australia?', answer: `Compare current prices in our [blanco](${BLANCO}) and [gold tequila](${GOLD}) collections.` },
      { question: 'What is a good cheap tequila for parties?', answer: `${priced('jose-cuervo-gold-gold-tequila')} is a common, affordable choice for jugs of margaritas.` },
      { question: 'How much is Casamigos Blanco?', answer: `It is listed as ${priced('casamigos-tequila-blanco-tequila')}. See the [Casamigos page](/brands/casamigos/) for the range.` },
      { question: 'Is 100% agave tequila better?', answer: `Most drinkers find it cleaner and fuller in flavour. Look for the statement on bottles in the [blanco collection](${BLANCO}).` },
      { question: 'How much is delivery?', answer: `${DELIVERY}. Details are on the [shipping page](/shipping/).` },
    ],
    outbound: [wiki('Tequila', 'Tequila'), { text: 'Consejo Regulador del Tequila', url: 'https://www.crt.org.mx/' }, HEALTH],
  }),

  newGuide({
    ...D,
    slug: 'bourbon-on-sale-australia',
    title: 'Bourbon on Sale in Australia: What to Buy at Every Price',
    seoTitle: 'Bourbon on Sale Australia: What to Buy',
    excerpt: 'Browsing bourbon on sale? Compare current prices on Jim Beam, Buffalo Trace, Woodford Reserve, Wild Turkey and more, and learn which label words matter.',
    category: 'Buying Guide',
    image: '/images/blog/bourbon-on-sale-australia.webp',
    primaryKeyword: 'bourbon on sale',
    relatedSubcategory: 'bourbon',
    lead: 'Finding bourbon on sale is a good excuse to move up a shelf, but only if you know what you are paying for. Words such as straight, single barrel and double oaked describe real differences in how the whiskey was made. This guide compares current catalogue prices and explains which bottles suit mixing, sipping and gifting.',
    takeaways: [
      `A 700ml everyday bourbon starts around ${price('jim-beam-white-label-kentucky-bourbon-whiskey')}.`,
      `A litre of Buffalo Trace is ${price('buffalo-trace-1l-bourbon-whiskey')}.`,
      'Bourbon is made in the United States from at least 51% corn and aged in new charred oak.',
      `${SAVE}.`,
    ],
    sections: [
      {
        heading: 'What makes a bourbon on sale price good?',
        paragraphs: [
          'Judge the price against what that exact bottle normally sells for, in the same size and strength. Higher proof bourbon gives more alcohol and usually more flavour per bottle, so a dearer bottle at a higher strength can be fair value.',
          'Limited releases follow their own rules. Their prices are set by scarcity, and a figure that looks high for bourbon may still be normal for that release. Compare like with like.',
        ],
      },
      picks('Which everyday bourbons should you buy?', `For highballs, cola and simple cocktails, start here. All are listed with other bottles in our [bourbon collection](${BOURBON}).`, [
        ['jim-beam-white-label-kentucky-bourbon-whiskey', 'The reliable entry point, sweet with vanilla and gentle oak.'],
        ['mellow-corn-bourbon-bourbon-whiskey', 'A corn heavy American whiskey with a grassy, sweet character that bartenders like for something different.'],
        ['jim-beam-white-label-40-kentucky-straight-bourbon-whiskey', 'The litre size of the White Label, for households that pour it often.'],
      ]),
      picks('Which mid range bourbons offer the most?', 'This is where flavour improves quickly for each extra dollar.', [
        ['buffalo-trace-1l-bourbon-whiskey', 'A balanced Kentucky bourbon with caramel and spice, in a generous litre bottle.'],
        ['woodford-reserve-double-oaked-kentucky-straight-bourbon-whiskey', 'Finished in a second barrel for a richer, dessert like style.'],
        ['four-roses-single-barrel-bourbon-whiskey', 'Drawn from individual barrels, with a spicy, fruity profile.'],
        ['wild-turkey-kentucky-spirit-1l-bourbon-whiskey', 'A single barrel litre for drinkers who like a bolder bourbon.'],
      ]),
      picks('Which bourbons make a special gift?', 'These are bought for the occasion as much as for the glass.', [
        ['eagle-rare-bourbon-whiskey', 'A well known aged bourbon that is often hard to find.'],
        ['woodford-reserve-rare-release-double-xo-blend-kentucky-straight-bourbon-whiskey', 'A rare release finished with cognac cask influence.'],
        ['wild-turkey-rare-breed-1l-new-bourbon-whiskey', 'A barrel proof litre for confident bourbon drinkers.'],
      ]),
      {
        heading: 'What do the label words mean?',
        paragraphs: [
          'Straight bourbon has been aged for at least two years and has no added colour or flavouring; if it is younger than four years the label must state the age. Single barrel means the bottle comes from one barrel, so batches can vary slightly. Small batch has no single legal size.',
          'Kentucky produces most bourbon, but it can legally be made anywhere in the United States. Our guide to [what makes bourbon different](/blog/what-makes-bourbon-different/) covers the rules in more depth.',
        ],
      },
      {
        heading: 'Is bourbon better value than Scotch?',
        paragraphs: [
          `At the entry level the two are close: ${priced('ballantine-s-finest-blended-scotch-whisky')} sits near the price of everyday bourbon. Bourbon usually tastes sweeter because of the corn and the new oak, while Scotch is often drier. Compare a bottle of each from our [Scotch collection](${SCOTCH}) if you are undecided.`,
          'Value is personal. The better bottle is the one you will enjoy and finish.',
        ],
      },
      {
        heading: 'Which simple bourbon drinks reward a bargain bottle?',
        paragraphs: [
          'For an Old Fashioned, stir 60ml bourbon with a teaspoon of sugar syrup and two dashes of bitters over ice, then add an orange twist. A bourbon highball needs only soda or dry ginger and a squeeze of lemon. A Whiskey Sour uses bourbon, lemon juice and sugar syrup, shaken hard.',
          'Entry level bourbon is entirely suitable for the highball. Save the single barrel bottle for the Old Fashioned or a neat pour.',
        ],
      },
      {
        heading: 'How do you keep the total order low?',
        paragraphs: [
          `The minimum order is ${MIN} AUD, delivery is ${FEE} AUD below ${FREE} AUD and free above it. Two mid range bottles and one everyday bottle often pass that level.`,
          'Do not buy more than you will drink in a reasonable time just to chase a threshold. Opened bourbon keeps well for months, but flavour slowly fades as the bottle empties.',
        ],
      },
    ],
    faqs: [
      { question: 'Where can I find bourbon on sale in Australia?', answer: `Compare current prices in our [bourbon collection](${BOURBON}) and add delivery before deciding.` },
      { question: 'How much is Jim Beam White Label?', answer: `The 700ml bottle is listed as ${priced('jim-beam-white-label-kentucky-bourbon-whiskey')}. See the [Jim Beam page](/brands/jim-beam/).` },
      { question: 'How much is a litre of Buffalo Trace?', answer: `It is ${priced('buffalo-trace-1l-bourbon-whiskey')}.` },
      { question: 'Is Woodford Reserve Double Oaked worth it?', answer: `If you like a sweeter, richer bourbon, it is a sensible step up. The [Woodford Reserve page](/brands/woodford-reserve/) shows the range.` },
      { question: 'Do you offer free delivery on bourbon?', answer: `Yes, on orders of ${FREE} AUD or more. See [shipping](/shipping/).` },
    ],
    outbound: [wiki('Bourbon_whiskey', 'Bourbon whiskey'), { text: 'US standards of identity for distilled spirits', url: 'https://www.ecfr.gov/current/title-27/chapter-I/subchapter-A/part-5' }, HEALTH],
  }),

  newGuide({
    ...D,
    slug: 'kahlua-drink-price-guide',
    title: 'Kahlua Drink Price Guide: Bottle Sizes, Strengths and Easy Serves',
    seoTitle: 'Kahlua Drink Price Guide: Sizes and Serves',
    excerpt: 'Check the Kahlua drink price for 700ml and 1 litre bottles, work out the cost of an espresso martini and see which coffee liqueur size suits your home bar.',
    category: 'Buying Guide',
    image: '/images/blog/kahlua-drink-price-guide.webp',
    primaryKeyword: 'kahlua drink price',
    relatedSubcategory: 'coffee-liqueur',
    lead: `The Kahlua drink price you care about is really two numbers: what the bottle costs and what each drink costs once you pour it. In our catalogue the 1 litre bottle is ${price('kahlua-coffee-liqueur-1l')} and the 700ml is ${price('kahlua-liqueur')}, so the larger size is currently the better buy. Here is how the bottles compare and how many drinks you can expect from each.`,
    takeaways: [
      `Kahlúa 1 litre: ${price('kahlua-coffee-liqueur-1l')}. Kahlúa 700ml: ${price('kahlua-liqueur')}.`,
      'A 1 litre bottle gives about 33 measures of 30ml.',
      'Coffee liqueur is the base of the espresso martini, White Russian and Black Russian.',
      `The minimum order is ${MIN} AUD.`,
    ],
    sections: [
      {
        heading: 'What is the Kahlua drink price by bottle?',
        paragraphs: [
          `Our current listings are ${priced('kahlua-coffee-liqueur-1l')}, ${priced('kahlua-liqueur')} and ${priced('kahlua-16abv-coffee-liqueur')}. The 16% version is a lower strength edition, so check which one you are adding to your cart.`,
          `The litre costs less than the 700ml at the moment. That is unusual enough to check before you buy. All three sit in the [coffee liqueur collection](${COFFEE}) and on the [Kahlúa brand page](/brands/kahlua/).`,
        ],
      },
      {
        heading: 'What does each Kahlúa drink cost?',
        paragraphs: [
          'Divide the bottle price by the number of measures. A 700ml bottle holds about 23 measures of 30ml, and a litre about 33. At current prices the liqueur in a single 30ml measure from the litre bottle costs under two dollars.',
          'The full cost of a drink also includes the vodka, coffee, milk and ice. In an espresso martini the vodka is usually the biggest share, so choosing a sensibly priced vodka matters more than saving a few cents on the liqueur.',
        ],
      },
      picks('Which bottles do you need for an espresso martini?', 'You need vodka, coffee liqueur and freshly brewed espresso.', [
        ['kahlua-coffee-liqueur-1l', 'The coffee liqueur and the sweetness in the drink.'],
        ['absolut-swedish-vodka', 'A clean, mid priced vodka that lets the coffee lead.'],
        ['russian-standard-vodka', 'An alternative vodka at a similar level.'],
      ]),
      {
        heading: 'How do you make the classic Kahlúa drinks?',
        paragraphs: [
          'Espresso martini: shake 45ml vodka, 30ml Kahlúa and 30ml fresh espresso very hard with ice, then double strain. Add a small dash of sugar syrup only if you like it sweeter.',
          'White Russian: build 45ml vodka and 30ml Kahlúa over ice and float cream or milk on top. Black Russian: the same without the cream. For a simple long drink, pour Kahlúa over ice and top with cold milk.',
        ],
      },
      picks('What else pairs well with coffee liqueur?', 'A second bottle widens what you can make and helps reach the order minimum.', [
        ['baileys-700-baileys-irish-cream', 'Irish cream and coffee liqueur are a classic pair over ice.'],
        ['jose-cuervo-gold-gold-tequila', 'Tequila and coffee liqueur make a simple after dinner shot or short drink.'],
        ['bacardi-carta-blanca-white-rum', 'White rum gives a lighter take on the White Russian.'],
      ]),
      {
        heading: 'How strong is Kahlúa and how long does it keep?',
        paragraphs: [
          'Kahlúa is a liqueur made with rum, sugar and Arabica coffee, produced in Mexico. The standard strength sold in Australia is much lower than a spirit such as vodka, and the 16% edition is lower again. Check the label for the exact figure and the number of standard drinks.',
          'It keeps well because of its sugar and alcohol content. Close the cap firmly, wipe the neck so sugar does not crust, and store it upright away from heat. Flavour is best within a year or so of opening.',
        ],
      },
      {
        heading: 'How do you order Kahlúa for a party?',
        paragraphs: [
          'For espresso martinis, one litre of Kahlúa and about one and a half litres of vodka make roughly 33 drinks. Brew the espresso close to serving time, because fresh coffee gives the foam.',
          `${DELIVERY}. ${SAVE}.`,
        ],
      },
      {
        heading: 'Is there a cheaper alternative to Kahlúa?',
        paragraphs: [
          `Other coffee liqueurs vary in sweetness and coffee strength, and a different recipe will change your drink. Compare the options in the [coffee liqueur collection](${COFFEE}), and see our [cream and coffee liqueur cocktail guide](/blog/best-cream-coffee-liqueurs-for-cocktails/).`,
          `If you prefer something creamy, the [Baileys collection](${BAILEYS}) is the closest neighbour.`,
        ],
      },
    ],
    faqs: [
      { question: 'What is the Kahlua drink price for 1 litre?', answer: `It is listed as ${priced('kahlua-coffee-liqueur-1l')} on the [Kahlúa page](/brands/kahlua/).` },
      { question: 'How much is Kahlúa 700ml?', answer: `The 700ml bottle is ${priced('kahlua-liqueur')}.` },
      { question: 'How many espresso martinis does a bottle make?', answer: `About 23 from 700ml and 33 from a litre at 30ml each. Browse the [coffee liqueurs](${COFFEE}).` },
      { question: 'Can I drink Kahlúa on its own?', answer: `Yes, over ice, or with milk. Irish cream from the [Baileys range](${BAILEYS}) is a good companion.` },
      { question: 'Does Kahlúa need refrigeration?', answer: `It does not need a fridge, but keep it capped and away from heat. Delivery information is on the [shipping page](/shipping/).` },
    ],
    outbound: [wiki('Kahl%C3%BAa', 'Kahlúa'), wiki('Espresso_martini', 'Espresso martini'), HEALTH],
  }),

  newGuide({
    ...D,
    slug: 'chivas-whisky-price-guide',
    title: 'Chivas Whisky Price Guide: 12, 18 and Pauillac Cask Compared',
    seoTitle: 'Chivas Whisky Price Guide: 12 and 18 Year Old',
    excerpt: 'Compare the Chivas whisky price for the 12 Year Old 1 litre, the 18 Year Old Gold Signature and the 18 Pauillac cask, with rival Scotch blends alongside.',
    category: 'Buying Guide',
    image: '/images/blog/chivas-whisky-price-guide.webp',
    primaryKeyword: 'chivas whisky price',
    relatedSubcategory: 'scotch-whisky',
    lead: `The Chivas whisky price rises with age and cask finish. We list the 12 Year Old in a 1 litre bottle at ${price('chivas-regal-12-year-old-signature-blend-blended-scotch-whisky')}, the 18 Year Old Gold Signature at ${price('chivas-regal-18-year-old-gold-signature-scotch-whisky')} and the 18 Year Old Pauillac Cask Finish in a litre at ${price('chivas-regal-18-year-old-pauillac-cask-finish-blended-scotch-whisky')}. This guide explains the differences and how they compare with other blends.`,
    takeaways: [
      'Chivas Regal is a blended Scotch, combining malt and grain whiskies.',
      'The age on the label is the age of the youngest whisky in the blend.',
      `The 12 Year Old comes to us as a full litre at ${price('chivas-regal-12-year-old-signature-blend-blended-scotch-whisky')}.`,
      `${DELIVERY}.`,
    ],
    sections: [
      {
        heading: 'What is the Chivas whisky price for each expression?',
        paragraphs: [
          `${priced('chivas-regal-12-year-old-signature-blend-blended-scotch-whisky')} is the starting point. ${priced('chivas-regal-18-year-old-gold-signature-scotch-whisky')} is the step up for neat drinking. ${priced('chivas-regal-18-year-old-pauillac-cask-finish-blended-scotch-whisky')} adds a finish in red wine casks from Bordeaux.`,
          'Watch the sizes: the Gold Signature listed here is 750ml, while the other two are 1 litre. Compare price per litre before deciding which is dearer. The [Chivas Regal page](/brands/chivas-regal/) shows the range together.',
        ],
      },
      {
        heading: 'What do you taste in Chivas 12 and 18?',
        paragraphs: [
          'The 12 Year Old is known for a honeyed, fruity and smooth style, with apple, vanilla and a little nuttiness. It is designed to be easy, whether neat, over ice or in a long drink.',
          'The 18 Year Old has spent longer in oak and tends to show dried fruit, chocolate and a gentle smokiness with a longer finish. The Pauillac cask version layers wine cask fruit and spice over that base.',
        ],
      },
      picks('Which other blends should you compare?', `If price matters more than the label, these sit alongside Chivas in our [Scotch whisky collection](${SCOTCH}).`, [
        ['ballantine-s-finest-blended-scotch-whisky', 'A lighter, lower priced blend for mixing.'],
        ['dimple-12-year-old-fine-blended-scotch-whisky', 'Another 12 year old blend, at a gentle price for the age.'],
        ['ballantines-17-year-old-blended-scotch-whisky', 'An older blend that competes closely with the 18 year old bracket.'],
        ['monkey-shoulder-batch-27-blended-malt-scotch-whisky', 'A blended malt without grain whisky, richer and good in cocktails.'],
      ]),
      picks('Should you choose a single malt instead?', 'A single malt comes from one distillery and shows a more particular character.', [
        ['the-glenlivet-founder-s-reserve', 'A gentle Speyside malt near the price of a premium blend.'],
        ['the-glenlivet-12-year-old', 'Fruity and floral, a natural comparison for Chivas 12 drinkers.'],
      ]),
      {
        heading: 'Is Chivas 18 worth the higher price?',
        paragraphs: [
          'It is worth it if you drink whisky neat and enjoy depth and a long finish. If you mostly mix with soda or cola, the 12 Year Old gives better value, because mixers cover much of what the extra years add.',
          'For a gift, the 18 Year Old signals effort without moving into collector prices. An age statement tells you how long the youngest component rested in oak; it does not guarantee that you will prefer the older bottle.',
        ],
      },
      {
        heading: 'Why can blends cost less than malts of the same age?',
        paragraphs: [
          'Blends combine malt whisky with grain whisky, which is made in continuous stills at larger scale. That lowers the average cost and lets a blender keep a consistent flavour year after year. It does not mean the result is simple; blending is a skilled craft.',
          'Scotch must be distilled and matured in Scotland for at least three years in oak, whatever the style. Our [single malt versus blended guide](/blog/single-malt-vs-blended-scotch/) goes further.',
        ],
      },
      {
        heading: 'How should you serve Chivas?',
        paragraphs: [
          'Try the 12 Year Old with soda and a thin slice of apple, or over one large cube. Pour the 18 Year Old neat, wait a few minutes, then add a few drops of water if you want to open it up.',
          'A 30ml pour at 40% is about one standard drink, so measure when you are hosting.',
        ],
      },
      {
        heading: 'How do you order and what does delivery cost?',
        paragraphs: [
          `A single bottle of the 18 Year Old passes the ${MIN} AUD minimum order on its own, while the 12 Year Old needs a small addition. Orders of ${FREE} AUD or more ship free; below that the fee is ${FEE} AUD.`,
          `${SAVE}. An adult must sign for the parcel.`,
        ],
      },
    ],
    faqs: [
      { question: 'What is the Chivas whisky price for the 12 Year Old?', answer: `The 1 litre bottle is ${priced('chivas-regal-12-year-old-signature-blend-blended-scotch-whisky')}.` },
      { question: 'How much is Chivas 18?', answer: `The Gold Signature is listed as ${priced('chivas-regal-18-year-old-gold-signature-scotch-whisky')}.` },
      { question: 'Is Chivas Regal a single malt?', answer: `No, it is a blend. For single malts, browse the [Scotch collection](${SCOTCH}).` },
      { question: 'What is the Pauillac cask finish?', answer: `It is Chivas 18 finished in Bordeaux wine casks, listed on the [Chivas Regal page](/brands/chivas-regal/).` },
      { question: 'Can I get Chivas delivered free?', answer: `Yes, when the order reaches ${FREE} AUD. See [shipping](/shipping/).` },
    ],
    outbound: [wiki('Chivas_Regal', 'Chivas Regal'), { text: 'Scotch Whisky Association', url: 'https://www.scotch-whisky.org.uk/' }, HEALTH],
  }),

  newGuide({
    ...D,
    slug: 'laphroaig-whisky-price-guide',
    title: 'Laphroaig Whisky Price Guide: Islay Peat from Oak Select to PX',
    seoTitle: 'Laphroaig Whisky Price Guide Australia',
    excerpt: 'Compare the Laphroaig whisky price for Oak Select, 10 Year Old Sherry Oak, Lore and PX Cask, and learn which peated Islay malt suits your palate.',
    category: 'Buying Guide',
    image: '/images/blog/laphroaig-whisky-price-guide.webp',
    primaryKeyword: 'laphroaig whisky price',
    relatedSubcategory: 'scotch-whisky',
    lead: `The Laphroaig whisky price starts at ${price('laphroaig-oak-select-scotch-whisky')} for Oak Select in our catalogue and climbs through sherry cask, Lore and PX bottlings to long aged rarities. Laphroaig is one of the most distinctive single malts made, so choosing well matters as much as price. Here is what each bottle offers.`,
    takeaways: [
      `Oak Select is ${price('laphroaig-oak-select-scotch-whisky')} and 10 Sherry Oak is ${price('laphroaig-10-sherry-oak-scotch-whisky')}.`,
      'Expect strong peat smoke, with medicinal and coastal notes.',
      'Sherry and PX casks add sweetness that balances the smoke.',
      `${DELIVERY}.`,
    ],
    sections: [
      {
        heading: 'What is the Laphroaig whisky price for the main bottles?',
        paragraphs: [
          `The core choices are ${priced('laphroaig-oak-select-scotch-whisky')}, ${priced('laphroaig-10-sherry-oak-scotch-whisky')}, ${priced('laphroaig-10-glass-pack-scotch-whisky')}, ${priced('laphroaig-lore-scotch-whisky')} and ${priced('laphroaig-px-cask-1l-scotch-whisky')}.`,
          `At the far end is ${priced('laphroaig-30-year-old-ian-hunter-story-book-2')}, a collector bottle. The full list is on the [Laphroaig brand page](/brands/laphroaig/).`,
        ],
      },
      {
        heading: 'Which Laphroaig should you try first?',
        paragraphs: [
          'Oak Select is the gentlest introduction, with the house smoke softened by a mix of casks. The 10 Year Old Sherry Oak adds dried fruit and sweetness, which many newcomers to peat find easier. The glass pack is a convenient present because the glasses are included.',
          'If you already enjoy heavily peated whisky, move to Lore for a layered, richer style, or the PX Cask litre for a dark, sweet finish against the smoke.',
        ],
      },
      {
        heading: 'Why does Laphroaig taste so smoky?',
        paragraphs: [
          'The distillery is on the south coast of Islay, an island off the west of Scotland. Some of its barley is still malted on site and dried over peat fires, which carries smoke compounds into the spirit. Islay peat contains coastal vegetation, often linked with the briny, medicinal side of the flavour.',
          'Smoke levels differ widely between distilleries, so one peated whisky is not a guide to all of them. If you plan to keep a bottle for a while, read [how to store rare whisky](/blog/how-to-store-and-cellar-rare-whisky/).',
        ],
      },
      picks('Which alternatives suit a lighter palate?', `If Laphroaig sounds too intense, these Speyside and blended options from our [Scotch collection](${SCOTCH}) are far gentler.`, [
        ['the-glenlivet-12-year-old', 'Fruity and floral, with no heavy smoke.'],
        ['monkey-shoulder-batch-27-blended-malt-scotch-whisky', 'A smooth, malty blend for sipping or mixing.'],
        ['tomintoul-16-year-old-speyside-glenlivet-single-malt-scotch-whisky', 'A soft, aged Speyside malt at a fair price for its years.'],
      ]),
      {
        heading: 'Is an older Laphroaig better value?',
        paragraphs: [
          'Older is rarer and dearer, but it is not automatically what you will like best. Long ageing softens the smoke and adds oak and fruit. Drinkers who love Laphroaig for its punch sometimes prefer the younger bottles.',
          'Collector bottlings are bought for scarcity as well as flavour. Check the packaging condition and ask for photos before buying any high value bottle.',
        ],
      },
      {
        heading: 'How should you drink a peated malt?',
        paragraphs: [
          'Start neat in a tulip shaped glass and smell before sipping. Add a few drops of water to open up sweeter notes. A splash in a highball with soda makes a smoky long drink, and dark chocolate or blue cheese are good partners.',
          'Smoke lingers on the palate, so taste lighter whiskies first if you are comparing several.',
        ],
      },
      {
        heading: 'How does Laphroaig make a gift?',
        paragraphs: [
          'It is an excellent gift for someone who already enjoys smoky flavours and a risky one for someone who does not. If you are unsure, choose a gentler malt and add a note that explains your choice.',
          'For a smoke lover, the PX Cask or Lore feels more special than a second bottle of the one they already own.',
        ],
      },
      {
        heading: 'What does ordering involve?',
        paragraphs: [
          `Most single bottles above sit near or above the ${MIN} AUD minimum order. Orders of ${FREE} AUD or more ship free, otherwise delivery is ${FEE} AUD. ${SAVE}.`,
          'Parcels are insured and require an adult signature.',
        ],
      },
    ],
    faqs: [
      { question: 'What is the Laphroaig whisky price in Australia?', answer: `In our shop it starts at ${priced('laphroaig-oak-select-scotch-whisky')}. See the [Laphroaig page](/brands/laphroaig/).` },
      { question: 'How much is Laphroaig Lore?', answer: `It is listed as ${priced('laphroaig-lore-scotch-whisky')}.` },
      { question: 'Is Laphroaig very peated?', answer: `Yes, it is among the smokier single malts. Gentler options are in the [Scotch collection](${SCOTCH}).` },
      { question: 'What is the PX Cask?', answer: `A litre bottling finished in Pedro Ximénez sherry casks: ${priced('laphroaig-px-cask-1l-scotch-whisky')}.` },
      { question: 'Is delivery insured?', answer: `Yes, and an adult signs for it. Details are on the [shipping page](/shipping/).` },
    ],
    outbound: [wiki('Laphroaig_distillery', 'Laphroaig distillery'), wiki('Islay_whisky', 'Islay whisky'), HEALTH],
  }),
];
