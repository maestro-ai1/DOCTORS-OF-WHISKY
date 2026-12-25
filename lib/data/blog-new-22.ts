import { newGuide } from '@/lib/data/blog-new-helpers';
import { item, priced, price, named, s, qa, DELIVERY, SAVE, MIN, FREE, FEE, HEALTH, wiki } from '@/lib/data/blog-buyer-helpers';

// Scheduled batch of 5, 25 December 2026 (blog every 2 days).
const D = { date: 'December 25, 2026', updated: '2026-12-25' };
const ORDER = `The minimum order is ${MIN} AUD. Delivery is ${FEE} AUD under ${FREE} AUD and free from ${FREE} AUD. ${SAVE}. Orders are for adults aged 18 and over, and someone of legal age needs to receive the parcel. Read the [shipping page](/shipping/) and the [refund policy](/refund-policy/) before you check out.`;
const IRISH = '/shop/whisky/collection/irish-whiskey/';
const SCOTCH = '/shop/whisky/collection/scotch-whisky/';
const BOURBON = '/shop/whisky/collection/bourbon/';
const RYE = '/shop/whisky/collection/rye-whiskey/';
const VODKA = '/shop/spirit/collection/vodka/';
const PREMIX = '/shop/beer-premix-wine/collection/vodka-premix/';
const GINGER = '/shop/beer-premix-wine/collection/ginger-beer/';
const MIXERS = '/shop/other/collection/mixers-water-condiments/';
const SELTZER = '/shop/beer-premix-wine/collection/zero-sugar-seltzers/';

const nm = (slug: string) => item(slug).name;

// Hot toddy
const JAM = 'jameson-irish-whiskey';
const JBB = 'jameson-black-barrel';
const MS = 'monkey-shoulder-batch-27-blended-malt-scotch-whisky';
const JB = 'jim-beam-white-label-kentucky-bourbon-whiskey';
const CC = 'canadian-club-1858-whisky';
const CC12 = 'canadian-club-12-year-old';

// Bloody Mary
const TAB = 'absolut-tabasco-chilli-pepper-flavoured-swedish-vodka';
const ABS = 'absolut-swedish-vodka';
const GG = 'grey-goose-700ml-french-vodka';

// Mixers and soft drinks
const GKB = 'ginger-kid-ginger-beer';
const MAT = 'matso-s-broome-brewery-ginger-beer-bottles';
const SAN = 'san-pellegrino-500ml-plastic-mixers-water-condiments';
const RB = 'red-bull-cans-250ml-mixers-water-condiments';
const MTV = 'mtv-up-energy-drink-mixers-water-condiments';
const LFL = 'little-fat-lamb-creaming-soda';
const SD9 = 'saint-d9-sparkling-lemon-zero-sugar';

// Premix
const GROG = 'grog-lemon-ice-vodka-premix';
const HR = 'hard-rated-30-pack-vodka-premix';
const MOJ = '24-ice-mojito-vodka-premix';
const MAR = '24-ice-margarita-vodka-premix';
const SMI = 'smirnoff-ice-original-pre-mix-vodka-case-bottles';

