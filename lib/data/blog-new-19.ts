import { newGuide } from '@/lib/data/blog-new-helpers';
import { item, priced, price, named, s, qa, DELIVERY, SAVE, MIN, FREE, FEE, HEALTH, wiki } from '@/lib/data/blog-buyer-helpers';

// Scheduled batch of 5, 17 December 2026 (blog every 2 days).
const D = { date: 'December 17, 2026', updated: '2026-12-17' };
const ORDER = `The minimum order is ${MIN} AUD. Delivery is ${FEE} AUD under ${FREE} AUD and free from ${FREE} AUD. ${SAVE}. Orders are for adults aged 18 and over, and someone of legal age needs to receive the parcel. Read the [shipping page](/shipping/) and the [refund policy](/refund-policy/) before you check out.`;
const PREMIX = '/shop/beer-premix-wine/collection/vodka-premix/';
const ORANGE = '/shop/spirit/collection/orange-liqueur/';
const LIQUEUR = '/shop/spirit/collection/liqueur/';
const WHITE = '/shop/beer-premix-wine/collection/white-wine/';
const CHAMP = '/shop/beer-premix-wine/collection/champagne/';
const SPARK = '/shop/beer-premix-wine/collection/sparkling/';
const RYE = '/shop/whisky/collection/rye-whiskey/';
const BOURBON = '/shop/whisky/collection/bourbon/';
const MIXERS = '/shop/other/collection/mixers-water-condiments/';

const nm = (slug: string) => item(slug).name;
const per100 = (slug: string, ml: number) => '$' + ((item(slug).price / ml) * 100).toFixed(2);

const VC = 'vodka-cruiser-sugar-free-mixed-berry-6-x-4-pack-bottles';
const HR = 'hard-rated-30-pack-vodka-premix';
const MOJ = '24-ice-mojito-vodka-premix';
const MAR = '24-ice-margarita-vodka-premix';
const GRG = 'grog-lemon-ice-vodka-premix';

const CT1 = 'cointreau-triple-sec-liqueur-1l';
const CT7 = 'cointreau-orange-liqueur';
const CTP = 'cointreau-pourer-orange-liqueur';
const CT5 = 'cointreau-50ml-orange-liqueur';
const GUA = '1800-guachimonton-orange-liqueur';

const JCR = 'jacobs-creek-riesling-case-white-wine';
const SHS = 'sail-the-high-seas-riesling-white-wine';

const CHR = 'chandon-rose-nv';
const CGS = 'chandon-garden-spritz-nv';
const MBI = 'moet-and-chandon-brut-imperial-nv-rose';
const MII = 'moet-and-chandon-ice-imperial-nv';
const MCI = 'moet-chandon-imperial-bottle-sparkling-wine';

const JDR = 'jack-daniels-barrel-proof-rye-rye-whiskey';
const JDB = 'jack-daniels-original-bbq-sauce';
const JDH = 'jack-daniels-honey-bbq-sauce-mixers-water-condiments';

