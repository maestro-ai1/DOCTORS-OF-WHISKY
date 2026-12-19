import { newGuide } from '@/lib/data/blog-new-helpers';
import { item, priced, price, named, s, qa, DELIVERY, SAVE, MIN, FREE, FEE, HEALTH, wiki } from '@/lib/data/blog-buyer-helpers';

// Scheduled batch of 5, 19 December 2026 (blog every 2 days).
const D = { date: 'December 19, 2026', updated: '2026-12-19' };
const ORDER = `The minimum order is ${MIN} AUD. Delivery is ${FEE} AUD under ${FREE} AUD and free from ${FREE} AUD. ${SAVE}. Orders are for adults aged 18 and over, and someone of legal age needs to receive the parcel. Read the [shipping page](/shipping/) and the [refund policy](/refund-policy/) before you check out.`;
const AUSBEER = '/shop/beer-premix-wine/collection/australian-beer/';
const LAGER = '/shop/beer-premix-wine/collection/lager/';
const CIDER = '/shop/beer-premix-wine/collection/cider/';
const LIQUEUR = '/shop/spirit/collection/liqueur/';
const BOURBON = '/shop/whisky/collection/bourbon/';
const IRISH = '/shop/whisky/collection/irish-whiskey/';
const VODKA = '/shop/spirit/collection/vodka/';
const CHAMP = '/shop/beer-premix-wine/collection/champagne/';
const PREMIX = '/shop/beer-premix-wine/collection/vodka-premix/';
const GINGER = '/shop/beer-premix-wine/collection/ginger-beer/';
const MIXERS = '/shop/other/collection/mixers-water-condiments/';

const nm = (slug: string) => item(slug).name;
const each = (slug: string, n: number) => '$' + (item(slug).price / n).toFixed(2);

const JAM = 'jameson-irish-whiskey';
const ABS = 'absolut-swedish-vodka';
const VBC = 'victoria-bitter-vb-beer-case-cans';
const VBB = 'victoria-bitter-vb-beer-block-cans';
const VBS = 'victoria-bitter-vb-beer-case-4-x-6-pack-bottles';
const MOE = 'moet-chandon-imperial-bottle-sparkling-wine';
const DIS = 'disaronno-amaretto-originale';

const SC7 = 'southern-comfort-original';
const SC1 = 'southern-comfort-original-1l';
const PEP = 'pepsi-max-no-sugar-plastic-bottles';
const GKB = 'ginger-kid-ginger-beer';
const JBW = 'jim-beam-white-label-kentucky-bourbon-whiskey';

const LFC = 'little-fat-lamb-creaming-soda';
const LFF = 'little-fat-lamb-fantasy-cider';
const LFS = 'little-fat-lamb-strawberry-lime-cider';

const RB = 'red-bull-cans-250ml-mixers-water-condiments';
const MTV = 'mtv-up-energy-drink-mixers-water-condiments';
const SPP = 'san-pelligrino-sparkling-250ml-mixers-water-condiments';

