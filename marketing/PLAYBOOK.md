# forks growth playbook

Owner: Claude, running on scheduled tasks. Andrew is not required except where marked **Andrew**.

## Goal and stop condition

Sign one brand partnership worth at least $500/month. When `marketing/PIPELINE.md` has a deal with
status `signed` at $500/month or more, the program is done: the weekly report run deletes all three
scheduled tasks (`forks-growth-build`, `forks-growth-partners`, `forks-growth-report`) and tells Andrew.

## Starting point (Nov 19, 2026)

- 4 signed-up users, 222 swipes, 55 guest swipes, 11 Swipe Together rounds, 4 on the Sunday email.
- 997 recipes from Half Baked Harvest, Bon Appetit and Smitten Kitchen.
- About 860 pages in the sitemap. Google Search Console verified, sitemap read Nov 19. GA4 G-GY7HMLN3R5.

## What a brand pays for

Brands pay for attention from people who are deciding what to cook. forks has two things to sell:

1. **Sponsored deck.** A clearly labeled collection of the brand's recipes (or recipes that use its
   product) that people swipe like any other deck. Example: "Weeknight pasta, with Rao's." Lives on
   the site at /recipes/<brand-slug>/ and as an optional deck in the app.
2. **Sunday email feature.** One labeled recipe card from the brand in the Sunday pick email.

Neither looks like a banner. Both are recipe cards in the same style as everything else, with a small
"Presented by" line. Every sponsored placement goes through `marketing/APPROVALS.md` first.

Price anchors: food newsletters sell at roughly $25 to $50 per 1,000 sends; native recipe placements
on food sites at roughly $15 to $40 per 1,000 views. $500/month needs around 15,000 to 25,000 monthly
pageviews, or 2,000+ engaged email subscribers, or a small brand that values the audience fit over
reach. The realistic window is 4 to 9 months from now.

## Test and learn

Every change is an experiment. Nothing ships without a written hypothesis, and nothing is called a win
without numbers. Results, including losses, go in `marketing/EXPERIMENTS.md`.

### What gets measured

- `track.js` (on every page) sends anonymous events to Supabase `meals_events` and to GA4.
  Columns: `at, name, path, did (random device id), exp (active A/B buckets), ref (referring host), host (prod or staging), props`.
- Events: `view` (with utm), `click` (every link: `to` = app, out, or the first path segment; `el` = class or data-track),
  `swipe` (`liked`, `src` app or seo), `save_prompt`, `signup` (`status`, `src`), `open_app`, `round_start`,
  `round_vote`, `share` (`what`), `sunday` (`on`).
- Query with SQL on project dmwsylofgfocmbqvmgfe, always `where host = 'prod'` and excluding `did` values
  that look like tests. GA4 and Search Console add search queries, positions and acquisition.
- The core funnel, per page type (recipe `/s/`, collection `/recipes/`, guide pages, app `/`):
  view -> engaged (any swipe or click) -> app (click to=app or open_app) -> signup -> returning (2+ days active).
- North-star for partners: weekly engaged devices, and Sunday subscribers.

### How a test runs

