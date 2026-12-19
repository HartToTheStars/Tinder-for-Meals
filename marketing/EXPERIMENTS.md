# Experiments

Newest first. Template:

```
## E-000: short name
- Status: planned | running | read out
- Hypothesis: If we ..., then ... moves, because ...
- Primary metric / guardrail:
- Pages and method: A/B (exp key) | before/after vs control | SEO before/after
- Baseline (14 days):
- Minimum effect worth acting on:
- Started / readout date:
- Result:
- Decision:
- Lesson:
```

## E-005: "Swipe these together" on recipe and collection pages
- Status: planned, NOT LIVE (committed Dec 14, 2026 in 6fd76449, never published; production checked Dec 18 still serves app.js v108)
- Hypothesis: If every recipe, collection and seasonal page offers "Deciding with someone? Swipe these together", and the round it starts uses that page's own recipes (the soups on the soups page, this recipe plus 11 like it on a recipe page), then rounds start from visitors who never opened the app, because a round answers the question that brought them ("what do we make tonight") and brings a second person by link (H-8, H-9).
- Primary metric / guardrail: `round_start` devices per 14 days on prod, split by the new `src` prop (`page` = started from a page's recipes, `app` = the app's own button; rows before Dec 14 have no `src` and count as app). Secondary: `click` with `el = tg-page` (devices that tapped the link), rounds with 2+ people in meals_together, and `share` with `what = round`. Guardrail: clicks on "Swipe these N" (`to = app`) and outbound recipe clicks (`to = out`) on /recipes/ and /s/ pages must not fall below the baseline, and app-started rounds (the control) must not drop.
- Pages and method: before/after against a named control. Changed: all 80 /recipes/ pages (the line sits under "Swipe these N" on collections and under the intro on the four seasonal pages) and all 1,567 /s/ pages (under the two recipe buttons). Control: rounds started from the app's own "Swipe with someone" button, which this change does not touch. Not an A/B test: /recipes/ and /s/ had 53 view devices in 14 days, all single views with no referrer (far under 400 a week). New RPC `meals_together_create_deck` (supabase/sql/2026-12-14_together_from_page.sql); the page hands its recipe ids to the app through localStorage `forks:tgDeck`.
- Baseline (14 days to Dec 14, prod, bot rows and check devices 68f5a922 and 9f57c4ea excluded): round_start 1 event from 1 device (app), round_vote 14 from 2 devices, share 1, rounds in meals_together 1 (1 with 2+ people). /s/ 51 view devices and /recipes/ 2 view devices, all with no referrer and one view each (read as possible bots), 0 clicks from either. App (/): 47 views from 35 devices, 24 swipes from 2 devices. `tg-page` clicks: 0 (new).
- Minimum effect worth acting on: any round with 2+ people started from a page (`src = page`) within 28 days. At this traffic, one real round from a page is the signal; zero means the pages have no human visitors yet, not that the idea failed.
- Started / readout date: not started. Readout 14 days after it is published to production, final 28 days after if the first readout has no page-started round. The original dates (Dec 28 and Jan 11) assumed a Dec 14 launch and are void.
- Result:
- Decision:
- Lesson:

