import { newGuide } from '@/lib/data/blog-new-helpers';
import { item, priced, price, named, s, qa, DELIVERY, SAVE, MIN, FREE, FEE, HEALTH, wiki } from '@/lib/data/blog-buyer-helpers';

// Scheduled batch of 5, 21 December 2026 (blog every 2 days).
const D = { date: 'December 21, 2026', updated: '2026-12-21' };
const ORDER = `The minimum order is ${MIN} AUD. Delivery is ${FEE} AUD under ${FREE} AUD and free from ${FREE} AUD. ${SAVE}. Orders are for adults aged 18 and over, and someone of legal age needs to receive the parcel. Read the [shipping page](/shipping/) and the [refund policy](/refund-policy/) before you check out.`;
const CHAMP = '/shop/beer-premix-wine/collection/champagne/';
const SPARK = '/shop/beer-premix-wine/collection/sparkling/';
const RED = '/shop/beer-premix-wine/collection/red-wine/';
const PORT = '/shop/beer-premix-wine/collection/port-wine/';
const AUSBEER = '/shop/beer-premix-wine/collection/australian-beer/';
const GINGER = '/shop/beer-premix-wine/collection/ginger-beer/';
const GIN = '/shop/spirit/collection/gin/';
const PINKGIN = '/shop/spirit/collection/pink-gin/';
const MIXERS = '/shop/other/collection/mixers-water-condiments/';
const VODKA = '/shop/spirit/collection/vodka/';
const BOURBON = '/shop/whisky/collection/bourbon/';

const nm = (slug: string) => item(slug).name;

// Dom Perignon
const DP = 'dom-perignon-vintage-rose-champagne-2008';
const MGV = 'moet-and-chandon-grand-vintage-champagne';
const VCV = 'veuve-clicquot-vintage-brut-champagne';
const VCY = 'veuve-clicquot-yellow-label-nv-champagne';
const TAI = 'taittinger-brut-reserve-champagne-nv';
const LPB = 'laurent-perrier-la-cuvee-brut-champagne-nv';
const KRG = 'krug-grande-cuvee-brut-m-v-half-bottle-champagne';

// Penfolds
const GRA = 'penfolds-grange-2018-shiraz-australian-icon';
const B138 = 'penfolds-bin-138-shiraz-grenache-mataro-2018';
const GFP = 'penfolds-grandfather-port';
const GGP = 'penfolds-30yo-great-grandfather-port';
const PJ = 'pepperjack-shiraz-red-wine';
const HUGO = 'st-hugo-barossa-shiraz';

// Stone & Wood
const SW = 'stone-and-wood-pacific-ale-4-x-6-pack-bottles';
const VBS = 'victoria-bitter-vb-beer-case-4-x-6-pack-bottles';
const VBC = 'victoria-bitter-vb-beer-case-cans';
const CLA = 'clausthaler-original-500ml';

// Matso's
const MAT = 'matso-s-broome-brewery-ginger-beer-bottles';
const GKB = 'ginger-kid-ginger-beer';
const ABS = 'absolut-swedish-vodka';
const JBW = 'jim-beam-white-label-kentucky-bourbon-whiskey';

// Four gin
const FPS = 'four-pillars-gin-salt';
const GOR = 'gordons-gin';
const BEE = 'beefeater-london-dry-gin';
const BOM = 'bombay-sapphire-gin';
const ROK = 'roku-gin';
const BPK = 'beefeater-pink-gin';

