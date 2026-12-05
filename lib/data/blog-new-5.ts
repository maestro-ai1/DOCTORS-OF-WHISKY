import { newGuide } from '@/lib/data/blog-new-helpers';
import { picks, priced, price, DELIVERY, SAVE, MIN, FREE, FEE, HEALTH, wiki } from '@/lib/data/blog-buyer-helpers';

// Buyer guides, 5 December 2026. Primaries are unused Transactional keywords (KD <= 28) from the keyword bank.
const D = { date: 'December 5, 2026', updated: '2026-12-05' };
const WHISKY = '/shop/whisky/';
const SCOTCH = '/shop/whisky/collection/scotch-whisky/';
const BOURBON = '/shop/whisky/collection/bourbon/';
const IRISH_BRAND = '/brands/jameson/';
const VODKA = '/shop/spirit/collection/vodka/';
const GIN = '/shop/spirit/collection/gin/';
const BAILEYS = '/shop/spirit/collection/baileys-irish-cream/';

export const NEW_GUIDES_5 = [
  newGuide({
    ...D,
    slug: 'whiskey-on-sale-australia',
    title: 'Whiskey on Sale in Australia: How to Find Real Value and What to Buy',
    seoTitle: 'Whiskey on Sale Australia: How to Find Real Value',
    excerpt: 'Looking for whiskey on sale? Compare real bottle prices from budget bourbon to single malt, learn how to judge a deal and see how to pay less at checkout.',
    category: 'Buying Guide',
    image: '/images/blog/whiskey-on-sale-australia.webp',
    primaryKeyword: 'whiskey on sale',
    relatedSubcategory: 'scotch-whisky',
    lead: 'Shopping for whiskey on sale is easy to get wrong, because a big red ticket tells you nothing about whether the price is good. The better approach is to know what a bottle normally costs, compare it by the litre and the strength, and add delivery before you decide. This guide shows current shelf prices from our own catalogue, explains how to judge any offer, and points you to bottles that give strong value without waiting for a promotion.',
    takeaways: [
      `Everyday bourbon and blended whisky start around ${price('jim-beam-white-label-kentucky-bourbon-whiskey')} to ${price('ballantine-s-finest-blended-scotch-whisky')} for 700ml.`,
      'Compare price per litre and alcohol strength, not just the ticket price.',
      `${SAVE}, which is a saving you control without waiting for a promotion.`,
      `${DELIVERY}.`,
    ],
    sections: [
      {
        heading: 'What does a good whiskey on sale price look like?',
        paragraphs: [
          'A good price is one that beats the usual price of the same bottle in the same size, from a seller you can reach if something goes wrong. A discount printed against a high "was" figure is not evidence of value on its own. Note the normal price of the two or three bottles you drink, so you can recognise a real drop when it appears.',
          'Size matters too. A 1 litre bottle often costs less per millilitre than a 700ml bottle, and a 200ml bottle usually costs more. Work out the price per litre by dividing the price by the size in litres. A bottle at 43% alcohol also gives you more spirit than one at 37%, so strength belongs in the comparison.',
        ],
      },
      picks('Which budget whiskeys are worth buying?', `These bottles sit at the affordable end of our [whisky shop](${WHISKY}). Each is widely used both neat and in mixed drinks.`, [
        ['jim-beam-white-label-kentucky-bourbon-whiskey', 'A sweet, corn-led Kentucky bourbon with vanilla and caramel notes. It works well in a highball or an Old Fashioned.'],
        ['ballantine-s-finest-blended-scotch-whisky', 'A light, approachable blended Scotch that suits mixing with soda or dry ginger.'],
        ['dimple-12-year-old-fine-blended-scotch-whisky', 'A blended Scotch with a 12 year age statement at an entry level price, soft enough to drink neat.'],
        ['bushmills-original-blended-irish-whiskey', 'A smooth Irish blend and an easy first Irish whiskey.'],
        ['jameson-irish-whiskey', 'The familiar triple distilled Irish whiskey, gentle and versatile.'],
      ]),
      picks('What should you buy if you can spend a little more?', 'Moving up one step buys longer ageing, a single distillery or a more distinctive style.', [
        ['monkey-shoulder-batch-27-blended-malt-scotch-whisky', 'A blended malt, which means it contains only malt whisky and no grain whisky. It is rich enough to sip and robust enough for cocktails.'],
        ['the-glenlivet-12-year-old', 'A classic Speyside single malt with a fruity, rounded style.'],
        ['laphroaig-oak-select-scotch-whisky', 'A peated Islay single malt for drinkers who want smoke.'],
        ['buffalo-trace-1l-bourbon-whiskey', 'A full litre of well regarded Kentucky bourbon, good value for a regular bourbon drinker.'],
      ]),
      {
        heading: 'How can you pay less without waiting for a sale?',
        paragraphs: [
          `There are three levers you can use on any day. First, the payment method: ${SAVE.charAt(0).toLowerCase() + SAVE.slice(1)}. Second, delivery: orders of ${FREE} AUD or more ship free, while smaller orders pay a flat ${FEE} AUD, so combining two or three bottles often removes the fee. Third, bottle size: compare the 700ml and 1 litre versions of the whiskey you already like.`,
          `The minimum order is ${MIN} AUD. If one bottle sits just under it, add a mixer or a second bottle you will actually drink. Buying something only to reach a threshold is not a saving.`,
        ],
      },
      {
        heading: 'How do you avoid a bad whiskey deal?',
        paragraphs: [
          'Check that the product name, age statement, size and strength match exactly. Limited releases and standard releases often look similar. A gift pack with glasses can cost more than the same bottle alone, which is fine if you want the glasses and poor value if you do not.',
          'Be careful with prices that are far below every other seller. Buy from a business that shows a liquor licence number, a real contact method and clear delivery terms, and that checks age at delivery. For rare bottles, ask for photos of the actual bottle, fill level and packaging before paying.',
        ],
      },
      {
        heading: 'Which style of whiskey on sale suits you?',
        paragraphs: [
          `If you like sweetness, start with [bourbon](${BOURBON}), which must be made from at least 51% corn and aged in new charred oak. If you prefer drier, maltier flavours, look at [Scotch whisky](${SCOTCH}). If you want something soft and easy, Irish whiskey such as the [Jameson range](${IRISH_BRAND}) is a sensible choice.`,
          'For gifting, choose by what the person already drinks rather than by the largest discount. A well chosen bottle at full price is a better present than a cheaper one in a style they avoid.',
        ],
      },
      {
        heading: 'How should you store bottles bought on special?',
        paragraphs: [
          'Whiskey does not improve in the bottle, but it keeps well. Store bottles upright, out of direct sunlight and away from heat, so the spirit does not sit against the cork and the label does not fade. Once opened, finish a bottle within a year or so for the best flavour, sooner if it is nearly empty.',
          'Because sealed spirits keep for years, buying a second bottle of a favourite at a good price is reasonable. Our [whisky storage guide](/blog/how-to-store-and-cellar-rare-whisky/) covers longer term cellaring.',
        ],
      },
    ],
    faqs: [
      { question: 'Where can I find whiskey on sale online in Australia?', answer: `Compare current prices in an online bottle shop and add delivery before deciding. You can browse our [whisky range](${WHISKY}) with prices shown for every bottle.` },
      { question: 'What is the cheapest whiskey worth drinking?', answer: `${priced('jim-beam-white-label-kentucky-bourbon-whiskey')} and ${priced('ballantine-s-finest-blended-scotch-whisky')} are dependable starting points.` },
      { question: 'Is a 1 litre bottle better value than 700ml?', answer: `Often, but not always. Divide the price by the size in litres and compare. Our [bourbon collection](${BOURBON}) lists both sizes for some brands.` },
      { question: 'Can I get free delivery on whiskey?', answer: `Yes. Orders of ${FREE} AUD or more ship free; below that a flat ${FEE} AUD applies. See the [shipping page](/shipping/).` },
      { question: 'Does the price of whiskey include GST?', answer: `Our prices are in Australian dollars and include GST, as shown at checkout. Browse the [Scotch collection](${SCOTCH}) to compare.` },
    ],
    outbound: [wiki('Whisky', 'Whisky'), { text: 'Scotch Whisky Regulations 2009', url: 'https://www.legislation.gov.uk/uksi/2009/2890/contents/made' }, HEALTH],
  }),

  newGuide({
    ...D,
    slug: 'jameson-whiskey-price-guide',
    title: 'Jameson Whiskey Price Guide: Every Bottle We Sell and What You Get',
    seoTitle: 'Jameson Whiskey Price Guide Australia',
    excerpt: 'Compare the Jameson whiskey price across the Original, Caskmates, Black Barrel, Single Pot Still and 18 Year Old, and work out which bottle suits you.',
    category: 'Buying Guide',
    image: '/images/blog/jameson-whiskey-price-guide.webp',
    primaryKeyword: 'jameson whiskey price',
    relatedSubcategory: 'scotch-whisky',
    lead: `The Jameson whiskey price depends mostly on which expression you choose and the size of the bottle. In our catalogue the range runs from ${price('jameson-irish-whiskey')} for the Original in 700ml to ${price('jameson-18-year-old-irish-whiskey')} for the 18 Year Old. This guide sets out each bottle, what changes as the price rises, and which one makes sense for mixing, sipping or gifting.`,
    takeaways: [
      `Jameson Original 700ml is ${price('jameson-irish-whiskey')}; the 1 litre bottle is ${price('jameson-irish-whiskey-1l')}.`,
      'Caskmates editions are finished in barrels that previously held beer.',
      'Black Barrel and Single Pot Still are the step up for neat drinking.',
      `${DELIVERY}.`,
    ],
    sections: [
      {
        heading: 'What is the Jameson whiskey price for each bottle?',
        paragraphs: [
          `Here is the current Jameson line in our catalogue, from lowest to highest: ${priced('jameson-irish-whiskey')}; ${priced('jameson-caskmates-ipa-edition')}; ${priced('jameson-caskmates-stout-edition')}; ${priced('jameson-irish-whiskey-1l')}; ${priced('jameson-black-barrel')}; ${priced('jameson-single-pot-still-whiskey')}; and ${priced('jameson-18-year-old-irish-whiskey')}.`,
          `Prices are read from the product listings, so the figure you see here matches the shop. You can also see the whole line together on the [Jameson brand page](${IRISH_BRAND}).`,
        ],
      },
      picks('Which Jameson should you buy for mixing?', 'For long drinks, you want a clean whiskey at a sensible price.', [
        ['jameson-irish-whiskey', 'Light, smooth and slightly sweet. It is the usual choice with dry ginger ale and a squeeze of lime.'],
        ['jameson-caskmates-ipa-edition', 'Finished in barrels that held India pale ale, which adds a hoppy, citrus edge that suits soda or tonic.'],
        ['jameson-caskmates-stout-edition', 'Finished in stout barrels, with cocoa and coffee style notes that work in richer drinks.'],
      ]),
      picks('Which Jameson is best for sipping?', 'Higher priced bottles are made to show more oak, fruit and spice.', [
        ['jameson-black-barrel', 'Uses double charred barrels for a fuller, toffee and vanilla style.'],
        ['jameson-single-pot-still-whiskey', 'Pot still whiskey is made from a mix of malted and unmalted barley, giving a creamy texture and spice.'],
        ['jameson-18-year-old-irish-whiskey', 'The long aged bottle, bought mostly as a special occasion pour or a serious present.'],
      ]),
      {
        heading: 'Is the 1 litre Jameson better value?',
        paragraphs: [
          `Work it out per litre. The 700ml Original at ${price('jameson-irish-whiskey')} compares with the 1 litre at ${price('jameson-irish-whiskey-1l')}. Divide the 700ml price by 0.7 to see what a litre would cost at that rate, then compare the two figures. At current prices the answer can favour the smaller bottle, so it is worth doing the sum rather than assuming bigger is cheaper.`,
          'The larger bottle still earns its place at parties or in a home bar where the same whiskey is poured often.',
        ],
      },
      {
        heading: 'What affects the Jameson whiskey price?',
        paragraphs: [
          'Age, cask type and production method drive most of the difference. Whiskey that spends longer in oak loses more to evaporation and ties up stock for years. Special cask finishes add handling and barrel costs. Excise is also a large part of any spirit price in Australia, because it is charged on the amount of alcohol.',
          'Irish whiskey must be distilled and aged on the island of Ireland for at least three years. Jameson is known for triple distillation, which contributes to its light, smooth character.',
        ],
      },
      {
        heading: 'How does Jameson compare with other Irish whiskey?',
        paragraphs: [
          `${priced('bushmills-original-blended-irish-whiskey')} is the closest everyday rival. For a step up in richness, ${priced('redbreast-12-year-old-single-pot-still-irish-whiskey')} is a single pot still whiskey with sherry cask influence, and many drinkers move to it after Black Barrel.`,
          `If you also drink Scotch, compare these with the bottles in our [Scotch whisky collection](${SCOTCH}) and read [what makes bourbon different](/blog/what-makes-bourbon-different/) to understand the other major style.`,
        ],
      },
      {
        heading: 'How should you serve Jameson?',
        paragraphs: [
          'For the Original, try 45ml over ice with dry ginger ale and a lime wedge. Black Barrel and the Single Pot Still are good neat, with a few drops of water if the alcohol feels sharp. Keep the 18 Year Old simple, in a tulip shaped glass at room temperature.',
          'Standard drinks add up quickly. A 30ml nip of whiskey at 40% is about one standard drink, so measure your pours.',
        ],
      },
    ],
    faqs: [
      { question: 'What is the Jameson whiskey price for 700ml?', answer: `The Original 700ml is ${price('jameson-irish-whiskey')} AUD in our shop. See the [Jameson range](${IRISH_BRAND}) for other expressions.` },
      { question: 'How much is Jameson Black Barrel?', answer: `Black Barrel is listed as ${priced('jameson-black-barrel')}.` },
      { question: 'Is Jameson a Scotch?', answer: `No. Jameson is Irish whiskey. Scotch must be made in Scotland; browse our [Scotch collection](${SCOTCH}) to compare.` },
      { question: 'What is the most expensive Jameson you sell?', answer: `That is ${priced('jameson-18-year-old-irish-whiskey')}.` },
      { question: 'Can I order Jameson with free delivery?', answer: `Orders of ${FREE} AUD or more ship free; below that a flat ${FEE} AUD applies, with a ${MIN} AUD minimum. Details are on the [shipping page](/shipping/).` },
    ],
    outbound: [wiki('Jameson_Irish_Whiskey', 'Jameson Irish Whiskey'), wiki('Irish_whiskey', 'Irish whiskey'), HEALTH],
  }),

  newGuide({
    ...D,
    slug: 'baileys-whiskey-price-guide',
    title: 'Baileys Whiskey Price Guide: Irish Cream Bottles, Sizes and Flavours',
    seoTitle: 'Baileys Whiskey Price Guide: Irish Cream Sizes',
    excerpt: 'Check the Baileys whiskey price for Original sizes and flavoured Irish cream, see what is really in the bottle and choose the right one for your drinks.',
    category: 'Buying Guide',
    image: '/images/blog/baileys-whiskey-price-guide.webp',
    primaryKeyword: 'baileys whiskey price',
    relatedSubcategory: 'baileys-irish-cream',
    lead: 'People often search for a Baileys whiskey price, although Baileys is strictly an Irish cream liqueur made with Irish whiskey, cream and flavourings. That difference matters when you compare strength, shelf life and value. Here are the current prices for the bottles we list, what separates the flavours, and how to get the most from whichever one you buy.',
    takeaways: [
      'Baileys is a cream liqueur at around 17% alcohol, not a straight whiskey.',
      `Flavoured bottles in our range start from ${price('baileys-apple-pie-baileys-irish-cream')}.`,
      `The 1 litre bottle is ${price('baileys-1l-baileys-irish-cream')}.`,
      'Refrigeration is a good habit after opening, and always check the label date.',
    ],
    sections: [
      {
        heading: 'What is the Baileys whiskey price by bottle?',
        paragraphs: [
          `These are current listings: ${priced('baileys-700-baileys-irish-cream')}; ${priced('baileys-1l-baileys-irish-cream')}; ${priced('baileys-colada-baileys-irish-cream')}; ${priced('baileys-strawberry-cream')}; ${priced('baileys-river-mint-baileys-irish-cream')}; and ${priced('baileys-cinnamon-scroll-baileys-irish-cream')}.`,
          `Flavoured releases come and go, and their prices move more than the Original. The full set is on the [Baileys collection page](${BAILEYS}).`,
        ],
      },
      picks('Which Baileys flavour is the best value?', 'Value depends on whether you will finish the bottle. A flavour you love is worth more than a cheaper one that sits in the fridge.', [
        ['baileys-apple-pie-baileys-irish-cream', 'The lowest priced bottle in the range at the time of writing, with spiced apple and pastry style flavour.'],
        ['baileys-cinnamon-scroll-baileys-irish-cream', 'Sweet cinnamon bun flavour that suits coffee and dessert.'],
        ['baileys-australian-river-mint-and-chocolate-limited-edition-irish-cream-liqueur', 'A limited edition using Australian river mint with chocolate, a good after dinner serve over ice.'],
        ['baileys-1l-baileys-irish-cream', 'The larger bottle for households that use Baileys in coffee and desserts regularly.'],
      ]),
      {
        heading: 'Why does Baileys cost less than many whiskies?',
        paragraphs: [
          'Australian excise is charged on alcohol content. A cream liqueur at about 17% carries much less alcohol per bottle than a whiskey at 40%, which is one reason the shelf price is usually lower. The product also does not need years of ageing for the finished blend, although the whiskey inside it is matured.',
          `If you want straight Irish whiskey instead, compare ${priced('jameson-irish-whiskey')} or ${priced('bushmills-original-blended-irish-whiskey')}, or look through the [Jameson range](${IRISH_BRAND}).`,
        ],
      },
      {
        heading: 'How do you drink Baileys?',
        paragraphs: [
          'The simplest serve is 60ml over ice. In coffee, add a measure to a hot long black and top with a little cream if you like. For dessert, pour over vanilla ice cream, or use it in a cheesecake or chocolate mousse. Avoid mixing cream liqueur with very acidic drinks such as tonic or citrus juice, because the cream can curdle.',
          'Our guide to [cream and coffee liqueurs for cocktails](/blog/best-cream-coffee-liqueurs-for-cocktails/) has more ideas that use Irish cream alongside coffee liqueur.',
        ],
      },
      {
        heading: 'How long does Baileys keep after opening?',
        paragraphs: [
          'Check the best before date printed on your bottle. Because it contains cream, Baileys should be kept away from heat and sunlight, with the cap closed tightly. Many people keep an opened bottle in the fridge. If it smells sour or has turned lumpy, throw it out.',
          'This is also why very large bottles only make sense if you pour it often. For occasional use, a 700ml bottle is the safer buy.',
        ],
      },
      {
        heading: 'Is Baileys a good gift?',
        paragraphs: [
          `It is one of the easiest liqueurs to give, because it needs no special equipment and most people know how to enjoy it. A flavoured bottle makes the present feel less standard. To reach the ${MIN} AUD minimum order, pair it with a whiskey or a coffee liqueur such as ${priced('kahlua-coffee-liqueur-1l')}.`,
          'Add a note about the flavour you chose and, if you are sending it to someone else, make sure an adult will be home to sign for the parcel.',
        ],
      },
      {
        heading: 'What affects the price between sellers?',
        paragraphs: [
          'Size, flavour, release type and delivery are the main reasons two listings differ. Compare the exact name and millilitres, and include the delivery charge in your total. Multipacks and gift packs should be compared against the price of the same bottle alone.',
          `At Doctors of Whisky, ${DELIVERY.charAt(0).toLowerCase() + DELIVERY.slice(1)}.`,
        ],
      },
      {
        heading: 'Should you buy flavoured Irish cream or the Original?',
        paragraphs: [
          `The Original is the flexible choice. Its chocolate, vanilla and whiskey notes work in coffee, desserts and layered shots. Flavoured releases are more specific: a pastry or fruit style is delicious on its own but can fight with other ingredients in a recipe.`,
          `If you are new to Irish cream, start with the Original and add a flavoured bottle once you know how often you drink it. If you already finish a bottle regularly, a limited flavour is a pleasant change, and buying it while it is listed makes sense because seasonal releases may not return.`,
        ],
      },
    ],
    faqs: [
      { question: 'What is the Baileys whiskey price for 1 litre?', answer: `It is listed as ${priced('baileys-1l-baileys-irish-cream')}.` },
      { question: 'Is Baileys really whiskey?', answer: `Baileys is an Irish cream liqueur that contains Irish whiskey. For straight whiskey, see the [Jameson range](${IRISH_BRAND}).` },
      { question: 'What is the alcohol content of Baileys?', answer: `Baileys Original is around 17% alcohol by volume. Check the label on any flavoured bottle in the [Baileys collection](${BAILEYS}).` },
      { question: 'Which Baileys is cheapest here?', answer: `At the time of writing it is ${priced('baileys-apple-pie-baileys-irish-cream')}.` },
      { question: 'Can I mix Baileys with coffee liqueur?', answer: `Yes. Baileys and ${priced('kahlua-liqueur')} are a common pairing over ice or in a layered shot.` },
    ],
    outbound: [wiki('Baileys_Irish_Cream', 'Baileys Irish Cream'), HEALTH],
  }),

  newGuide({
    ...D,
    slug: 'vodka-on-sale-australia',
    title: 'Vodka on Sale in Australia: Compare Prices and Pick the Right Bottle',
    seoTitle: 'Vodka on Sale Australia: Compare Prices',
    excerpt: 'Searching for vodka on sale? Compare current prices on Russian, Swedish, Polish and French vodka, learn what changes with price and pick the right bottle.',
    category: 'Buying Guide',
    image: '/images/blog/vodka-on-sale-australia.webp',
    primaryKeyword: 'vodka on sale',
    relatedSubcategory: 'vodka',
    lead: 'Finding vodka on sale is less about hunting for stickers and more about knowing which bottle you actually need. Vodka for a punch bowl, a martini and a gift are three different purchases. This guide compares current prices from our catalogue, explains what you gain by paying more, and shows how to lower the total on your order.',
    takeaways: [
      `Full size bottles start around ${price('kalashnikov-premium-russian-vodka')} to ${price('absolut-swedish-vodka')}.`,
      'For mixed drinks, a clean mid priced vodka is usually enough.',
      'Flavoured vodka is often lower in strength than plain vodka, so check the label.',
      `${SAVE}.`,
    ],
    sections: [
      {
        heading: 'What is a fair vodka on sale price?',
        paragraphs: [
          'Vodka is legally and chemically simpler than aged spirits, so price differences come mainly from the base ingredient, distillation, water, packaging and brand. A fair price is the normal price for that brand and size, or lower, from a licensed seller.',
          `Small bottles cost more per millilitre. ${priced('belvedere-200ml-polish-vodka')} is handy for trying a brand, but a full size bottle is better value if you already like it.`,
        ],
      },
      picks('Which affordable vodkas are worth it?', `These suit highballs, punches and everyday mixing. All are listed in our [vodka collection](${VODKA}).`, [
        ['kalashnikov-premium-russian-vodka', 'A straightforward Russian vodka for mixed drinks.'],
        ['russian-standard-gold-russian-vodka', 'A softer style from a well known Russian producer.'],
        ['absolut-swedish-vodka', 'Made in Sweden from winter wheat, and a dependable all rounder for cocktails.'],
        ['russian-standard-vodka', 'A classic choice served very cold or in a Moscow Mule.'],
      ]),
      picks('Which flavoured vodka is worth trying?', 'Flavoured bottles make simple drinks more interesting with just soda and ice.', [
        ['grey-goose-essences-peach-rosemary-french-vodka', 'Peach with a herbal note, good with soda and a sprig of rosemary.'],
        ['grey-goose-essences-watermelon-basil-french-vodka', 'Watermelon and basil, a light summer serve.'],
      ]),
      {
        heading: 'Is premium vodka worth the extra money?',
        paragraphs: [
          'If you drink vodka neat or in a martini, texture and finish are easier to notice, and a premium bottle can be worth it. In a sweet mixed drink, most of the difference disappears behind juice and syrup. Spend where you can taste it.',
          'Our [Grey Goose and Belvedere comparison](/blog/grey-goose-vs-belvedere-vodka-compared/) looks at two premium bottles side by side, and the [guide to choosing vodka brands](/blog/vodka-brands-absolut-skyy-titos-how-to-choose/) covers mid priced options.',
        ],
      },
      {
        heading: 'How can you lower the total on a vodka order?',
        paragraphs: [
          `${SAVE}. ${DELIVERY}. Ordering several bottles for an event usually clears the free delivery level without buying anything you did not plan to.`,
          'For a party, estimate about 20 serves of 30ml from a 700ml bottle, then adjust for how many other drinks you will offer. Buying the right quantity saves more than a small discount on too many bottles.',
        ],
      },
      {
        heading: 'What should you check before buying?',
        paragraphs: [
          'Confirm the size, the alcohol percentage and whether the bottle is plain or flavoured. Some listings are miniature or gift sizes that look like bargains until you read the millilitres. Check the delivery terms and make sure an adult can sign.',
          'Vodka keeps well sealed. After opening, store it upright with the cap tight. The freezer is optional, and mainly improves texture for neat serves.',
        ],
      },
      {
        heading: 'Which easy vodka drinks suit a bargain bottle?',
        paragraphs: [
          'A vodka lime and soda needs 30ml vodka, fresh lime and soda over ice. A Moscow Mule uses vodka, lime and ginger beer. A vodka cranberry is equally simple. None of these asks for a premium bottle, and all of them are better with fresh citrus and plenty of ice.',
          'Make one jug at a time for groups so the drinks stay cold and the strength stays consistent.',
        ],
      },
      {
        heading: 'Does the country of origin change what you pay?',
        paragraphs: [
          `Vodka is made in many countries from wheat, rye, corn, potatoes or other base ingredients. In our range, Russian bottles tend to sit at the lower end, Swedish Absolut is in the middle, and French and Polish premium brands cost more. Origin on its own is not a measure of quality, so compare the bottle rather than the flag.`,
          `The base ingredient can still be useful to know. Rye vodka is often described as spicier, wheat vodka as soft, and potato vodka as creamy. These differences are subtle, and they show most when the vodka is served cold and neat. If you are buying for mixed drinks, price and availability are reasonable deciding factors.`,
          `When a sale tempts you toward an unfamiliar brand, buy one bottle first. If you like it, order more next time and clear the free delivery level with confidence.`,
        ],
      },
    ],
    faqs: [
      { question: 'Where can I buy vodka on sale online?', answer: `Compare current prices in our [vodka collection](${VODKA}) and include delivery in your total.` },
      { question: 'What is the cheapest full size vodka here?', answer: `At the time of writing, ${priced('kalashnikov-premium-russian-vodka')} is among the lowest priced 700ml bottles.` },
      { question: 'How much is Absolut?', answer: `It is listed as ${priced('absolut-swedish-vodka')}.` },
      { question: 'Does vodka go off?', answer: `Unflavoured vodka keeps for a long time if sealed and stored upright. Flavoured bottles from our [vodka range](${VODKA}) are best used sooner once opened.` },
      { question: 'Is there a minimum order for vodka?', answer: `Yes, ${MIN} AUD across the whole cart, with free delivery from ${FREE} AUD. See [shipping](/shipping/).` },
    ],
    outbound: [wiki('Vodka', 'Vodka'), HEALTH],
  }),

  newGuide({
    ...D,
    slug: 'gin-on-sale-australia',
    title: 'Gin on Sale in Australia: Best Value Bottles and How to Choose',
    seoTitle: 'Gin on Sale Australia: Best Value Bottles',
    excerpt: 'Hunting for gin on sale? See current prices on London dry, pink and Japanese gin, learn which style suits your tonic and how to cut your order total.',
    category: 'Buying Guide',
    image: '/images/blog/gin-on-sale-australia.webp',
    primaryKeyword: 'gin on sale',
    relatedSubcategory: 'gin',
    lead: 'Searching for gin on sale turns up a wall of bottles that differ far more in flavour than in price. Choosing the style first, then comparing prices inside that style, saves money and disappointment. This guide uses current prices from our catalogue to compare classic London dry, pink and contemporary gins, with advice on tonics, serves and order totals.',
    takeaways: [
      `Classic gins start around ${price('gordons-gin')} to ${price('beefeater-london-dry-gin')} for 700ml.`,
      'London dry is juniper led; contemporary gins push citrus, florals or local botanicals.',
      'Flavoured and pink gins vary widely in sweetness and strength.',
      `${DELIVERY}.`,
    ],
    sections: [
      {
        heading: 'What counts as a good gin on sale offer?',
        paragraphs: [
          'A good offer is a lower than usual price on a style you will enjoy. Gin gets its main flavour from juniper plus other botanicals such as coriander seed, citrus peel and angelica, and recipes differ a great deal. A cheap bottle in a style you dislike is no bargain.',
          'Check the millilitres and strength as well. A 1 litre bottle can be better value than 700ml, but only if the price per litre is actually lower.',
        ],
      },
      picks('Which classic gins give the best value?', `These work with tonic, in a Negroni or in a martini. Browse them in our [gin collection](${GIN}).`, [
        ['gordons-gin', 'A long established juniper forward gin and an affordable base for a gin and tonic.'],
        ['beefeater-london-dry-gin', 'A crisp London dry with clear citrus, popular with bartenders.'],
        ['bombay-sapphire-gin', 'A lighter, floral leaning gin that suits people new to the spirit.'],
        ['roku-gin', 'A Japanese gin using botanicals such as sakura, yuzu and sencha tea.'],
      ]),
      picks('Which pink and flavoured gins are worth a look?', 'These add fruit and colour for spritzes and long drinks.', [
        ['beefeater-pink-gin', 'Strawberry flavoured and easy with lemonade or light tonic.'],
        ['roku-gin-sakura-bloom', 'A cherry blossom led version of Roku with a softer, floral profile.'],
        ['elsker-dry-pink-gin', 'A 1 litre dry pink gin, useful for gatherings.'],
      ]),
      {
        heading: 'Should you buy a 1 litre gin?',
        paragraphs: [
          `Compare ${priced('beefeater-gin-1l')} and ${priced('roku-gin-1l')} with their 700ml versions by working out the price per litre. A larger bottle is convenient for entertaining, but in our catalogue it is not automatically the cheaper choice per millilitre.`,
          'If you like to rotate styles, two different 700ml bottles will give you more variety than one large bottle.',
        ],
      },
      {
        heading: 'Which tonic and garnish suit each gin?',
        paragraphs: [
          'London dry gin is happy with a standard tonic and lime or lemon. Citrus heavy gins pair well with a slice of grapefruit. Floral gins suit a light tonic so the botanicals are not buried. Use a large glass, fill it with ice and pour about 30ml of gin to 120ml of tonic, then adjust to taste.',
          'Read our [London dry and contemporary gin comparison](/blog/london-dry-vs-contemporary-gin/) and [what gin is made from](/blog/what-is-gin-made-from/) for more on the styles.',
        ],
      },
      {
        heading: 'How can you pay less on a gin order?',
        paragraphs: [
          `${SAVE}. ${DELIVERY}. If you are near the free delivery level, a mixer or a second bottle you will use can cost less than the delivery fee saved.`,
          'Plan for events by counting serves. A 700ml bottle gives about 23 serves of 30ml, so three bottles cover a large table of drinkers alongside wine and beer.',
        ],
      },
      {
        heading: 'How do you choose a gin as a present?',
        paragraphs: [
          'If the person drinks gin and tonic, a well known London dry or Japanese gin is a safe choice. For someone who likes sweeter drinks, a pink gin is friendlier. Collectors may prefer an Australian craft release with a clear story, such as an oyster shell or native botanical gin.',
          `One example is ${priced('hickson-house-oyster-shell-gin')}, a distinctive Australian bottle that is likely to be new to most people.`,
        ],
      },
      {
        heading: 'How much gin should you order for an event?',
        paragraphs: [
          `Count guests, drinking hours and the other drinks on offer. As a planning guide, many hosts allow two drinks per guest in the first hour and one an hour after that, then divide gin serves by about 23 for each 700ml bottle. Allow extra tonic, because people top up mixers more often than spirit.`,
          `Offer two styles rather than five. One juniper forward London dry and one pink or citrus gin cover most tastes, keep the bar simple and let you buy in a quantity that makes delivery worthwhile. Have a non alcoholic option and plenty of water beside the drinks table.`,
          `Order a few days ahead of the date so an adult can receive the parcel and the bottles can be unpacked and chilled in good time.`,
        ],
      },
    ],
    faqs: [
      { question: 'Where is gin on sale online in Australia?', answer: `You can compare current prices across styles in our [gin collection](${GIN}).` },
      { question: 'What is the cheapest 700ml gin here?', answer: `At the time of writing, ${priced('gordons-gin')} is the entry point for classic gin.` },
      { question: 'How much is Roku Gin?', answer: `The 700ml bottle is listed as ${priced('roku-gin')}.` },
      { question: 'Is pink gin sweeter than London dry?', answer: `Usually, yes, although some pink gins are made dry. Compare labels in the [gin range](${GIN}).` },
      { question: 'Do you deliver gin across Australia?', answer: `Yes, with insured delivery and an adult signature. Delivery is free from ${FREE} AUD; see [shipping](/shipping/).` },
    ],
    outbound: [wiki('Gin', 'Gin'), HEALTH],
  }),
];