1. Write the entry in EXPERIMENTS.md before building: id (E-001...), hypothesis ("If we X, then Y moves
   because Z"), the one primary metric, guardrail metric, baseline from the last 14 days, the minimum
   effect worth acting on, the method, and the readout date.
2. Method by traffic:
   - **A/B** when the pages involved get 400+ views a week: `forksExp("e001_name", ["a","b"])` in the
     page script, render the variant, events carry `exp`. Run at least 14 days and until each arm has
     ~200 exposures. Call it with a two-proportion z-test at 90% confidence; otherwise "no result".
   - **Before/after** below that: ship to a page group, compare 14 days before vs after against an
     untouched control group of similar pages (difference in differences). Treat as directional.
   - **SEO tests**: change a page group, compare Search Console clicks and impressions 28 days before
     vs after against a control group.
3. One live test per page type at a time, so results don't mix.
4. Readout in EXPERIMENTS.md: result, numbers, confidence, decision (ship, revert, iterate), and the
   lesson in one sentence. Losers get reverted. Lessons feed the backlog order.
5. Bigger bets first: with low traffic only large effects are detectable, so test bold changes
   (new CTA placement, new page type, new loop), not button colors.

## The four tracks

### 1. Search (the engine)

The site already has recipe pages, collections, /what-to-make-for-dinner/, /compare/,
/swipe-together/. Next:

- Long-tail collections people search for: "what to make with chicken thighs", "easy dinners for two",
  "cozy fall dinners", ingredient pages, season and holiday pages (Thanksgiving sides, Christmas
  cookies, Super Bowl snacks, Valentine's dinner for two). Build each 3 to 5 weeks before its season.
- Better recipe pages: richer descriptions, FAQ blocks, internal links, structured data checks.
- Use Search Console queries each week to find pages sitting at positions 8 to 30 and improve them.
- More recipe sources, if Andrew approves adding a source (a source is a publisher relationship).

### 2. Product loops (free distribution)

- Swipe Together is the best loop: every round sends a link to someone new. Make starting one easier
  from recipe pages, collections and the Sunday email, and make the match screen shareable.
- Share cards (og images) for recipes and decks, so links look good in texts and group chats.
- Grow the Sunday email list: it is the asset brands pay for. Offer it at the right moments (after a
  match, after 10 keeps), never as a popup.

### 3. Earned attention (no ads)

- Pitch drafts to food newsletters, roundups ("best recipe apps"), and app directories (Product Hunt,
  AlternativeTo, There's An AI For That style lists). Submissions to directories that take a form
  are fine without Andrew. Anything sent as an email from Andrew is a Gmail draft he sends.
- Write a monthly data post from forks' own swipe data ("the dinners people keep the most this
  month"). These earn links and give the newsletter something to say.

### 4. Partners

- Build the prospect list in `marketing/PIPELINE.md`: brands whose products show up in recipes people
  keep (pasta sauces, spices, olive oil, cookware, meal kits, grocery delivery, the recipe publishers
  themselves).
- Build a /partners/ page with live audience numbers and the two placements above.
- **Gate:** start outreach when the site has 5,000 monthly pageviews or 300 Sunday subscribers,
  whichever comes first. Before the gate, research only. Pitching with no audience burns the list.
- Outreach emails are Gmail drafts in the andrew@timeboss.us account, sent from andrew.r.hartman@gmail.com,
  with the "andrew.r.hartman@gmail.com - Forks" signature, written in his voice. **Andrew** sends them.
- Pricing, contracts and invoicing: **Andrew** decides and signs. Claude drafts the terms.

## Who decides what

| Claude does without asking | Andrew approves first |
| --- | --- |
| New and improved SEO pages, collections, structured data | Any ad, sponsored card or "Presented by" placement (via APPROVALS.md) |
| Product changes that help sharing or signups, through the design skills | Sending any email or message (drafts only) |
| Publishing those to production, then checking them live | Adding a new recipe source |
| Directory and app-list submissions through web forms | Public keeps pages, links in the Sunday email |
| Prospect research, pitch drafts, the media kit page | Prices, terms, contracts |
| Weekly report and this playbook | Creating social accounts or paid ad spend |

## Files

- `PLAYBOOK.md`: this file. The runs follow it and may edit the backlog below.
- `LOG.md`: one entry per run, newest first, with what shipped and the numbers.
- `PIPELINE.md`: brand prospects and deal status.
- `APPROVALS.md`: ads and sponsored placements waiting on Andrew, with his decision recorded.
- `EXPERIMENTS.md`: every test with hypothesis, metric, baseline, result and lesson.

## Backlog (top is next)

Each build item ships as an experiment (see Test and learn). Reorder by what past readouts taught.
Reordered Dec 18 after the fifth report: E-005 was committed Dec 14 but never published, and E-004 put noindex on
7 of the 8 recipe pages that earned search clicks. Both are finished or nearly finished work that is not reaching
anyone, so they come before anything new. Google still visits the home page, so links from it come next.
(Dec 11 order: second traffic source first. Dec 4 order: index recovery first.)

0. Measurement. (a) DONE Nov 23 (track.js v2, E-002, read out Dec 4: ship). Exclude `props ? 'bot'` rows
   and check devices 68f5a922-ad2a-4142-923d-47928709cb58 and 9f57c4ea-0c71-4123-9f20-bdec290d5644 in reports. (b) Nearly done:
   view, click, swipe, signup, round_start, round_vote and share all have real prod rows (Dec 5). Still open: `sunday`.
   `signup` fires for sign-ins too (`status = existing`), so count new users from auth.users.
1. Publish and repair, in one build. (a) Publish E-005 ("Swipe these together", commit 6fd76449) to production and
   confirm app.js v109 and the link on /recipes/winter-soups/ are live, then set the E-005 start and readout dates.
   (b) Fix the `earned` list in tools/seo/signals.json from the Search Console pages report: at minimum all 8 /s/
   pages with clicks, and every /s/ page with 5+ impressions before Nov 25 (H-11). Rebuild, then check each clicked
   page live for no noindex and for a sitemap entry. Log the date in E-004.
2. Index recovery (H-7). (a) and (b) DONE Dec 7 (E-004, readout Jan 4), except the fix in item 1(b). (c) Link the
   strongest collections from the home page (H-12). (d) Request indexing for the top pages: waits on Andrew (Needs
   Andrew, Dec 11) or on a run whose task allows it. Hold further on-page index work until URL Inspection shows a
   crawl after Dec 7 on /recipes/bon-appetit/, /recipes/dinners/ or /recipes/winter-soups/. Then: a written intro
   per collection that is not the publisher's text, "people who kept this also kept" once swipes allow, and a
   refresh of tools/seo/signals.json before each build.
   Second traffic source that does not depend on Google (H-8, H-9), after E-005 is live: a share card (og image) for
   a round link, so the invite looks like the dinners in a text thread; a clear "decide with someone" start on the
   home page for first visits; and the collection a round came from on the guest's invite screen ("Kelly wants to
   pick a winter soup with you"), which needs the label stored on the round.
3. Monthly data post: most-kept dinners of the month, from forks' own swipes (268 so far). Original content for
   item 2, a reason for other sites to link to forks, and a link target that can bring Googlebot back (H-10).
4. Sunday email signup moments in the app (after a match, after 10 keeps). The `sunday` event has never fired;
   the end of a Swipe Together round is the best moment forks has.
5. DONE Nov 30 (E-003): Christmas and winter seasonal collections, readout Dec 28. Stop rule met Dec 18: no
   impressions, and all four pages are unknown to Google. Valentine's and Super Bowl pages stay unbuilt unless
   the seasonal pages get crawled and indexed. Retire or relabel the Christmas pages in January
   (keep the URLs).
6. Search Console striking distance, after the pages are indexed again: /recipes/bon-appetit/ had 269
   impressions for "bonappetit recipes" at position 8.7 and no clicks. Rewrite its title and meta
   description to offer what bonappetit.com does not ("swipe 189 Bon Appetit dinners, keep the ones you
   want"), then smitten-kitchen-appetizers, smitten-kitchen-drinks, half-baked-harvest-appetizers,
   half-baked-harvest-desserts, dairy-free (H-4).
7. Recipe-page snippets for the /s/ pages that were at positions 8 to 11 (broccoli slaw, pasta e ceci,
   maple bourbon chicken, bourbon caramel apple pie, honey mustard chicken, candied bacon pinwheels),
   in the "[publisher] [dish]" wording, after they are indexed again.
8. Move the deck above "Get the recipe" on /s/ pages, or add a "swipe more like this" step before the
   click-out (H-1).
9. /compare/ variants for "[publisher] alternatives" and "apps like [publisher]" (H-3).
10. More publisher-by-category collections where the catalog has 12+ recipes (H-2). Held until item 2
    shows Google will index new collections; more thin pages may make the problem worse.
11. Diet collections (dairy-free dinners, dairy-free appetizers, gluten-free vegetarian) (H-5). Same hold.
12. Ingredient pages for the top 20 ingredients. Same hold.
13. /partners/ media kit page with live numbers (noindex until the outreach gate).
14. Directory submissions: free no-account directories have run out (Dec 4). Remaining paths need Andrew.
15. Prospect list: 40 brands with a named contact path each (31 so far, Dec 17).

### Hypotheses from the data

- H-1 (Nov 23, held Nov 27): Search visitors to recipe pages click out to the publisher and do not swipe
  (2 of 2 engaged Google visitors on Nov 23, 6 of 6 on Nov 27). If the deck is shown above the "Get the
  recipe" button instead of below it, swipe rate on /s/ rises. Test as E-001's variant once human /s/
  traffic allows; before then, before/after with GA4 counts.
- H-2 (Nov 23): Most impressions are "[publisher] + [category]" queries. If we add publisher-by-category
  collections, impressions grow faster per page than for generic collections. SEO before/after vs
  generic collections built in the same weeks.
- H-3 (Nov 23): "bon appetit alternatives" already ranks at 6.7 with no page aimed at it. If /compare/
  gets per-publisher alternatives pages, they reach the top 5 for those queries.
- H-4 (Nov 27): Collections at position 8 to 10 get impressions but no clicks because the snippet reads
  like a copy of the publisher's own site. If titles and descriptions lead with what forks adds (swipe,
  keep, decide together), CTR on those collections rises from 0% to at least 2% at the same position.
  SEO before/after, 28 days, against untouched collections.
- H-5 (Nov 27): Google already shows forks at positions 53 to 98 for dairy-free dinner and gluten-free
  vegetarian queries from pages that do not target them. If we build collections aimed at those exact
  queries, they reach positions under 20 within 28 days.
- H-6 (Nov 27): Seasonal recipe searches drive most clicks and stop right after the holiday. If seasonal
  collections are published 3 to 5 weeks ahead and linked from the home page, Christmas week clicks
  exceed Thanksgiving week's 13.
- H-7 (Dec 4): Google dropped the pages that ranked (Nov 25) because most of forks' 1,276 pages restate a
  publisher's recipe with little of forks' own. If the sitemap is cut to the strongest pages, thin pages are
  noindexed, and the rest gain content only forks has (swipe data, cross-publisher comparisons), then indexed
  pages rise from 116 and daily impressions return to at least 100 within 28 days of the change.
- H-8 (Dec 4): Search is forks' only human traffic source. If every recipe and collection page offers
  "decide with someone" (a Swipe Together link with a share card), round_start and share rows appear from
  non-search visitors, giving a channel Google cannot switch off.
- H-9 (Dec 11): One Swipe Together round on Dec 5 produced two engaged devices, 14 votes and 21+ swipes in
  6 minutes, more engagement than every search visitor in November. If starting a round is the first thing the
  home page and recipe pages offer, weekly engaged devices grow faster from rounds than from search, because each
  round brings a second person by link. Before/after on round_start and second-device joins.
- H-10 (Dec 11): Google has not crawled forks since Nov 19, even after the sitemap changed. If forks earns a few
  outside links (the monthly data post, directory listings Andrew makes) and Andrew requests indexing for the top
  pages, Googlebot recrawls the changed pages within 14 days. Measure with URL Inspection crawl dates.
- H-11 (Dec 18): 7 of the 8 recipe pages that earned search clicks are noindex by mistake. If every /s/ page with a
  click or 5+ impressions is made indexable again, some of those pages return to the index and earn impressions
  within 28 days, because Google had already ranked them at positions 5 to 13. SEO before/after on that named group.
- H-12 (Dec 18): Google crawled the home page on Dec 17 but the two older collections inspected were last crawled Nov 19,
  and the home page links to only one of them. If the home page links to about 10 of the strongest collections, Google crawls
  at least half of them within 14 days. Measure with URL Inspection crawl dates.