export const NEW_GUIDES_21 = [
  newGuide({
    ...D,
    slug: 'cuvee-dom-perignon-rose-guide',
    title: 'Cuvee Dom Perignon: Vintage Rose 2008 Price and Buying Guide',
    seoTitle: 'Cuvee Dom Perignon: Vintage Rose 2008 Price Guide',
    excerpt: 'What is cuvee Dom Perignon and what does it cost? See the Vintage Rose 2008 price, how it compares with other prestige champagne, serving tips and delivery in Australia.',
    category: 'Buying Guide',
    image: '/images/blog/cuvee-dom-perignon-rose-guide.webp',
    primaryKeyword: 'cuvee dom perignon',
    relatedSubcategory: 'champagne',
    lead: `Cuvee Dom Perignon is the name champagne lovers use for the prestige cuvee made by the house of Moet & Chandon, and it is sold only as a vintage wine. We stock ${nm(DP)} at ${price(DP)} for ${item(DP).size}. This guide explains what a prestige cuvee is, why the price is high, how it compares with other champagne we sell, how to serve it and how delivery works from our Sydney online bottle shop.`,
    takeaways: [
      `${nm(DP)} is ${price(DP)} for ${item(DP).size}, and it is a vintage wine rather than a non vintage blend.`,
      `Good alternatives for a lower budget include ${nm(VCY)} at ${price(VCY)} and ${nm(LPB)} at ${price(LPB)}.`,
      'Serve prestige champagne well chilled, not ice cold, in a tulip shaped glass.',
      `The ${MIN} AUD minimum order applies and orders from ${FREE} AUD ship free.`,
    ],
    sections: [
      s('What is cuvee Dom Perignon?',
        'In champagne, a cuvee is a blend, and a prestige cuvee is the house\'s top bottling. Dom Perignon is the prestige cuvee of Moet & Chandon, named after the Benedictine monk who worked at the Abbey of Hautvillers in the seventeenth century and is closely linked with the history of the region.',
        'Unlike many champagnes, Dom Perignon is released only as a vintage wine. That means every bottle is made from grapes of a single harvest year, and the house declares a vintage only in years it considers good enough.'),
      s('Which Dom Perignon do we stock?',
        `${priced(DP)} is the bottle in our catalogue. A rose vintage champagne blends Chardonnay and Pinot Noir, with a portion of red wine added for colour, and it usually shows red berry notes alongside the toasty character of long ageing.`,
        `You can see it next to other prestige bottles in the [champagne collection](${CHAMP}), where each product page shows the size, price and delivery information.`),
      s('Why does cuvee Dom Perignon cost so much?',
        'Several things push the price up. Champagne grapes are grown in a small, expensive region. The wine ages for years on its lees before release, which ties up stock and storage. And prestige bottles are produced in limited amounts, so demand from collectors and gift buyers keeps prices firm.',
        `For comparison, a standard non vintage bottle such as ${nm(VCY)} is ${price(VCY)}, so the Dom Perignon price reflects its rarity and its reputation as much as the wine in the glass.`),
      s('How does it compare with other prestige champagne?',
        `If you like the idea of a vintage champagne but want a lower price, look at ${priced(MGV)} or ${priced(VCV)}. Both are vintage wines from large houses, and both suit a milestone dinner.`,
        `For a smaller pour, the ${named(KRG)} half bottle is ${price(KRG)}, which lets you try a famous name without opening a full bottle.`),
      s('What does a vintage rose taste like?',
        'Expect a pale to deep salmon colour, fine bubbles and aromas of red cherry, raspberry and blood orange, followed by toast, spice and a long finish. Because the wine is aged, the fruit tastes mature rather than fresh and jammy.',
        'Tasting notes vary by vintage and by how long the bottle has rested, so treat any description as a guide, not a promise.'),
      s('How should you serve it?',
        'Chill the bottle for about three hours in the fridge, or twenty minutes in a bucket of ice and water, so that it sits near eight to ten degrees. Colder than that mutes the aromas.',
        'Use a tulip shaped glass or a white wine glass instead of a flute, which lets the wine open up. Hold the cork while you twist the bottle slowly and let the gas escape with a sigh, not a pop.'),
      s('What food goes with rose champagne?',
        'Rose champagne works with seafood, sushi, smoked salmon, duck, soft cheeses and even red berry desserts. The acidity cuts through rich food, and the red fruit flavours echo fish such as tuna and salmon.',
        'For a celebration, a plate of oysters, a cheese board and strawberries is a simple menu that lets the wine do the talking.'),
      s('Is it a good gift?',
        `Prestige champagne is one of the most recognisable gifts for an adult, which is why ${nm(DP)} suits weddings, big birthdays and thank you gestures. If you are shopping for a couple, a rose often feels more festive than a standard brut.`,
        `If the budget is lower, a bottle of ${nm(LPB)} at ${price(LPB)} or ${nm(TAI)} at ${price(TAI)} is still a polished gift. Browse the [sparkling collection](${SPARK}) for more ideas.`),
      s('How should you store an expensive bottle?',
        'Store the bottle on its side in a cool, dark place at a steady temperature, away from the kitchen and from sunlight. Heat and light are the two things that age champagne too fast.',
        'Once opened, even a prestige bottle fades within a day or two, so open it when you have people to share it with.'),
      s('How does delivery of a high value bottle work?',
        `${DELIVERY}. Orders of this size ship by insured express courier, and an adult aged 18 or over must sign for the parcel, so choose an address where someone will be home.`,
        'Check the parcel when it arrives and contact us straight away if anything looks wrong, because the refund policy sets out the time limits.'),
      s('How does ordering work?', ORDER,
        'If you have a question about vintage, stock or a delivery date, contact us before you order and we will confirm it.'),
    ],
    faqs: [
      qa('What does cuvee mean in champagne?', 'A cuvee is a blend of wines. A prestige cuvee is the top blend that a champagne house makes, such as Dom Perignon from Moet & Chandon.'),
      qa('How much is Dom Perignon Vintage Rose 2008?', `It is ${price(DP)} for ${item(DP).size} in our catalogue, and the price shown on the product page is the price you pay before delivery.`),
      qa('Is Dom Perignon always a vintage wine?', 'Yes. The house releases it only as a vintage champagne, so each bottle shows the year of the harvest.'),
      qa('How cold should I serve it?', 'Aim for about eight to ten degrees, which is roughly three hours in the fridge, so the aromas can open up.'),
      qa('Can it be delivered?', `Yes. Delivery is ${FEE} AUD under ${FREE} AUD and free from ${FREE} AUD, and an adult must sign for the parcel.`),
    ],
    outbound: [wiki('Dom_P%C3%A9rignon', 'Dom Perignon champagne'), wiki('Champagne', 'Champagne'), HEALTH],
  }),

  newGuide({
    ...D,
    slug: 'penfolds-grange-hermitage-guide',
    title: 'Grange Hermitage Penfolds: Price, History and Buying Guide',
    seoTitle: 'Grange Hermitage Penfolds: Price and Buying Guide',
    excerpt: 'Grange Hermitage Penfolds explained: why the wine was first called Hermitage, what the 2018 Grange costs, how to cellar it and how to buy it online in Australia.',
    category: 'Buying Guide',
    image: '/images/blog/penfolds-grange-hermitage-guide.webp',
    primaryKeyword: 'grange hermitage penfolds',
    relatedSubcategory: 'red-wine',
    lead: `Grange Hermitage Penfolds is the old full name of Penfolds Grange, Australia's best known Shiraz. We stock ${nm(GRA)} at ${price(GRA)} for ${item(GRA).size}. This guide explains where the name came from, what makes the wine collectable, how it compares with the more affordable Penfolds bottles we sell, how to store and serve it, and how delivery works for a high value order.`,
    takeaways: [
      `${nm(GRA)} is ${price(GRA)} for ${item(GRA).size} in our catalogue.`,
      'The wine was originally labelled Grange Hermitage; the Hermitage part was dropped from the label in later years.',
      `For a lower budget, ${nm(B138)} at ${price(B138)} is a way into the Penfolds style.`,
      `The ${MIN} AUD minimum order applies and orders from ${FREE} AUD ship free.`,
    ],
    sections: [
      s('What is Grange Hermitage?',
        'Grange Hermitage was the original name of the wine that is now sold as Penfolds Grange. It was first made in the early 1950s by the Penfolds winemaker Max Schubert, who set out to produce a long lived red in South Australia after studying winemaking in Bordeaux.',
        'Hermitage is also the name of a famous Shiraz appellation in the Rhone Valley, and for many years Australian winemakers used the word as another name for Shiraz. The label changed when rules on place names tightened.'),
      s('Why is Penfolds Grange so famous?',
        'Grange is made mainly from Shiraz grown in South Australia and aged in new American oak, and it is built to age for decades. Its reputation comes from that long ageing record, from its consistency and from the way it has become the country\'s best known collectable wine.',
        'Because of that, a bottle of Grange is as much a gift or an investment piece as it is something to drink, and it is usually sold in a gift box.'),
      s('Which Grange do we stock?',
        `${priced(GRA)}. This is the current release in its gift box, which makes it ready to give.`,
        `You can see it in the [red wine collection](${RED}), together with the other Penfolds bottles and a range of Australian Shiraz.`),
      s('How much does Grange cost?',
        `In our catalogue the 2018 is ${price(GRA)}. Grange prices move with the vintage, the critics\' scores and the amount released, and older vintages from auction houses can cost far more.`,
        'Compare the size and the box in any quote, because a bare bottle and a gift boxed bottle are not always priced the same.'),
      s('Are there more affordable Penfolds wines?',
        `Yes. ${priced(B138)} is a blend of Shiraz, Grenache and Mataro that shows the Penfolds style at a much friendlier price. ${priced(PJ)} from the Pepperjack range is a sturdy everyday Shiraz.`,
        `If you want a South Australian Shiraz from the Barossa, ${priced(HUGO)} is another option.`),
      s('What about Penfolds port?',
        `Penfolds also makes fortified wines. ${priced(GFP)} is the entry bottle, and ${priced(GGP)} is a 30 year old tawny style for a special occasion. See the [port collection](${PORT}).`,
        'Port keeps for weeks once opened, which makes it a good choice if you do not plan to finish a bottle in one night.'),
      s('How should you cellar Grange?',
        'Store the bottle on its side in a cool, dark place at a steady temperature, ideally around twelve to fourteen degrees, with moderate humidity. Avoid kitchens, garages and spots that see sun or sudden swings in temperature.',
        'Many collectors keep the gift box too, since a complete bottle is easier to sell or gift later.'),
      s('How should you serve it?',
        'Open the bottle a few hours before dinner and decant it into a clean decanter, which lets the wine breathe and leaves any sediment behind. Serve it at about sixteen to eighteen degrees in a large red wine glass.',
        'A young Grange has tight tannins and dark fruit; time in the glass softens it.'),
      s('What food goes with Shiraz of this style?',
        'Full bodied Shiraz suits slow roasted lamb, a thick steak, a mushroom dish or an aged hard cheese. Keep the sauces simple so the wine stays at the centre.',
        'Avoid very spicy food, which can make the tannins taste bitter and the alcohol feel hot.'),
      s('Is Grange a good gift?',
        `A gift boxed bottle of ${nm(GRA)} is an obvious choice for a milestone birthday, a retirement or a thank you to a client. For a smaller budget, ${nm(B138)} still carries the Penfolds name.`,
        'Remember that the recipient must be 18 or over, and that someone needs to sign for the parcel on delivery.'),
      s('How does delivery of a high value bottle work?',
        `${DELIVERY}. We ship from Sydney by insured express courier. Pick an address where an adult will be home, such as a workplace, so the parcel is not left unattended.`,
        'Check the box when it arrives and contact us at once if anything looks wrong.'),
      s('How does ordering work?', ORDER,
        'If you have a question about vintage or stock before you buy, contact us and we will confirm it.'),
    ],
    faqs: [
      qa('Why was Grange called Hermitage?', 'Hermitage was a common Australian name for Shiraz, borrowed from the Rhone appellation, and the early labels read Grange Hermitage before the word was dropped.'),
      qa('How much is Penfolds Grange 2018?', `It is ${price(GRA)} for ${item(GRA).size} in our catalogue, supplied in a gift box.`),
      qa('How long can Grange be cellared?', 'It is made to age for decades when stored on its side in a cool, dark place at a steady temperature.'),
      qa('Is there a cheaper Penfolds red?', `Yes. ${nm(B138)} is ${price(B138)} and shows the house style at a lower price.`),
      qa('Do you deliver Grange?', `Yes. Delivery is ${FEE} AUD under ${FREE} AUD and free from ${FREE} AUD, and an adult must sign for the parcel.`),
    ],
    outbound: [wiki('Penfolds_Grange', 'Penfolds Grange'), wiki('Penfolds', 'Penfolds'), HEALTH],
  }),

  newGuide({
    ...D,
    slug: 'matsos-brewery-broome-ginger-beer-guide',
    title: "Matso's Brewery Broome: Ginger Beer Price and Mixing Guide",
    seoTitle: "Matso's Brewery Broome: Ginger Beer Price Guide",
    excerpt: "Matso's Brewery Broome is famous for its ginger beer. See the bottle price, how to use it in a mule, how it compares with other ginger beer and how delivery works.",
    category: 'Buying Guide',
    image: '/images/blog/matsos-brewery-broome-ginger-beer-guide.webp',
    primaryKeyword: 'matsos brewery broome',
    relatedSubcategory: 'ginger-beer',
    lead: `Matso's Brewery Broome is the Western Australian brewery whose ginger beer has become a favourite for mixing and sipping. We stock ${nm(MAT)} at ${price(MAT)} for the ${item(MAT).size} bottles. This guide covers where the brand comes from, how the ginger beer tastes, how to use it in a Moscow mule or a bourbon and ginger, how it compares with the other ginger beer we sell and how delivery works.`,
    takeaways: [
      `${nm(MAT)} is ${price(MAT)} in our catalogue.`,
      'A strong, spicy ginger beer is the secret to a good Moscow mule or a bourbon and ginger.',
      `For a bigger pack, ${nm(GKB)} is ${price(GKB)} for a case of 24.`,
      `The ${MIN} AUD minimum order applies and orders from ${FREE} AUD ship free.`,
    ],
    sections: [
      s("What is Matso's Brewery in Broome?",
        "Matso's is a brewery and restaurant in Broome, a pearling town on the north west coast of Western Australia. It operates from a historic building on the Broome waterfront, and it is known for tropical flavoured beers and ginger beer made with real ginger.",
        'Because Broome is a long way from the east coast cities, buying its drinks online is often the easiest way to try them.'),
      s("Which Matso's product do we stock?",
        `${priced(MAT)}. It is the bottled ginger beer, which is made as a soft drink and is not an alcoholic brew, so it is easy to share at any table.`,
        `Browse the [ginger beer collection](${GINGER}) to compare it with other brands.`),
      s('How does the ginger beer taste?',
        'Expect a bold ginger flavour with a spicy warmth at the back of the throat, balanced by sweetness and a clean finish. It tastes closer to real ginger than to a sugary ginger ale.',
        'The spice is what makes it so good in cocktails, because it stands up to spirits instead of vanishing under them.'),
      s('How much does it cost?',
        `A bottle pack at ${price(MAT)} is more than a supermarket mixer, but you are paying for a craft ginger beer with real ginger flavour. It works best when you are making a few quality drinks instead of mixing a punch for a crowd.`,
        `If you need volume, ${priced(GKB)} is a case of 24 and works out cheaper per bottle.`),
      s('How do you make a Moscow mule?',
        `Fill a mug or tall glass with ice, add 45ml of vodka such as ${nm(ABS)} at ${price(ABS)}, squeeze in half a lime and top with about 120ml of ginger beer. Stir once and garnish with a lime wedge.`,
        `Browse the [vodka collection](${VODKA}) for other bottles that suit a mule.`),
      s('How do you make a bourbon and ginger?',
        `Pour 45ml of bourbon over ice, for example ${nm(JBW)} at ${price(JBW)}, and top with ginger beer. Add a squeeze of lemon and a dash of bitters if you have them.`,
        `If you want a different style, the [bourbon collection](${BOURBON}) has more bottles to try.`),
      s('Can you use it in a dark and stormy?',
        'Yes. A dark and stormy is dark rum topped with ginger beer and lime, and a spicy ginger beer is exactly what the drink needs. Pour the rum over ice, add the ginger beer and float a little extra rum on top.',
        'The same bottle also works with gin or tequila for a longer, lighter drink.'),
      s('How do you serve it without alcohol?',
        'Pour the ginger beer over ice with lime and mint for a grown up soft drink. It is a good choice for drivers and for guests who do not drink, because it tastes like a real drink and not an afterthought.',
        'Keep a few bottles in the fridge so that you can offer it whenever people arrive.'),
      s('How does it compare with other ginger beer?',
        `${nm(GKB)} is another ginger beer we stock, and it is a good option for parties because it comes by the case. ${nm(MAT)} is more of a feature bottle for cocktails and for people who like a stronger ginger kick.`,
        'Try both side by side and pick the one that suits your taste.'),
      s('How should you store ginger beer?',
        'Keep bottles in a cool, dark place before opening, and refrigerate them before serving. Once opened, finish the bottle the same day, because it loses fizz quickly.',
        'Use the date on the pack as your guide for the best flavour.'),
      s('How does delivery work?',
        `${DELIVERY}. Glass bottles are packed carefully, and an adult aged 18 or over must sign for the parcel because it is usually ordered with alcohol.`,
        'We ship from Sydney by express courier.'),
      s('How does ordering work?', ORDER,
        'If you have a question about stock before you buy, contact us and we will confirm it.'),
    ],
    faqs: [
      qa("Where is Matso's Brewery?", "It is in Broome on the north west coast of Western Australia, and it is known for its ginger beer and tropical beers."),
      qa("How much is Matso's ginger beer?", `${nm(MAT)} is ${price(MAT)} in our catalogue.`),
      qa('Is the ginger beer alcoholic?', 'The bottle we stock is sold as a soft drink, but always check the label on the pack you receive.'),
      qa('What is it best for?', 'It is excellent in a Moscow mule, a bourbon and ginger or a dark and stormy, and it is good over ice on its own.'),
      qa('Can it be delivered?', `Yes. Delivery is ${FEE} AUD under ${FREE} AUD and free from ${FREE} AUD, with a ${MIN} AUD minimum order.`),
    ],
    outbound: [wiki('Ginger_beer', 'Ginger beer'), wiki('Moscow_mule', 'Moscow mule'), HEALTH],
  }),

  newGuide({
    ...D,
    slug: 'four-gin-four-pillars-guide',
    title: 'Four Gin: Four Pillars Gin Salt and Four Gins Worth Buying',
    seoTitle: 'Four Gin: Four Pillars Gin Salt and Gin Guide',
    excerpt: 'Searching for four gin? Our guide covers Four Pillars Gin Salt and four classic gins to buy now, with prices, serving ideas and delivery in Australia.',
    category: 'Buying Guide',
    image: '/images/blog/four-gin-four-pillars-guide.webp',
    primaryKeyword: 'four gin',
    relatedSubcategory: 'gin',
    lead: `People who search for four gin are usually looking for Four Pillars, the Yarra Valley distillery behind some of Australia's best known gins, or for four good gins to put on the bar. This guide covers both. We stock ${nm(FPS)} at ${price(FPS)}, and four classic bottles: ${nm(GOR)}, ${nm(BEE)}, ${nm(BOM)} and ${nm(ROK)}. You will find prices, serving ideas, simple cocktails and how delivery works from Sydney.`,
    takeaways: [
      `${nm(FPS)} is ${price(FPS)}, and it is a seasoning for the rim of a gin cocktail, not a bottle of gin.`,
      `Four classic gins: ${nm(GOR)} at ${price(GOR)}, ${nm(BEE)} at ${price(BEE)}, ${nm(BOM)} at ${price(BOM)} and ${nm(ROK)} at ${price(ROK)}.`,
      'A gin and tonic needs plenty of ice, a good tonic and a slice of citrus.',
      `The ${MIN} AUD minimum order applies and orders from ${FREE} AUD ship free.`,
    ],
    sections: [
      s('What does four gin mean?',
        'The phrase is most often a short way of searching for Four Pillars, the Australian gin distillery founded in the Yarra Valley in Victoria in 2013. Some people also use it to mean four gins worth having at home, which is how we use it in the second half of this guide.',
        'Either way, the aim is a short, honest list of bottles and products you can order with confidence.'),
      s('What is Four Pillars Gin Salt?',
        `${priced(FPS)}. It is a flavoured salt made for gin cocktails and savoury drinks, and you use it to rim a glass or to season a drink. It is a condiment, so it contains no gin.`,
        `You will find it in the [mixers, water and condiments collection](${MIXERS}).`),
      s('How do you use gin salt?',
        'Run a wedge of lime around the rim of a glass, dip the rim in a little salt and pour the drink in carefully. The salt softens bitterness and brings out the citrus and botanical notes in the gin.',
        'It also works on a salty dog, a margarita style drink, a bloody mary or grilled seafood, so one jar goes a long way.'),
      s('Which classic gins do we recommend?',
        `A good home bar needs a few styles. ${priced(GOR)} is a dependable London dry for gin and tonics. ${priced(BEE)} has a bright citrus lift. ${priced(BOM)} is softer and floral. ${priced(ROK)} is a Japanese gin with cherry blossom and tea notes.`,
        `You can see all of them in the [gin collection](${GIN}).`),
      s('How do you make the perfect gin and tonic?',
        'Fill a large glass with ice, pour in 45ml of gin, top with about 135ml of tonic and add a wedge of lime or a slice of grapefruit. Stir once and drink straight away.',
        'Use fresh tonic from a new bottle, because flat tonic ruins the drink faster than a cheap gin.'),
      s('What is the best gin for a martini?',
        `A London dry gin such as ${nm(BEE)} or ${nm(GOR)} suits a martini. Stir the gin with ice and a splash of dry vermouth, strain into a chilled glass and add a twist of lemon or an olive.`,
        'If you like a martini with a pinch of salt, a tiny amount of gin salt on the rim is a fun twist.'),
      s('Do you stock pink gin?',
        `Yes. ${priced(BPK)} is a fruit led gin that suits a simple serve over ice with soda or tonic and a few berries. Browse the [pink gin collection](${PINKGIN}) for more styles.`,
        'Pink gins are sweeter than a London dry, so use less sugar in the mixer.'),
      s('How does Japanese gin differ?',
        `${nm(ROK)} uses six Japanese botanicals including cherry blossom, cherry leaf, sencha tea, gyokuro tea, sansho pepper and yuzu peel, alongside the traditional juniper. The result is delicate and floral, so it suits a light tonic and a slice of citrus rather than a heavy mixer.`,
        'It is a good bottle for people who find some gins too piney.'),
      s('How should you store gin?',
        'Keep bottles upright in a cool, dark place with the cap closed. Gin keeps well once opened, because it is a high strength spirit, but the aromas fade slowly if the bottle stays half empty for years.',
        'Keep your tonic in the fridge so it is cold when you need it.'),
      s('Is gin a good gift?',
        `A bottle of ${nm(BOM)} or ${nm(ROK)} makes an easy gift for an adult, and a jar of gin salt makes a fun extra. Add a bottle of tonic and a lime and the present is complete.`,
        'A gift note can be added at checkout.'),
      s('How does delivery work?',
        `${DELIVERY}. We ship from Sydney by insured express courier, and an adult aged 18 or over must sign for the parcel.`,
        'Choose an address where someone will be home, such as a workplace.'),
      s('How does ordering work?', ORDER,
        'If you have a question about stock before you buy, contact us and we will confirm it.'),
    ],
    faqs: [
      qa('What is Four Pillars?', 'It is an Australian gin distillery founded in the Yarra Valley in Victoria, known for its modern Australian gins.'),
      qa('Is Four Pillars Gin Salt a gin?', `No. ${nm(FPS)} is a seasoning for the rim of a glass and does not contain gin.`),
      qa('How much is Four Pillars Gin Salt?', `It is ${price(FPS)} in our catalogue.`),
      qa('Which gin is best for a gin and tonic?', `A London dry such as ${nm(GOR)} or ${nm(BEE)} is a safe choice, and ${nm(BOM)} is softer.`),
      qa('Can gin be delivered?', `Yes. Delivery is ${FEE} AUD under ${FREE} AUD and free from ${FREE} AUD, with a ${MIN} AUD minimum order.`),
    ],
    outbound: [wiki('Gin', 'Gin'), wiki('Four_Pillars_Gin', 'Four Pillars Gin'), HEALTH],
  }),
];