## E-004: Index recovery: fewer, stronger pages with facts only forks has
- Status: running (started Dec 7, 2026, prod version 01M98R6Y9ACSYXYWSX7VGZ5269)
- Hypothesis: If the sitemap is cut to the strongest pages, thin pages are marked noindex, and the pages left carry facts only forks can compute (publisher mix, most-used ingredients, ingredient-list length by publisher, cook times, recipes kept more than once in swipes), then Google indexes more of forks and impressions return, because the Nov 25 drop was a quality call on 1,276 pages that mostly restate a publisher's recipe (H-7).
- Primary metric / guardrail: Search Console indexed pages (116 on Dec 4) and average daily impressions (0 since Nov 29). Guardrail: the 65 collections and guide pages that stay indexable must not lose indexed status (check URL Inspection on /recipes/bon-appetit/, /recipes/dinners/ and /recipes/winter-soups/), and first-party click devices on /s/ and /recipes/ must not fall below the baseline. Secondary: `click` rows with `el = col-facts` (links inside the new facts section; start at 0).
- Pages and method: SEO before/after, 28 days, against the Nov 18 to 24 week (about 390 impressions a day, the last full week in the index). Changed: sitemap 1,276 URLs to 116. Indexable: 65 of 77 collections (12+ recipes, seasonal, or earned impressions), 45 of 1,388 /s/ pages (kept 2+ times in swipes, or earned impressions before Nov 25), plus the home page, hub and guides. Everything else stays live and linked with `noindex,follow`. 61 collections gain a "What's in these N recipes" section; 787 /s/ pages gain one line on ingredient count and standout ingredients, and kept counts where they exist. No untouched control group exists (the whole site is out of the index), so this is directional. Not an A/B test: /recipes/ and /s/ pages had 8 human view devices in 14 days (far under 400 a week).
- Baseline (14 days to Dec 7, prod, bot rows and check devices 68f5a922 and 9f57c4ea excluded): /s/ 8 views from 7 devices (4 devices from google.com, all before Nov 25), 4 clicks from 3 devices. /recipes/ 1 view device, 0 clicks. Guides 0. App (/): 40 views from 26 devices, 31 swipes from 2 devices, 3 signup events, 1 round_start, 14 round_vote, 1 share. Search Console (Dec 4 report, data through Dec 2): 116 indexed, 1,150 not indexed (500 crawled and not indexed, 272 discovered and not indexed), 0 impressions a day since Nov 29, 0 clicks in the last 7 days of data.
- Minimum effect worth acting on: indexed collections rise (any of the three guardrail pages back to "indexed") and impressions reach 100 a day or more within 28 days. If impressions are still 0 on Jan 4, the fix is not page selection: move effort to the second traffic source (backlog 2) and the monthly data post (backlog 8).
- Started / readout date: started Dec 7, 2026; readout Jan 4, 2027. Early check in the Dec 14 and Dec 21 weekly reports (URL Inspection on the three guardrail pages and the sitemap's read date).
- Dec 11 early check: no result yet. Sitemap read Dec 10 (116 URLs, success). /recipes/bon-appetit/ still "Crawled - currently not indexed", last crawl Nov 19; /recipes/winter-soups/ "URL is unknown to Google". Indexed 115, impressions 0 (1 on Dec 4). Google has not crawled any changed page, so the change has not been tested yet. Requesting indexing (backlog 2(c)) waits on Andrew.
- Dec 18 early check: no result yet. Indexed 113, impressions 0 every day from Dec 7 to Dec 16. /recipes/bon-appetit/ and /recipes/dinners/ last crawled Nov 19, /recipes/winter-soups/ unknown to Google. Implementation error found: 7 of the 8 /s/ pages that earned clicks in the 28-day report are noindex, because the `earned` list in tools/seo/signals.json has only 7 recipe pages. The rule above was not applied as written. When the list is fixed, record the date here, since the treatment changes partway through the test.
- Result:
- Decision:
- Lesson:

## E-003: Christmas and winter seasonal collections
- Status: running (started Nov 30, 2026, prod version 01M8PQADNHVFJN7ENK1VJC3VKY)
- Hypothesis: If forks publishes seasonal collections 3 to 5 weeks before the season (Christmas cookies, holiday appetizers, New Year's Eve cocktails and snacks, cozy winter soups), each led by an on-page swipe deck and linked from the home page, the hub, publisher collections and every matching recipe page, then Search Console clicks in Christmas week beat Thanksgiving week, because seasonal "[dish]" searches drove almost every click so far (H-6).
- Primary metric / guardrail: Search Console clicks to forkslist.com for Dec 19 to 25, 2026, against Thanksgiving week's 13. Secondary: impressions and clicks on the four new /recipes/ pages (start at 0), and first-party `view` devices with a google.com referrer on those pages plus their `swipe` (src seo) and `click` rows. Guardrail: impressions on the publisher collections that now link to the seasonal pages (bon-appetit-desserts, smitten-kitchen-desserts, half-baked-harvest-appetizers) must not fall more than 20% vs the untouched control (bon-appetit-dinners, smitten-kitchen-dinners, half-baked-harvest-dinners).
- Pages and method: SEO before/after. New pages: /recipes/christmas-cookies/ (48), /recipes/holiday-appetizers/ (32), /recipes/new-years-eve-cocktails-and-snacks/ (24), /recipes/winter-soups/ (53). Control for site-wide clicks: the 28 days before launch, Thanksgiving week as the named comparison. Not an A/B test: /recipes/ pages had 0 human views in the last 7 days (far under 400 a week).
- Baseline (14 days to Nov 30, prod, bot rows and test device excluded): /recipes/ pages: 0 human view devices since the bot filter (Nov 23 18:00 UTC); all 114 earlier /recipes/ view devices were crawlers. Whole site since the filter: 13 human view devices (6 on /s/, 4 of them from google.com; 5 on /), 5 click devices, 2 swipe devices. Search Console (28 days to Nov 25): 13 clicks, 1,320 impressions, position 13.5; Thanksgiving week 13 clicks.
- Minimum effect worth acting on: any seasonal page reaching position 20 or better within 14 days, or Christmas week clicks at 13 or more. If none of the four pages has impressions by Dec 14, stop seasonal work and move to the striking-distance item (backlog 2).
- Started / readout date: started Nov 30, 2026; readout Dec 28, 2026 (Christmas week data lands about 2 days later), early check in the Dec 14 weekly report.
- Dec 4 note: Google dropped forks' ranking pages from its index on Nov 25 ("Crawled - currently not indexed"), so the four seasonal pages may never be indexed. The Dec 14 check also looks at URL Inspection for each page.
- Dec 11 early check: none of the four pages has a Search Console impression; /recipes/winter-soups/ is "URL is unknown to Google". The stop rule (no impressions by Dec 14) is almost certain to trigger; the Dec 18 report confirms it.
- Dec 18 early check: stop rule met. No impressions on any of the four pages by Dec 14, and all four are "URL is unknown to Google". No more seasonal pages. Formal readout stays Dec 28 for Christmas week clicks.
- Result:
- Decision:
- Lesson:

## E-002: Filter bots and unseen pages out of `view`
- Status: read out (Dec 4, 2026)
- Hypothesis: If track.js drops `view` (and every other event) for automated browsers and only sends `view` once the page has been visible for 1 second, then first-party view devices fall to roughly what GA4 reports, because about 99% of current `view` rows are crawlers that run JavaScript (one view, no referrer, no other event).
- Primary metric / guardrail: weekly distinct prod `view` devices divided by GA4 weekly users (target 0.5 to 3). Guardrail: views with a google.com referrer must not drop (8 devices in the baseline window), and app events (click, swipe) must keep arriving.
- Pages and method: every page (track.js v2). Before/after, 7 days each side, against GA4 users as the control, since GA4 already filters known bots and is not touched by this change.
- Baseline (14 days to Nov 23, host = prod; all rows are from Nov 19 on): 1,496 views from 1,491 devices; 1,481 devices had one view, no referrer and no other event; 8 devices had a referrer; 3 clicks from 3 devices; no other event names. GA4, 28 days: 65 views, 28 users (about 7 users a week). Ratio now: about 200x.
- Minimum effect worth acting on: ratio falls below 5x. If it stays above 5x, iterate (tighten the visible time or add a scroll/interaction requirement).
- Started / readout date: started Nov 23, 2026 (prod version 01M84PDF6Q44078ZNA0W8CTPKN); readout Dec 1, 2026 (7 days after). The 14-day baseline for E-001 and every later test starts the day this ships.
- Result: prod view devices fell from about 1,490 in the 14 days before (about 745 a week against about 7 GA4 users a week) to 11 in the 7 days after (Nov 23 18:00 to Nov 30 18:00) against about 29 GA4 users: ratio about 0.4. Week of Nov 27 to Dec 4: 12 view devices against 10 GA4 users, ratio 1.2. Guardrail: google.com view devices 8 to 4, confounded by Google dropping the site from its index on Nov 25 (GA4 organic sessions also went to 0). Click and swipe events kept arriving. Some headless traffic still gets through: 5 no-referrer home views arrived in the same second on Dec 4. Confidence: high on direction (about 100x), the exact ratio is noisy at these counts.
- Decision: ship (keep track.js v2).
- Lesson: first-party counts now measure people rather than crawlers, but single-view, no-referrer devices should still be read as possible bots.

## E-001: Recipe-page deck vs plain recipe page (retro baseline)
- Status: planned
- Hypothesis: The "Not tonight? Swipe a few" deck on recipe pages turns search visitors into swipers, because swiping is faster than scrolling a list.
- Primary metric / guardrail: share of recipe-page views with at least one swipe; guardrail: outbound recipe clicks per view (click to=out) must not drop.
- Pages and method: A/B with key e001_deck on /s/ pages, variant b hides the deck. Start once /s/ pages get 400+ views a week.
- Baseline (14 days): collecting from Nov 19. Nov 23 note: raw /s/ views are mostly crawlers (996 devices vs about 10 from Google), so the baseline restarts once track.js filters bots (backlog item 0). Do not start on raw view counts.
- Minimum effect worth acting on: +5 points swipe rate, or any drop in recipe clicks over 10%.
- Started / readout date: not started.