export const NEW_GUIDES_19 = [
  newGuide({
    ...D,
    slug: 'cruisers-vodka-cruiser-guide',
    title: 'Cruisers: Vodka Cruiser and Vodka Premix Price Guide',
    seoTitle: 'Cruisers: Vodka Cruiser Pack and Premix Guide',
    excerpt: 'Cruisers explained: we stock Vodka Cruiser sugar free mixed berry in a 6 x 4 pack, plus Hard Rated, 24 Ice and Grog vodka premix. Prices, pack sizes and delivery in Australia.',
    category: 'Buying Guide',
    image: '/images/blog/cruisers-vodka-cruiser-guide.webp',
    primaryKeyword: 'cruisers',
    relatedSubcategory: 'vodka-premix',
    lead: `Cruisers is the everyday Australian name for Vodka Cruiser, the sweet, fruity ready to drink vodka bottles that are a staple of parties, barbecues and long weekends. We stock ${nm(VC)} at ${price(VC)} for the pack, and we also carry other vodka premix cases from Hard Rated, 24 Ice and Grog if you want something different. This guide explains what is in the pack, what each bottle costs, how the other premix options compare and how ordering works from Sydney.`,
    takeaways: [
      `${nm(VC)} is ${price(VC)} for a 6 x 4 pack of 275ml bottles, which is 24 bottles.`,
      'That works out at roughly $2.50 a bottle before delivery.',
      `Other vodka premix cases in the range include ${nm(HR)}, ${nm(MOJ)} and ${nm(GRG)}.`,
      `The ${MIN} AUD minimum order applies, and orders from ${FREE} AUD ship free.`,
    ],
    sections: [
      s('What are cruisers?',
        `Cruisers is the shorthand most Australians use for Vodka Cruiser, a brand of pre-mixed vodka drinks sold in small glass bottles in a wide run of fruit flavours. They are served cold, straight from the bottle or poured over ice, and they sit in the ready to drink or premix category rather than the spirits aisle. Our full range lives in the [vodka premix collection](${PREMIX}).`,
        'The appeal is simple. There is nothing to measure, nothing to mix and nothing to wash up, which is why a case of cruisers turns up at so many birthdays and summer get-togethers.'),
      s('Which Vodka Cruiser pack do we stock?',
        `${named(VC)} is a 6 x 4 pack of 275ml bottles and costs ${price(VC)}. Mixed berry is one of the most popular flavours, and the sugar free version is aimed at people who find the classic range too sweet.`,
        `The pack is made up of six four-packs, so you get 24 bottles in total. That is enough for a small party or a few weekends of casual drinking, and it comfortably clears the ${MIN} AUD minimum order on its own.`),
      s('How much does each cruiser bottle cost?',
        `At ${price(VC)} for 24 bottles, each 275ml cruiser works out at about $2.50. A single bottle holds 275ml, so you can compare it with other premix bottles by looking at the price per 100ml, which is ${per100(VC, 275 * 24)} for this pack.`,
        'Pack prices are the honest way to compare premix, because the bottle count and bottle size change from brand to brand. Always check the size shown on the product page before you buy.'),
      s('What does sugar free mixed berry taste like?',
        'Expect a bright, tart berry flavour, a light fizz and a clean vodka finish without the heavy sweetness of the standard range. It is a drink designed to be refreshing, so it is best served very cold, with or without ice.',
        'If you are new to cruisers, mixed berry is an easy first pick because it is fruity without being sharp, and it suits a mixed crowd.'),
      s('What other vodka premix do we stock?',
        `Not everyone wants the same flavour all night. ${priced(HR)} is a budget friendly case, ${priced(MOJ)} and ${priced(MAR)} bring a cocktail style, and ${priced(GRG)} is a lemon ice option.`,
        `You can mix a few cases in one order to reach the ${FREE} AUD free delivery line, which also gives your guests more choice than a single flavour would.`),
      s('How many cruisers should you buy for a party?',
        'A common rule is to plan on two to three drinks per guest in the first two hours and one drink an hour after that, then add a margin for people who drink faster. For ten adults across an evening, one 24 bottle pack is a reasonable starting point if there is also beer, wine and water on the table.',
        'Always have non-alcoholic drinks available, plenty of ice and food. Our [mixers collection](' + MIXERS + ') has soda water and cordial-style mixers for guests who are not drinking.'),
      s('How should you serve cruisers?',
        'Chill the bottles for at least four hours before serving. A tub of ice and water cools bottles faster than ice alone, because the water makes contact with the whole bottle. Serve them in the bottle or pour over ice in a tall glass with a slice of lime or a few frozen berries.',
        'Do not freeze the bottles. Liquid expands as it freezes and a sealed glass bottle can crack or burst, and the drink loses its fizz.'),
      s('How do premix drinks differ from mixing your own?',
        `A premix is consistent: every bottle tastes the same and the strength is printed on the label. Mixing your own gives you control over the vodka, the juice and the strength, but needs more equipment and more time. If you want to build your own long drinks, browse the [liqueur collection](${LIQUEUR}) for fruit flavours and pick up a bottle of vodka to go with it.`,
        'For a crowd, many hosts do both: a case of premix for easy drinking and one signature cocktail for the table.'),
      s('How should you store cruisers?',
        'Keep unopened bottles in a cool, dry place out of direct sun. Heat and light dull the flavour of fruit drinks faster than most people expect. Check the best before date printed on the pack, and drink opened bottles the same day because the fizz and flavour fade.',
        'A cupboard or a shaded garage shelf is fine for a few weeks. For longer storage, keep the pack inside the carton so the bottles stay shaded.'),
      s('Is a cruiser pack a good gift?',
        'It is a very Australian present for a housewarming, a 21st or a summer barbecue, as long as the recipient is an adult who drinks. Pair it with a bag of ice and some sliced lime for a gift that is ready to enjoy.',
        `If you want something more refined, a bottle from the [Champagne collection](${CHAMP}) is a smarter choice for a milestone birthday, and both clear the ${MIN} AUD minimum order.`),
      s('How does ordering work?', ORDER,
        `Premix cases are heavy, so choose a delivery address where an adult can carry and sign for them. ${DELIVERY}.`),
    ],
    faqs: [
      qa('What are cruisers?', 'Cruisers is the common Australian name for Vodka Cruiser, a ready to drink vodka and fruit drink sold in small glass bottles.'),
      qa('How much is a pack of cruisers?', `${nm(VC)} is ${price(VC)} for a 6 x 4 pack of 275ml bottles, as listed on the product page.`),
      qa('How many bottles are in the pack?', 'The 6 x 4 pack holds 24 bottles of 275ml each.'),
      qa('Do you stock other vodka premix?', `Yes. See the [vodka premix collection](${PREMIX}) for Hard Rated, 24 Ice, Grog and more.`),
      qa('Is delivery free?', `From ${FREE} AUD. Below that, delivery is ${FEE} AUD and the minimum order is ${MIN} AUD.`),
    ],
    outbound: [wiki('Vodka_Cruiser', 'Vodka Cruiser'), wiki('Alcopop', 'Alcopops'), HEALTH],
  }),

  newGuide({
    ...D,
    slug: 'liqueurs-triple-sec-cointreau-guide',
    title: 'Liqueurs Triple Sec: Cointreau Triple Sec Price Guide',
    seoTitle: 'Liqueurs Triple Sec: Cointreau Price and Guide',
    excerpt: 'Liqueurs triple sec explained: Cointreau Triple Sec 1L, Cointreau 700ml, the Pourer and the 50ml mini, plus 1800 Guachimonton. Prices, cocktails and delivery in Australia.',
    category: 'Buying Guide',
    image: '/images/blog/liqueurs-triple-sec-cointreau-guide.webp',
    primaryKeyword: 'liqueurs triple sec',
    relatedSubcategory: 'orange-liqueur',
    lead: `Among the liqueurs triple sec is the one bottle almost every home bar needs, because it is the orange backbone of the margarita, the cosmopolitan and the sidecar. We stock ${nm(CT1)} at ${price(CT1)}, ${nm(CT7)} at ${price(CT7)} for 700ml, the ${nm(CTP)} at ${price(CTP)} and a ${nm(CT5)} at ${price(CT5)}. This guide explains what triple sec is, how our Cointreau bottles differ, which cocktails to make and how ordering works.`,
    takeaways: [
      `${nm(CT1)} is ${price(CT1)}, ${nm(CT7)} is ${price(CT7)} and the Pourer is ${price(CTP)}.`,
      'Triple sec is a clear, orange flavoured liqueur used to add sweetness and citrus to cocktails.',
      `The 1L bottle costs ${per100(CT1, 1000)} per 100ml against ${per100(CT7, 700)} for the 700ml, so the big bottle is the better value for regular use.`,
      `Any bottle clears the ${MIN} AUD minimum order, and orders from ${FREE} AUD ship free.`,
    ],
    sections: [
      s('What is triple sec?',
        `Triple sec is a clear orange liqueur flavoured with sweet and bitter orange peel. It is sweeter than a spirit and lighter in alcohol, and it is used in cocktails rather than sipped on its own. You can browse the whole style in our [orange liqueur collection](${ORANGE}).`,
        'Among the liqueurs triple sec is the most useful in cocktails, which is why bartenders keep one within arm\'s reach. A single bottle covers dozens of recipes.'),
      s('Which triple sec bottles do we stock?',
        `${priced(CT1)} is our big bottle and the best choice for regular cocktail making. ${priced(CT7)} is the standard size, ${priced(CTP)} comes with a pourer fitted for easy bar service, and ${priced(CT5)} is a mini for tasting or a single batch.`,
        `We also list ${priced(GUA)} if you want a different orange liqueur to compare.`),
      s('What does Cointreau taste like?',
        'Cointreau tastes of fresh orange peel: bright, clean and aromatic, with a smooth sweetness and a gentle warmth on the finish. It is not syrupy, which is why it keeps a cocktail lively rather than heavy.',
        'Try a small measure over ice with a slice of orange to understand the flavour before you start mixing.'),
      s('Which cocktails use triple sec?',
        'The classics are the margarita (tequila, triple sec and lime), the cosmopolitan (vodka, triple sec, cranberry and lime), the sidecar (cognac, triple sec and lemon) and the white lady (gin, triple sec and lemon). Triple sec also lifts a punch, a sangria or a spritz.',
        `For a margarita, shake 30ml triple sec with 50ml tequila and 25ml lime juice over ice, then strain over fresh ice. Our [mixers collection](${MIXERS}) has soda and other mixers for longer drinks.`),
      s('How much does triple sec cost per drink?',
        `A standard cocktail uses 15 to 30ml of triple sec. A 1L bottle holds about 33 drinks at 30ml, so at ${price(CT1)} that is about $2.90 of triple sec per cocktail. The 700ml bottle gives about 23 drinks at ${price(CT7)}, close to $3.10 each.`,
        'The numbers are close, but the 1L is cheaper per drink and means fewer trips to the cupboard if you entertain often.'),
      s('Which size should you choose?',
        `Choose the ${nm(CT5)} if you only want to try Cointreau or you are making one batch of margaritas. Choose the 700ml for a home bar that gets used a few times a month. Choose the 1L if you host often or run a small event.`,
        'The pourer version is handy for a busy bar, where one hand needs to stay free for the shaker.'),
      s('Can you drink triple sec on its own?',
        'You can. Serve it well chilled in a small glass, or over ice with a twist of orange peel. It is also very good over vanilla ice cream or poured into a hot chocolate in winter.',
        'Remember it is a liqueur with real alcohol in it, so treat it like any other drink and pace yourself.'),
      s('How does triple sec differ from other orange liqueurs?',
        'Triple sec is clear and dry-leaning for a liqueur. Others, such as curacao, can be coloured or sweeter, and some orange liqueurs are brandy based and amber. If a recipe asks for triple sec, a clear orange liqueur is the right swap.',
        `You can compare the options in the [liqueur collection](${LIQUEUR}) to see how the sweeter styles differ.`),
      s('How should you store triple sec?',
        'Store the bottle upright with the cap on tight, out of direct sun. Triple sec is stable and keeps its flavour for years unopened. Once opened, it is best used within a year or two for the freshest orange aroma.',
        'A cool cupboard is perfect. There is no need to refrigerate it, although some people like to chill it before serving.'),
      s('Is Cointreau a good gift?',
        'It is an excellent gift for a home bartender, especially paired with tequila and a lime or two. A 700ml bottle presents well and costs less than most spirits gift bottles.',
        `For a bigger gift, add a bottle from the [Champagne collection](${CHAMP}) for a celebratory cocktail like a French 75. Both easily clear the ${MIN} AUD minimum order.`),
      s('How does ordering work?', ORDER,
        `Liqueurs are heavy and glass is fragile, so choose a delivery address where an adult can sign for the parcel. ${DELIVERY}.`),
    ],
    faqs: [
      qa('What is triple sec?', 'Triple sec is a clear orange flavoured liqueur used to add citrus and sweetness to cocktails such as the margarita and cosmopolitan.'),
      qa('How much is Cointreau Triple Sec 1L?', `${price(CT1)}, as listed on the product page.`),
      qa('Is Cointreau a triple sec?', `Yes, Cointreau is a famous orange liqueur in the triple sec style. See the [orange liqueur collection](${ORANGE}).`),
      qa('Which size is the best value?', `The 1L bottle at ${price(CT1)} costs ${per100(CT1, 1000)} per 100ml, lower than the 700ml bottle.`),
      qa('Is delivery free?', `From ${FREE} AUD. Below that, delivery is ${FEE} AUD and the minimum order is ${MIN} AUD.`),
    ],
    outbound: [wiki('Triple_sec', 'Triple sec'), wiki('Cointreau', 'Cointreau'), HEALTH],
  }),

  newGuide({
    ...D,
    slug: 'riesling-wine-guide',
    title: 'Riesling Wine: Buy Riesling Online in Australia',
    seoTitle: 'Riesling Wine: Riesling Price and Buying Guide',
    excerpt: 'Riesling wine guide: we stock Jacobs Creek Riesling and Sail The High Seas Riesling. Prices, what Australian riesling tastes like, food pairings and online delivery.',
    category: 'Buying Guide',
    image: '/images/blog/riesling-wine-guide.webp',
    primaryKeyword: 'riesling wine',
    relatedSubcategory: 'white-wine',
    lead: `Riesling wine is one of the most refreshing white wines you can buy, and Australian riesling is famous for being dry, crisp and full of citrus. We stock ${nm(JCR)} at ${price(JCR)} and ${nm(SHS)} at ${price(SHS)}. This guide explains what riesling tastes like, how the two wines differ, which foods suit it, how to serve and store it, and how ordering works from Sydney.`,
    takeaways: [
      `${nm(JCR)} is ${price(JCR)} and is listed as a case, so check the pack size on the product page.`,
      `${nm(SHS)} is ${price(SHS)} for a 750ml bottle.`,
      'Australian riesling is usually dry, with lime, lemon and green apple flavours and bright acidity.',
      `Orders from ${FREE} AUD ship free, and the minimum order is ${MIN} AUD.`,
    ],
    sections: [
      s('What is riesling wine?',
        `Riesling is a white grape variety that makes everything from bone dry to lusciously sweet wine. It is grown across Germany, France's Alsace, Austria and Australia, and in Australia the Clare Valley and Eden Valley are best known for it. You can browse white wines in our [white wine collection](${WHITE}).`,
        'The grape keeps its natural acidity even when ripe, which is why riesling tastes fresh and why it ages so well.'),
      s('Which riesling wines do we stock?',
        `${priced(JCR)} is listed as a case, so it suits anyone stocking up for the summer. ${priced(SHS)} is a single bottle at a premium price.`,
        'Both are Australian riesling, which means a drier, more citrus-driven style than many European sweet rieslings.'),
      s('What does Australian riesling taste like?',
        'Expect lime, lemon, green apple and grapefruit when young, with floral notes and a mineral edge. With age, riesling can develop toast, honey and a gentle kerosene note that fans love.',
        'Most bottles you buy today are best enjoyed within a few years and served cold, when the citrus is at its brightest.'),
      s('Is riesling sweet or dry?',
        'It depends on the producer. Australian riesling is usually made dry, with little residual sugar, even though the fruit flavours can taste ripe. German styles range from dry (trocken) to very sweet.',
        'If a label does not say, look at the alcohol: lower alcohol riesling is often sweeter, because less sugar was fermented away.'),
      s('What food goes with riesling?',
        'Riesling is one of the best wines for food. Its acidity cuts through oily fish, fried seafood, pork and creamy sauces, and its fruit calms the heat of Thai, Vietnamese and Indian dishes.',
        'Try it with salt and pepper squid, a Thai green curry, roast pork with apple sauce or a soft cheese plate.'),
      s('How should you serve riesling?',
        'Serve it well chilled, between 7 and 10 degrees Celsius. Take the bottle out of the fridge ten minutes before pouring if it has been there all day, so the aromas can open up.',
        'A standard white wine glass is fine. Fill it only a third full so you can swirl and smell the wine.'),
      s('How does riesling compare with sauvignon blanc?',
        'Sauvignon blanc is grassy, tropical and zesty, while riesling is more citrus, floral and mineral. Both are crisp, but riesling usually has a longer, more precise finish.',
        `If you like one, you will likely enjoy the other. Browse the [white wine collection](${WHITE}) to see both styles side by side.`),
      s('How much does a glass of riesling cost?',
        `A 750ml bottle holds about five standard 150ml glasses. At ${price(SHS)} for a bottle, ${nm(SHS)} works out at roughly $58 a glass, a premium for a special occasion. For everyday drinking, the case listing for ${nm(JCR)} is the better value pick.`,
        'Always check the pack size on the product page so you compare price per bottle fairly.'),
      s('How should you store riesling?',
        'Keep bottles on their side or upright in a cool, dark place at a steady temperature. Screw cap bottles are easy to store and do not need laying down. Once opened, reseal and keep the bottle in the fridge for three to five days.',
        'Avoid keeping wine near a stove, a sunny window or a fridge motor, which all create heat or vibration.'),
      s('Is riesling a good gift?',
        'Yes. It suits wine lovers who appreciate crisp, fresh wines, and it is a safe choice for a dinner party host because it works with so many foods.',
        `If you want something sparkling, the [sparkling collection](${SPARK}) has bottles to celebrate with. Any bottle clears the ${MIN} AUD minimum order.`),
      s('How does ordering work?', ORDER,
        `Wine is heavy and glass is fragile, so choose a delivery address where an adult can sign for the parcel. ${DELIVERY}.`),
    ],
    faqs: [
      qa('Is riesling wine sweet?', 'It can be either, but Australian riesling is usually dry with citrus and green apple flavours.'),
      qa('How much is Jacobs Creek Riesling?', `${nm(JCR)} is ${price(JCR)}, listed as a case on the product page.`),
      qa('What food goes with riesling?', 'Seafood, pork, Thai and Vietnamese food, and soft cheeses.'),
      qa('How cold should riesling be?', 'Between 7 and 10 degrees Celsius for the best fresh flavour.'),
      qa('Is delivery free?', `From ${FREE} AUD. Below that, delivery is ${FEE} AUD and the minimum order is ${MIN} AUD.`),
    ],
    outbound: [wiki('Riesling', 'Riesling'), wiki('Clare_Valley', 'Clare Valley'), HEALTH],
  }),

  newGuide({
    ...D,
    slug: 'chandon-brut-price-guide',
    title: 'Chandon Brut Price: Chandon and Moet and Chandon Guide',
    seoTitle: 'Chandon Brut Price: Chandon and Moet Prices',
    excerpt: 'Chandon brut price guide: Chandon Rose NV, Chandon Garden Spritz and Moet and Chandon Brut Imperial, Ice Imperial and Imperial bottle. Prices, sizes and online delivery in Australia.',
    category: 'Buying Guide',
    image: '/images/blog/chandon-brut-price-guide.webp',
    primaryKeyword: 'chandon brut price',
    relatedSubcategory: 'champagne',
    lead: `Anyone searching for the Chandon brut price is usually planning a celebration and wants to know what a good bottle of bubbles costs. We do not list a plain Chandon Brut, but we do stock ${nm(CHR)} at ${price(CHR)}, ${nm(CGS)} at ${price(CGS)}, ${nm(MBI)} at ${price(MBI)}, ${nm(MII)} at ${price(MII)} and ${nm(MCI)} at ${price(MCI)}. This guide explains how those bottles differ, what brut means, what each costs per glass and how ordering works.`,
    takeaways: [
      `${nm(CHR)} is ${price(CHR)}, ${nm(CGS)} is ${price(CGS)} and ${nm(MBI)} is ${price(MBI)}.`,
      'Brut means dry, the most common style of sparkling wine and champagne.',
      `A 750ml bottle pours about six glasses, so ${nm(CHR)} costs about $5 a glass.`,
      `Orders from ${FREE} AUD ship free, and the minimum order is ${MIN} AUD.`,
    ],
    sections: [
      s('What does brut mean?',
        `Brut is the label word for a dry sparkling wine or champagne, with very little added sugar. It is the style most people think of when they pick up a bottle for a celebration. You can browse the wider range in our [champagne collection](${CHAMP}) and [sparkling collection](${SPARK}).`,
        'If you see extra brut, the wine is even drier. If you see demi-sec, it is noticeably sweeter.'),
      s('Do we stock a plain Chandon Brut?',
        'Not at the moment. We do not list a plain Chandon Brut, so we do not show a price for one. The Chandon and Moet and Chandon bottles below are what we stock today.',
        'If you want a classic dry bottle, the Moet and Chandon Brut Imperial is the nearest style we carry.'),
      s('What Chandon sparkling do we stock?',
        `${priced(CHR)} is a rose sparkling from the Chandon house, and ${priced(CGS)} is a lighter, fruitier bottle made for an orange spritz serve.`,
        `Both sit well below the price of champagne, so they are good for parties where you want a few bottles open at once.`),
      s('What Moet and Chandon bottles do we stock?',
        `${priced(MBI)} is the brut imperial rose, ${priced(MII)} is the Ice Imperial made to be served over ice, and ${priced(MCI)} is the Imperial bottle sparkling wine.`,
        'These are the premium bottles, meant for milestone birthdays, weddings and gifts.'),
      s('How much is a glass of Chandon?',
        `A 750ml bottle holds about six standard 125ml pours. ${nm(CHR)} at ${price(CHR)} is about $5 a glass, and ${nm(MBI)} at ${price(MBI)} is about $18 a glass.`,
        `Per 100ml, ${nm(CHR)} costs ${per100(CHR, 750)} and ${nm(MBI)} costs ${per100(MBI, 750)}. Use those figures to compare bottles fairly.`),
      s('How do Chandon and Moet and Chandon differ?',
        'Chandon is the Australian sparkling house, made in the Yarra Valley by the Moet and Chandon group. Moet and Chandon is the champagne house in France. In short, Chandon is the everyday sparkling and Moet and Chandon is the champagne gift.',
        'Both are well known and easy to give as a present.'),
      s('How should you serve sparkling wine?',
        'Chill the bottle to 6 to 8 degrees Celsius. Hold the cork, turn the bottle slowly, and let the gas escape with a soft sigh rather than a pop. Pour a little first to settle the foam, then fill to two thirds.',
        'Use a tulip or white wine glass rather than a wide coupe, because it keeps the bubbles lively for longer.'),
      s('What food suits brut sparkling?',
        'Salty and fried foods are the classic match: oysters, chips, fried chicken, smoked salmon and soft cheese. The bubbles clean your palate between bites.',
        'Brut is also a fine start to a dinner party, served with nuts and olives while guests arrive.'),
      s('What cocktails can you make with sparkling wine?',
        `Sparkling is the base of a French 75 (gin, lemon and sparkling), a mimosa (orange juice) and a spritz. A bottle of Cointreau from the [orange liqueur collection](${ORANGE}) adds a little orange in a cheerful brunch cocktail.`,
        `The Ice Imperial is designed to be served over ice with a slice of fruit, which makes it a ready-made summer drink.`),
      s('How should you store sparkling wine?',
        'Keep bottles somewhere cool and dark, ideally on their side if the cork is natural. Unopened non-vintage bottles are best within a few years. Once opened, use a sparkling stopper and drink within a day.',
        'Never store bottles in a warm kitchen or next to a window.'),
      s('How does ordering work?', ORDER,
        `Sparkling bottles are heavy and glass is fragile, so choose a delivery address where an adult can sign for the parcel. ${DELIVERY}.`),
    ],
    faqs: [
      qa('How much is Chandon brut?', `We do not list a plain Chandon Brut. ${nm(CHR)} is ${price(CHR)} and ${nm(MBI)} is ${price(MBI)}.`),
      qa('What does brut mean?', 'Brut means dry, with very little added sugar.'),
      qa('How many glasses are in a bottle?', 'A 750ml bottle pours about six glasses of 125ml.'),
      qa('Is Chandon champagne?', 'Chandon is an Australian sparkling wine. Moet and Chandon is a French champagne house.'),
      qa('Is delivery free?', `From ${FREE} AUD. Below that, delivery is ${FEE} AUD and the minimum order is ${MIN} AUD.`),
    ],
    outbound: [wiki('Moët_%26_Chandon', 'Moet and Chandon'), wiki('Sparkling_wine', 'Sparkling wine'), HEALTH],
  }),

  newGuide({
    ...D,
    slug: 'jack-daniel-whiskey-guide',
    title: 'Jack Daniel: Jack Daniels Rye and BBQ Sauce Guide',
    seoTitle: 'Jack Daniel: Jack Daniels Rye and BBQ Guide',
    excerpt: 'Jack Daniel guide: we stock Jack Daniels Barrel Proof Rye Whiskey plus Jack Daniels BBQ sauces. Prices, what to expect, how to serve and how to buy online in Australia.',
    category: 'Buying Guide',
    image: '/images/blog/jack-daniel-whiskey-guide.webp',
    primaryKeyword: 'jack daniel',
    relatedSubcategory: 'rye-whiskey',
    lead: `Jack Daniel is one of the most recognised American whiskey names in the world, and shoppers searching for it often want a bottle or a gift. To be clear up front, we do not list the standard Old No. 7 bottle at the moment. What we do stock is ${nm(JDR)} at ${price(JDR)} for 700ml, plus ${nm(JDB)} at ${price(JDB)} and ${nm(JDH)} at ${price(JDH)}. This guide explains what each product is, how to serve them, what to pair them with and how ordering works.`,
    takeaways: [
      `${nm(JDR)} is ${price(JDR)} for a 700ml bottle.`,
      `Jack Daniels Original BBQ Sauce is ${price(JDB)} and the Honey BBQ Sauce is ${price(JDH)}.`,
      'The rye is a whiskey to sip or use in an old fashioned; the sauces are for the barbecue.',
      `Orders from ${FREE} AUD ship free, and the minimum order is ${MIN} AUD.`,
    ],
    sections: [
      s('What is Jack Daniel?',
        `Jack Daniel's is an American whiskey brand from Lynchburg, Tennessee, known for its black label and charcoal-mellowed style. We stock one whiskey bottle from the brand, the rye, which you can see in our [rye whiskey collection](${RYE}).`,
        'The brand has also become a household name for barbecue sauces, which is why we stock those too.'),
      s('Which Jack Daniel products do we stock?',
        `${priced(JDR)} is the whiskey. ${priced(JDB)} and ${priced(JDH)} are the sauces, found in our [mixers, water and condiments collection](${MIXERS}).`,
        'We do not list the standard Tennessee whiskey bottle, so we do not show a price for it.'),
      s('What does Jack Daniels Barrel Proof Rye taste like?',
        'Rye whiskey is usually spicier and drier than bourbon, with notes of pepper, baking spice, dried fruit and toasted oak. A barrel proof bottle is bottled without being watered down to a standard strength, so it is more intense than a normal bottle.',
        'Add a few drops of water to open it up if the first sip feels too strong.'),
      s('How should you drink the rye?',
        'Neat in a tulip glass with a few drops of water is the best way to taste it. It also makes a very good old fashioned (rye, sugar, bitters and an orange peel) and a manhattan (rye, sweet vermouth and bitters).',
        `For a long drink, pour a small measure over ice and top with ginger beer from the [mixers collection](${MIXERS}).`),
      s('What is the difference between rye and bourbon?',
        'Bourbon is made mostly from corn and tastes sweeter, with caramel and vanilla. Rye is made mostly from rye grain and tastes spicier and drier. Both are American styles aged in new charred oak.',
        `If you prefer sweeter whiskey, explore the [bourbon collection](${BOURBON}) alongside the rye.`),
      s('How much does the rye cost per drink?',
        `At ${price(JDR)} for 700ml, each 30ml measure costs about $6.50. That puts it in the premium everyday sipper bracket.`,
        `Per 100ml, ${nm(JDR)} costs ${per100(JDR, 700)}.`),
      s('What are the Jack Daniels BBQ sauces like?',
        `${nm(JDB)} is a classic smoky, sweet barbecue sauce, and ${nm(JDH)} is sweeter with honey. Both come in a 330ml bottle and suit ribs, chicken wings, burgers and pulled pork.`,
        'They are non-alcoholic condiments, so they are a fun add-on to a whiskey gift.'),
      s('What food pairs with rye whiskey?',
        'Rye pairs well with grilled and smoked meat, aged cheddar, dark chocolate and nuts. The spice of the whiskey stands up to bold flavours.',
        'A small glass of rye with a barbecue platter is a classic combination.'),
      s('Is this a good gift?',
        `Yes. A bottle of rye with a bottle of barbecue sauce makes a fun, informal gift for a whiskey-loving host. Both are easy to wrap, and together they clear the ${MIN} AUD minimum order.`,
        `For a more classic gift, browse the [Scotch whisky collection](/shop/whisky/collection/scotch-whisky/).`),
      s('How should you store whiskey?',
        'Keep the bottle upright, sealed and out of direct sunlight. Whiskey does not age in the bottle, so an unopened bottle will taste the same in a few years.',
        'Once opened, finish within a year or two for the freshest flavour.'),
      s('How does ordering work?', ORDER,
        `Spirits are heavy and glass is fragile, so choose a delivery address where an adult can sign for the parcel. ${DELIVERY}.`),
    ],
    faqs: [
      qa('Do you sell Jack Daniels whiskey?', `We stock ${priced(JDR)} and Jack Daniels BBQ sauces. We do not list the standard Old No. 7 bottle at the moment.`),
      qa('How much is Jack Daniels Barrel Proof Rye?', `${price(JDR)} for a 700ml bottle.`),
      qa('Is rye the same as bourbon?', 'No. Rye is made mainly from rye grain and tastes spicier; bourbon is mainly corn and tastes sweeter.'),
      qa('Do you sell Jack Daniels BBQ sauce?', `Yes: ${priced(JDB)} and ${priced(JDH)}.`),
      qa('Is delivery free?', `From ${FREE} AUD. Below that, delivery is ${FEE} AUD and the minimum order is ${MIN} AUD.`),
    ],
    outbound: [wiki('Jack_Daniel%27s', "Jack Daniel's"), wiki('Rye_whiskey', 'Rye whiskey'), HEALTH],
  }),
];