export const NEW_GUIDES_22 = [
  newGuide({
    ...D,
    slug: 'hot-toddy-whisky-guide',
    title: 'Hot Toddy: Recipe, Best Whisky to Use and Where to Buy',
    seoTitle: 'Hot Toddy Recipe: Best Whisky and Where to Buy',
    excerpt: 'How to make a hot toddy at home, which whisky works best, how much honey and lemon to use, and which Irish, Scotch, bourbon and Canadian bottles we deliver in Australia.',
    category: 'Buying Guide',
    image: '/images/blog/hot-toddy-whisky-guide.webp',
    primaryKeyword: 'hot toddy',
    relatedSubcategory: 'irish-whiskey',
    lead: `A hot toddy is a simple warm drink made from whisky, hot water, honey and lemon, and it is the classic cold night serve. The whisky does most of the work, so the bottle you choose matters. We stock ${nm(JAM)} at ${price(JAM)}, ${nm(MS)} at ${price(MS)} and ${nm(JB)} at ${price(JB)}. This guide gives a basic recipe, explains how to pick a whisky, shows easy variations and covers how delivery works from our Sydney online bottle shop.`,
    takeaways: [
      'A hot toddy needs only whisky, hot water, honey and lemon, plus an optional cinnamon stick or clove.',
      `A smooth, easy whisky such as ${nm(JAM)} at ${price(JAM)} is a safe choice for a first toddy.`,
      'Use hot water, not boiling water, so the aromas of the whisky are not flattened.',
      `The ${MIN} AUD minimum order applies and orders from ${FREE} AUD ship free.`,
    ],
    sections: [
      s('What is a hot toddy?',
        'A hot toddy is a warm cocktail built in a mug or heatproof glass. The standard recipe is one part whisky, three to four parts hot water, a spoonful of honey and a squeeze of lemon, and it is usually finished with a cinnamon stick or a few cloves.',
        'The drink is old, and the name is thought to come from hot spiced drinks made in Scotland and India centuries ago. Today it is a winter favourite in Australia, particularly in Tasmania, the Blue Mountains and the Snowy Mountains, but people make it on any chilly night.'),
      s('What do you need to make one?',
        'You need a mug, a kettle, a lemon, honey, a spoon and a measure of whisky. A cinnamon stick, whole cloves and a slice of fresh ginger are optional extras that add warmth and aroma.',
        'A standard pour is 45 ml of whisky, which is roughly one and a half ounces. Because the drink is hot and slow to sip, one serve lasts a while, which makes it easy to keep track of how much you have had.'),
      s('How do you make a hot toddy step by step?',
        'Boil the kettle and let it rest for a minute so the water is hot but no longer rolling. Warm the mug with a splash of hot water, tip it out, then add a heaped teaspoon of honey and a squeeze of half a lemon.',
        `Pour in 45 ml of whisky and stir until the honey dissolves, then top up with about 150 ml of hot water. Add a cinnamon stick, taste, and adjust with a little more honey or lemon. Tip: pouring the whisky before the water keeps its aroma in the mug.`),
      s('Which whisky is best for a hot toddy?',
        'The best whisky for a toddy is a smooth one that you already enjoy neat. Heat brings out sweetness and spice, so rich, rounded styles usually work better than very smoky or very harsh bottles.',
        `Good starting points are Irish whiskey, blended malt and bourbon. You can browse the [Irish whiskey collection](${IRISH}), the [Scotch collection](${SCOTCH}) and the [bourbon collection](${BOURBON}) to compare styles and prices.`),
      s('Is Irish whiskey a good choice?',
        `Yes. Irish whiskey is typically triple distilled and soft, which suits a warm drink. ${priced(JAM)} is the bottle most people reach for, and ${priced(JBB)} adds a richer, spicier note from its extra barrel ageing.`,
        'Irish whiskey also has a long link with the hot toddy tradition in Ireland, where a toddy is often called a hot whiskey and is served with cloves pushed into a lemon slice.'),
      s('What about Scotch, bourbon and Canadian whisky?',
        `${priced(MS)} is a blended malt with honey and vanilla notes that sit well beside lemon and cinnamon. ${priced(JB)} gives a sweeter, vanilla led toddy with a little oak spice.`,
        `If you like a lighter style, ${priced(CC)} is a smooth Canadian whisky that is easy to drink in a mug. For a special night, ${nm(CC12)} at ${price(CC12)} makes a richer toddy, though it is just as good in a glass on its own.`),
      s('Can you change the recipe?',
        'There are many variations. Swap honey for maple syrup or brown sugar, add a slice of fresh ginger, use an orange slice in place of lemon, or steep a black tea bag in the hot water for a more tannic drink.',
        'You can also add a star anise, a few whole cloves or a strip of orange peel. Change one thing at a time so you can taste what each addition does.'),
      s('Is a hot toddy a cure for a cold?',
        'No. A hot toddy is a warm, comforting drink and nothing more, and it is not a treatment for any illness. If you feel unwell, see a doctor and avoid alcohol while you recover.',
        `For current guidance on drinking, read the Australian Department of Health page linked at the end of this guide. The same page explains standard drinks, which helps you count a toddy properly.`),
      s('What non alcoholic version can you make?',
        'Leave out the whisky and use hot water, honey, lemon, cinnamon and ginger, or replace it with hot apple juice and cloves. It is a good option for drivers and for anyone who does not drink.',
        `You can also keep a few mixers on hand for guests. Browse the [mixers and water collection](${MIXERS}) for ${nm(SAN)} and other drinks that suit a party table.`),
      s('How should you serve it?',
        'Serve a hot toddy in a thick walled mug or a heatproof glass with a handle, and give it a minute to cool before the first sip. Place a cinnamon stick or a lemon wheel on top as a stirrer and garnish.',
        'A toddy pairs well with shortbread, ginger biscuits, dark chocolate and a sharp cheddar, which keep the evening simple.'),
      s('How does delivery work?',
        `${DELIVERY}. We ship from Sydney by insured express courier, and an adult aged 18 or over must sign for the parcel.`,
        'Choose an address where someone will be home, such as a workplace, so a bottle is not left on a doorstep.'),
      s('How does ordering work?', ORDER,
        'If you have a question about stock before you buy, contact us and we will confirm it.'),
    ],
    faqs: [
      qa('What is in a hot toddy?', 'A hot toddy has whisky, hot water, honey and lemon, with an optional cinnamon stick or cloves.'),
      qa('How much whisky goes in a hot toddy?', 'A standard serve uses about 45 ml of whisky topped with 150 ml of hot water, and you can use less if you prefer it milder.'),
      qa('Which whisky should I use?', `A smooth bottle such as ${nm(JAM)} at ${price(JAM)} or ${nm(MS)} at ${price(MS)} suits most people.`),
      qa('Can I make it without honey?', 'Yes. Maple syrup, brown sugar or a spoonful of golden syrup all work in place of honey.'),
      qa('Can the whisky be delivered?', `Yes. Delivery is ${FEE} AUD under ${FREE} AUD and free from ${FREE} AUD, with a ${MIN} AUD minimum order.`),
    ],
    outbound: [wiki('Hot_toddy', 'Hot toddy'), wiki('Irish_whiskey', 'Irish whiskey'), HEALTH],
  }),

  newGuide({
    ...D,
    slug: 'bloody-mary-absolut-tabasco-guide',
    title: 'Bloody Mary: Classic Recipe, Best Vodka and Where to Buy',
    seoTitle: 'Bloody Mary Recipe: Best Vodka and Where to Buy',
    excerpt: 'Make a classic bloody mary at home. See the recipe, the best vodka to use, how to adjust the spice, brunch pairings and the Absolut and Grey Goose bottles we deliver.',
    category: 'Buying Guide',
    image: '/images/blog/bloody-mary-absolut-tabasco-guide.webp',
    primaryKeyword: 'bloody mary',
    relatedSubcategory: 'vodka',
    lead: `A bloody mary is a savoury vodka cocktail made with tomato juice, lemon, spice and a good garnish, and it is a brunch classic. The vodka should be clean and neutral so the tomato and spice can shine. We stock ${nm(ABS)} at ${price(ABS)}, ${nm(GG)} at ${price(GG)} and a ready spiced option, ${nm(TAB)} at ${price(TAB)}. This guide gives a reliable recipe, explains how to adjust the heat, lists garnish ideas and covers how delivery works.`,
    takeaways: [
      'A classic bloody mary uses vodka, tomato juice, lemon juice, Worcestershire sauce, hot sauce, salt and pepper.',
      `${nm(ABS)} at ${price(ABS)} is a clean, reliable vodka for the base, and ${nm(TAB)} adds heat without extra sauce.`,
      'Build the drink over plenty of ice and stir gently so it stays cold and well mixed.',
      `The ${MIN} AUD minimum order applies and orders from ${FREE} AUD ship free.`,
    ],
    sections: [
      s('What is a bloody mary?',
        'A bloody mary is a long, savoury cocktail with vodka at its base, mixed with tomato juice and seasoned with lemon, Worcestershire sauce, hot sauce, salt, pepper and often celery salt. It is served over ice in a tall glass and finished with a celery stick or other garnish.',
        'The drink is credited to bartenders in Paris and New York in the early twentieth century, and it has been a brunch staple ever since. Its savoury flavour makes it very different from sweet cocktails.'),
      s('What is in a classic bloody mary?',
        'The classic mix per glass is 45 ml of vodka, 90 to 120 ml of tomato juice, 15 ml of lemon juice, a few dashes of Worcestershire sauce, a few dashes of hot sauce, a pinch of celery salt and black pepper.',
        'Some recipes add horseradish, a splash of olive brine or a spoonful of pickle juice. All of these are optional, and you can build up the recipe slowly until it tastes right to you.'),
      s('How do you make one step by step?',
        'Run a lemon wedge around the rim of a tall glass and dip it in celery salt. Fill the glass with ice, then add the vodka, lemon juice, Worcestershire sauce and hot sauce.',
        'Top with tomato juice and stir gently for about ten seconds. Taste, add salt, pepper or more hot sauce, and garnish with a celery stick and a lemon wedge. For a batch, mix the tomato base in a jug and keep it in the fridge, then add vodka to each glass.'),
      s('Which vodka is best for a bloody mary?',
        `A clean, neutral vodka is the best base, because the tomato and spice carry the flavour. ${priced(ABS)} is a smooth Swedish vodka that mixes well, and ${priced(GG)} is a softer French vodka for those who like a more refined glass.`,
        `Browse the full [vodka collection](${VODKA}) to compare brands, sizes and prices. For a party, a 1 litre bottle is more economical than a 700 ml bottle, though the best bottle is the one that suits your budget.`),
      s('What is Absolut Tabasco vodka?',
        `${priced(TAB)} is a flavoured vodka made with chilli pepper, and it is sold in a 1 litre bottle. It gives a bloody mary a built in heat, so you can use less hot sauce.`,
        'Use it on its own for a spicy drink, or blend it half and half with a plain vodka to bring the heat down. Taste the drink as you go, because chilli builds as you sip.'),
      s('How do you adjust the heat?',
        'Control the heat in small steps. Start with two dashes of hot sauce and add more only after you taste the drink. Fresh horseradish and black pepper add a different kind of bite that sits at the back of the mouth.',
        'If a drink is too hot, add a little more tomato juice and a squeeze of lemon, which spreads out the spice without losing the savoury flavour.'),
      s('What garnishes work?',
        'The classic garnish is a celery stick and a lemon wedge. Olives, pickled onions, cornichons, cherry tomatoes, bacon strips and a skewer of prawns are popular extras at brunch.',
        'A good garnish is part of the drink, so choose items that match the seasoning. A salty or briny garnish suits a spicy mix, and a fresh herb such as basil suits a lighter one.'),
      s('What food goes with a bloody mary?',
        'It is a natural match for eggs in any form, bacon, smoked salmon, avocado on toast, and oysters. The acidity and spice cut through rich food, which is why it became a brunch drink.',
        'If you serve it at a gathering, put the tomato base, vodka and garnishes on a table and let guests build their own, so they can control the spice.'),
      s('Can you make a virgin version?',
        'Yes. A virgin mary uses tomato juice, lemon, Worcestershire sauce, hot sauce and the same garnishes, without vodka. It is the same drink for guests who do not drink alcohol.',
        `Offer ${nm(SAN)} or another drink from the [mixers and water collection](${MIXERS}) alongside it, so everyone has something to sip.`),
      s('How should you store the ingredients?',
        'Keep vodka in a cool cupboard, and keep opened tomato juice, hot sauce and Worcestershire sauce in the fridge. Squeeze lemons fresh each time because bottled lemon juice tastes flat.',
        'Mix a bloody mary just before you serve it. The ice melts quickly and thins the drink, so avoid leaving a built glass to sit.'),
      s('How does delivery work?',
        `${DELIVERY}. We ship from Sydney by insured express courier, and an adult aged 18 or over must sign for the parcel.`,
        'Choose an address where someone will be home so the parcel is not left outside.'),
      s('How does ordering work?', ORDER,
        'If you have a question about stock before you buy, contact us and we will confirm it.'),
    ],
    faqs: [
      qa('What is in a bloody mary?', 'A bloody mary has vodka, tomato juice, lemon juice, Worcestershire sauce, hot sauce, salt and pepper, and a celery stick for garnish.'),
      qa('What vodka is best for a bloody mary?', `A clean vodka such as ${nm(ABS)} at ${price(ABS)} works well, and ${nm(TAB)} at ${price(TAB)} adds heat.`),
      qa('How much vodka goes in a bloody mary?', 'A standard serve uses 45 ml of vodka, which is one and a half ounces.'),
      qa('Can I make a batch ahead?', 'Yes. Mix the tomato base without the vodka and keep it in the fridge for up to a day, then add vodka and ice to each glass.'),
      qa('Can the vodka be delivered?', `Yes. Delivery is ${FEE} AUD under ${FREE} AUD and free from ${FREE} AUD, with a ${MIN} AUD minimum order.`),
    ],
    outbound: [wiki('Bloody_Mary_(cocktail)', 'Bloody Mary cocktail'), wiki('Vodka', 'Vodka'), HEALTH],
  }),

  newGuide({
    ...D,
    slug: 'cc-and-dry-canadian-club-guide',
    title: 'CC and Dry: What It Is, How to Pour It and Where to Buy',
    seoTitle: 'CC and Dry: How to Pour It and Where to Buy',
    excerpt: 'CC and dry means Canadian Club whisky with dry ginger ale. See the ratio, the best ginger mixers, the Canadian Club bottles we stock and how delivery works in Australia.',
    category: 'Buying Guide',
    image: '/images/blog/cc-and-dry-canadian-club-guide.webp',
    primaryKeyword: 'cc and dry',
    relatedSubcategory: 'rye-whiskey',
    lead: `CC and dry is a simple Australian bar order for Canadian Club whisky mixed with dry ginger ale over ice. The drink is easy to pour at home, and a good whisky and a good mixer make a clear difference. We stock ${nm(CC)} at ${price(CC)} and ${nm(CC12)} at ${price(CC12)}. This guide explains the ratio, how to choose a mixer, what to garnish with and how delivery works from our Sydney online bottle shop.`,
    takeaways: [
      'CC and dry is Canadian Club whisky and dry ginger ale, served over ice with a lemon or lime wedge.',
      `${nm(CC)} is ${price(CC)} for ${item(CC).size}, and ${nm(CC12)} is ${price(CC12)} for a smoother, older whisky.`,
      'A ratio of one part whisky to three parts mixer is a good place to start.',
      `The ${MIN} AUD minimum order applies and orders from ${FREE} AUD ship free.`,
    ],
    sections: [
      s('What does CC and dry mean?',
        'CC stands for Canadian Club, a well known Canadian whisky brand, and dry refers to dry ginger ale, a pale and lightly spiced soft drink. The order is common in pubs and bottle shops across Australia, where Canadian Club and dry has long been a popular long drink.',
        'It is a highball, which means a spirit served tall with a larger amount of mixer. That makes it lighter and easier to sip than a neat whisky.'),
      s('What is Canadian Club?',
        'Canadian Club is a Canadian whisky made from a blend of grain whiskies, often with a portion of rye, and it is known for its smooth and light character. Canadian whisky is usually softer than bourbon or Scotch, which makes it a good match for a mixer.',
        `We list it under the [rye whiskey collection](${RYE}), where you can compare Canadian Club with other rye led styles.`),
      s('Which Canadian Club do we stock?',
        `${priced(CC)} is a blended Canadian whisky that suits mixing. It is the bottle most people choose for a CC and dry.`,
        `${priced(CC12)} is aged for twelve years and is rounder and richer. Many drinkers keep it for sipping, but it also makes a notably smoother highball for a special occasion.`),
      s('What is the best ratio?',
        'Start with 45 ml of whisky and 135 ml of dry ginger ale, which is one part to three. Fill a tall glass with ice first, pour the whisky, then top with the mixer and stir once.',
        'If you like a stronger drink, move to one part to two. If you prefer a lighter drink, use one part to four. Taste it and adjust, because your preference decides the best ratio.'),
      s('What is the best dry ginger ale?',
        'Choose a ginger ale with a clear ginger bite and fine bubbles, and keep it cold. A fresh bottle matters, because a flat mixer makes a flat drink.',
        `We stock ginger drinks such as ${nm(GKB)} and ${nm(MAT)}, which are ginger beers and have a stronger, spicier flavour than a standard dry ginger ale. They turn the drink into something closer to a Canadian whisky buck. Browse the [ginger beer collection](${GINGER}) to see what we have.`),
      s('How do you pour it step by step?',
        'Fill a tall glass to the top with ice, because more ice keeps the drink cold and slows dilution. Pour in the whisky, then slowly add the chilled mixer down the side of the glass or along a spoon to keep the bubbles.',
        'Stir once, gently, and finish with a wedge of lemon or lime squeezed over the top. The citrus lifts the whisky and balances the sweetness of the ginger ale.'),
      s('Can you make a batch for a party?',
        'Yes. For a jug, mix the whisky and half the mixer ahead of time and keep it cold, then top each glass with fresh mixer and ice. Do not add the full amount of mixer early, because it goes flat.',
        'A 700 ml bottle makes about fifteen standard serves at 45 ml, which is enough for a small gathering. Plan roughly two drinks per guest over an evening, and offer water and non alcoholic options as well.'),
      s('What are some easy twists?',
        'Add a dash of bitters for depth, a slice of orange for sweetness, or a spoonful of lemon juice for a sharper drink. Some people add a slice of fresh ginger and muddle it gently in the glass.',
        'Change one thing at a time, so you can taste what works for you. A simple highball is often best.'),
      s('How does it compare with a whisky and coke?',
        'Ginger ale is drier and less sweet than cola, so the whisky tastes cleaner and the drink is refreshing. Cola gives a sweeter, heavier drink that hides more of the whisky.',
        `If you like a Canadian whisky highball, you may also enjoy bourbon with ginger, such as ${nm(JB)} at ${price(JB)}, which tastes sweeter and has a vanilla note.`),
      s('How should you store the bottle?',
        'Store whisky upright in a cool, dark place, away from heat and sunlight. An opened bottle keeps for many months, and a tightly closed cap stops the aroma from fading.',
        'Keep mixers in the fridge and open them as needed, so every drink is fresh.'),
      s('How does delivery work?',
        `${DELIVERY}. We ship from Sydney by insured express courier, and an adult aged 18 or over must sign for the parcel.`,
        'Choose an address where someone will be home, such as a workplace.'),
      s('How does ordering work?', ORDER,
        'If you have a question about stock before you buy, contact us and we will confirm it.'),
    ],
    faqs: [
      qa('What is a CC and dry?', 'It is Canadian Club whisky mixed with dry ginger ale and served over ice, usually with a lemon or lime wedge.'),
      qa('What ratio should I use?', 'A good starting point is one part Canadian Club to three parts dry ginger ale, then adjust it to your taste.'),
      qa('How much is Canadian Club?', `${nm(CC)} is ${price(CC)} for ${item(CC).size}, and ${nm(CC12)} is ${price(CC12)} in our catalogue.`),
      qa('Can I use ginger beer instead?', 'Yes. Ginger beer is spicier and less sweet than dry ginger ale, and it gives a stronger flavour.'),
      qa('Can the whisky be delivered?', `Yes. Delivery is ${FEE} AUD under ${FREE} AUD and free from ${FREE} AUD, with a ${MIN} AUD minimum order.`),
    ],
    outbound: [wiki('Canadian_Club', 'Canadian Club whisky'), wiki('Canadian_whisky', 'Canadian whisky'), HEALTH],
  }),

  newGuide({
    ...D,
    slug: 'grog-liquor-australia-guide',
    title: 'Grog Liquor in Australia: Meaning, What to Buy and Delivery',
    seoTitle: 'Grog Liquor in Australia: What It Means and Where to Buy',
    excerpt: 'Grog is Australian slang for alcohol. Learn what grog liquor means, what to stock for a party, how Grog Lemon Ice premix compares and how to order online with delivery.',
    category: 'Buying Guide',
    image: '/images/blog/grog-liquor-australia-guide.webp',
    primaryKeyword: 'grog liquor',
    relatedSubcategory: 'vodka-premix',
    lead: `Grog is Australian slang for alcohol, and grog liquor is a search many people use when they want to buy drinks online. It can also mean a brand name, because we sell ${nm(GROG)} at ${price(GROG)} for ${item(GROG).size}. This guide explains where the word comes from, how to plan the grog for a party, how premix cases compare with spirits and beer, and how ordering and delivery work from our Sydney online bottle shop.`,
    takeaways: [
      'Grog is Australian slang for alcoholic drinks, and the word has a long history.',
      `${nm(GROG)} is ${price(GROG)} for ${item(GROG).size}, which is a ready mixed drink that needs no mixers.`,
      `Other premix cases include ${nm(HR)} at ${price(HR)} and ${nm(MOJ)} at ${price(MOJ)}.`,
      `The ${MIN} AUD minimum order applies and orders from ${FREE} AUD ship free.`,
    ],
    sections: [
      s('What does grog mean?',
        'In Australian English, grog is a casual word for alcohol of any kind, and phrases such as "bring your own grog" and "grog shop" are common. A grog shop is another name for a bottle shop or liquor store.',
        'The word is older than Australia itself. It is said to come from the British navy, where sailors were given watered rum, and it spread into everyday speech.'),
      s('What is grog liquor?',
        'People use the phrase grog liquor to mean alcohol bought from a liquor retailer. It covers spirits, beer, wine and ready to drink premixes, and the term has no legal meaning beyond that.',
        'If you are searching for grog, the useful questions are what you want to drink, how many people you are serving and how much you want to spend. The rest of this guide helps with all three.'),
      s('What is Grog Lemon Ice?',
        `${priced(GROG)} is a ready to drink vodka premix sold as a case of 24 small bottles. It is mixed and chilled for you, so you open it and drink it, with no mixers or measuring.`,
        `You can see it with the other ready mixed cases in the [vodka premix collection](${PREMIX}), where each product page shows the size, price and delivery information.`),
      s('How do premix cases compare with spirits?',
        'A premix is the easiest option for a party, because there is nothing to pour or measure. A bottle of spirit is more flexible and often lower in cost per serve, but it needs mixers, ice and glasses.',
        `Compare a case such as ${nm(HR)} at ${price(HR)} with a 700 ml bottle of ${nm(ABS)} at ${price(ABS)} plus mixers, and decide what suits the night. Check the label for the number of standard drinks in each can or bottle.`),
      s('What other premix cases do we stock?',
        `${priced(MOJ)} gives a mint and lime flavour, and ${priced(MAR)} adds a citrus and salt profile. ${priced(SMI)} is a familiar vodka based option in bottles.`,
        'Mix a few flavours so guests can choose. A case of 24 is easy to split between flavours when you order two or three different cases.'),
      s('How much grog do you need for a party?',
        'A common guide is two drinks per person for the first hour and one drink per hour after that. For a four hour party with twenty adults, that means roughly 100 drinks in total, with more non alcoholic options on the side.',
        'Buy a little more than you expect, because unopened bottles and cases keep, and running out is harder to fix than having a few left over.'),
      s('Do you need mixers and water?',
        `Yes. Offer water, soft drinks and a non alcoholic option for drivers and for guests who do not drink. Browse the [mixers and water collection](${MIXERS}) for ${nm(SAN)}, ${nm(RB)} and other choices.`,
        'Water between drinks keeps the evening comfortable, and food in the middle of the table helps as well.'),
      s('How should you store premix cases?',
        'Keep cases in a cool, dark place and chill them for a few hours before serving. Premixes are best served cold, and warm ones taste sweeter and flatter.',
        'Do not freeze cans or bottles, because the liquid expands and can burst the container. Use an esky with ice for outdoor events.'),
      s('How do you drink responsibly?',
        'Count standard drinks, pace yourself, eat food and alternate with water. Premix drinks taste light and sweet, which can make them easy to drink fast, so check the standard drinks shown on the label.',
        'Never drive after drinking, and plan how guests will get home. You must be 18 or over to buy alcohol.'),
      s('Why buy grog online?',
        'Ordering online saves carrying heavy cases and lets you compare products at your own pace. You can read the product page, check the price and add several items to one order.',
        'It also helps to plan ahead, because delivery takes time and a last minute order may miss the date of your event.'),
      s('How does delivery work?',
        `${DELIVERY}. We ship from Sydney by insured express courier, and an adult aged 18 or over must sign for the parcel.`,
        'Choose an address where someone will be home, such as a workplace.'),
      s('How does ordering work?', ORDER,
        'If you have a question about stock before you buy, contact us and we will confirm it.'),
    ],
    faqs: [
      qa('What does grog mean in Australia?', 'Grog is slang for alcohol, and a grog shop is a bottle shop or liquor store.'),
      qa('What is Grog Lemon Ice?', `${nm(GROG)} is a ready to drink vodka premix sold as a case of 24, and it costs ${price(GROG)} in our catalogue.`),
      qa('How much grog do I need for a party?', 'Plan about two drinks per person for the first hour and one per hour after, and add water and non alcoholic drinks.'),
      qa('Do I need mixers with premix?', 'No. A premix is already mixed, so you only need to chill it and serve it cold.'),
      qa('Can you deliver?', `Yes. Delivery is ${FEE} AUD under ${FREE} AUD and free from ${FREE} AUD, with a ${MIN} AUD minimum order.`),
    ],
    outbound: [wiki('Grog', 'Grog'), wiki('Ready_to_drink', 'Ready to drink'), HEALTH],
  }),

  newGuide({
    ...D,
    slug: 'soft-drink-mixers-guide',
    title: 'Soft Drink and Mixers: What to Stock for Drinks at Home',
    seoTitle: 'Soft Drink and Mixers: What to Stock at Home',
    excerpt: 'A practical guide to soft drink and mixers for home bars and parties: sparkling water, ginger beer, energy drinks, creaming soda and zero sugar options, with prices and delivery.',
    category: 'Buying Guide',
    image: '/images/blog/soft-drink-mixers-guide.webp',
    primaryKeyword: 'soft drink',
    relatedSubcategory: 'mixers-water-condiments',
    lead: `A soft drink is any non alcoholic fizzy or flavoured drink, and the right soft drink turns a basic spirit into a good long drink. We stock a mixers range that includes ${nm(SAN)} at ${price(SAN)}, ${nm(RB)} at ${price(RB)} and ${nm(GKB)} at ${price(GKB)} for a case. This guide explains which soft drinks suit which spirits, how much to buy for a party, how to keep drinks fresh and how delivery works from our Sydney online bottle shop.`,
    takeaways: [
      'A good mixer makes up most of a long drink, so choose one that is fresh and cold.',
      `Our mixers include ${nm(SAN)} at ${price(SAN)} and ${nm(MTV)} at ${price(MTV)}.`,
      'Allow about 100 to 150 ml of mixer for every 30 to 45 ml of spirit.',
      `The ${MIN} AUD minimum order applies and orders from ${FREE} AUD ship free.`,
    ],
    sections: [
      s('What is a soft drink?',
        'A soft drink is a non alcoholic beverage, usually carbonated and sweetened or flavoured. The term covers cola, lemonade, ginger ale, tonic, soda water, energy drinks and sparkling mineral water.',
        'In a home bar, a soft drink is also called a mixer, because it is poured with a spirit to make a highball or a long drink. Choosing a good one matters, since it fills most of the glass.'),
      s('Which soft drinks suit which spirits?',
        'Match the mixer to the spirit. Vodka is neutral, so it suits soda, tonic, lemonade and juice. Whisky suits ginger ale, ginger beer and cola. Gin suits tonic, and rum suits cola and ginger beer.',
        `Browse the [mixers and water collection](${MIXERS}) to see what is available, then pick a spirit from the [vodka collection](${VODKA}) or the [bourbon collection](${BOURBON}) to match.`),
      s('What sparkling water do we stock?',
        `${priced(SAN)} is a sparkling mineral water from Italy with fine bubbles. It is a good choice as a plain mixer with spirits, in a spritz or served by itself with ice and lemon.`,
        'Sparkling water adds fizz without sweetness, so it lets the flavour of the spirit come through. It is also a simple non alcoholic option for guests who do not drink.'),
      s('What about ginger beer and creaming soda?',
        `${priced(GKB)} is a case of 24 ginger beer bottles with a strong ginger flavour, and ${priced(MAT)} is a craft ginger beer from Broome. Both suit bourbon, rum and vodka.`,
        `${priced(LFL)} is a creaming soda from a small producer, and it gives a sweet, vanilla style soft drink that works with whisky and with ice cream floats. See the [ginger beer collection](${GINGER}) for more options.`),
      s('What energy drinks do we stock?',
        `${priced(RB)} and ${priced(MTV)} are two energy drinks in our mixers range. They are popular as party drinks and as a mixer with vodka.`,
        'Energy drinks contain caffeine, which can hide how much alcohol you have had. Mixing the two carries extra risk, so keep drinks modest and leave out the alcohol if you are driving.'),
      s('Are there zero sugar options?',
        `Yes. ${priced(SD9)} is a zero sugar sparkling lemon drink in a case of 24, and the [zero sugar seltzer collection](${SELTZER}) has more. Check the label first, because some zero sugar drinks contain alcohol.`,
        'For a non alcoholic zero sugar choice, plain sparkling water with lemon or lime is hard to beat, and it costs less than most flavoured drinks.'),
      s('How much soft drink should you buy?',
        'A standard long drink uses 30 to 45 ml of spirit and 100 to 150 ml of mixer. A 1 litre bottle of mixer therefore makes six to ten drinks, and a case of 24 small bottles makes about 24 drinks.',
        'Add a few extra bottles for guests who do not drink alcohol, because they will drink soft drinks all night. Water and ice are the two things most parties run short of.'),
      s('How do you keep soft drink fresh?',
        'Store unopened bottles and cans in a cool, dark place and chill them before serving. Once a bottle is opened, close it tightly and drink it within a day or two, because the fizz fades quickly.',
        'Pour mixers slowly down the side of a tilted glass to protect the bubbles, and use plenty of ice so the drink stays cold.'),
      s('What are some easy drinks to make?',
        `A vodka soda is 45 ml of vodka and 120 ml of sparkling water over ice with a lime wedge. A whisky ginger is 45 ml of whisky and 135 ml of ginger beer. A vodka and creaming soda is a sweet, simple long drink.`,
        `For vodka, ${nm(ABS)} at ${price(ABS)} is a reliable base. For whisky, ${nm(JB)} at ${price(JB)} works well with ginger.`),
      s('How should you plan for guests who do not drink?',
        'Offer at least two non alcoholic options that look as good as the rest. A jug of sparkling water with lemon and mint, or ginger beer over ice with lime, makes a pleasant choice.',
        'Place non alcoholic drinks next to the rest, not hidden at the back, so every guest has an equal choice.'),
      s('How does delivery work?',
        `${DELIVERY}. We ship from Sydney by insured express courier, and an adult aged 18 or over must sign for the parcel, so choose an address where someone will be home.`,
        'Cases of soft drink are heavy, which is one more reason to order online and let the courier carry them.'),
      s('How does ordering work?', ORDER,
        'If you have a question about stock before you buy, contact us and we will confirm it.'),
    ],
    faqs: [
      qa('What is a soft drink?', 'A soft drink is a non alcoholic beverage, usually fizzy and flavoured, such as ginger beer, lemonade, cola or sparkling water.'),
      qa('What soft drink goes with vodka?', 'Soda water, tonic, lemonade and juice all work, and sparkling water is the lightest choice.'),
      qa('What soft drink goes with whisky?', 'Ginger ale and ginger beer are the classic matches, and cola is a sweeter choice.'),
      qa('How many drinks does a litre of mixer make?', 'About six to ten drinks, if you use 100 to 150 ml of mixer for each drink.'),
      qa('Can soft drinks be delivered?', `Yes. Delivery is ${FEE} AUD under ${FREE} AUD and free from ${FREE} AUD, with a ${MIN} AUD minimum order.`),
    ],
    outbound: [wiki('Soft_drink', 'Soft drink'), wiki('Ginger_beer', 'Ginger beer'), HEALTH],
  }),
];
