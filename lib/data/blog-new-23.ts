import { newGuide } from '@/lib/data/blog-new-helpers';
import { item, priced, price, named, s, qa, DELIVERY, SAVE, MIN, FREE, FEE, HEALTH, wiki } from '@/lib/data/blog-buyer-helpers';

// Scheduled batch of 5, 30 December 2026 (blog every 2 days).
const D = { date: 'December 30, 2026', updated: '2026-12-30' };
const ORDER = `The minimum order is ${MIN} AUD. Delivery is ${FEE} AUD under ${FREE} AUD and free from ${FREE} AUD. ${SAVE}. Orders are for adults aged 18 and over, and someone of legal age needs to receive the parcel. Read the [shipping page](/shipping/) and the [refund policy](/refund-policy/) before you check out.`;
const SCOTCH = '/shop/whisky/collection/scotch-whisky/';
const LAGER = '/shop/beer-premix-wine/collection/lager/';
const IMPORTED = '/shop/beer-premix-wine/collection/imported-beer/';
const PREMIX = '/shop/beer-premix-wine/collection/vodka-premix/';
const LIQUEUR = '/shop/spirit/collection/liqueur/';
const BAILEYS = '/shop/spirit/collection/baileys-irish-cream/';
const CINNAMON = '/shop/spirit/collection/cinnamon-liqueur/';
const NONALC = '/shop/beer-premix-wine/collection/non-alcoholic-beer/';

const nm = (slug: string) => item(slug).name;

// Blue Label
const B7 = 'johnnie-blue-700ml-scotch-whisky';
const B2 = 'johnnie-blue-200ml-scotch-whisky';
const JWB = 'johnnie-walker-black-50ml-scotch-whisky';
const KG5 = 'johnnie-walker-king-george-v-rare-edition';

// Hard Rated
const HR = 'hard-rated-30-pack-vodka-premix';
const MOJ = '24-ice-mojito-vodka-premix';
const SMI = 'smirnoff-ice-original-pre-mix-vodka-case-bottles';
const LIM = '24-ice-limoncello';

// Budweiser
const BUD = 'budweiser-330ml-lager';
const COR = 'corona-brown-box-355-bottles-lager';
const HEI = 'heineken-500ml-lager';
const PER = 'peroni-nastro-6pack-lager';
const KIR = 'kirin-ichiban-japanese-beer-case-4-x-6-bottles';
const HZ = 'heineken-zero-cans-330ml-non-alcoholic-beer';

// Peach and butterscotch
const SPP = 'sour-puss-sour-peach-blended-liqueur';
const GGP = 'grey-goose-essences-peach-rosemary-french-vodka';
const GOLD = 'goldschlager-cinamon-schnapps-cinnamon-liqueur';
const GOLD5 = 'goldschlager-50ml-cinnamon-liqueur';
const MAV = 'maverick-cowboy-butterscotch-750ml-baileys-irish-cream';
const MAVL = 'maverick-cowboy-butterscotch-1750ml-baileys-irish-cream';
const BAI = 'baileys-700-baileys-irish-cream';
const BAI1 = 'baileys-1l-baileys-irish-cream';
const SHER = 'sheridans-1l-baileys-irish-cream';
const KAH = 'kahlua-liqueur';
const DIS = 'disaronno-amaretto-originale';
const D9 = 'saint-d9-sparkling-peach-zero-sugar';

