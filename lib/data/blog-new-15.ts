import { newGuide } from '@/lib/data/blog-new-helpers';
import { priced, price, named, s, qa, DELIVERY, SAVE, MIN, FREE, FEE, HEALTH, wiki } from '@/lib/data/blog-buyer-helpers';

// Scheduled post, 9 December 2026 (blog every 2 days).
const D = { date: 'December 9, 2026', updated: '2026-12-09' };
const ORDER = `The minimum order is ${MIN} AUD. Delivery is ${FEE} AUD under ${FREE} AUD and free from ${FREE} AUD. ${SAVE}. Orders are for adults aged 18 and over, and someone of legal age needs to receive the parcel. Read the [shipping page](/shipping/) and the [refund policy](/refund-policy/) before you check out.`;
const IMPORTED = '/shop/beer-premix-wine/collection/imported-beer/';
const LAGER = '/shop/beer-premix-wine/collection/lager/';
const AUSBEER = '/shop/beer-premix-wine/collection/australian-beer/';
const LOWCARB = '/shop/beer-premix-wine/collection/low-carb-beer/';
const MIXERS = '/shop/other/collection/mixers-water-condiments/';

export const NEW_GUIDES_15 = [
  newGuide({
    ...D,
    slug: 'corona-24-pack-guide',
    title: 'Corona 24 Pack: Price, Case Size and Serving Tips',
    seoTitle: 'Corona 24 Pack: Price and Buying Guide',
    excerpt: 'Corona 24 pack explained: what a case holds, how the price works out per bottle, how long it lasts at a party and how to serve and store it.',
    category: 'Buying Guide',
    image: '/images/blog/corona-24-pack-guide.webp',
    primaryKeyword: 'corona 24 pack',
    relatedSubcategory: 'imported-beer',
    lead: `A Corona 24 pack is the easy way to stock a barbecue, a birthday or a long summer weekend with one order. We list Corona Brown Box 355 Bottles Lager at ${price('corona-brown-box-355-bottles-lager')} a case and Corona Brown Box 355 Bottles Imported Beer at ${price('corona-brown-box-355-bottles-imported-beer')} a case, each sold as a case of 24. This guide explains what you get, how to work out the cost per bottle, how many cases you need and how to serve and store them.`,
    takeaways: [
      `Corona case of 24: ${price('corona-brown-box-355-bottles-lager')} or ${price('corona-brown-box-355-bottles-imported-beer')}, depending on the listing.`,
      'A case of 24 is two dozen bottles, so the price per bottle is the case price divided by 24.',
      `Two cases clear the ${MIN} AUD minimum order, and free delivery starts at ${FREE} AUD.`,
      'Serve very cold with a wedge of lime, and keep unopened bottles out of sunlight.',
    ],
    sections: [
      s('What is in a Corona 24 pack?',
        `A Corona 24 pack is a case of 24 bottles of Corona Extra, the pale Mexican lager that is one of the best known imported beers in Australia. Our two listings are ${named('corona-brown-box-355-bottles-lager')} and ${named('corona-brown-box-355-bottles-imported-beer')}. Both are described in the catalogue as a case of 24, and both sit in the [imported beer collection](${IMPORTED}).`,
        'Check the listing page for the bottle size and the exact pack before you order. Retailers and brewers label cartons in different ways, and some call a case of 24 a "two dozen" or a "brown box". Reading the listing takes a minute and avoids surprises on delivery day.'),
      s('How much does a Corona 24 pack cost?',
        `The Corona beer price on our site is ${price('corona-brown-box-355-bottles-lager')} for the lager listing and ${price('corona-brown-box-355-bottles-imported-beer')} for the imported beer listing, both for a case of 24. That makes the cost per bottle about $2.50 at the lower price and just under $3 at the higher one.`,
        'To compare any case, divide the case price by 24. Prices change, so always trust the figure on the product page on the day you order. If you are comparing with a supermarket or a large chain, compare the same pack size and remember to add delivery to the shop price when you do the sum.'),
      s('What is the cost of Corona beer per bottle at different case sizes?',
        'Corona beer cost is lowest per bottle in the biggest pack. A 6 pack or a twelve pack costs more per bottle than a case of 24 because you pay for extra cartons and handling. If you know you will drink or share all 24, the case almost always wins on price per bottle.',
        'If you only want a few bottles, a smaller pack or a mixed order keeps the fridge from filling up with beer that sits there for weeks. Beer is best fresh, so buy the quantity you will finish.'),
      s('How does a Corona 24 pack compare with a Corona 12 pack or a Corona 6 pack?',
        'A Corona 6 pack suits a quiet weekend or a dinner for two. A Corona twelve pack suits a small gathering. A case of 24 suits a party of ten or more, a long weekend or a household that drinks Corona regularly. The beer is the same in every size; only the carton and the price per bottle change.',
        `We list cases of 24 for this beer. If you want a smaller quantity of a different lager, browse the [lager collection](${LAGER}) where pack sizes vary.`),
      s('How many Corona bottles do you need for a party?',
        'A common rule is one drink per guest per hour, with an allowance for the first hour. For a four hour barbecue with ten adults who like Corona, 24 bottles covers about two and a half bottles each. For twenty guests, order two cases.',
        'Add a little extra when it is hot, and remember that not every guest drinks beer. Mix in wine, spirits and soft drinks so the beer does not have to carry the whole day, and plan water and food for everyone.'),
      s('Do two cases meet the minimum order?',
        `Yes. The minimum order is ${MIN} AUD, and two cases of Corona come to more than that. The delivery fee is ${FEE} AUD below ${FREE} AUD and free from ${FREE} AUD, so a larger order with extra beers or mixers can remove delivery cost altogether.`,
        `${DELIVERY}. Add [mixers and soft drinks](${MIXERS}) to the same cart so the parcel arrives in one delivery.`),
      s('What does the 24-pack Corona beer taste like?',
        'Corona Extra is a light, crisp lager with a mild malt sweetness and a quick finish. It is low in bitterness, which is why it works so well ice cold on a hot day. Many people add a wedge of lime, which adds a little citrus and brightens the first few sips.',
        'It is a simple beer rather than a complex one. That is its strength: it is easy to drink, it goes with spicy food and it suits guests who do not usually choose beer.'),
      s('How should you serve Corona from a 24 pack?',
        'Chill the bottles for at least four hours, or sit them in a bucket of ice and cold water for 30 minutes. Pour or drink from the bottle, and add a wedge of lime if you like. Wipe the bottle neck first if you are going to push lime into it.',
        'For a large group, fill a tub with ice, add a little water so the ice makes contact with the whole bottle and place it somewhere shaded. Top up the ice every hour on a hot day. A cold bottle is the whole point of this beer.'),
      s('What food goes with Corona?',
        'Tacos, nachos, grilled prawns, fish with lime, chicken wings, corn and anything with chilli. The light body and clean finish refresh the palate between bites. For something rich, such as barbecue ribs, a light lager still cuts through the fat.',
        'Cooking for a crowd? Set out the food so people can graze, and keep water and soft drinks within reach for anyone who wants a break from beer.'),
      s('How should you store a Corona 24 pack?',
        'Keep the case in a cool, dark place and upright. Light and heat spoil beer faster than most people expect, and clear or pale green glass offers little protection. A shed in summer is not a good place for a case you plan to keep for weeks.',
        'Drink the beer within a few months for the freshest taste, and check the best before date on the bottle or carton. Once chilled and warmed again several times, beer loses its sparkle.'),
      s('Is a Corona 12 pack a better choice than a 24 pack?',
        'It is if you have limited fridge space or you will not finish 24 bottles in the next few weeks. A 12 pack extra of Corona gives you half the quantity at a slightly higher cost per bottle. If you are ordering online, remember that you also need to meet the minimum order and the free delivery mark, which two cases do more easily than one.',
        'Another option is to buy one case of Corona and add a different style of beer so that guests have a choice.'),
      s('Which other beers come in a case of 24?',
        `Several beers in our range come as 4 x 6 cartons, which is also 24 bottles. ${priced('kirin-ichiban-japanese-beer-case-4-x-6-bottles')} is a smooth Japanese lager. ${priced('tsingtao-beer-imported-case-4-x-6-pack-bottles')} is a light Chinese lager that suits spicy food. ${priced('victoria-bitter-vb-beer-case-4-x-6-pack-bottles')} is the classic Australian choice, found in the [Australian beer collection](${AUSBEER}).`,
        `For a lighter choice, ${priced('pure-blonde-ultra-low-carb-lager-case-4-x-6-pack-bottles')} sits in the [low carb beer collection](${LOWCARB}). Mixing a case of Corona with a case of a second style covers most guests.`),
      s('How do you chill 24 bottles quickly?',
        'Fill a large tub or cooler with ice, add a few litres of cold water and a handful of salt, and lay the bottles in it. Stir the water now and then. Beer reaches a good drinking temperature in about 15 to 20 minutes with this method, far faster than a fridge.',
        'Never put glass bottles in a freezer and walk away. They can freeze and break, which is messy and unsafe. Set a timer if you want to speed up the chill.'),
      s('How should you serve beer responsibly at a party?',
        'Provide water, soft drinks and plenty of food, and make it easy for people to pace themselves. Arrange safe transport home for guests and never let anyone drive after drinking. Alcohol is for adults aged 18 and over, and a standard drink guide is available from the health department.',
        'A case of 24 can be a lot of beer if the party is small. If bottles are left over, keep them cool and dark and enjoy them over the next few weeks.'),
      s('How does ordering work?', ORDER,
        'Because a case of beer is heavy, delivery is to a street address with someone aged 18 or over to receive it. Plan around work hours or choose an address where someone will be present.'),
    ],
    faqs: [
      qa('How much is a Corona 24 pack?', `${priced('corona-brown-box-355-bottles-lager')} or ${priced('corona-brown-box-355-bottles-imported-beer')}, both listed as a case of 24.`),
      qa('How many bottles are in a case?', `24 bottles. See the [imported beer collection](${IMPORTED}).`),
      qa('What is the cost per bottle?', 'Divide the case price by 24. At the prices above, that is roughly $2.50 to $2.90 a bottle.'),
      qa('Do two cases meet the minimum order?', `Yes, the minimum order is ${MIN} AUD. See [shipping](/shipping/) for delivery details.`),
      qa('Is delivery free?', `From ${FREE} AUD. Below that, delivery is ${FEE} AUD.`),
    ],
    outbound: [wiki('Corona_(beer)', 'Corona (beer)'), wiki('Pale_lager', 'Pale lager'), HEALTH],
  }),
];
