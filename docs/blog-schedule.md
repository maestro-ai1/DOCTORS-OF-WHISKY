# Scheduled blog posting (owner order, 9 Dec 2026)

Every 2 days publish **5 new blog posts per run (owner, 11 Dec 2026)** on an unused Transactional or Commercial keyword from the keyword bank, then index it together with the priority links. Run by the local scheduled task `dow-blog-every-2-days` (12:00, odd days of the month). It runs only while the Claude app is open; a missed run starts on next launch.

## Steps for each run
1. **Guard.** `git status` must show no unfinished work on tracked files, and `git pull --ff-only` must succeed. If the log below has an entry less than 2 days old, stop.
2. **Pick 5 keywords (one per post, repeat steps 2-8 for each; one build and one push per run is fine).** `node scripts/seo-tools/blog-candidates.mjs 80` (sources: `../Whisky Keywords Bank/` and `../SEO Analysis/gap-export-2026-11-28.json`). Take the highest-volume row that is T or C, KD 28 or lower, and names something the shop really stocks (check the catalogue). Skip repeated-word variants ("ouzo ouzo"), misspellings, "near me", unstocked brands, and anything that is only a rewording of an existing page's keyword.
3. **Unique only.** Primary, secondaries and tags must not be used on any other URL. Up to 5 visible secondaries; fewer is better than a duplicate.
4. **Write the post** (golden keyword rule + `docs/PROJECT-SEO-GUIDE.md`): `lib/data/blog-new-N.ts` with `newGuide`, helpers in `blog-buyer-helpers.ts`, register in `lib/data/blog.ts`. At least 1,500 words, table of contents, 5 FAQs, H2/H3 with secondaries, product and internal links, authority outbound links, updated date. No markdown links in `lead` or takeaways. Shop rules: minimum order $100, delivery $20, free from $250. No health claims, no payment details.
5. **Keywords file.** Add to `../SEO Analysis/blog-seo.json`, then `node scripts/apply-keywords-v2.mjs`. Never hand-edit `blog-seo.ts`.
6. **Image** (golden image rule): add to `scripts/seo-tools/blog-heroes.json`, run `node scripts/seo-tools/make-blog-heroes.cjs <slug>`, check it with `node scripts/seo-tools/blog-hero-sheet.cjs <slug>` (output `.image-work/sheet.jpg`). Real stocked product, no badges or wrong bottle, alt text = primary keyword.
7. **Checks.** Add `[slug, keyword]` to `scripts/seo-tools/blog-gap-posts.json`. `npx tsc --noEmit`, `npx next build`, `npx next start -p 3100`, then `blog-linkcheck.mjs`, `scripts/blog-audit.mjs`, `scripts/live-audit.mjs`, `scripts/seo-tools/dup-keywords.mjs`. Any failure that cannot be fixed: do not push.
8. **Publish.** Commit only this run's files, push `main`, wait for the page to return 200 on the live site.
9. **Index.** `node scripts/seo-tools/indexnow.mjs` (Bing and others). Add the URL to the "New blog posts" table in `docs/indexing-queue.md`.
10. **Google.** In Claude in Chrome (the extension, owner signed in; never the built-in web pane): new blog posts first, then the priority links, about 5 in total, one click per URL, stop at "Quota Exceeded", log results in the queue. If signed out, leave them pending and say so. Never sign in for the owner.
11. **Record.** Add a line to the log below and the keyword to `docs/semrush-tracking-2026-12-07.csv`, then commit and push the docs. Report keyword, intent, KD, volume, URL and indexing result.