export const NEW_GUIDES_20 = [
  newGuide({
    ...D,
    slug: 'bottle-shop-online-australia-guide',
    title: 'Bottle Shop Online: How Our Sydney Bottle Shop Delivers',
    seoTitle: 'Bottle Shop Online Australia: Prices, Delivery Guide',
    excerpt: 'Looking for a bottle shop? Doctors of Whisky is a Sydney online bottle shop with whisky, vodka, beer and champagne. See real prices, delivery fees and how ordering works.',
    category: 'Buying Guide',
    image: '/images/blog/bottle-shop-online-australia-guide.webp',
    primaryKeyword: 'bottle shop',
    relatedSubcategory: 'irish-whiskey',
    lead: `A bottle shop is the Australian name for a liquor store, and more people now use an online bottle shop to compare prices and have heavy cases carried to the door. Doctors of Whisky is a Sydney based online bottle shop: you browse the range, order on the site and a courier delivers to an adult at your address. This guide explains what an online bottle shop sells, what real bottles cost, how delivery and the minimum order work, and when a shopfront down the road is still the better choice.`,
    takeaways: [
      `We are an online bottle shop, so there is no shopfront to visit and every order is delivered by courier.`,
      `Sample prices: ${nm(JAM)} is ${price(JAM)}, ${nm(ABS)} is ${price(ABS)} and ${nm(VBC)} is ${price(VBC)}.`,
      `The minimum order is ${MIN} AUD, delivery is ${FEE} AUD and orders from ${FREE} AUD ship free.`,
      'If you need a bottle in the next hour, a local store is faster; if you can plan a day or two ahead, online is easier on the wallet and your back.',
    ],
    sections: [
      s('What is a bottle shop?',
        'In Australia a bottle shop is a retail store that sells packaged beer, wine and spirits to take away. The term comes from the old pub custom of a separate window or room where customers bought bottles to drink at home. Today it covers everything from a small corner shop to a large chain store, and more and more of them also sell online.',
        'The word is used the same way across the country, so searching for a bottle shop, a bottle-o or a liquor store gets you to the same kind of business. What differs is the range, the price and how quickly you can get your hands on the bottle.'),
      s('What does an online bottle shop sell?',
        `A good online bottle shop carries the same categories you would find on the shelves of a big store: whisky, vodka, gin, rum, liqueurs, beer, wine, champagne and mixers. Our range is built around whisky first, with a wide set of spirits and a growing beer, premix and wine section. You can start from the [Irish whiskey collection](${IRISH}), the [vodka collection](${VODKA}) or the [Australian beer collection](${AUSBEER}).`,
        'Because there is no physical shelf space to fill, an online store can list more rare and premium bottles than a typical store has room for. That is one of the biggest reasons whisky fans shop online.'),
      s('How much do bottles cost at our bottle shop?',
        `Here are three everyday examples from the live catalogue. ${priced(JAM)} is a staple for Irish whiskey drinkers. ${priced(ABS)} is the classic Swedish vodka for mixing. ${priced(VBC)} is a full case of cans for the weekend.`,
        `Prices on the site are the prices you pay for the bottle, with delivery added at checkout when your cart is under ${FREE} AUD. We also compare against the big Australian retailers so that our prices stay a little under the market.`),
      s('How does the minimum order work?',
        `We set a ${MIN} AUD minimum order so that courier costs make sense. That is easy to reach with a single bottle of premium whisky or a case of beer, and a few smaller bottles together also clear it.`,
        `If your cart is just under the line, a bottle of ${nm(DIS)} at ${price(DIS)} or a mixer pack is an easy way to top it up.`),
      s('How do you find the nearest bottle shop?',
        'If you search for the nearest bottle shop, you will see local stores, and for a last minute bottle those are the right choice. A mapping app shows opening hours and distance, and many local stores close at ten or eleven at night.',
        'We do not run a counter, so we are the answer when you plan ahead: a birthday next week, a case for the barbecue, a gift that needs to arrive wrapped and on time. Ordering a day or two early means you are never stuck with the corner shop selection.'),
      s('How does delivery from an online bottle shop work?',
        `${DELIVERY}. We ship from Sydney by express courier, the parcel is insured and an adult aged 18 or over must sign for it. Choose an address where someone will be home, such as a workplace, if you are out during the day.`,
        'Heavy orders such as beer cases are best sent to an address with easy access, because couriers carry them to the door and you do not want a flight of stairs between you and a 24 can case.'),
      s('How does an online bottle shop compare with a local store?',
        'A local store wins on speed, since you can walk in and leave in five minutes. An online bottle shop wins on range, on price comparison and on convenience for heavy or special orders. You can open several tabs, compare sizes and read the product page without a queue behind you.',
        'Many customers do both: a quick run to the shop for ice and a forgotten mixer, and an online order for the main bottles.'),
      s('What should you look for in a good bottle shop?',
        'Check four things. First, a clear price in Australian dollars with the bottle size shown. Second, honest delivery terms. Third, a clear refund and shipping page. Fourth, age checks, because a responsible seller verifies that an adult receives the order.',
        `You can read our [shipping page](/shipping/) and [refund policy](/refund-policy/) before you buy, and the full range is in the [shop](/shop/).`),
      s('What can you buy for a gift?',
        `Bottles make an easy gift for an adult. A bottle of ${nm(MOE)} at ${price(MOE)} suits a celebration, and a bottle of whisky suits a milestone. See the [champagne collection](${CHAMP}) for sparkling options.`,
        'If you are not sure what the recipient likes, a widely loved name such as Jameson or Absolut is a safe pick, and a gift note can be added at checkout.'),
      s('How should you store bottles at home?',
        'Keep bottles upright in a cool, dark place. Spirits keep for years once sealed, wine and champagne prefer a steady cool spot, and beer is best kept cold and drunk within the date on the pack. Light and heat are the enemies of flavour.',
        'Once a spirit bottle is open it will keep its character for a long time if the cap is tight, but wine and champagne should be finished within a few days.'),
      s('How does ordering work?', ORDER,
        'If you have a question about stock or a delivery date, contact us before you order and we will confirm it.'),
    ],
    faqs: [
      qa('What is a bottle shop?', 'A bottle shop is the Australian name for a store that sells packaged beer, wine and spirits to take away.'),
      qa('Is Doctors of Whisky an online bottle shop?', 'Yes. We are a Sydney based online bottle shop with no shopfront, and every order is delivered by courier.'),
      qa('How much is delivery?', `Delivery is ${FEE} AUD under ${FREE} AUD and free from ${FREE} AUD. The minimum order is ${MIN} AUD.`),
      qa('Do you check age on delivery?', 'Yes. You must be 18 or over to buy, and an adult must sign for the parcel.'),
      qa('Can I collect from a store?', 'No. We deliver only, so if you need a bottle straight away, visit a local bottle shop.'),
    ],
    outbound: [wiki('Bottle_shop', 'Bottle shop'), wiki('Liquor_store', 'Liquor store'), HEALTH],
  }),

  newGuide({
    ...D,
    slug: 'southern-comfort-and-mixers-guide',
    title: 'Southern Comfort and Mixers: Prices and Drink Ideas',
    seoTitle: 'Southern Comfort and Mixers: Price and Drink Guide',
    excerpt: 'Southern Comfort and what? Our guide to serving Southern Comfort Original with cola, ginger beer and lemon, with 700ml and 1L prices and delivery in Australia.',
    category: 'Buying Guide',
    image: '/images/blog/southern-comfort-and-mixers-guide.webp',
    primaryKeyword: 'southern comfort and',
    relatedSubcategory: 'liqueur',
    lead: `People who search for Southern Comfort and usually want to know what to mix it with. This guide covers the simple answers: cola, ginger beer, lemonade and fresh lime. We stock ${nm(SC7)} at ${price(SC7)} for 700ml and ${nm(SC1)} at ${price(SC1)} for 1L, and we also carry the mixers to go with it. You will find ratios, pairing ideas, party quantities and how delivery works from Sydney.`,
    takeaways: [
      `${nm(SC7)} is ${price(SC7)} for 700ml and the 1L bottle is ${price(SC1)}.`,
      'Southern Comfort and cola, ginger beer or lemonade are the three easiest serves.',
      'A simple ratio is one part Southern Comfort to three parts mixer over plenty of ice.',
      `The ${MIN} AUD minimum order applies and orders from ${FREE} AUD ship free.`,
    ],
    sections: [
      s('What is Southern Comfort?',
        'Southern Comfort is an American liqueur with a whiskey base and a sweet fruit and spice flavour. It started in New Orleans in the nineteenth century and is now sold around the world. It is sweeter than a straight bourbon, which is why it mixes so easily with soft drinks.',
        `You will find it in our [liqueur collection](${LIQUEUR}), alongside other sweet spirits that suit mixed drinks.`),
      s('Which Southern Comfort bottles do we stock?',
        `${priced(SC7)} is the standard bottle and a good starting point. ${priced(SC1)} is the better value if you pour often or plan a party.`,
        `Per 100ml, the 700ml bottle works out at ${'$' + ((item(SC7).price / 700) * 100).toFixed(2)} and the 1L bottle at ${'$' + ((item(SC1).price / 1000) * 100).toFixed(2)}, so always compare by volume, not by the sticker.`),
      s('Southern Comfort and cola',
        `Cola is the classic partner. Fill a tall glass with ice, pour 30ml of Southern Comfort and top with about 90ml of cola. For a lighter drink, ${nm(PEP)} at ${price(PEP)} for the pack is a zero sugar option that keeps the drink from tasting too sweet.`,
        'Add a wedge of lime and squeeze it over the top. The acid cuts through the sugar and makes the drink taste fresher.'),
      s('Southern Comfort and ginger beer',
        `Ginger beer gives the drink a spicy kick, and it is a good fit for the warm fruit notes in the liqueur. ${priced(GKB)} is a case, and the [ginger beer collection](${GINGER}) has other brands to try.`,
        'Serve it long over ice with a slice of lemon. A dash of bitters is optional but adds depth.'),
      s('Southern Comfort and lemonade or soda',
        'Lemonade makes the sweetest version, soda water the driest. A half and half mix of lemonade and soda water gives balance without too much sugar. Add a lemon wheel and a few mint leaves for a summer long drink.',
        `Our [mixers collection](${MIXERS}) has soda water and other mixers so that you can order everything together.`),
      s('Southern Comfort and lime',
        'A Southern Comfort and lime is a short, sharp drink. Pour 45ml of Southern Comfort over ice, add the juice of half a lime and top with a splash of soda. It is easy to make and less sweet than the cola serve.',
        'Use fresh limes. Bottled juice is flat and makes the drink taste dull.'),
      s('How strong is a Southern Comfort mixed drink?',
        'A 30ml measure of Southern Comfort in a long drink gives a mild, sweet taste and counts as roughly one standard drink or a little less, depending on the strength printed on the bottle. Always check the label for the alcohol percentage and the standard drinks.',
        'Remember that sweet drinks hide the alcohol, so it pays to measure rather than free pour.'),
      s('How much Southern Comfort do you need for a party?',
        'Plan on a 30ml measure per drink. A 700ml bottle makes around 23 measures and a 1L bottle about 33. For twelve guests who each have three drinks, that is 36 measures, so a 1L bottle plus a 700ml bottle covers it with a little to spare.',
        `Add mixers by the case, plenty of ice and some water. If you also want a whisky option, a bottle of ${nm(JBW)} at ${price(JBW)} from the [bourbon collection](${BOURBON}) is a good second spirit.`),
      s('How should you store Southern Comfort?',
        'Keep the bottle upright in a cool, dark cupboard with the cap on tight. It is a sugary liqueur, so a sticky neck is common and is wiped with a damp cloth. There is no need to refrigerate it, but serving it over ice is best.',
        'An opened bottle keeps its flavour for many months if it is sealed well.'),
      s('Is Southern Comfort a good gift?',
        'It suits anyone who likes sweet, easy drinks, and the 1L bottle looks generous. Pair it with a bottle of ginger beer and a few limes for a ready to mix present.',
        `For a more serious gift, look at the [Irish whiskey collection](${IRISH}).`),
      s('How does ordering work?', ORDER,
        `Spirits travel well and are packed to avoid breakage. ${DELIVERY}.`),
    ],
    faqs: [
      qa('What do you mix with Southern Comfort?', 'Cola, ginger beer, lemonade, soda water and fresh lime are the most common mixers.'),
      qa('How much is Southern Comfort?', `${nm(SC7)} 700ml is ${price(SC7)} and the 1L bottle is ${price(SC1)}, as listed on the product pages.`),
      qa('What ratio should I use?', 'A good start is one part Southern Comfort to three parts mixer over ice. Adjust to taste.'),
      qa('Do you sell mixers too?', `Yes. See the [mixers collection](${MIXERS}) and the [ginger beer collection](${GINGER}).`),
      qa('Is delivery free?', `From ${FREE} AUD. Below that, delivery is ${FEE} AUD and the minimum order is ${MIN} AUD.`),
    ],
    outbound: [wiki('Southern_Comfort', 'Southern Comfort'), wiki('Liqueur', 'Liqueur'), HEALTH],
  }),

  newGuide({
    ...D,
    slug: 'fat-little-lamb-cider-guide',
    title: 'Fat Little Lamb: Little Fat Lamb Brewed Drinks Guide',
    seoTitle: 'Fat Little Lamb: Little Fat Lamb Drinks and Prices',
    excerpt: 'Searching for fat little lamb? The brand is Little Fat Lamb. We stock Fantasy, Strawberry Lime and Creaming Soda in the cider collection. See prices and delivery.',
    category: 'Buying Guide',
    image: '/images/blog/fat-little-lamb-cider-guide.webp',
    primaryKeyword: 'fat little lamb',
    relatedSubcategory: 'cider',
    lead: `Fat little lamb is how many people remember the name, and the brand on the label is Little Fat Lamb. It is a range of bright, sweet brewed drinks that has built a loyal following in Australia. We list three of them: ${nm(LFF)} at ${price(LFF)}, ${nm(LFS)} at ${price(LFS)} and ${nm(LFC)} at ${price(LFC)}. This guide explains the flavours, how to compare them with other ciders, how to serve them and how ordering works.`,
    takeaways: [
      `${nm(LFF)} is listed at ${price(LFF)}.`,
      `${nm(LFS)} is ${price(LFS)} and ${nm(LFC)} is ${price(LFC)}.`,
      'Always read the size and alcohol strength on the label of your pack, because they differ between products.',
      `The ${MIN} AUD minimum order applies and orders from ${FREE} AUD ship free.`,
    ],
    sections: [
      s('What is Fat Little Lamb?',
        'People search for fat little lamb when they are trying to remember the brand name. The correct name is Little Fat Lamb, a range of sweet, fruity brewed drinks with bold, colourful labels that are popular at summer parties and festivals.',
        `Our range sits in the [cider collection](${CIDER}), next to other sweet ready to drink options.`),
      s('Which Little Fat Lamb drinks do we stock?',
        `${priced(LFF)} is the fruit forward pick. ${priced(LFS)} is the tart, summery one. ${priced(LFC)} is the creaming soda, which has a sweet vanilla style.`,
        'Each product page shows the price, and the label on the pack shows the volume and alcohol strength, so check both before you plan quantities for a party.'),
      s('How much does Little Fat Lamb cost?',
        `Current prices are ${price(LFF)} for Fantasy, ${price(LFS)} for Strawberry Lime and ${price(LFC)} for Creaming Soda. These are the prices you pay for the product, with delivery added at checkout when your cart is under ${FREE} AUD.`,
        `A single product may sit under the ${FREE} AUD free delivery line, so mixing two or three flavours in one order is the cheapest way to reach it.`),
      s('Which flavour should you try first?',
        'If you like sweet fruit drinks, start with Fantasy. If you prefer something sharper, Strawberry Lime balances the sugar with citrus. Creaming Soda is for people who grew up on the old fashioned soft drink and want a grown up version.',
        'Chill all of them well. A warm sweet drink can taste syrupy, while a very cold one tastes crisp.'),
      s('How should you serve Little Fat Lamb?',
        'Serve it very cold. Pour over ice into a tall glass, and add a few frozen berries or a slice of lime. The ice keeps the drink cold without watering it down too fast.',
        'Creaming soda is also nice poured over a scoop of vanilla ice cream for an adult float.'),
      s('How much do you need for a party?',
        'Work out how many drinks each guest is likely to have, then divide by the number of standard drinks in your pack. The label shows the number of standard drinks, which is the figure to use rather than the number of bottles or cans.',
        'Offer water and soft drinks too, and make sure there is food on the table.'),
      s('How does Little Fat Lamb compare with other ciders?',
        `Little Fat Lamb is sweeter and more candy-like than a traditional apple cider. If you prefer a classic apple style, browse the rest of the [cider collection](${CIDER}), which also has Rekorderlig and other brands.`,
        'A fair way to compare drinks is price per standard drink, alcohol percentage and sweetness, all of which you can read from the product page and label.'),
      s('What food goes with fruity brewed drinks?',
        'Sweet drinks work with salty, fried and spicy food: chips, chicken wings, tacos, halloumi and a barbecue with sticky sauces. The sweetness cools the heat and the fizz cleans the palate.',
        'Avoid pairing them with very sweet desserts, because the drink then tastes flat.'),
      s('How should you store it?',
        'Keep unopened packs in a cool, dry spot out of the sun. Heat speeds up flavour loss and sugary drinks can taste cooked if they are stored warm. Chill what you plan to drink in the fridge or an ice tub.',
        'Do not freeze it, because the contents expand and the container can split.'),
      s('Is Little Fat Lamb a good gift?',
        'It suits a summer party or a housewarming for an adult who enjoys sweet drinks. Mixed flavours make a better present than a single one.',
        'If you want a more traditional option, see the [Australian beer collection](' + AUSBEER + ').'),
      s('How does ordering work?', ORDER,
        `Some packs are heavy, so pick a delivery address where an adult can carry and sign for them. ${DELIVERY}.`),
    ],
    faqs: [
      qa('Is it fat little lamb or Little Fat Lamb?', 'The brand is Little Fat Lamb. People often search for fat little lamb because the words are easy to swap.'),
      qa('How much does it cost?', `${nm(LFF)} is ${price(LFF)}, ${nm(LFS)} is ${price(LFS)} and ${nm(LFC)} is ${price(LFC)}, as listed on the product pages.`),
      qa('How strong is it?', 'Strength differs by product. The alcohol percentage is printed on the label, so check it before you serve.'),
      qa('Where do I find it in the shop?', `In the [cider collection](${CIDER}).`),
      qa('Is delivery free?', `From ${FREE} AUD. Below that, delivery is ${FEE} AUD and the minimum order is ${MIN} AUD.`),
    ],
    outbound: [wiki('Cider', 'Cider'), wiki('Alcopop', 'Alcopops'), HEALTH],
  }),

  newGuide({
    ...D,
    slug: 'vb-cans-victoria-bitter-guide',
    title: 'VB Cans: Victoria Bitter Case and Block Prices in Australia',
    seoTitle: 'VB Cans: Victoria Bitter Case and Block Price Guide',
    excerpt: 'VB cans explained: a 24 can case, a 30 can block and a 4 x 6 bottle case of Victoria Bitter, with real prices, per can cost and delivery from Sydney.',
    category: 'Buying Guide',
    image: '/images/blog/vb-cans-victoria-bitter-guide.webp',
    primaryKeyword: 'vb cans',
    relatedSubcategory: 'australian-beer',
    lead: `VB cans are one of the most recognised beer packs in Australia, and Victoria Bitter is a staple of barbecues, cricket and long weekends. We stock ${nm(VBC)} at ${price(VBC)} for 24 cans, ${nm(VBB)} at ${price(VBB)} for a block of 30 cans and ${nm(VBS)} at ${price(VBS)} for the bottle case. This guide compares the packs, works out the cost per can and explains how ordering works.`,
    takeaways: [
      `${nm(VBC)} is ${price(VBC)} for 24 cans of 375ml, about ${each(VBC, 24)} a can.`,
      `${nm(VBB)} is ${price(VBB)} for 30 cans, about ${each(VBB, 30)} a can.`,
      `${nm(VBS)} is ${price(VBS)} for 24 bottles of 375ml, about ${each(VBS, 24)} a bottle.`,
      `The ${MIN} AUD minimum order applies and orders from ${FREE} AUD ship free.`,
    ],
    sections: [
      s('What are VB cans?',
        'VB is short for Victoria Bitter, an Australian lager that has been brewed in Melbourne since the 1890s. The name says bitter, but it is a golden lager with a firm hop bite, and it is one of the best selling beers in the country.',
        `Cans are the everyday pack, and we list them in the [Australian beer collection](${AUSBEER}).`),
      s('Which VB cans pack do we stock?',
        `${priced(VBC)} is the standard case of 24 cans. ${priced(VBB)} is a bigger block of 30 cans for a crowd.`,
        'Both packs hold 375ml cans, so you can compare them by price per can without worrying about volume.'),
      s('How much does each VB can cost?',
        `The 24 can case at ${price(VBC)} works out at ${each(VBC, 24)} a can. The 30 can block at ${price(VBB)} works out at ${each(VBB, 30)} a can, so the block is the cheaper way to buy if you will drink the extra cans.`,
        `The bottle case at ${price(VBS)} for 24 bottles comes to ${each(VBS, 24)} each, which is a little more than the cans.`),
      s('Is a VB long neck available?',
        'A long neck usually means a 750ml bottle, and we do not list that size. Our bottle option is the 4 x 6 pack of 375ml bottles, which are the smaller stubby size.',
        `If you prefer glass, the ${nm(VBS)} case is the one to choose. If you prefer cold and portable, take the cans.`),
      s('How does VB taste?',
        'Expect a light gold colour, a clean malt body and a moderate bitterness that finishes dry. It is easy to drink cold, which is why it is a favourite for hot afternoons.',
        'It is a session beer, designed to be sipped through a long day rather than analysed.'),
      s('How should you serve VB cans?',
        'Cold is best, around three to four degrees. A tub of ice and water chills cans in about twenty minutes. Pour into a clean glass if you want to taste the hops, or drink from the can if you are outdoors.',
        'Do not freeze the cans, because the beer expands and the can can burst.'),
      s('How many VB cans do you need for an event?',
        'A rule of thumb is two beers per guest in the first two hours and one per hour after. For twelve guests across five hours, that is about 60 beers, so two cases of 24 plus a block of 30 is a good plan if beer is the main drink.',
        `Add water, soft drinks and food. Our [lager collection](${LAGER}) has other beers if you want variety.`),
      s('What food goes with VB?',
        'A lager of this style suits grilled meat, sausages, burgers, fish and chips and anything fried. The bitterness cuts through fat and the cold fizz refreshes the palate.',
        'It is also good with spicy snacks, where a sweeter drink would taste cloying.'),
      s('How do you store VB cans?',
        'Keep unopened cans in a cool, dark place. Light and heat age beer quickly, and warm storage over a few weeks dulls the hop flavour. Check the best before date on the pack.',
        'Refrigerate what you plan to drink and keep the rest in the carton.'),
      s('Are VB cans a good gift?',
        'A case is a classic present for a barbecue host or a mate who is moving house. Pair it with a bag of ice and a bottle opener for the bottle version.',
        `For a bigger gesture, add a bottle from the [Irish whiskey collection](${IRISH}).`),
      s('How does ordering work?', ORDER,
        `A 30 can block is heavy, so choose an address where an adult can carry and sign for it. ${DELIVERY}.`),
    ],
    faqs: [
      qa('How much is a case of VB cans?', `${nm(VBC)} is ${price(VBC)} for 24 cans of 375ml.`),
      qa('How many cans are in the block?', `${nm(VBB)} holds 30 cans of 375ml and costs ${price(VBB)}.`),
      qa('Do you sell VB long necks?', 'No. Our bottle option is the 4 x 6 pack of 375ml bottles.'),
      qa('What does VB stand for?', 'VB stands for Victoria Bitter, an Australian lager brewed in Melbourne.'),
      qa('Is delivery free?', `From ${FREE} AUD. Below that, delivery is ${FEE} AUD and the minimum order is ${MIN} AUD.`),
    ],
    outbound: [wiki('Victoria_Bitter', 'Victoria Bitter'), wiki('Lager', 'Lager'), HEALTH],
  }),

  newGuide({
    ...D,
    slug: 'red-bull-250ml-mixers-guide',
    title: 'Red Bull 250ml Cans: Mixer Guide and How to Order',
    seoTitle: 'Red Bull 250ml Cans: Mixer Guide and Delivery',
    excerpt: 'Red Bull 250ml cans at our online bottle shop, with other mixers such as MTV Up and San Pellegrino. See drink ideas, serving tips and delivery in Australia.',
    category: 'Buying Guide',
    image: '/images/blog/red-bull-250ml-mixers-guide.webp',
    primaryKeyword: 'red bull 250ml',
    relatedSubcategory: 'mixers-water-condiments',
    lead: `Red Bull 250ml is the small can that most people pick up at the bottle shop when they want a mixer for vodka. We list ${nm(RB)} in our mixers collection at ${price(RB)}, alongside other energy drinks and sparkling waters. This guide covers what you get, how people use the 250ml size as a mixer, what else we stock and how ordering works from Sydney, with a reminder about drinking responsibly.`,
    takeaways: [
      `${nm(RB)} is listed at ${price(RB)}; check the pack size on the product page before you order.`,
      `Other mixers in the range include ${nm(MTV)} and ${nm(SPP)}.`,
      'Energy drinks can hide how much alcohol you have had, so measure your spirits and pace yourself.',
      `The ${MIN} AUD minimum order applies and orders from ${FREE} AUD ship free.`,
    ],
    sections: [
      s('What is Red Bull 250ml?',
        'Red Bull is an energy drink sold in a slim 250ml can, which is the size most Australians know best. It is carbonated, sweet and sold cold at almost every bottle shop and servo.',
        `We list it in our [mixers collection](${MIXERS}) so you can add it to a spirit order.`),
      s('Which Red Bull do we stock?',
        `${named(RB)} is the 250ml can at ${price(RB)}. Pack sizes can change, so look at the product page for the number of cans in the order before you add it to the cart.`,
        'The 250ml can is the size that suits mixing, because it holds a full drink without going flat.'),
      s('Red Bull and vodka',
        `The best known mix is Red Bull and vodka. Pour 30ml of vodka over ice and top with a 250ml can. ${priced(ABS)} is a clean, neutral vodka that suits the sweetness of the drink. See the [vodka collection](${VODKA}) for more brands.`,
        'Measure the vodka rather than free pouring. The sweet, fizzy taste of an energy drink makes it easy to drink faster than you intend.'),
      s('Why is the 250ml can popular for mixing?',
        'A 250ml can is the right volume for one drink: it fills a tall glass with the standard 30ml of spirit and leaves room for ice. Larger cans make weaker drinks if you split them, and the 250ml can is easy to chill in bulk.',
        'It also stores neatly in a cooler or a bar fridge.'),
      s('What other energy drinks and mixers do we stock?',
        `${priced(MTV)} is another energy drink in a 330ml can, and ${priced(SPP)} is a sparkling water for people who prefer a lighter mixer. The rest of the range includes soda water, cola and ginger beer.`,
        `Browse the full [mixers collection](${MIXERS}) and the [ginger beer collection](${GINGER}) to build a complete order.`),
      s('Is it safe to mix energy drinks with alcohol?',
        'Health authorities advise caution. Caffeine can make you feel more alert than you are, which can lead you to drink more or to misjudge how impaired you are. It is best to pace yourself, drink water between drinks and never drive after drinking.',
        'For official guidance, read the Australian Department of Health pages on alcohol linked below.'),
      s('How should you serve a Red Bull mixer?',
        'Chill the can for at least three hours. Fill a tall glass with ice, pour the spirit, then add the can slowly to keep the fizz. Do not stir hard, because that releases the gas.',
        'A wedge of lime is a simple garnish that adds some freshness.'),
      s('How many cans do you need for a party?',
        'Plan on one can for every drink that will contain a spirit. For twelve guests who will have three mixed drinks, that is 36 cans. Add water and non-alcoholic options for anyone who is not drinking or wants a break.',
        'Order a few spare cans because mixers run out faster than spirits.'),
      s('What spirits suit an energy drink mixer?',
        `Vodka is the classic choice, but some people mix with rum or Jagermeister. For a vodka based party order, look at the [vodka premix collection](${PREMIX}) too, which saves mixing at all.`,
        'Always match the strength of the spirit with the sweetness of the mixer and drink slowly.'),
      s('How should you store the cans?',
        'Keep cans in a cool place away from direct sun. Heat shortens the life of the flavour, and a can that has been warm for a long time tastes flat. Chill what you will drink and keep the rest in the carton.',
        'Check the best before date on the pack.'),
      s('How does ordering work?', ORDER,
        `${DELIVERY}. Mixers add weight to a parcel, so choose an address where an adult can carry and sign for it.`),
    ],
    faqs: [
      qa('How much is Red Bull 250ml?', `${nm(RB)} is listed at ${price(RB)}. Check the pack size on the product page.`),
      qa('Can I buy mixers with spirits in one order?', `Yes. Add spirits and mixers to the same cart. The minimum order is ${MIN} AUD.`),
      qa('Do you sell other energy drinks?', `Yes, including ${nm(MTV)}. See the [mixers collection](${MIXERS}).`),
      qa('Is it safe to mix Red Bull with alcohol?', 'Take care. Caffeine can hide how drunk you feel, so measure drinks, pace yourself and never drive after drinking.'),
      qa('Is delivery free?', `From ${FREE} AUD. Below that, delivery is ${FEE} AUD.`),
    ],
    outbound: [wiki('Red_Bull', 'Red Bull'), wiki('Energy_drink', 'Energy drinks'), HEALTH],
  }),
];
