import { newGuide } from '@/lib/data/blog-new-helpers';
import { picks, priced, price, DELIVERY, SAVE, MIN, FREE, FEE, HEALTH, wiki } from '@/lib/data/blog-buyer-helpers';

// Buyer guides, 5 December 2026, batch 3. Primaries are unused Transactional or Commercial keywords (KD <= 28) from the keyword bank.
const D = { date: 'December 5, 2026', updated: '2026-12-05' };
const ORANGE = '/shop/spirit/collection/orange-liqueur/';
const SCOTCH = '/shop/whisky/collection/scotch-whisky/';
const BOURBON = '/shop/whisky/collection/bourbon/';
const IRISH = '/shop/whisky/collection/irish-whiskey/';
const JAPAN = '/shop/whisky/collection/japanese-whisky/';
const TEQUILA = '/shop/spirit/collection/white-tequila/';

export const NEW_GUIDES_7 = [
  newGuide({
    ...D,
    slug: 'cointreau-liqueur-price-guide',
    title: 'Cointreau Liqueur Price Guide: Sizes, Strength and Best Uses',
    seoTitle: 'Cointreau Liqueur Price Guide Australia',
    excerpt: 'Check the Cointreau liqueur price for 50ml, 700ml and 1 litre bottles, work out the cost per cocktail and choose the right size for margaritas at home.',
    category: 'Buying Guide',
    image: '/images/blog/cointreau-liqueur-price-guide.webp',
    primaryKeyword: 'cointreau liqueur price',
    relatedSubcategory: 'orange-liqueur',
    lead: `The Cointreau liqueur price in our catalogue runs from ${price('cointreau-50ml-orange-liqueur')} for a 50ml miniature to ${price('cointreau-triple-sec-liqueur-1l')} for the 1 litre bottle, with the 700ml at ${price('cointreau-orange-liqueur')}. Because it turns up in so many classic drinks, picking the right size is worth a minute. This guide compares them and shows what each cocktail costs in liqueur.`,
    takeaways: [
      `700ml: ${price('cointreau-orange-liqueur')}. 1 litre: ${price('cointreau-triple-sec-liqueur-1l')}.`,
      'Cointreau is a clear French orange liqueur at 40% alcohol.',
      'A 700ml bottle gives about 35 measures of 20ml.',
      `${DELIVERY}.`,
    ],
    sections: [
      {
        heading: 'What is the Cointreau liqueur price by size?',
        paragraphs: [
          `Current listings are ${priced('cointreau-50ml-orange-liqueur')}, ${priced('cointreau-pourer-orange-liqueur')}, ${priced('cointreau-orange-liqueur')} and ${priced('cointreau-triple-sec-liqueur-1l')}. The pourer edition is listed below the standard 700ml, so compare those two before you add one.`,
          `The miniature is useful for a single cocktail or a stocking filler, but costs far more per millilitre. You can see every option on the [Cointreau brand page](/brands/cointreau/) and in the [orange liqueur collection](${ORANGE}).`,
        ],
      },
      {
        heading: 'Which size is the best value?',
        paragraphs: [
          'Divide each price by its size in litres. At current prices the litre bottle is a little cheaper per millilitre than the standard 700ml, although the gap is modest. Check the figures on the day, since prices change.',
          'If you make margaritas only a few times a year, the 700ml is plenty. A busy home bar or a party host will get through a litre.',
        ],
      },
      {
        heading: 'What does Cointreau cost per cocktail?',
        paragraphs: [
          'A margarita typically uses 20ml. From a 700ml bottle that is about 35 drinks, so the liqueur costs roughly two dollars a serve at current prices. A Cosmopolitan and a Sidecar use similar measures.',
          'That makes the base spirit and fresh citrus the main cost of the drink. Our [Cointreau cocktail guide](/blog/cointreau-cocktails/) has the full recipes.',
        ],
      },
      picks('Which base spirits go with Cointreau?', 'Add one base spirit to turn a bottle of liqueur into a cocktail kit.', [
        ['espolon-blanco', `A 100% agave blanco for margaritas; more are in the [blanco tequila collection](${TEQUILA}).`],
        ['absolut-swedish-vodka', 'Vodka for a Cosmopolitan.'],
        ['hennessy-vs-cognac', 'Cognac for a classic Sidecar.'],
        ['beefeater-london-dry-gin', 'Gin for a White Lady.'],
      ]),
      {
        heading: 'Is triple sec the same as Cointreau?',
        paragraphs: [
          'Cointreau belongs to the triple sec family of orange liqueurs. Generic triple secs vary widely in strength and sweetness and are usually cheaper. Cointreau is known for its higher strength and clear, bitter and sweet orange peel flavour.',
          'If a recipe uses a lot of orange liqueur, the quality shows. In a large punch with juice, a cheaper triple sec may be enough.',
        ],
      },
      {
        heading: 'How should you store the bottle?',
        paragraphs: [
          'Its strength and sugar mean it keeps well. Close the cap, wipe the neck and keep it upright out of the sun. There is no need to refrigerate it, though chilled Cointreau over ice with a slice of orange is a pleasant drink.',
          'Use it within a year or two of opening for the brightest aroma.',
        ],
      },
      {
        heading: 'Does Cointreau suit gifting?',
        paragraphs: [
          `Yes, particularly paired with a tequila and a few limes as a margarita present. That pairing also passes the ${MIN} AUD minimum order comfortably.`,
          `For free delivery, aim for ${FREE} AUD; otherwise the flat fee is ${FEE} AUD. ${SAVE}.`,
        ],
      },
      {
        heading: 'What should you check on a Cointreau listing?',
        paragraphs: [
          'Look at the millilitres first, then whether the bottle comes with extras such as a pourer or a gift box. Compare prices for the same version only.',
          'Make sure the seller states delivery terms and checks age, and that an adult will be home to sign.',
        ],
      },
      {
        heading: "Which simple drinks make the most of a bottle?",
        paragraphs: [
          "You do not need a cocktail shaker to enjoy it. Pour 30ml of Cointreau over a tall glass of ice, add a good squeeze of fresh lime and top with soda for a light, citrus long drink. Tonic water works too and gives a more bitter edge. In winter, a small measure stirred into hot chocolate adds a clear orange note.",
          "In the kitchen, a spoonful lifts crepe sauce, fruit salad, chocolate mousse and cake syrup. Because the flavour is concentrated, add a little at a time and taste. If you buy mainly for cooking, the smaller sizes make more sense than a litre.",
          "When planning a drinks order, write down the recipes first. A margarita night needs the liqueur, a tequila, limes, salt and ice, and knowing the quantities stops you paying delivery twice for something you forgot.",
        ],
      },
    ],
    faqs: [
      { question: 'What is the Cointreau liqueur price for 700ml?', answer: `It is listed as ${priced('cointreau-orange-liqueur')} on the [Cointreau page](/brands/cointreau/).` },
      { question: 'How much is Cointreau 1 litre?', answer: `The litre bottle is ${priced('cointreau-triple-sec-liqueur-1l')}.` },
      { question: 'Is there a small Cointreau bottle?', answer: `Yes: ${priced('cointreau-50ml-orange-liqueur')}, in the [orange liqueur range](${ORANGE}).` },
      { question: 'What strength is Cointreau?', answer: `40% alcohol by volume. Confirm on the label of any bottle from the [orange liqueur collection](${ORANGE}).` },
      { question: 'How much is delivery?', answer: `A flat ${FEE} AUD under ${FREE} AUD, free above it. See [shipping](/shipping/).` },
    ],
    outbound: [wiki('Cointreau', 'Cointreau'), wiki('Triple_sec', 'Triple sec'), HEALTH],
  }),

  newGuide({
    ...D,
    slug: 'cheap-scotch-whisky-australia',
    title: 'Cheap Scotch Whisky That Is Still Worth Drinking',
    seoTitle: 'Cheap Scotch Whisky Worth Drinking in Australia',
    excerpt: 'Find cheap Scotch whisky that still tastes good, with current prices on blends, blended malts and entry single malts, plus simple serves that flatter them.',
    category: 'Buying Guide',
    image: '/images/blog/cheap-scotch-whisky-australia.webp',
    primaryKeyword: 'cheap scotch whisky',
    relatedSubcategory: 'scotch-whisky',
    lead: 'Buying cheap Scotch whisky does not have to mean drinking something harsh. Blenders have decades of practice at making affordable bottles that are smooth and consistent. The trick is knowing which style to pick and how to serve it. This guide ranks our affordable options by price and says what each one does well.',
    takeaways: [
      `Blends start around ${price('ballantine-s-finest-blended-scotch-whisky')} for 700ml.`,
      `A 12 year old blend is available at ${price('dimple-12-year-old-fine-blended-scotch-whisky')}.`,
      `Entry single malts begin near ${price('the-glenlivet-founder-s-reserve')}.`,
      'Mixers and water help young whisky show its best side.',
    ],
    sections: [
      picks('Which cheap Scotch whisky blends should you try?', `Blends are the best place to save. All are in our [Scotch whisky collection](${SCOTCH}).`, [
        ['ballantine-s-finest-blended-scotch-whisky', 'Soft and lightly sweet, an easy mixer.'],
        ['dimple-12-year-old-fine-blended-scotch-whisky', 'Rounded with a full 12 years behind it, good neat or over ice.'],
        ['chivas-regal-12-year-old-signature-blend-blended-scotch-whisky', 'A litre bottle with a honeyed, smooth style.'],
      ]),
      picks('What if you want malt character on a budget?', 'A little more money buys more depth.', [
        ['monkey-shoulder-batch-27-blended-malt-scotch-whisky', 'A blend of single malts only, rich and versatile.'],
        ['the-glenlivet-founder-s-reserve', 'A light, fruity single malt without an age statement.'],
        ['the-glenlivet-12-year-old', 'A step up in age and roundness.'],
      ]),
      {
        heading: 'Why is some Scotch so much cheaper?',
        paragraphs: [
          'Price reflects age, the share of malt whisky, brand demand and packaging. Blends use grain whisky made efficiently in continuous stills, and younger whisky ties up less money in the warehouse. Excise is charged on alcohol, so every bottle carries a fixed tax base.',
          'A low price is not proof of low quality. It does mean you should expect a simpler, lighter whisky.',
        ],
      },
      {
        heading: 'How do you make cheap whisky taste better?',
        paragraphs: [
          'Use plenty of fresh ice and a good mixer. A Scotch highball with soda and a lemon twist lifts a light blend. Dry ginger ale adds spice, and a few drops of water soften a neat pour.',
          'Store the bottle out of sunlight and cap it tightly, so it tastes the same from the first glass to the last.',
        ],
      },
      {
        heading: 'Is a 200ml bottle a cheap way to try Scotch?',
        paragraphs: [
          `Small bottles lower the entry cost but raise the price per litre. ${priced('johnnie-blue-200ml-scotch-whisky')} is a way to try a premium blend without buying a full bottle, but it is not cheap by volume.`,
          'For everyday drinking, a 700ml or litre bottle is the better buy.',
        ],
      },
      {
        heading: 'Cheap Scotch or cheap bourbon?',
        paragraphs: [
          `${priced('jim-beam-white-label-kentucky-bourbon-whiskey')} costs less than most Scotch and tastes sweeter. Choose bourbon if you mix with cola, and Scotch if you prefer a drier, maltier drink. The [bourbon collection](${BOURBON}) has the American options.`,
          'You can also read [single malt versus blended Scotch](/blog/single-malt-vs-blended-scotch/) before deciding.',
        ],
      },
      {
        heading: 'How do you save on the order itself?',
        paragraphs: [
          `${SAVE}. With a ${MIN} AUD minimum, two budget blends qualify, and reaching ${FREE} AUD removes the ${FEE} AUD delivery fee.`,
          'Buy what you will drink. A discount on a bottle that stays unopened is not a saving.',
        ],
      },
      {
        heading: 'What are the warning signs of a bad cheap bottle?',
        paragraphs: [
          'The words Scotch whisky are protected: the spirit must be made and matured in Scotland for at least three years. A bottle labelled only as whisky, or as a whisky flavoured spirit, is a different product.',
          'Buy from a licensed seller and check that the seal is intact on delivery.',
        ],
      },
    ],
    faqs: [
      { question: 'What is a good cheap Scotch whisky?', answer: `${priced('ballantine-s-finest-blended-scotch-whisky')} and ${priced('dimple-12-year-old-fine-blended-scotch-whisky')} are strong starting points.` },
      { question: 'What is the cheapest single malt here?', answer: `Among the well known names, ${priced('the-glenlivet-founder-s-reserve')} is an entry point. See the [Glenlivet page](/brands/glenlivet/).` },
      { question: 'Can you drink cheap Scotch neat?', answer: `Yes, though many people prefer it with water, ice or soda. Compare bottles in the [Scotch collection](${SCOTCH}).` },
      { question: 'Is Monkey Shoulder a single malt?', answer: `No, it is a blended malt: ${priced('monkey-shoulder-batch-27-blended-malt-scotch-whisky')}.` },
      { question: 'Is there free delivery?', answer: `From ${FREE} AUD. See [shipping](/shipping/).` },
    ],
    outbound: [wiki('Blended_whisky', 'Blended whisky'), { text: 'Scotch Whisky Regulations 2009', url: 'https://www.legislation.gov.uk/uksi/2009/2890/contents/made' }, HEALTH],
  }),

  newGuide({
    ...D,
    slug: 'best-american-whiskey-australia',
    title: 'Best American Whiskey to Buy in Australia, by Style and Budget',
    seoTitle: 'Best American Whiskey to Buy in Australia',
    excerpt: 'Choosing the best American whiskey for you: bourbon, rye and corn whiskey compared by style, with current Australian prices and the drinks each one suits.',
    category: 'Buying Guide',
    image: '/images/blog/best-american-whiskey-australia.webp',
    primaryKeyword: 'best american whiskey',
    relatedSubcategory: 'bourbon',
    lead: 'There is no single best American whiskey, because bourbon, rye and corn whiskey aim at different flavours. The useful question is which is best for your taste, your budget and the way you drink. The picks below are our suggestions by purpose, not an awards list, and every price comes from our current catalogue.',
    takeaways: [
      `Best starting price: ${price('jim-beam-white-label-kentucky-bourbon-whiskey')} for Jim Beam White Label.`,
      `Best litre for regular drinking: Buffalo Trace at ${price('buffalo-trace-1l-bourbon-whiskey')}.`,
      'Bourbon is sweet and corn led; rye is spicier.',
      `${DELIVERY}.`,
    ],
    sections: [
      picks('Which is the best American whiskey for mixing?', `For long drinks and cocktails with several ingredients. Browse more in the [bourbon collection](${BOURBON}).`, [
        ['jim-beam-white-label-kentucky-bourbon-whiskey', 'Consistent, sweet and priced for generous pouring.'],
        ['mellow-corn-bourbon-bourbon-whiskey', 'A distinctive corn led option that stands out in a highball.'],
        ['buffalo-trace-1l-bourbon-whiskey', 'Balanced enough for neat drinking and affordable enough to mix.'],
      ]),
      picks('Which is best for sipping neat?', 'Look for single barrel, double oaked or higher strength releases.', [
        ['woodford-reserve-double-oaked-kentucky-straight-bourbon-whiskey', 'Rich and sweet from a second toasted barrel.'],
        ['four-roses-single-barrel-bourbon-whiskey', 'Fruity and spicy, with real complexity for the price.'],
        ['wild-turkey-kentucky-spirit-1l-bourbon-whiskey', 'Bold single barrel character in a litre.'],
        ['eagle-rare-bourbon-whiskey', 'Aged and elegant, often sought after.'],
      ]),
      picks('Which are the best special occasion bottles?', 'These are for gifts and milestones.', [
        ['woodford-reserve-rare-release-double-xo-blend-kentucky-straight-bourbon-whiskey', 'A limited blend with cognac cask influence.'],
        ['wild-turkey-masters-keep-triumph-rye-whiskey', 'A limited rye for people who like spice.'],
        ['old-forester-1920-bourbon-whiskey', 'A high strength expression with a deep, dark profile.'],
      ]),
      {
        heading: 'How do bourbon and rye differ?',
        paragraphs: [
          'Bourbon must use at least 51% corn in its mash, which gives sweetness. American rye must use at least 51% rye, which brings pepper, herbs and a drier finish. Both are aged in new charred oak when labelled as such.',
          'Corn whiskey uses at least 80% corn and may be aged in used barrels or very briefly, giving a lighter, grain forward style.',
        ],
      },
      {
        heading: 'What should you drink American whiskey in?',
        paragraphs: [
          'For neat pours, a tulip shaped glass concentrates aroma. An Old Fashioned belongs in a short heavy tumbler with a large piece of ice. Highballs want a tall glass filled with ice.',
          'A few drops of water can calm a high strength bottle and reveal fruit and caramel.',
        ],
      },
      {
        heading: 'Which cocktails show American whiskey well?',
        paragraphs: [
          'The Old Fashioned and the Manhattan put the whiskey at the centre, so use a bottle you enjoy neat. A Whiskey Sour or a julep can take a more modest bourbon. Rye is the traditional choice where you want the drink less sweet.',
          'Our [bourbon explainer](/blog/what-makes-bourbon-different/) covers the production rules behind these flavours.',
        ],
      },
      {
        heading: 'How does American whiskey compare with Scotch?',
        paragraphs: [
          `New charred oak and warm summers give bourbon strong vanilla and caramel early. Scotch usually matures in used casks in a cooler climate and develops more slowly. Compare with the [Scotch collection](${SCOTCH}) if you enjoy both.`,
          'Neither is better. They simply suit different moods and drinks.',
        ],
      },
      {
        heading: 'How do you order American whiskey online?',
        paragraphs: [
          `The minimum order is ${MIN} AUD. ${SAVE}. Delivery is ${FEE} AUD below ${FREE} AUD and free above.`,
          'Rare bottles can sell out, so if a limited release matters for a date, order early.',
        ],
      },
      {
        heading: "How should you build a small American whiskey shelf?",
        paragraphs: [
          "Three bottles cover most needs. Choose one everyday bourbon for highballs and cola, one richer bottle for neat pours and Old Fashioneds, and one contrasting style such as a rye or a corn whiskey. That gives guests a real choice without tying up money in bottles that sit unopened.",
          "Taste them side by side now and then. Pour a small measure of each, smell before sipping and note which flavours you enjoy: vanilla, spice, fruit or oak. Those notes are a better guide to your next purchase than any ranking, because they describe your palate.",
          "Replace the everyday bottle as it runs out and treat the third slot as the place to experiment. If a new bottle does not suit you neat, it will usually still work well in a mixed drink.",
        ],
      },
    ],
    faqs: [
      { question: 'What is the best American whiskey for beginners?', answer: `${priced('buffalo-trace-1l-bourbon-whiskey')} is balanced and forgiving. A cheaper start is [Jim Beam](/brands/jim-beam/).` },
      { question: 'What is the best American whiskey for an Old Fashioned?', answer: `${priced('woodford-reserve-double-oaked-kentucky-straight-bourbon-whiskey')} makes a rich one. See the [Woodford Reserve page](/brands/woodford-reserve/).` },
      { question: 'Is all American whiskey bourbon?', answer: `No. Rye, corn and other styles exist. Start with the [bourbon collection](${BOURBON}).` },
      { question: 'Which is cheapest?', answer: `Here it is ${priced('jim-beam-white-label-kentucky-bourbon-whiskey')} among well known 700ml bourbons.` },
      { question: 'Do you deliver Australia wide?', answer: `Yes, insured with adult signature. See [shipping](/shipping/).` },
    ],
    outbound: [wiki('American_whiskey', 'American whiskey'), { text: 'US standards of identity for distilled spirits', url: 'https://www.ecfr.gov/current/title-27/chapter-I/subchapter-A/part-5' }, HEALTH],
  }),

  newGuide({
    ...D,
    slug: 'good-irish-whiskey-guide',
    title: 'Good Irish Whiskey: What to Buy From Everyday to Long Aged',
    seoTitle: 'Good Irish Whiskey: What to Buy in Australia',
    excerpt: 'Looking for a good Irish whiskey? Compare Bushmills, Jameson and Redbreast by price and style, from smooth everyday blends to single pot still bottles.',
    category: 'Buying Guide',
    image: '/images/blog/good-irish-whiskey-guide.webp',
    primaryKeyword: 'good irish whiskey',
    relatedSubcategory: 'irish-whiskey',
    lead: 'A good Irish whiskey is usually smooth, approachable and flexible, which is why so many people start their whiskey drinking here. The category stretches from everyday blends to dense single pot still bottles with long sherry cask ageing. This guide walks up that ladder using our current prices so you can stop where it suits you.',
    takeaways: [
      `Everyday: Bushmills Original ${price('bushmills-original-blended-irish-whiskey')} and Jameson ${price('jameson-irish-whiskey')}.`,
      `Step up: Redbreast 12 at ${price('redbreast-12-year-old-single-pot-still-irish-whiskey')}.`,
      'Single pot still is a distinctly Irish style using malted and unmalted barley.',
      `The minimum order is ${MIN} AUD.`,
    ],
    sections: [
      picks('Which good Irish whiskey is best for everyday drinking?', `Start with a smooth blend. These and more are in our [Irish whiskey collection](${IRISH}).`, [
        ['bushmills-original-blended-irish-whiskey', 'Light, malty and gentle, the lowest priced here.'],
        ['jameson-irish-whiskey', 'Triple distilled and easy with ginger ale.'],
        ['jameson-caskmates-stout-edition', 'A stout barrel finish with cocoa notes.'],
      ]),
      picks('What should you buy next?', 'These add age, cask character or pot still texture.', [
        ['jameson-black-barrel', 'Fuller and sweeter from charred barrels.'],
        ['bushmills-14-year-old-malaga-cask-finish-single-malt-irish-whiskey', 'A single malt with a sweet wine cask finish.'],
        ['redbreast-12-year-old-single-pot-still-irish-whiskey', 'Creamy, spicy and sherried, a benchmark pot still.'],
      ]),
      picks('Which long aged bottles are worth knowing?', 'For serious gifts and special occasions.', [
        ['bushmills-21-year-old-madeira-finish-single-malt-irish-whiskey', 'Long aged malt with a Madeira finish.'],
        ['redbreast-18-year-old-single-pot-still-irish-whiskey', 'Deep fruit, oak and spice.'],
        ['redbreast-21-year-old-antipodes-2000-first-fill-oloroso-sherry-cask-strength-irish-whiskey', 'A cask strength sherry release for collectors.'],
      ]),
      {
        heading: 'What makes Irish whiskey different?',
        paragraphs: [
          'It must be distilled and matured on the island of Ireland for at least three years. Many Irish distilleries triple distil, which tends to give a lighter spirit, although it is not a legal requirement.',
          'Single pot still whiskey is made at one distillery from a mash containing both malted and unmalted barley, giving an oily, spicy texture. Our [Irish whiskey guide](/blog/irish-whiskey-guide-bushmills-redbreast-how-its-made/) explains production in detail.',
        ],
      },
      {
        heading: 'How should you serve it?',
        paragraphs: [
          'Everyday blends work with soda, ginger ale or in an Irish coffee. Pot still bottles reward a neat pour with a little water. Serve long aged releases simply, at room temperature.',
          'A 30ml measure of 40% whiskey is about one standard drink.',
        ],
      },
      {
        heading: 'Which is the best gift?',
        paragraphs: [
          `For most people ${priced('redbreast-12-year-old-single-pot-still-irish-whiskey')} feels special without being extravagant. For a Jameson loyalist, Black Barrel is a natural upgrade, and the [Jameson page](/brands/jameson/) shows others.`,
          'Include a note on how you would serve it. It makes a bottle feel chosen rather than grabbed.',
        ],
      },
      {
        heading: 'Irish whiskey or Scotch?',
        paragraphs: [
          `Irish whiskey is often smoother and less smoky, while Scotch ranges from light to heavily peated. If you are unsure, try one of each from our [Irish](${IRISH}) and [Scotch](${SCOTCH}) collections.`,
          'Spelling differs too: Ireland and the United States commonly write whiskey, Scotland writes whisky.',
        ],
      },
      {
        heading: 'What will delivery cost?',
        paragraphs: [
          `${DELIVERY}. ${SAVE}.`,
          'Parcels need an adult signature, so choose an address where someone will be home during the day.',
        ],
      },
      {
        heading: "How do you make an Irish coffee at home?",
        paragraphs: [
          "Warm a heatproof glass with hot water and tip it out. Add a spoonful of brown sugar and 40ml of Irish whiskey, then pour in strong hot coffee and stir until the sugar dissolves. Lightly whip some fresh cream until it thickens but still pours, and float it on top over the back of a spoon. Do not stir again: the point is hot sweet coffee drawn through cool cream.",
          "An everyday blend is the right choice here, since coffee and sugar cover the finer details of an aged bottle. Make the coffee fresh and strong, because weak coffee leaves the drink thin.",
          "For a lighter option, pour the same measure over ice with dry ginger ale and a wedge of lime. It is the easiest way to introduce someone to Irish whiskey, and it suits warm Australian evenings.",
        ],
      },
    ],
    faqs: [
      { question: 'What is a good Irish whiskey for a beginner?', answer: `${priced('bushmills-original-blended-irish-whiskey')} or [Jameson](/brands/jameson/) are both gentle.` },
      { question: 'What is a good Irish whiskey to sip?', answer: `${priced('redbreast-12-year-old-single-pot-still-irish-whiskey')} is a favourite; see the [Redbreast page](/brands/redbreast/).` },
      { question: 'Is Irish whiskey smoky?', answer: `Usually not, though a few are peated. Browse the [Irish collection](${IRISH}).` },
      { question: 'How much is Bushmills 21?', answer: `It is listed as ${priced('bushmills-21-year-old-madeira-finish-single-malt-irish-whiskey')}.` },
      { question: 'Is delivery free?', answer: `From ${FREE} AUD, otherwise ${FEE} AUD. See [shipping](/shipping/).` },
    ],
    outbound: [wiki('Irish_whiskey', 'Irish whiskey'), { text: 'Irish Whiskey Association', url: 'https://www.ibec.ie/drinksireland/irish-whiskey' }, HEALTH],
  }),

  newGuide({
    ...D,
    slug: 'top-rated-japanese-whisky-guide',
    title: 'Top Rated Japanese Whisky Styles: Nikka and Hibiki Compared',
    seoTitle: 'Top Rated Japanese Whisky: Nikka and Hibiki',
    excerpt: 'Compare top rated Japanese whisky names Nikka and Hibiki by flavour and current price, learn what Japanese whisky labels mean and choose with confidence.',
    category: 'Buying Guide',
    image: '/images/blog/top-rated-japanese-whisky-guide.webp',
    primaryKeyword: 'top rated japanese whisky',
    relatedSubcategory: 'japanese-whisky',
    lead: 'People looking for a top rated Japanese whisky usually meet the same two families on the shelf: Nikka and Suntory, whose Hibiki blend is famous for balance. Ratings differ between critics and change every year, so this guide describes how the bottles taste and what they cost instead of repeating scores.',
    takeaways: [
      `Entry point in this guide: Nikka Miyagikyo at ${price('nikka-miyagikyo-japanese-whisky')}.`,
      `Hibiki Harmony is ${price('hibiki-harmony-suntory-japanese-blended-whisky')}.`,
      'Yoichi is richer and smokier; Miyagikyo is softer and fruitier.',
      `${DELIVERY}.`,
    ],
    sections: [
      picks('Which top rated Japanese whisky bottles should you start with?', `These are the most approachable. See the full [Japanese whisky collection](${JAPAN}).`, [
        ['nikka-miyagikyo-japanese-whisky', 'A fruity, floral single malt from Nikka’s Sendai distillery.'],
        ['nikka-yoichi-japanese-whisky', 'A fuller, lightly peated single malt from Hokkaido.'],
        ['hibiki-harmony-suntory-japanese-blended-whisky', 'A smooth blend with honey, orange and gentle oak.'],
      ]),
      picks('What about the Coffey still whiskies?', 'Nikka uses Coffey column stills to make unusually rich, sweet whisky.', [
        ['nikka-coffey-japanese-whisky', 'A sweet, rounded style that suits people moving from bourbon.'],
        ['nikka-coffey-malt-japanese-whisky', 'Malted barley distilled in a Coffey still, with tropical fruit and vanilla.'],
        ['nikka-12-japanese-whisky', 'An age stated bottle for a bigger occasion.'],
      ]),
      {
        heading: 'What does Japanese whisky on a label mean?',
        paragraphs: [
          'The Japan Spirits and Liqueur Makers Association introduced standards in 2021 that require malted grain, fermentation, distillation and at least three years of ageing in Japan for a product to be called Japanese whisky. Some older labelled products used imported whisky, so it is worth reading the back label.',
          'These are industry standards, and producers had a transition period to comply.',
        ],
      },
      {
        heading: 'Why is Japanese whisky expensive?',
        paragraphs: [
          'Demand grew far faster than mature stock. Whisky takes years to age, so producers cannot simply make more of an older bottle this year. Many age stated releases were reduced or paused for that reason.',
          'Read [why Japanese whisky became a global obsession](/blog/why-japanese-whisky-became-a-global-obsession/) for the background.',
        ],
      },
      {
        heading: 'How should you drink it?',
        paragraphs: [
          'Try it neat first. The Japanese highball, with chilled whisky, plenty of ice and very fizzy soda at about one part to three or four, is a refreshing way to enjoy the lighter bottles.',
          'Mizuwari, whisky lengthened with water over ice, is another traditional serve that suits food.',
        ],
      },
      picks('Which collector bottles are in the range?', 'Scarce releases are priced by availability. Confirm the condition before buying.', [
        ['hibiki-blossom-harmony-limited-edition-2021-suntory-whisky', 'A limited Hibiki with a cask finish linked to cherry blossom wood.'],
        ['nikka-takesuru-2020-japanese-whisky', 'A blended malt from the Taketsuru line, named for the founder of Nikka.'],
      ]),
      {
        heading: 'Which one makes the best present?',
        paragraphs: [
          `Hibiki Harmony is the most widely recognised and its bottle looks the part. For someone who enjoys smoke, choose Yoichi. For a bourbon drinker, one of the sweeter Coffey still bottles is the friendly choice. Brand pages for [Nikka](/brands/nikka/) and [Hibiki](/brands/hibiki/) show other options.`,
          'Many of these also pass the free delivery level when paired with a second bottle.',
        ],
      },
      {
        heading: 'How do you order safely?',
        paragraphs: [
          `Check the exact name and size, since gift boxed and special editions look alike and cost very different amounts. The minimum order is ${MIN} AUD; ${SAVE.charAt(0).toLowerCase() + SAVE.slice(1)}.`,
          `Orders of ${FREE} AUD or more ship free, and an adult signs for delivery.`,
        ],
      },
      {
        heading: "How should you read a review or a rating?",
        paragraphs: [
          "A score reflects one panel or one critic on one day, often tasting a particular batch. Look at the tasting notes behind the number and ask whether they describe flavours you like. A highly scored smoky whisky will still disappoint a drinker who prefers honey and fruit.",
          "Be careful with older articles too. Ranges change, age statements come and go, and prices move. Check the bottle name and the current listing instead of relying on a list written years ago.",
          "If you can, try a measure at a bar before committing to an expensive bottle. If you cannot, start with the more approachable choices above and move toward limited releases once you know which distillery style you prefer.",
        ],
      },
    ],
    faqs: [
      { question: 'Which top rated Japanese whisky is good for beginners?', answer: `${priced('hibiki-harmony-suntory-japanese-blended-whisky')} is a smooth first choice. See the [Hibiki page](/brands/hibiki/).` },
      { question: 'What is the difference between Yoichi and Miyagikyo?', answer: `Yoichi is bolder and lightly smoky; Miyagikyo is softer and fruitier. Both are on the [Nikka page](/brands/nikka/).` },
      { question: 'How much is Nikka Yoichi?', answer: `It is listed as ${priced('nikka-yoichi-japanese-whisky')}.` },
      { question: 'Is Japanese whisky made like Scotch?', answer: `Much of the method was learned from Scotland. Compare bottles in the [Japanese collection](${JAPAN}).` },
      { question: 'Is there free delivery?', answer: `Yes, from ${FREE} AUD. See [shipping](/shipping/).` },
    ],
    outbound: [wiki('Japanese_whisky', 'Japanese whisky'), { text: 'Japan Spirits and Liqueur Makers Association', url: 'https://www.yoshu.or.jp/' }, HEALTH],
  }),
];