## Log
| Date | Slug | Keyword | Intent | KD | Volume | Google |
|---|---|---|---|---|---|---|
| 2026-12-09 | corona-24-pack-guide | corona 24 pack | I T (T priority) | 17 | 2900 | pending: GSC signed out; IndexNow 200 |
| 2026-12-11 | monkey-shoulder-whiskey-guide | monkey shoulder whiskey | C | 17 | 3600 | requested 2026-12-13; IndexNow 200 |
| 2026-12-11 | pure-blonde-beer-guide | pure blonde beer | C | 14 | 2900 | requested 2026-12-13; IndexNow 200 |
| 2026-12-11 | whispering-angel-rose-guide | whispering angel rose | C I | 16 | 1600 | pending: GSC signed out; IndexNow 200 |
| 2026-12-11 | absolut-vodka-1l-guide | absolut vodka 1l | C | 11 | 1900 | pending: GSC signed out; IndexNow 200 |
| 2026-12-11 | baileys-drink-guide | baileys drink | T | 20 | 1300 | pending: GSC signed out; IndexNow 200 |
| 2026-12-13 | smokehead-shop-guide | smokehead shop | T | 11 | 1900 | pending: GSC quota exceeded 13 Dec; IndexNow 200 |
| 2026-12-13 | fire-ball-fireball-guide | fire ball | I T | 17 | 1900 | pending: GSC quota exceeded 13 Dec; IndexNow 200 |
| 2026-12-13 | pils-pilsner-guide | pils pilsner | C | 16 | 1900 | pending: GSC quota exceeded 13 Dec; IndexNow 200 |
| 2026-12-13 | sullivans-cove-australia-guide | sullivans cove australia | C N | 16 | 1900 | pending: GSC quota exceeded 13 Dec; IndexNow 200 |
| 2026-12-13 | jagermeister-drink-price-guide | jagermeister drink price | T | 12 | 720 | pending: GSC quota exceeded 13 Dec; IndexNow 200 |
| 2026-12-15 | chivas-whisky-chivas-guide | chivas whisky chivas | I T | 15 | 4400 | requested 2026-12-25 in Chrome; IndexNow 200 |
| 2026-12-15 | sour-puss-cans-guide | sour puss cans | C I | 12 | 2400 | pending: GSC signed out 15 Dec; IndexNow 200 |
| 2026-12-15 | guinness-beer-guide | guinness beer | C I | 22 | 4400 | requested 2026-12-25 in Chrome; IndexNow 200 |
| 2026-12-15 | jameson-1l-guide | jameson 1l | C I | 17 | 1000 | pending: GSC signed out 15 Dec; IndexNow 200 |
| 2026-12-15 | ouzo-drink-guide | ouzo drink | I T | 28 | 1000 | pending: GSC signed out 15 Dec; IndexNow 200 |
| 2026-12-17 | cruisers-vodka-cruiser-guide | cruisers | C I | 21 | 6600 | requested 2026-12-25 in Chrome; IndexNow 200 |
| 2026-12-17 | liqueurs-triple-sec-cointreau-guide | liqueurs triple sec | I T | 12 | 4400 | requested 2026-12-25 in Chrome; IndexNow 200 |
| 2026-12-17 | riesling-wine-guide | riesling wine | I T | 20 | 1600 | pending: GSC signed out 17 Dec; IndexNow 200 |
| 2026-12-17 | chandon-brut-price-guide | chandon brut price | T | 13 | 880 | pending: GSC signed out 17 Dec; IndexNow 200 |
| 2026-12-17 | jack-daniel-whiskey-guide | jack daniel | C I | 17 | 1300 | pending: GSC signed out 17 Dec; IndexNow 200 |
| 2026-12-19 | bottle-shop-online-australia-guide | bottle shop | C | 13 | 40500 | requested 2026-12-25 in Chrome; IndexNow 200 |
| 2026-12-19 | southern-comfort-and-mixers-guide | southern comfort and | C | 17 | 2900 | pending: GSC signed out 19 Dec; IndexNow 200 |
| 2026-12-19 | fat-little-lamb-cider-guide | fat little lamb | C | 17 | 1300 | pending: GSC signed out 19 Dec; IndexNow 200 |
| 2026-12-19 | vb-cans-victoria-bitter-guide | vb cans | C | 10 | 1000 | pending: GSC signed out 19 Dec; IndexNow 200 |
| 2026-12-19 | red-bull-250ml-mixers-guide | red bull 250ml | I T | 15 | 720 | pending: GSC signed out 19 Dec; IndexNow 200 |
| 2026-12-21 | cuvee-dom-perignon-rose-guide | cuvee dom perignon | T | 13 | 1900 | pending: GSC signed out 21 Dec; IndexNow 200 |
| 2026-12-21 | penfolds-grange-hermitage-guide | grange hermitage penfolds | I T | 17 | 2400 | pending: GSC signed out 21 Dec; IndexNow 200 |
| 2026-12-21 | matsos-brewery-broome-ginger-beer-guide | matsos brewery broome | N T | 23 | 1300 | pending: GSC signed out 21 Dec; IndexNow 200 |
| 2026-12-21 | four-gin-four-pillars-guide | four gin | T | 26 | 3600 | pending: GSC signed out 21 Dec; IndexNow 200 |
| 2026-12-25 | hot-toddy-whisky-guide | hot toddy | I T | 15 | 4400 | pending: GSC no property access in Chrome 25 Dec; IndexNow 200 |
| 2026-12-25 | bloody-mary-absolut-tabasco-guide | bloody mary | I T | 28 | 8100 | pending: GSC no property access in Chrome 25 Dec; IndexNow 200 |
| 2026-12-25 | cc-and-dry-canadian-club-guide | cc and dry | C I | 17 | 1300 | pending: GSC no property access in Chrome 25 Dec; IndexNow 200 |
| 2026-12-25 | grog-liquor-australia-guide | grog liquor | I T | 13 | 2900 | pending: GSC no property access in Chrome 25 Dec; IndexNow 200 |
| 2026-12-25 | soft-drink-mixers-guide | soft drink | I T | 21 | 2900 | pending: GSC no property access in Chrome 25 Dec; IndexNow 200 |
| 2026-12-30 | cost-of-blue-label-johnnie-walker-guide | cost of blue label | C I | 17 | 1900 | pending: GSC no property access in Chrome 30 Dec; IndexNow 200 |
| 2026-12-30 | hard-rated-10-pack-vodka-premix-guide | hard rated 10 pack | C | 12 | 3600 | pending: GSC no property access in Chrome 30 Dec; IndexNow 200 |
| 2026-12-30 | budweiser-beer-guide | budweiser beer | I T | 20 | 880 | pending: GSC no property access in Chrome 30 Dec; IndexNow 200 |
| 2026-12-30 | peach-schnapps-guide | peach schnapps | C I | 28 | 4400 | pending: GSC no property access in Chrome 30 Dec; IndexNow 200 |
| 2026-12-30 | butterscotch-schnapps-guide | butterscotch schnapps | C I | 10 | 1900 | pending: GSC no property access in Chrome 30 Dec; IndexNow 200 |
| 2027-01-01 | lagavulin-16-islay-guide | lagavulin 16 islay | T | 19 | 2400 | pending: GSC no property access in Chrome 1 Jan; IndexNow 200 |
| 2027-01-01 | champagne-delivery-australia-guide | champagne delivery | C | 20 | 1300 | pending: GSC no property access in Chrome 1 Jan; IndexNow 200 |
| 2027-01-01 | lambrusco-wine-guide | lambrusco wine | I C | 19 | 1000 | pending: GSC no property access in Chrome 1 Jan; IndexNow 200 |
| 2027-01-01 | glenfiddich-price-guide | glenfiddich price | T | 10 | 390 | pending: GSC no property access in Chrome 1 Jan; IndexNow 200 |
| 2027-01-01 | somersby-pear-cider-guide | somersby pear cider | C | 10 | 1300 | pending: GSC no property access in Chrome 1 Jan; IndexNow 200 |

Note 21 Dec: only 4 posts this run. "stone and wood brewery" was dropped (it duplicates the existing stone-and-wood-pale-ale-guide). Catalogue issue: Penfolds Grange 2018 and Dom Perignon Vintage Rose 2008 product photos show a Pepperjack bottle and a Moet Rose bottle, so their hero images use other bottles.

Note 1 Jan: Lagavulin 16, Glenfiddich 12 and Somersby pear are not in the catalogue, so those posts say so openly and point to the bottles we do list (Lagavulin 8/12, Glenfiddich range, Somersby apple). Suspect catalogue prices (DonCamillo Lambrusco 605, Somersby case 20.99, several Glenfiddich) are not quoted in copy.