export const NEW_GUIDES_23 = [
  newGuide({
    ...D,
    slug: 'cost-of-blue-label-johnnie-walker-guide',
    title: 'Cost of Blue Label: Johnnie Walker Blue Label Price in Australia',
    seoTitle: 'Cost of Blue Label: Johnnie Walker Blue Price AU',
    excerpt: 'The cost of Blue Label in Australia explained: our Johnnie Walker Blue 700ml and 200ml prices, what you pay for, how to compare offers and how delivery works.',
    category: 'Buying Guide',
    image: '/images/blog/cost-of-blue-label-johnnie-walker-guide.webp',
    primaryKeyword: 'cost of blue label',
    relatedSubcategory: 'scotch-whisky',
    lead: `The cost of Blue Label depends on the bottle size and where you buy it, so it pays to compare before you order. Johnnie Walker Blue Label is the top blend in the Johnnie Walker range, and we list ${nm(B7)} at ${price(B7)} AUD and ${nm(B2)} at ${price(B2)} AUD. This guide explains what the blend is, what you are paying for, how to compare a price fairly, how to think about gifting, how to store and serve it, and how delivery from our Sydney online bottle shop works.`,
    takeaways: [
      `We list Johnnie Walker Blue Label at ${price(B7)} for the 700ml bottle and ${price(B2)} for the 200ml bottle.`,
      'Blue Label is a blended Scotch with no age statement, so you are paying for the rarity of the casks and the blending, not a number of years.',
      'Compare the same size, the same year of packaging and the delivery fee before you decide which offer is cheaper.',
      `The ${MIN} AUD minimum order applies and orders from ${FREE} AUD ship free.`,
    ],
    sections: [
      s('What is Johnnie Walker Blue Label?',
        'Johnnie Walker Blue Label is a blended Scotch whisky made by Johnnie Walker, the Scottish brand that grew out of a grocery shop opened by John Walker in Kilmarnock in 1820. It sits at the top of the core Johnnie Walker range, above Red, Black, Double Black, Green and Gold.',
        'A blended Scotch combines malt whisky and grain whisky from several distilleries. Blue Label is made from a small selection of rare and aged casks, and the blenders choose them for a rich, smooth, slightly smoky style instead of a particular age.'),
      s('How much is the cost of Blue Label in Australia?',
        `Our current prices are ${priced(B7)} for the full size bottle and ${priced(B2)} for the small bottle. Prices are read straight from the shop, so the figures in this guide always match the product page.`,
        'Other retailers may show a different number on a given day, because bottle shops run promotions and change prices through the year. The only fair comparison is the same size, the same stock and the same delivery terms.'),
      s('Why does Blue Label cost more than other Johnnie Walker blends?',
        'Several things push the price up. The casks used for a blend like this are scarce, the blending takes skill and time, and a premium bottle and presentation add to the cost of making each unit.',
        `The range also climbs in steps. You can see the lower end of the family in ${named(JWB)}, which is listed at ${price(JWB)} for a 50ml serve, and the top end in editions such as ${named(KG5)}.`),
      s('Is the 700ml or the 200ml bottle better value?',
        'The 700ml bottle is the standard size and the one most people buy as a gift or for a collection. It holds roughly 22 standard drinks at 40 percent alcohol, so it suits a long run of special occasions.',
        `The 200ml bottle is a low commitment way to try the blend before you spend more. At about six standard drinks it is also an easy gift for someone who enjoys Scotch but already owns a full bottle. See ${priced(B2)} on its own page.`),
      s('How do you compare prices fairly?',
        'Check the bottle size first, then whether the price includes a gift box, then the delivery fee and the minimum order. A bottle that looks cheaper can end up costing more once postage is added.',
        `With us the minimum order is ${MIN} AUD, delivery is ${FEE} AUD and orders from ${FREE} AUD ship free, so adding one more bottle to reach the free delivery level can lower your cost per bottle.`),
      s('Is Blue Label a good gift?',
        'It is one of the most recognised gift bottles in Scotch, and the square bottle and presentation make it look the part. It suits a milestone birthday, a retirement, a wedding or a thank you for a business partner.',
        `If you want a lower spend, pair a smaller bottle with a quality glass. If you want to give something with more variety, compare the options in the [Scotch whisky collection](${SCOTCH}) before you decide.`),
      s('What does Blue Label taste like?',
        'Johnnie Walker describes Blue Label as smooth and rich, with notes of dried fruit, honey, a little spice and a gentle wisp of smoke. The finish is long, and the whisky is soft enough to drink neat.',
        'Taste is personal, so use these as a guide only. If you like smoky Islay whisky, you may find Blue Label gentler. If you prefer fruity Speyside styles, you may find it a little smokier than you expect.'),
      s('How should you serve it?',
        'Pour it neat or with a few drops of water in a tulip shaped glass so the aromas gather. Give it a minute to open up, and take small sips so you notice how the flavour changes.',
        'A premium blend like this is not usually used in a highball or a strong cocktail. If you want to mix, keep it simple, such as one cube of ice, so the character is not buried.'),
      s('How should you store the bottle?',
        'Keep the bottle upright, out of direct sunlight and away from heat, in a cool, steady spot such as a cupboard or a drinks cabinet. Whisky does not age in the bottle, so an unopened bottle does not improve with time.',
        'Once opened, whisky keeps its flavour for a good while if the cap is tight, though very long storage with a lot of air in the bottle can dull the aromas. Keep the box if you plan to give or sell the bottle later.'),
      s('How do you know the bottle is genuine?',
        'Buy from a licensed seller that you can contact, and check that the seal, label, lot number and spelling look clean and consistent. Be wary of a price that is far below the usual range for the size.',
        `We ship from Sydney, and you can ask about stock or condition before you order. You can also read about the brand's background on the [Johnnie Walker Wikipedia page](https://en.wikipedia.org/wiki/Johnnie_Walker), and about another popular blended Scotch in our [Chivas guide](/blog/chivas-whisky-chivas-guide/).`),
      s('What other Scotch should you compare?',
        `If the cost of Blue Label is above your budget, look at other blended Scotch and single malt in the [Scotch whisky collection](${SCOTCH}). For a smooth blended malt at a lower spend, read our [Monkey Shoulder guide](/blog/monkey-shoulder-whiskey-guide/).`,
        'A good rule is to decide the budget first, then the style, then the size. That order stops you from stretching to a bottle that does not suit the person you are buying for.'),
      s('How does delivery work?',
        `${DELIVERY}. We ship from Sydney by insured express courier, and an adult aged 18 or over must sign for the parcel.`,
        'Choose an address where someone will be home, such as a workplace, so a valuable bottle is not left on a doorstep. Most metro addresses in Sydney and Melbourne take one to two business days.'),
      s('How does ordering work?', ORDER,
        'If you have a question about stock before you buy, contact us and we will confirm it.'),
    ],
    faqs: [
      qa('What is the cost of Blue Label at Doctors of Whisky?', `The 700ml bottle is ${price(B7)} AUD and the 200ml bottle is ${price(B2)} AUD at the time of writing. The product pages always show the current price.`),
      qa('Does Blue Label have an age statement?', 'No. It is sold without an age statement, which means the blend is chosen for its character and the rarity of the casks, not for a number of years.'),
      qa('How many standard drinks are in a 700ml bottle?', 'A 700ml bottle at 40 percent alcohol holds about 22 standard drinks. Check the label on your own bottle for the exact figure.'),
      qa('Is there a cheaper way to try Blue Label?', `Yes. The 200ml bottle at ${price(B2)} AUD lets you try the blend without buying the full size bottle.`),
      qa('Can Blue Label be delivered across Australia?', `Yes. Delivery is ${FEE} AUD under ${FREE} AUD and free from ${FREE} AUD, with a ${MIN} AUD minimum order, and an adult must sign for the parcel.`),
    ],
    outbound: [wiki('Johnnie_Walker', 'Johnnie Walker'), wiki('Scotch_whisky', 'Scotch whisky'), HEALTH],
  }),

  newGuide({
    ...D,
    slug: 'hard-rated-10-pack-vodka-premix-guide',
    title: 'Hard Rated 10 Pack: Vodka Premix Pack Sizes, Price and Delivery',
    seoTitle: 'Hard Rated 10 Pack: Vodka Premix Sizes and Price',
    excerpt: 'Looking for a Hard Rated 10 pack? See which pack size we list, what it costs, how many drinks to plan for a party and how delivery works across Australia.',
    category: 'Buying Guide',
    image: '/images/blog/hard-rated-10-pack-vodka-premix-guide.webp',
    primaryKeyword: 'hard rated 10 pack',
    relatedSubcategory: 'vodka-premix',
    lead: `Many people search for a Hard Rated 10 pack when they want a small box of ready to drink vodka premix. At the moment we list the larger ${nm(HR)} at ${price(HR)} AUD, not a ten can box. This guide explains how pack sizes work, how to decide how many drinks you need for a party, how to compare cost per can, how to keep the cans cold and how delivery from our Sydney online bottle shop works.`,
    takeaways: [
      `We list ${nm(HR)} at ${price(HR)} AUD. We do not currently list a 10 pack, so check the product page for the current pack.`,
      'Work out your drinks by guests, hours and a sensible pace, then round up to a full pack so nobody runs dry.',
      'Compare cost per can, not cost per box, because pack sizes differ between shops.',
      `The ${MIN} AUD minimum order applies and orders from ${FREE} AUD ship free.`,
    ],
    sections: [
      s('What is a Hard Rated 10 pack?',
        'A 10 pack is a small carton of ten ready to drink cans, and shoppers use the phrase to find a box that is easy to carry to a barbecue or a beach. Hard Rated is a vodka premix brand, which means the vodka and mixer are already combined in the can.',
        'Pack sizes vary between brands and between retailers, and a brand may sell 10, 24 and 30 can boxes at different times. The best habit is to read the pack size on the product page before you pay.'),
      s('Do we sell a Hard Rated 10 pack?',
        `Not at the moment. What we list is ${priced(HR)}, which is a larger pack for gatherings, shared houses and events.`,
        `If a smaller carton is what you need, browse the [vodka premix collection](${PREMIX}) to compare other cans and cases that we do stock, and contact us if you want to know whether a smaller pack is coming.`),
      s('How many drinks do you need for a party?',
        'A common planning rule is two drinks per guest for the first hour and one drink an hour after that. For a four hour party with twelve adults, that is about 24 plus 36, which is 60 drinks, and you can adjust it for your crowd.',
        'Round up to full packs, keep water and non alcoholic drinks on the table, and plan for guests who do not drink. It is far easier to store a spare pack than to find a bottle shop at the last minute.'),
      s('How do you compare cost per can?',
        'Divide the pack price by the number of cans. A 10 pack at one price and a 30 pack at another are only comparable once you know the price of a single can.',
        `At the catalogue price the cost for ${named(HR)} is ${price(HR)} AUD for the whole case. Divide that by the cans in the pack on the product page to get your own figure, and compare it to the premix cans from other brands.`),
      s('What is a vodka premix?',
        'A vodka premix is a ready to drink bottle or can that combines vodka with a mixer such as lemon, lime, cola or fruit flavours. It saves you from buying a spirit, a mixer and ice separately.',
        `The trade off is that you cannot change the strength or flavour of the drink. If you like to adjust your own serves, compare it with a bottle from the [vodka collection](/shop/spirit/collection/vodka/) and a bottle of mixer.`),
      s('How strong are premix cans?',
        'Premix cans vary, and the label shows the alcohol by volume and the number of standard drinks in each can. A standard drink holds 10 grams of alcohol, so a can with more than one standard drink counts as more than one drink.',
        'Read the can before you pour a second round. When you plan a party, count standard drinks, not cans, so that the pace stays sensible for the whole night.'),
      s('Which other premix cans do we stock?',
        `We list a range of ready to drink cans and bottles in the [vodka premix collection](${PREMIX}). Examples include ${named(MOJ)} at ${price(MOJ)} AUD, ${named(LIM)} at ${price(LIM)} AUD and ${named(SMI)} at ${price(SMI)} AUD.`,
        'Mixing two or three brands in the same order gives guests a choice, and it helps you see which flavour disappears first before your next party.'),
      s('How should you chill the cans?',
        'Cans cool fastest in a tub of ice and water, which chills them in around 15 to 20 minutes, much faster than a fridge shelf. Add a handful of salt to the water for a quicker chill.',
        'Keep a spare box in the fridge before the party starts so the first round is cold, and refill the tub as guests drink. Never freeze a sealed can for long, because the contents expand and the can can burst.'),
      s('Can you take premix cans to the beach or park?',
        'Rules differ by council, and many beaches, parks and public places in Australia have alcohol bans or restrictions. Check the local rules before you pack the esky.',
        'Always carry water and food, plan your trip home, and never drive after drinking. The same applies at a friend\'s house, where a spare bed or a booked ride makes the night safer.'),
      s('Is it a good idea to buy in bulk?',
        'Buying a larger pack is often the lower cost per can, and it saves reordering. It makes the most sense for a known event such as a birthday, a wedding afternoon or a long weekend away.',
        `Our delivery is ${FEE} AUD under ${FREE} AUD and free from ${FREE} AUD, so combining a pack with a few other bottles in one order can bring the delivery cost down. Compare other formats such as the [Corona and lager cases](${LAGER}) if your guests prefer beer.`),
      s('How does delivery work?',
        `${DELIVERY}. We ship from Sydney by insured express courier, and an adult aged 18 or over must sign for the parcel.`,
        'Choose an address where someone will be home, such as a workplace, because a heavy case cannot be left on a doorstep. Order a few days ahead of an event so a delay does not leave you short.'),
      s('How does ordering work?', ORDER,
        'If you have a question about pack size or stock before you buy, contact us and we will confirm it.'),
    ],
    faqs: [
      qa('Do you sell a Hard Rated 10 pack?', `Not at the moment. We list ${nm(HR)} at ${price(HR)} AUD, and the product page shows the pack size and stock.`),
      qa('How many cans should I buy for a party?', 'A simple rule is two drinks per guest in the first hour and one an hour after that, then round up to a full pack.'),
      qa('How do I work out the cost per can?', 'Divide the pack price by the number of cans on the product page, and use the same method on every brand you compare.'),
      qa('Can I mix Hard Rated with other premix brands in one order?', `Yes. Add other cans from the [vodka premix collection](${PREMIX}) to the same order and the delivery rules apply to the total.`),
      qa('How fast is delivery?', `Delivery is ${FEE} AUD under ${FREE} AUD and free from ${FREE} AUD, with metro Sydney and Melbourne usually taking one to two business days.`),
    ],
    outbound: [wiki('Alcopop', 'Alcopop'), wiki('Standard_drink', 'Standard drink'), HEALTH],
  }),

  newGuide({
    ...D,
    slug: 'budweiser-beer-guide',
    title: 'Budweiser Beer: Taste, Alcohol, Food Pairings and Where to Buy',
    seoTitle: 'Budweiser Beer: Taste, Pairings and Where to Buy',
    excerpt: 'A guide to Budweiser beer: what it tastes like, how it is made, how to serve it, what to eat with it and how to buy it online with delivery across Australia.',
    category: 'Buying Guide',
    image: '/images/blog/budweiser-beer-guide.webp',
    primaryKeyword: 'budweiser beer',
    relatedSubcategory: 'lager',
    lead: `Budweiser beer is one of the best known American style lagers in the world, with a light body, a crisp finish and an easy, clean taste. We list ${nm(BUD)} at ${price(BUD)} AUD, and it sits in our lager range next to Corona, Heineken and Peroni. This guide explains how Budweiser is made, what it tastes like, how to serve it, which foods suit it, how it compares with other lagers and how delivery from our Sydney online bottle shop works.`,
    takeaways: [
      `We list ${nm(BUD)} at ${price(BUD)} AUD. Check the product page for the pack size and stock.`,
      'Budweiser is a light, crisp lager brewed with rice as well as barley malt, and it is best served very cold.',
      'It pairs well with burgers, barbecue, salty snacks and spicy food.',
      `The ${MIN} AUD minimum order applies and orders from ${FREE} AUD ship free.`,
    ],
    sections: [
      s('What is Budweiser beer?',
        'Budweiser is a pale lager first brewed in St. Louis, Missouri, in 1876 by Adolphus Busch and Carl Conrad. It is now part of the Anheuser-Busch group, and it is sold in more than 80 countries, so the name is known almost everywhere.',
        'It is an American style lager, which means it is light in colour and body, lightly hopped and built to be easy to drink. It is a very different style from a hoppy pale ale or a heavy stout.'),
      s('How is Budweiser made?',
        'The brewers use barley malt, rice, water, hops and yeast. The rice lightens the body and gives a clean, crisp finish, and the beer is lagered, which means it is matured cold for a period before packaging.',
        'The brand also talks about beechwood ageing, where the beer is conditioned on beechwood chips in the tank to help the yeast settle and give a smooth finish. Check the label or the brand for the details of any given pack.'),
      s('What does Budweiser taste like?',
        'Expect a pale gold colour, a light malt sweetness, a hint of grain, a gentle hop bitterness and a quick, clean finish. It is not designed to be complex, and that is its appeal on a warm day.',
        'If you prefer more flavour, a fuller lager or a pale ale may suit you better. If you want a cold beer with little bitterness that does not get in the way of food, Budweiser does the job.'),
      s('How do you buy Budweiser beer online?',
        `Our listing is ${priced(BUD)}. Open the product page for the pack size, the current price and the stock, then add it to your cart with any other bottles you need.`,
        `Because the minimum order is ${MIN} AUD, many buyers add a second case or a spirit to reach it. Orders from ${FREE} AUD ship free by express courier.`),
      s('What temperature should you serve it at?',
        'Serve Budweiser very cold, at around 3 to 5 degrees Celsius, which is the usual fridge temperature. Cold temperatures keep the light flavours crisp and refreshing.',
        'If a beer warms up in the glass or the bottle, the grain and sweetness become more noticeable. Pour the beer into a clean glass or drink it from the bottle, and keep spare bottles in the fridge or a tub of ice.'),
      s('What food goes well with it?',
        'Light lagers are made for casual food. Think burgers, hot dogs, fried chicken, sausages and chips, as well as barbecue chicken and ribs.',
        'The carbonation and crisp finish also cut through salty and spicy dishes such as nachos, wings and tacos, and the light body does not overpower fish and chips or a seafood platter.'),
      s('How does it compare with other lagers we stock?',
        `We list several lagers in the [lager collection](${LAGER}), including ${named(COR)} at ${price(COR)} AUD, ${named(HEI)} at ${price(HEI)} AUD and ${named(PER)} at ${price(PER)} AUD.`,
        'Corona is lighter and often served with a wedge of lime. Heineken has a firmer hop bitterness, and Peroni has a crisp Italian lager style. Budweiser sits closest to a classic American lager, so it suits drinkers who like a sweeter, smoother pour.'),
      s('What about imported and Japanese beer?',
        `If you want to try something different, browse the [imported beer collection](${IMPORTED}). It includes ${named(KIR)} at ${price(KIR)} AUD, a Japanese lager that is crisp and clean and works well with sushi and fried food.`,
        'Trying two or three styles side by side is a good way to find your favourite, and it makes a good activity for a casual night with friends.'),
      s('Is there a non alcoholic option?',
        `Yes. If some guests are driving or do not drink, add a case of ${named(HZ)} at ${price(HZ)} AUD to the same order. You can find more in the [non alcoholic beer collection](${NONALC}).`,
        'Offering a good alcohol free beer next to the lager keeps everyone included, and it is a thoughtful touch for any party or barbecue.'),
      s('How should you store beer?',
        'Store beer upright in a cool, dark place, away from sunlight and heat. Light and warmth can spoil the flavour of beer, and a pantry or cupboard is better than a sunny garage.',
        'Drink it within the best before date on the pack, keep it cold when you can, and avoid moving it between hot and cold places many times, because that can affect the taste.'),
      s('How does delivery work?',
        `${DELIVERY}. We ship from Sydney by insured express courier, and an adult aged 18 or over must sign for the parcel.`,
        'Choose an address where someone will be home, such as a workplace, because a case of beer is heavy and cannot safely be left on a doorstep.'),
      s('How does ordering work?', ORDER,
        'If you have a question about pack size or stock before you buy, contact us and we will confirm it.'),
    ],
    faqs: [
      qa('What kind of beer is Budweiser?', 'Budweiser is a pale American style lager brewed with barley malt and rice, with a light body and a crisp finish.'),
      qa('Where can I buy Budweiser beer online?', `You can order ${nm(BUD)} from us at ${price(BUD)} AUD, with delivery across Australia.`),
      qa('How should I serve Budweiser?', 'Serve it very cold, at about 3 to 5 degrees Celsius, in a clean glass or straight from the bottle.'),
      qa('What food suits Budweiser?', 'Burgers, barbecue, fried chicken, nachos, wings and other salty or spicy food all suit a light lager.'),
      qa('Can I add other beer to the same order?', `Yes. Add lagers, imported beers or non alcoholic beer to the same order. Delivery is ${FEE} AUD under ${FREE} AUD and free from ${FREE} AUD.`),
    ],
    outbound: [wiki('Budweiser', 'Budweiser'), wiki('Pale_lager', 'Pale lager'), HEALTH],
  }),

  newGuide({
    ...D,
    slug: 'peach-schnapps-guide',
    title: 'Peach Schnapps: What It Is, Cocktails and Alternatives to Buy',
    seoTitle: 'Peach Schnapps: Cocktails and Alternatives to Buy',
    excerpt: 'What is peach schnapps? Learn how it tastes, the classic cocktails that use it, and the peach liqueurs and spirits we deliver across Australia from Sydney.',
    category: 'Buying Guide',
    image: '/images/blog/peach-schnapps-guide.webp',
    primaryKeyword: 'peach schnapps',
    relatedSubcategory: 'liqueur',
    lead: `Peach schnapps is a sweet, fruity liqueur used in classic party cocktails such as the fuzzy navel and the woo woo. We do not list a bottle labelled peach schnapps at the moment, but we do stock peach flavoured options such as ${nm(SPP)} at ${price(SPP)} AUD and ${nm(GGP)} at ${price(GGP)} AUD. This guide explains what peach schnapps is, how the drink is used, how to make four easy cocktails, which of our bottles come closest and how delivery from our Sydney online bottle shop works.`,
    takeaways: [
      'Peach schnapps is a sweet peach flavoured liqueur, not a dry spirit, and it is mainly used in mixed drinks.',
      `We do not list a bottle labelled peach schnapps. The nearest options are ${nm(SPP)} at ${price(SPP)} AUD and ${nm(GGP)} at ${price(GGP)} AUD.`,
      'Classic uses are the fuzzy navel, the woo woo and the sex on the beach.',
      `The ${MIN} AUD minimum order applies and orders from ${FREE} AUD ship free.`,
    ],
    sections: [
      s('What is peach schnapps?',
        'Peach schnapps is a sweet liqueur flavoured with peach. In Australia, the United States and many other markets, the word schnapps on a label usually means a flavoured, sweetened spirit with a moderate strength, often in the range of 15 to 25 percent alcohol.',
        'It is not the same as the dry, clear fruit brandies that are called schnaps in Germany, Austria and Switzerland. Those are strong, unsweetened and usually sipped after a meal, while the sweet peach style is mixed.'),
      s('What does peach schnapps taste like?',
        'Expect a ripe peach aroma, a sweet, syrupy body and a soft finish. Some versions taste like fresh peaches, while others lean towards the candied, tinned peach flavour that many people remember.',
        'Because it is sweet, it is normally balanced with juice, soda, lemon or a more bitter ingredient. Straight over ice it is a dessert style sipper for people with a sweet tooth.'),
      s('Do we sell peach schnapps?',
        `We do not currently list a bottle labelled peach schnapps. We do stock peach flavoured bottles, so you can still make a peach style drink at home. The closest match is ${priced(SPP)}, a sweet and tangy peach blended liqueur.`,
        `Browse the [liqueur collection](${LIQUEUR}) for other flavours, and contact us if you are looking for a particular brand of schnapps so we can tell you whether it is coming.`),
      s('How do you make a fuzzy navel?',
        'A fuzzy navel is the simplest peach schnapps cocktail. Fill a tall glass with ice, add 45 ml of peach schnapps and top with 100 to 120 ml of orange juice, then stir.',
        'Add a slice of orange as a garnish. If you do not have schnapps, a peach liqueur works the same way, but taste it first and reduce the juice if the liqueur is already very sweet.'),
      s('How do you make a woo woo?',
        'A woo woo is a vodka based version. Pour 30 ml of vodka and 30 ml of peach schnapps over ice, then top with 90 ml of cranberry juice and stir.',
        `For the vodka, a clean bottle from the [vodka collection](/shop/spirit/collection/vodka/) works well. A wedge of lime on the rim adds a little sharpness to balance the sweetness.`),
      s('How do you make a sex on the beach?',
        'This is a long, fruity cocktail. Add 30 ml of vodka, 15 to 20 ml of peach schnapps, 60 ml of orange juice and 60 ml of cranberry juice to a tall glass with ice and stir gently.',
        'It is a popular party drink because it is easy to scale up. Mix the juices in a jug, add the spirits to each glass and let guests build their own.'),
      s('What other drinks use peach?',
        'A peach spritz is easy and light. Pour 30 ml of peach liqueur into a wine glass, add ice, then top with sparkling wine or soda water and a slice of lemon.',
        'You can also add a splash to iced tea for a peach tea, or shake it with lemon juice and vodka for a peach sour. Keep the measures small, since sweet drinks are easy to over pour.'),
      s('Which of our bottles are closest to peach schnapps?',
        `${priced(SPP)} is a sweet and sour peach liqueur that works in the cocktails above. ${priced(GGP)} is a vodka with peach and rosemary flavours, which gives a more grown up, less sugary drink.`,
        `If you want a zero sugar peach option that is not a spirit, you can also see ${named(D9)}, listed at ${price(D9)} AUD for the case. Check the product page for the pack size and the label details.`),
      s('What about other schnapps style bottles?',
        `We list ${priced(GOLD)}, a cinnamon schnapps style liqueur with gold flakes, and ${named(GOLD5)} at ${price(GOLD5)} AUD in a small bottle. You can see more in the [cinnamon liqueur collection](${CINNAMON}).`,
        'Cinnamon schnapps is usually served as a shot or mixed into a hot drink. It does not replace peach in the cocktails above, but it is a good addition to a party bar.'),
      s('How should you store schnapps and liqueurs?',
        'Keep the bottle in a cool, dark place with the cap tightly closed. Sweet liqueurs keep for a long time, but heat and light can dull the colour and flavour.',
        'Once opened, a liqueur with a lower alcohol level is best used within a year or two for the freshest taste. If the colour or smell changes, it is time to replace the bottle.'),
      s('How does delivery work?',
        `${DELIVERY}. We ship from Sydney by insured express courier, and an adult aged 18 or over must sign for the parcel.`,
        'Choose an address where someone will be home, such as a workplace, so your bottles are not left on a doorstep.'),
      s('How does ordering work?', ORDER,
        'If you have a question about stock before you buy, contact us and we will confirm it.'),
    ],
    faqs: [
      qa('What is peach schnapps?', 'It is a sweet, peach flavoured liqueur that is mostly used in mixed drinks such as the fuzzy navel and the woo woo.'),
      qa('Do you sell peach schnapps?', `We do not list a bottle labelled peach schnapps. The nearest options are ${nm(SPP)} at ${price(SPP)} AUD and ${nm(GGP)} at ${price(GGP)} AUD.`),
      qa('What can I mix with peach schnapps?', 'Orange juice, cranberry juice, soda water, lemonade, sparkling wine and iced tea all work well.'),
      qa('Is schnapps the same as German schnaps?', 'No. German schnaps is a dry, strong fruit spirit, while the schnapps sold in Australia is usually a sweet, flavoured liqueur.'),
      qa('How fast is delivery?', `Delivery is ${FEE} AUD under ${FREE} AUD and free from ${FREE} AUD, with metro Sydney and Melbourne usually taking one to two business days.`),
    ],
    outbound: [wiki('Schnapps', 'Schnapps'), wiki('Fuzzy_navel', 'Fuzzy navel'), HEALTH],
  }),

  newGuide({
    ...D,
    slug: 'butterscotch-schnapps-guide',
    title: 'Butterscotch Schnapps: What It Is, Shots and Bottles to Buy',
    seoTitle: 'Butterscotch Schnapps: Shots and Bottles to Buy',
    excerpt: 'What is butterscotch schnapps? See how it tastes, how to make a buttery nipple and other easy shots, and which butterscotch and cream liqueurs we deliver.',
    category: 'Buying Guide',
    image: '/images/blog/butterscotch-schnapps-guide.webp',
    primaryKeyword: 'butterscotch schnapps',
    relatedSubcategory: 'baileys-irish-cream',
    lead: `Butterscotch schnapps is a sweet, buttery liqueur that is best known as the base of the buttery nipple shot. We do not list a bottle labelled butterscotch schnapps at the moment, but we do stock ${nm(MAV)} at ${price(MAV)} AUD, a butterscotch flavoured Irish cream, along with ${nm(BAI)} at ${price(BAI)} AUD and other cream liqueurs. This guide explains what butterscotch schnapps is, how to use it, how to make easy shots and desserts, which bottles to buy and how delivery from our Sydney online bottle shop works.`,
    takeaways: [
      'Butterscotch schnapps is a sweet liqueur with a brown sugar and butter flavour, used mainly in shots and dessert drinks.',
      `We do not list a bottle labelled butterscotch schnapps. The closest match is ${nm(MAV)} at ${price(MAV)} AUD.`,
      'The classic serve is the buttery nipple, made with butterscotch schnapps and Irish cream.',
      `The ${MIN} AUD minimum order applies and orders from ${FREE} AUD ship free.`,
    ],
    sections: [
      s('What is butterscotch schnapps?',
        'Butterscotch schnapps is a sweet liqueur flavoured to taste like butterscotch, the toffee style sweet made from brown sugar and butter. In Australia and the United States the word schnapps on a label usually means a sweetened, flavoured spirit, not the dry fruit brandy sold as schnaps in Germany.',
        'It is lower in strength than whisky or vodka and is made for mixing. You will find it behind many bars and at party tables, where it is poured into shots and dessert cocktails.'),
      s('What does it taste like?',
        'The flavour is sweet and creamy, with caramel, brown sugar and a buttery, slightly salty note. It is thick and syrupy in the glass and finishes smooth, not sharp.',
        'Because it is so sweet, a little goes a long way. Many people mix it with a cream liqueur, a coffee liqueur or cold milk to turn it into a dessert style drink.'),
      s('Do we sell butterscotch schnapps?',
        `Not under that label at the moment. The closest bottle we list is ${priced(MAV)}, which is a butterscotch flavoured Irish cream, and a larger bottle, ${named(MAVL)}, is also listed.`,
        `Browse the full [Irish cream collection](${BAILEYS}) for butterscotch and other flavours, and contact us if you are after a particular brand of butterscotch schnapps so we can tell you whether it is coming.`),
      s('How do you make a buttery nipple shot?',
        'The classic buttery nipple is a layered shot. Pour 20 ml of butterscotch schnapps into a shot glass, then float 20 ml of Irish cream on top by pouring it slowly over the back of a spoon.',
        `With a butterscotch cream liqueur such as ${named(MAV)} you can build a simple version in one pour, then top it with a little Irish cream such as ${named(BAI)} for extra body.`),
      s('What other shots use butterscotch?',
        'A butterscotch shot can be served over ice with a splash of cold coffee for a sweet, toffee style sipper. Add a little vodka for a stronger version.',
        `Shot recipes should be served in small measures, and one standard drink is only 30 ml of a 40 percent spirit. Keep water close, count your drinks and see the standard drink explanation linked at the end of this guide.`),
      s('How do you use it in dessert drinks?',
        'Stir a measure into a cold milkshake, an iced coffee or a hot chocolate. It also pairs well with vanilla ice cream, either poured over the top as a sauce or blended in as a boozy float.',
        `For a coffee version, add 30 ml to cold brew with ice and a splash of milk, or use a coffee liqueur such as ${named(KAH)} at ${price(KAH)} AUD for a deeper, bitter edge.`),
      s('Which cream liqueurs do we stock?',
        `We list ${priced(BAI)}, ${named(BAI1)} at ${price(BAI1)} AUD and ${named(SHER)} at ${price(SHER)} AUD. All three can be served over ice, in coffee or in layered shots.`,
        `Compare more options in the [Irish cream collection](${BAILEYS}). If you are buying for a party, a standard bottle and a flavoured one gives guests a choice.`),
      s('Are there other sweet liqueurs to try?',
        `Yes. The [liqueur collection](${LIQUEUR}) includes ${named(DIS)} at ${price(DIS)} AUD, an almond flavoured liqueur that works in dessert drinks, and ${named(SPP)} at ${price(SPP)} AUD for a fruity twist.`,
        `You can also see ${named(GOLD)} at ${price(GOLD)} AUD in the [cinnamon liqueur collection](${CINNAMON}) for a spiced shot.`),
      s('How should you serve it?',
        'Chill the bottle in the fridge for an hour before serving, and use small glasses. Cold schnapps pours more cleanly and tastes less sugary than room temperature liqueur.',
        'For layered shots, use a bar spoon and pour slowly, as the heavier liquid goes in first. A shot glass that is wide at the top makes it easier to float the cream layer.'),
      s('How should you store it?',
        'Keep butterscotch liqueurs and cream liqueurs in a cool, dark place with the cap closed. Check the label of a cream based bottle, since some should be refrigerated after opening and others should be finished within a stated period.',
        'If the liquid separates, smells sour or looks curdled, do not drink it. Buy a smaller bottle if you only use it occasionally.'),
      s('How does delivery work?',
        `${DELIVERY}. We ship from Sydney by insured express courier, and an adult aged 18 or over must sign for the parcel.`,
        'Choose an address where someone will be home, such as a workplace, so your bottles are not left on a doorstep.'),
      s('How does ordering work?', ORDER,
        'If you have a question about stock before you buy, contact us and we will confirm it.'),
    ],
    faqs: [
      qa('What is butterscotch schnapps?', 'It is a sweet liqueur flavoured like butterscotch, with brown sugar, caramel and butter notes, used mainly in shots and dessert drinks.'),
      qa('Do you sell butterscotch schnapps?', `We do not list a bottle with that label. The closest is ${nm(MAV)} at ${price(MAV)} AUD, a butterscotch flavoured Irish cream.`),
      qa('How do I make a buttery nipple?', 'Pour 20 ml of butterscotch schnapps into a shot glass and float 20 ml of Irish cream on top over the back of a spoon.'),
      qa('Is it strong?', 'It is usually lower in alcohol than a spirit, but the exact strength varies, so check the label for the alcohol percentage and standard drinks.'),
      qa('How fast is delivery?', `Delivery is ${FEE} AUD under ${FREE} AUD and free from ${FREE} AUD, with metro Sydney and Melbourne usually taking one to two business days.`),
    ],
    outbound: [wiki('Butterscotch', 'Butterscotch'), wiki('Standard_drink', 'Standard drink'), HEALTH],
  }),
];
