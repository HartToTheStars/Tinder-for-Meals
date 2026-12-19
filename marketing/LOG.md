# Growth log

Newest first. One entry per run.

## Dec 18, 2026: weekly report

Window: this week = rolling 7 days to Dec 19 00:10 UTC (prod, bot rows and check devices 68f5a922 and 9f57c4ea excluded). Last week = the 7 days before. No signed deal in PIPELINE.md, so the program continues.

### Headline

1. "Swipe these together" (E-005) is not live. It was committed on Dec 14 (6fd76449), but production still serves the Dec 7 build: app.js v108 (repo has v109), seo.css v8 (repo has v9), a 116-URL sitemap (repo has 117), and no "Swipe these together" link on /recipes/winter-soups/ or /recipes/dinners/. The database function exists, the pages that call it do not. There is no Dec 14 log entry, so the reason it was not published is unknown. Staging does not have it on the soups page either.
2. E-004 put noindex on pages that were earning clicks. 8 recipe pages earned all 13 search clicks in the 28-day report, and 7 of those 8 now serve `noindex,follow` (8 of the 13 clicks). E-004's own rule was to keep every page that earned impressions before Nov 25, but the list in tools/seo/signals.json holds only 7 recipe pages. Search Console lists 235 pages with impressions. Only the sweet potato casserole page was kept.
3. No human engagement this week: 62 views from 62 devices and no other event.

### Funnel, prod, distinct devices

| Page type | Views | From google.com | Engaged | To app | Signups | Rounds | Votes | Shares | Sunday | Outbound | WoW views |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| /s/ recipe | 51 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 to 51 |
| /recipes/ collection | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 to 1 |
| Guide pages | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 to 0 |
| / app | 10 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 20 to 10 (-50%) |

- The 51 /s/ views are not growth. All fell on Dec 12 (33) and Dec 14 (18), one view per device, no referrer, and GA4 shows no recipe-page views at all. Read them as crawlers (E-002).
- Week over week: engaged devices 2 to 0, signups (existing accounts) 2 to 0, round starts 1 to 0, voters 2 to 0, shares 1 to 0, outbound 1 to 0.
- Returning devices (2+ days in the week): 0, against 2 last week.
- Referrers and utm sources: none in either week. `sunday` has still never fired.

### Database (meals only)

| Metric | This week | Last week | Total |
| --- | --- | --- | --- |
| New users (auth.users) | 0 | 0 | 4 |
| meals_user_swipes | 0 | 44 | 268 |
| meals_together rounds | 0 | 1 | 12 |
| Sunday pick on | | | 4 (unchanged, last sent Dec 13) |

### GA4 (property forks, last 7 days, Dec 11 to 17)

14 active users (down 50%), 14 views (down 65.9%), 14 sessions (down 60%), all direct, all on the home page. Cities: Glenview 5, Council Bluffs 5, Ashburn 2, Buffalo 1, Columbus 1. Council Bluffs and Ashburn are data centers. Organic search: 0 for the third week. Pace: about 60 pageviews a month.

### Search Console (https://forkslist.com/)

- 28 days (Nov 19 to Dec 16): 13 clicks, 1,330 impressions, 1% CTR, position 13.7. 0 clicks and 0 impressions on every day from Dec 7 to Dec 16.
- Page indexing: 113 indexed (115 last week), 897 not indexed (1,152 last week): 502 crawled and not indexed, 353 redirects, 25 alternate canonical, 15 discovered and not indexed (272 last week), 1 soft 404, 1 excluded by noindex.
- Sitemap: last read Dec 18, success, 116 pages.
- URL Inspection: the home page is indexed. /recipes/bon-appetit/ and /recipes/dinners/ are "Crawled - currently not indexed", last crawl Nov 19. All four seasonal pages are "URL is unknown to Google".
- Correction to the Dec 11 report, which said Google had not crawled forks since Nov 19. That is true of the two collections inspected, not of the site. Crawl stats show a small number of requests through December, against a peak of about 1,100 a day in November. The latest samples are the home page on Dec 17 and recipe pages on Dec 14, 15 and 16. The six of those recipe pages that could be matched to a live page are all noindex, so the little crawling forks gets is going to pages it asks Google to drop.
- Striking-distance queries (position 8 to 30), all from before Nov 25:

| Query | Impressions | Position | Page to improve |
| --- | --- | --- | --- |
| bonappetit recipes | 269 | 8.7 | /recipes/bon-appetit/ |
| smitten kitchen appetizers | 14 | 9.1 | /recipes/smitten-kitchen-appetizers/ |
| smitten kitchen sidecar | 9 | 9.3 | /recipes/smitten-kitchen-drinks/ |
| smitten kitchen broccoli slaw | 9 | 9.8 | its /s/ page |
| smitten kitchen pasta e ceci | 8 | 8.5 | its /s/ page |
| bon appetit triple chocolate mousse cake | 2 (1 click) | 9.5 | /s/e07b88db-f069-4bfe-827a-44b92bbba556/ (now noindex) |

  This covers the top 10 of 160 queries. None can earn clicks until its page is indexed again.

### Experiments

No readout date has passed (E-003 Dec 28, E-004 Jan 4, E-001 planned), so there are no readouts and no extensions.

- E-005 (Swipe these together): not started, because it is not on production. The Dec 28 readout is void. The clock starts the day it is published: 14 days to the readout, 28 to the final. The Dec 17 "early look" measured a feature nobody could see.
- E-003 (seasonal collections): the stop rule is met. None of the four pages had an impression by Dec 14, and Google does not know any of them. Seasonal building stops. The formal readout stays on Dec 28, when Christmas week data is in.
- E-004 (index recovery): no result yet. The two older guardrail collections have not been recrawled. The noindex mistake above weakens the test, and the fix will change its treatment partway through, so the Jan 4 readout needs to say so.

### Lessons

- A commit is not a release. Check production for the new version number before marking an experiment as running or an item as done.
- Check a noindex list against the Search Console pages report before shipping it. The pages with clicks are the ones forks can least afford to drop.
- Google still visits the home page, and the home page links to only one collection (Christmas cookies) and the hub. Links from the home page are the most direct way to show Google the collections without waiting for anyone.

### Outreach gate

Not met. About 60 pageviews a month at this week's pace against 5,000. 4 Sunday subscribers against 300.

### Needs Andrew

- New: "Swipe these together" has been waiting since Dec 14 and is not on production. Publish it with `python3 tools/publish.py --prod`, or leave it for the next build run, which has it as its first item. This report run did not publish because its task does not include deploys.
- New since the last report (from Dec 17), optional: submit forks to ChipJourney, MeWebLink and Zearches. Links and the description are in the Dec 17 entry.
- Still open from Dec 11: request indexing in Search Console. Start with the pages Google has never seen or has not seen since Nov 19: /recipes/winter-soups/, /recipes/new-years-eve-cocktails-and-snacks/, /recipes/bon-appetit/, /recipes/dinners/. The full list is in the Dec 11 entry.
- APPROVALS.md: nothing open. Gmail drafts: none logged (pre-gate). Deal decisions: none.
- Still optional: link Search Console to GA4; Launching Next, AlternativeTo and SaaSHub listings; any contact at Kerrygold, Cabot, Lodge, Duke's, Better Than Bouillon or Maille.

## Dec 17, 2026: partners and distribution run

- Prospects: added 6 brands to PIPELINE.md (31 total), each with the catalog recipes that use the product and a contact path: California Walnuts (60 walnut recipes; works with more than 20 food and wellness creators this holiday season; media contact Christine Lott, verified on its Apr 2026 release), Vital Farms (576 egg recipes; media contact Reid Schwartz, verified on the Oct 2026 release), Vermont Creamery (67 goat cheese, creme fraiche or mascarpone recipes; media@vermontcreamery.com, verified), San-J (70 soy sauce or tamari recipes; press email on its media page, hidden from scrapers, confirm before use), Maille (77 Dijon recipes; form only, weak) and Red Boat (25 fish sauce recipes; form with a marketing and press option). Recipe counts use the current clean catalog of 1,567, so they are not directly comparable with older rows. Skipped Nordic Ware (3 bundt recipes, customer service inbox only), Sfoglini (no press or marketing contact) and Diamond of California (site blocks reads, no current contact).
- Placement attribution: still no utm-tagged placements, and no utm_source or referrer in any prod event this week. Last 7 days (prod, bot rows and check devices 68f5a922 and 9f57c4ea excluded): 62 views from 62 devices and no other event of any kind (no clicks, swipes, votes or round starts). 51 of the 62 were /s/ pages on Dec 12 and Dec 14, one view per device with no referrer, which E-002 taught us to read as likely crawlers. Nothing to double down on yet.
- E-005 early look (not a readout): no `round_start` and no `tg-page` click since it shipped Dec 14. With no visible human traffic on those pages, this says nothing about the idea yet.
- Distribution: no submissions. Found two more free, no-account directories, ChipJourney and MeWebLink. Both require a private contact email and agreement to their terms, so both are logged for Andrew below. W3DIR is under construction. BizIndexer could not be checked.
  - Correction to the Dec 4 lesson: free, no-account directories still exist, but the three found since then (Zearches, ChipJourney, MeWebLink) all ask for an email and acceptance of terms, so this run cannot submit to them. One short sitting by Andrew could cover all three.
- Outreach: gate not met (about 160 GA4 pageviews a month at the Dec 11 report's pace against 5,000; 4 Sunday subscribers against 300). GA4 was not re-checked this run. No Gmail drafts and no follow-ups (no `sent` rows). Wrote marketing/pitches/keep-data-pitch.md in Andrew's voice: a fifth angle that offers the brand a list of which recipes with its ingredient people keep, with a California Walnuts example. It has a minimum data rule (200 swipes from 50 people per ingredient). Today there are 3 swipes on walnut recipes, so it is far from usable.
- Comps: none. No prospect is at `talking`.
- Housekeeping: marketing/PLAYBOOK.md had an uncommitted edit when this run started (backlog item 1 marked 1(a) done for E-005, so probably from the Dec 14 build run). I left it as it was and did not commit it. Because of that, backlog item 15 still says 25 prospects; the count is now 31.

### Needs Andrew

- APPROVALS.md: nothing open. Gmail drafts: none (pre-gate). Deal decisions: none.
- New, optional: submit forks to three free directories in one sitting. Each needs your contact email (kept private) and agreement to its terms. Use the plain URL https://forkslist.com/, because Zearches bans tracking links and MeWebLink may strip them. Visits should then show up by referring site (`ref`).
  - ChipJourney: https://chipjourney.com/directory/submit/
  - MeWebLink: https://meweblink.com/submit/
  - Zearches: https://zearches.com/ (from Dec 10)
  - Short description for all three (50 to 250 characters): "Swipe through dinner ideas from Smitten Kitchen, Bon Appetit and Half Baked Harvest. Keep the ones you want to cook, or swipe with someone and see the dinners you both picked."
- New: commit or discard the leftover edit in marketing/PLAYBOOK.md (the next build run can also do it).
- Still open from Dec 11: request indexing in Search Console for the top pages (list in the Dec 11 entry).
- Still optional: Launching Next, AlternativeTo and SaaSHub listings; any contact at Kerrygold, Cabot, Lodge, Duke's, Better Than Bouillon or Maille (Unilever).

## Dec 11, 2026: weekly report

Window: this week = Dec 4 to Dec 11 (rolling 7 days to Dec 11, prod, bot rows and check devices 68f5a922 and 9f57c4ea excluded). Last week = Nov 27 to Dec 4. No signed deal in PIPELINE.md, so the program continues.

### Headline

Google has not crawled forks since Nov 19. The Dec 7 index recovery changes (E-004) are live, and Google read the new 116-URL sitemap on Dec 10, but URL Inspection still shows /recipes/bon-appetit/ as "Crawled - currently not indexed" with the last crawl on Nov 19, and /recipes/winter-soups/ (published Nov 30) as "URL is unknown to Google". Impressions were 0 on every day from Dec 3 to Dec 9 except 1 on Dec 4. Until Google recrawls, nothing built on the pages can show up in search. Requesting indexing for the top pages (backlog 1(c)) is the one lever left, and it needs Andrew.

The only real engagement this week was one Swipe Together session on Dec 5: an existing account started a round, shared it, a second device joined and voted, both signed in as existing users, and the second device swiped 21 cards. That session is most of this week's numbers.

### Funnel, prod, distinct devices

| Page type | Views | From google.com | Engaged | To app | Signups | Rounds | Votes | Shares | Sunday | Outbound | WoW views |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| /s/ recipe | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 to 0 |
| /recipes/ collection | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 to 0 |
| Guide pages | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 to 0 |
| / app | 20 | 0 | 2 | 0 | 2 | 1 | 2 | 1 | 0 | 1 | 12 to 20 (+67%) |

- Events this week: view 30 from 20 devices, swipe 24 from 2, round_vote 14 from 2, save_prompt 7 from 2, click 5 from 1, signup 3 from 2 (all `status = existing`, so sign-ins, not new accounts), round_start 1, share 1 (`what = round`). Last week: view 16 from 12, swipe 2 from 1, click 2 from 1.
- Engaged devices: 2 this week (84471ef7 and 0210736c, the Dec 5 round), 1 last week. "To app" is 0 because both were already in the app.
- Returning devices (2+ days): 2 this week, 1 last week. Both returning devices this week are tied to existing accounts.
- Referrers: none in either week. utm sources: none in either week.
- Most of the other 18 home-page view devices are single views with no referrer, which E-002 taught us to read as possible bots. GA4 agrees: 11 of 28 users were in Council Bluffs (a data center).
- Measurement (backlog 0(b)): round_start, round_vote, share and signup now have real prod rows. Only `sunday` has never fired.

### Database (meals only)

| Metric | This week | Last week | Total |
| --- | --- | --- | --- |
| New users (auth.users with meals activity) | 0 | 0 | 4 |
| meals_user_swipes | 44 | 2 | 268 |
| meals_together rounds | 1 | 0 | 12 |
| Sunday pick on | | | 4 (unchanged) |

### GA4 (property forks, last 7 days, Dec 4 to 10)

28 active users (up 180%), 41 views (up 95%), 35 sessions, all direct. Cities: Glenview 13, Council Bluffs 11, Seattle 2, Ashburn 1, Los Angeles 1. Views: home 39, Chicken Leek and Rice Soup 1, winter soups 1. Organic search 0 for the second week. Pace: about 160 pageviews a month.

### Search Console (https://forkslist.com/)

- 28 days (data through Dec 9): 13 clicks, 1,330 impressions, 1.0% CTR, position 13.7. Every click and almost every impression is from before Nov 25.
- Last 7 days of data (Dec 3 to 9): 0 clicks, 1 impression (Dec 4, position 10).
- Page indexing: 115 indexed (116 on Dec 4), 1,152 not indexed (501 crawled and not indexed, 272 discovered and not indexed, 353 redirects, 25 alternate canonical, 1 soft 404). The report itself does not yet reflect the Dec 7 noindex changes.
- Sitemap: /sitemap.xml last read Dec 10, success, 116 discovered pages (the cut sitemap was picked up).
- URL Inspection: /recipes/bon-appetit/ "Crawled - currently not indexed", last crawl Nov 19, no referring sitemap shown yet. /recipes/winter-soups/ "URL is unknown to Google", never crawled.
- Striking-distance queries (position 8 to 30, 28 days): unchanged and all from before Nov 25. "bonappetit recipes" 269 impressions at 8.7 (/recipes/bon-appetit/; Search Console flags it as down 100%), "bon appetit chocolate" 24, "dairy free appetizers" 16, "smitten kitchen appetizers" 14 at 9.1 (/recipes/smitten-kitchen-appetizers/), "sweet and spicy squash with scallion oil" 10, "smitten kitchen sidecar" 9 at 9.3 (/recipes/smitten-kitchen-drinks/), "smitten kitchen broccoli slaw" 9 and "smitten kitchen pasta e ceci" 8 (their /s/ pages). The pages to improve are the same as on Dec 4, and none can earn clicks until it is indexed again.

### Experiments

No readout date has passed: E-003 reads out Dec 28, E-004 Jan 4, E-001 is still planned. No extensions needed.

- E-004 (index recovery), early check: no result yet, because Google has not crawled any changed page. The sitemap was read Dec 10, three days after the change, so the next sign to watch is a crawl date after Dec 7 on the guardrail pages. Indexed pages 116 to 115, impressions 0.
- E-003 (seasonal collections), early check: none of the four pages has an impression, and /recipes/winter-soups/ is unknown to Google. Its stop rule ("no impressions by Dec 14, stop seasonal work") is almost certain to trigger. The next report confirms it. Valentine's and Super Bowl pages stay unbuilt.
- E-001: still planned. /s/ pages had 0 human views.

### Lessons

- Google stopped crawling, not only indexing. No page has been crawled since Nov 19, so on-page changes cannot be judged until Google comes back. Requesting indexing and earning outside links are the ways to bring it back sooner.
- The app's best session this week came from Swipe Together: one round turned one person into two engaged devices and 21+ swipes in 6 minutes. Rounds are the strongest engagement forks has, and they do not depend on Google.
- Signup events from existing accounts look like new signups unless `status` is checked. Count new users from auth.users, not from the `signup` event.

### Outreach gate

Not met. GA4: 41 views in the last 7 days (about 160 a month at this pace) against 5,000 a month. Sunday subscribers: 4 against 300.

### Needs Andrew

- New: request indexing in Search Console for the top pages (backlog 1(c)). Google has not crawled forks since Nov 19, and this is the fastest way to get the Dec 7 changes seen. In Search Console, paste each URL into the top bar and click "Request indexing": https://forkslist.com/recipes/bon-appetit/, /recipes/dinners/, /recipes/winter-soups/, /recipes/christmas-cookies/, /recipes/holiday-appetizers/, /recipes/smitten-kitchen-appetizers/, /recipes/smitten-kitchen-drinks/, /recipes/half-baked-harvest-appetizers/, /what-to-make-for-dinner/, /s/eae45221-085a-4d20-86b0-5031968ad06e/. Or say the report runs may do it themselves.
- APPROVALS.md: nothing open. Gmail drafts: none (pre-gate). Deal decisions: none.
- Still optional: link Search Console to GA4 (GA4 home page, 1-minute setup); submit forks to Zearches with the plain URL; Launching Next, AlternativeTo and SaaSHub listings; any contact at Kerrygold, Cabot, Lodge, Duke's or Better Than Bouillon.

## Dec 10, 2026: partners and distribution run

- Prospects: added 5 brands to PIPELINE.md (25 total), each with the catalog recipes that use the product and a contact path checked on the brand's own site: Kerrygold (butter in 469 of 1,388 recipes, the most common ingredient; no email path, named VP Marketing and an integrated marketing lead from 2026 releases, weak), Mutti (65 canned tomato, passata or paste recipes; info@muttiusa.com, general inbox), Diaspora Co. (33 turmeric, cardamom or garam masala recipes; wholesale@diasporaco.com, which the site says covers co-branding), Bonne Maman (29 jam recipes, moving into baking; info@ and a requests form, agency RWest) and Soom Foods (20 tahini recipes; JavaScript contact form only, weak, on hold). Skipped FAGE (114 yogurt recipes): its spend goes to sports sponsorships (PGA Tour, Ferrari, Le Mans) and no U.S. press or marketing contact turned up. fage.com is a different company.
- Placement attribution: still no utm-tagged placements and no utm_source or referrer in any prod event. Last 7 days (prod, bot rows and check devices 68f5a922 and 9f57c4ea excluded): view 38 events from 28 devices, swipe 24 from 2 devices, round_vote 14 from 2, save_prompt 7 from 2, click 5 from 1, signup 3 from 2, share 1, round_start 1. Nothing to double down on yet.
- Distribution: no submissions. Tried Zearches (zearches.com, "free, no account"), filled the first fields in the built-in browser and stopped before submitting: the form requires a contact email (Andrew's personal data), says "No affiliate, checkout or tracking links" (so the utm-tagged URL breaks its rules), and submitting means accepting its listing terms. Logged for Andrew below. Did not spend more time on general directories (Dec 4 lesson).
- Outreach: gate not met (about 74 GA4 pageviews in 28 days at the Dec 4 report against 5,000 a month; 4 Sunday subscribers against 300). No Gmail drafts and no follow-ups (no `sent` rows). Wrote marketing/pitches/swipe-together-deck-pitch.md in Andrew's voice: a fourth angle that sells Swipe Together (a branded deck two people swipe together), with a Rao's Valentine's example. It needs real round numbers at the gate (12 rounds all time, 1 in the last 7 days now).
- Comps: none. No prospect is at `talking`.

### Needs Andrew

- APPROVALS.md: nothing open. Gmail drafts: none (pre-gate).
- New, optional: submit forks to Zearches yourself if you want it listed. It needs your contact email and acceptance of its listing terms, and it does not allow tracking links, so use the plain URL https://forkslist.com/ (attribution will show as ref zearches.com instead of utm_source). Category: Food, Cooking & Recipes.
- Still optional: Launching Next by hand (https://forkslist.com/?utm_source=launchingnext&utm_medium=directory&utm_campaign=dir_launch_nov26), AlternativeTo and SaaSHub accounts, notes to food bloggers with "best recipe apps" lists.
- Optional: if you know anyone at Kerrygold (Ornua), Cabot, Lodge, Duke's or Better Than Bouillon, say so. None has a usable partnerships contact.

## Dec 7, 2026: build run, index recovery (E-004)

Item: backlog 1 (index recovery, H-7), parts (a) and (b). No experiment was due for a ship, revert or iterate decision (E-003 reads out Dec 28, E-001 is still planned). No signed deal in PIPELINE.md.

- Shipped to production (version 01M98R6Y9ACSYXYWSX7VGZ5269, commit 420a81fc):
  - Sitemap cut from 1,276 URLs to 116: home, hub, 3 guides, sources, 65 collections and 45 recipe pages.
  - Indexable collections: 12+ recipes, seasonal, or earned impressions (65 of 77). The 12 smaller ones stay live and linked with `noindex,follow`.
  - Indexable recipe pages: kept 2+ times in swipes (39) or earned impressions before Nov 25 (7), 45 in all after overlap. The other 1,343 stay live and linked with `noindex,follow`.
  - 61 collections gained a "What's in these N recipes" section computed by forks: publisher mix, most-used ingredients, ingredient-list length (by publisher where they differ by 2+), cook times with the fastest three, and recipes kept more than once on forks. Half Baked Harvest's four collections get no section because its recipes have no ingredient lists in the catalog.
  - 787 recipe pages gained one line: ingredient count, standout ingredients, the typical count for that course on forks, and "Kept N times" where it applies.
  - The build also picked up 192 recipes harvested since Nov 30 (1,388 pages, same three sources). They are noindex unless kept.
- Design: used TASTE.md in the repo (the live taste file in Claude memory was not reachable). The new section reuses the existing question-and-answer list style, with no new boxes, dividers or labels. Went through frontend-design and frontend-ux. seo.css v8.
- Checks: Playwright screenshots at 390x844 and 1280x900, light and dark, for two collections and two recipe pages. No overflow. The local preview server was declined in this unattended run, so the pre-publish review used the Playwright harness from the frontend-ux skill, and the built-in browser was used on production after publishing.
- Live checks (curl): sitemap has 116 URLs; /recipes/winter-soups/ and /recipes/bon-appetit/ serve the facts section and no noindex; /recipes/30-minute-desserts/ and a thin recipe page serve `noindex,follow`; the home page has no noindex.
- Events: a click on a facts link sends `click` with `el = col-facts`, `to = s`. Confirmed in meals_events on prod at 17:37 UTC from check device 9f57c4ea (rows flagged bot, excluded from reports).
- Experiment: E-004, running, readout Jan 4, 2027. Baseline: 116 indexed pages and 0 impressions a day (Dec 4 report); first-party 14 days: /s/ 7 view devices and 3 click devices, /recipes/ 1 view device.
- Live URLs: https://forkslist.com/sitemap.xml, https://forkslist.com/recipes/winter-soups/, https://forkslist.com/recipes/dinners/, https://forkslist.com/recipes/bon-appetit/, https://forkslist.com/s/97cc4e2c-ace2-4d74-8861-47dd2dc6c933/

### Left open

- Backlog 1(c): request indexing in Search Console for the top 10 pages. Not done here because it is a submit action in Andrew's Google account and this run's task does not name it. The Dec 11 report run should do it if its task allows, or Andrew can: /recipes/bon-appetit/, /recipes/dinners/, /recipes/winter-soups/, /recipes/christmas-cookies/, /recipes/holiday-appetizers/, /recipes/smitten-kitchen-appetizers/, /recipes/smitten-kitchen-drinks/, /recipes/half-baked-harvest-appetizers/, /what-to-make-for-dinner/, and the sweet potato casserole page (/s/eae45221-085a-4d20-86b0-5031968ad06e/). Also resubmit the sitemap.
- Data quality seen while building: some drinks are filed as dinners (New York Sour, Mai Tai, Stovetop Americanos), a few titles carry scrape leftovers ("2 Ingredient Strawberry Popsicles Links Inspire"), only 216 of 1,388 recipes have a cook time, and Half Baked Harvest has no ingredient lists. The facts section filters drink names out of dinner lists, but the catalog should be fixed at the source.
- Keep counts come from 4 accounts and 55 guest swipes, so "kept more than once" is a small signal. It gets more useful as swipes grow. Refresh tools/seo/signals.json before each build.

## Dec 4, 2026: weekly report

Window: this week = Nov 27 to Dec 4 (rolling 7 days to Dec 5 00:10 UTC, prod, bot rows and check devices 68f5a922 and 9f57c4ea excluded). Last week = Nov 20 to Nov 27. Last week's raw counts still include crawlers from before the Nov 23 bot filter, so the second number in brackets is last week after the filter (Nov 23 18:00 to Nov 27).

### Headline

Google dropped forks from search on Nov 25. Daily impressions went from 392 (Nov 23) and 385 (Nov 24) to 6, 4, 2, 1, then 0 every day from Nov 29 to Dec 2. URL Inspection shows the two pages that earned most impressions and clicks (Almost-Classic Sweet Potato Casserole and /recipes/bon-appetit/) as "Crawled - currently not indexed", last crawled Nov 19. No manual action. robots.txt, status codes, canonicals and the sitemap (read Dec 2, 1,276 URLs, success) are all fine. Page indexing: 116 indexed, 1,150 not indexed (500 crawled and not indexed, 272 discovered and not indexed, 353 redirects, 25 alternate canonical, 1 soft 404). This is a quality decision by Google, not a technical block, and it explains the zero traffic since Nov 24. The Nov 27 guess that Thanksgiving searches ended was wrong.

### Funnel, prod, distinct devices

| Page type | Views | From google.com | Engaged | To app | Signups | Rounds | Votes | Shares | Sunday | Outbound | WoW views |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| /s/ recipe | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 333 [6] to 0 |
| /recipes/ collection | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 10 [0] to 1 |
| Guide pages | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 8 [0] to 0 |
| / app | 12 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 246 [4] to 12 |

- Last week after the filter, for comparison: /s/ 6 view devices (4 from google.com), 6 engaged, 6 outbound; / 4 view devices, 1 engaged.
- 5 of the 12 home-page devices arrived within the same second (Dec 4 08:46 UTC) with no referrer. That is automated traffic the filter missed. Most of the rest are single views with no referrer.
- One real device (84471ef7) came back on Nov 29 and Nov 30: 2 app swipes (1 keep), a click out to Half Baked Harvest, then /recipes/ and /recipes/christmas-cookies/. It was signed in (meals_user_swipes gained the same 2 swipes), so it is one of the 4 existing accounts.
- Returning devices (2+ days): 1 this week, 0 last week.
- Referrers: none this week. Last week: www.google.com (4 devices after the filter). No utm sources in either week.

### Database (meals only)

| Metric | This week | Last week | Total |
| --- | --- | --- | --- |
| New users (auth.users) | 0 | 0 | 4 |
| meals_user_swipes | 2 | 0 | 224 |
| meals_together rounds | 0 | 0 | 11 |
| Sunday pick on | | | 4 (unchanged) |

### GA4 (property forks, last 7 days)

10 active users (down 65.5%), 21 views (down 30%), 16 sessions, all direct. Organic search 0 (13 sessions the week before). Users by city include Council Bluffs and Ashburn, which are data centers. Views: home 16, Almost-Classic Sweet Potato Casserole 2, Christmas cookies 2, winter soups 1.

### Search Console (https://forkslist.com/, 28 days, data through Dec 2)

13 clicks, 1,330 impressions, 1.0% CTR, average position 13.7. Every click and almost every impression happened before Nov 25. Clicks in the last 7 days of data: 0.

Striking-distance queries: none with impressions since Nov 28. The 28-day list is unchanged from Nov 27 ("bonappetit recipes" 269 impressions at 8.7, "smitten kitchen appetizers" 14 at 9.1, "smitten kitchen sidecar" 9 at 9.3, and the /s/ pages listed then), but the pages behind them are no longer indexed. Snippet rewrites (backlog items 2 and 3 before today) cannot earn clicks until the pages are back in the index, so they move behind index recovery.

### Experiments

- E-002 (bot filter), read out today (due Dec 1). First-party prod view devices fell from about 1,490 in the 14 days before (about 745 a week, against about 7 GA4 users a week, ratio about 100x to 200x) to 11 in the 7 days after (Nov 23 18:00 to Nov 30 18:00) against about 29 GA4 users, a ratio of about 0.4. This week the ratio is 12 to 10, or 1.2. Both are far under the 5x line and inside or near the 0.5 to 3 target. Guardrail: google.com view devices went from 8 to 4, but Google stopped sending traffic to the whole site in the same week (GA4 organic also fell to 0), so the drop is not the filter's doing. Click and swipe events kept arriving. Confidence: high on the direction (a 100x change); the exact ratio is noisy at these counts. Decision: ship (keep track.js v2). Lesson: first-party counts now measure people, not crawlers, but bursts of headless visits still get through, so single-view, no-referrer devices should be read as possible bots.
- E-003 (seasonal collections): not due (Dec 28). Early look: the four pages have no Search Console impressions yet, and given the site-wide drop they may not be indexed at all. The Dec 14 early check decides whether seasonal work continues.
- E-001: still planned. /s/ pages had 0 human views this week.

### Lessons

- The biggest risk to the program is not click-through but whether Google keeps forks in its index at all. Ranking at positions 6 to 10 for a week did not mean the pages were safe: Google crawled them once (Nov 19), tested them in results, and dropped them about 6 days later.
- Search was the only source of human traffic. With it gone, the site has one returning user and some bots. There is no second channel yet.
- Pages that mostly restate another publisher's recipe (title, photo, link out) are the likeliest reason for "crawled, not indexed". The fix has to be content Google cannot find on bonappetit.com: forks' own swipe data, comparisons across publishers, and fewer, stronger pages.

### Outreach gate

Not met. GA4: 21 views in the last 7 days (about 74 in the 28 days to Nov 27) against 5,000 a month. Sunday subscribers: 4 against 300.

### Needs Andrew

- APPROVALS.md: nothing open. Gmail drafts: none (pre-gate). Deal decisions: none.
- New, for your information: Google dropped forks' ranking pages from its index on Nov 25 (details above). The next build run works on index recovery (backlog 1). No action needed unless you want to steer it.
- New, optional: link the Search Console property to GA4 (GA4 offers it as a 1-minute setup on its home page). It is an account setting change, so I did not do it. It would show which queries lead to engaged visits.
- Still optional from earlier runs: Launching Next by hand, AlternativeTo and SaaSHub accounts, short notes to recipe-app bloggers, and any contact at Cabot, Lodge, Duke's or Better Than Bouillon.

## Dec 4, 2026: partners and distribution run

- Prospects: added 5 brands to PIPELINE.md (20 total), each with the catalog recipes that use the product and a contact path: Maldon Salt (67 recipes with flaky salt, 7 name Maldon; marketing@maldonsaltusa.com, verified on its U.S. contact page), Bob's Red Mill (55 recipes with whole-grain flours, oats or cornmeal; influencer partnerships page linked from its media page, verified), Duke's Mayo (48 mayonnaise recipes; web form only, named marketing director from Jan 2026 coverage, unverified), Better Than Bouillon (90 broth or stock recipes, fits the winter soups page; consumer contact only, weak) and Mike's Hot Honey (74 honey recipes but none with hot honey; info@ verified; on hold).
- Placement attribution: still no utm-tagged placements and no utm_source in any prod event. Last 7 days (prod, bot rows and check devices excluded): view 16 events from 12 devices, click 2 from 1 device, swipe 2 from 1 device, no referrers recorded. Nothing to double down on yet.
- Distribution: no submissions for the third week. Checked ListMySaaS (a paid "launch for me" list, not a directory), Microlaunch's "no account" guide (it only points to FindUpApp, already ruled out as app-store only) and Indie Page's Apps Gallery (submissions go through a paid service). Food blogs that keep "best cooking apps" lists (for example Feast & West) only take tips through a contact form, which is a message sent as Andrew, so I did not send one.
  - Lesson: free, no-account directories for web apps have run out. The remaining paths need Andrew: account-based listings (AlternativeTo, SaaSHub), Launching Next (bot check), or a short note to food bloggers with app roundups. I will stop spending the distribution step on general directories and instead prepare blogger notes for Andrew to send.
- Outreach: gate not met (GA4 about 74 pageviews in 28 days against 5,000 a month; 4 Sunday subscribers against 300). No Gmail drafts and no follow-ups (no `sent` rows). Wrote marketing/pitches/sunday-email-feature-pitch.md in Andrew's voice: a smaller ask (one labeled recipe card in the Sunday email for four weeks, then a report), with a worked Maldon example. It is a possible third arm for the angle test.
- Comps: none. No prospect is at `talking`.

### Needs Andrew

- APPROVALS.md: nothing open. Gmail drafts: none (pre-gate).
- Still optional: submit forks to Launching Next by hand (bot check). Tagged URL: https://forkslist.com/?utm_source=launchingnext&utm_medium=directory&utm_campaign=dir_launch_nov26
- Still optional: decide whether to create free accounts on AlternativeTo and SaaSHub so forks can be listed. Tagged URLs: https://forkslist.com/?utm_source=alternativeto&utm_medium=directory&utm_campaign=dir_launch_dec3 and https://forkslist.com/?utm_source=saashub&utm_medium=directory&utm_campaign=dir_launch_dec3
- New, optional: say whether you want short notes to food bloggers who keep "best recipe apps" lists, drafted in Gmail for you to send. That would be outreach before the gate, so it needs your go. Tagged URL pattern: https://forkslist.com/?utm_source=[blog-name]&utm_medium=blog&utm_campaign=blog_tips_dec
- Optional: if you know anyone at Cabot, Lodge, Duke's or Better Than Bouillon (Summit Hill Foods), say so. None has a usable partnerships contact.

## Dec 3, 2026: partners and distribution run

- Prospects: added 5 brands to PIPELINE.md (15 total), each with the catalog recipes that use the product and a contact path: Parmigiano Reggiano Consortium (Parmesan in 132 recipes; U.S. press office at Stuntman PR, named on a June 2026 release), Rao's Homemade (94 pasta recipes; media inbox raos@mbooth.com from Campbell's releases), Runamok Maple (36 maple recipes; info@ and foodservice@ on its own site), Cabot Creamery (34 cheddar recipes) and Lodge Cast Iron (26 skillet recipes). Cabot and Lodge have weak contact paths (a nonprofit form and an orders-only contact page), marked as such. Skipped Bianco DiNapoli (canned tomatoes, 25 recipes): no contact path found.
- Note: meals_recipes now holds 1,620 rows, 1,196 of them clean recipes (is_recipe and not is_roundup). Recipe counts in the new rows use the clean set.
- Placement attribution: still no utm-tagged placements, and no utm_source in any prod event. Since the Nov 23 bot filter (prod, bot rows and the two check devices excluded): view 18 events from 13 devices (4 from google.com), click 6 from 4 devices, swipe 7 from 2 devices. Last 7 days: 3 view devices, 1 click device, 1 swipe device, no referrers. Nothing to double down on yet.
- Distribution: no submissions again. Checked three more "free, no signup" directories in the built-in browser:
  - FindUpApp: free and no account, but it only lists App Store and Google Play apps by store URL. forks is a web app. Skip.
  - VibStore: "Submit" redirects to a login. Skip.
  - TipityLabs App Hub: small, and the page offers only Sign In for adding apps. Skip.
  - Lesson (second week running): the free no-account directories are either app-store only or gated. The remaining realistic path is Andrew doing one or two account-based listings (AlternativeTo, SaaSHub, Launching Next) by hand. Next week, try recipe and cooking blogs that publish reader tips or "apps we like" roundups with a contact form, instead of general directories.
- Outreach: gate not met (GA4 about 74 pageviews in 28 days against 5,000 a month; 4 Sunday subscribers against 300). No Gmail drafts and no follow-ups (no `sent` rows). Wrote marketing/pitches/seasonal-deck-pitch.md in Andrew's voice: a seasonal-deck angle (Super Bowl, Valentine's, winter brunch, winter soups) mapped to the new prospects, with a worked Cabot example. It is the B arm for the angle test once there are 10+ pitches.
- Comps: none. No prospect is at `talking`.

### Needs Andrew

- APPROVALS.md: nothing open. Gmail drafts: none (pre-gate).
- Optional, still open: submit forks to Launching Next by hand (bot check). Tagged URL: https://forkslist.com/?utm_source=launchingnext&utm_medium=directory&utm_campaign=dir_launch_nov26
- Optional: decide whether to create free accounts on AlternativeTo and SaaSHub so forks can be listed (I do not create accounts). Tagged URLs: https://forkslist.com/?utm_source=alternativeto&utm_medium=directory&utm_campaign=dir_launch_dec3 and https://forkslist.com/?utm_source=saashub&utm_medium=directory&utm_campaign=dir_launch_dec3
- Optional: if you know anyone at Cabot or Lodge, say so. Neither has a usable partnerships contact.

## Nov 30, 2026: build run, Christmas and winter seasonal collections (E-003)

Item: backlog 1 (seasonal collections). No experiment was due for a ship, revert or iterate decision (E-002 reads out Dec 1).

Shipped to production (version 01M8PQADNHVFJN7ENK1VJC3VKY, then 01M8PR06J3WZXCC99SZTKHVPVR with the footer fix):
- Four seasonal collections, each led by the on-page swipe deck, then the full list, a two-question FAQ (FAQPage structured data) and links to the other seasonal pages:
  - https://forkslist.com/recipes/christmas-cookies/ (48 recipes)
  - https://forkslist.com/recipes/holiday-appetizers/ (32)
  - https://forkslist.com/recipes/new-years-eve-cocktails-and-snacks/ (24)
  - https://forkslist.com/recipes/winter-soups/ (53)
- Links in: "Christmas cookies" in the home page footer, an "In season" group at the top of /recipes/, first place in related links on publisher collections that share 3+ recipes (for example /recipes/half-baked-harvest-appetizers/ and /recipes/smitten-kitchen-desserts/), and first place in "Find more like it" on every matching recipe page. All four are in the sitemap.
- Bug fixed in tools/seo/build.js: the Supabase REST API returns at most 1,000 rows, and the catalog is now 1,196 recipes. A plain rebuild would have turned 196 recipe pages into noindex redirects and deleted /recipes/half-baked-harvest-appetizers/ (a striking-distance page at position 8.6). The build now pages through all rows. The rebuild also adds the recipe pages and a few new collections (for example 30-minute desserts, kid-friendly appetizers) for recipes that were in the database but missing from the site.
- Home footer: the third link overran the phone margins at 375px, so the footer links use 11.5px type and tighter separators under 420px (styles.css?v=96, app.js?v=107).

Checks: all four pages, the hub and half-baked-harvest-appetizers return 200 live; the sitemap has 1,276 URLs. Looked at the pages in the built-in browser at desktop (dark) and 375px phone (light); the deck, intro and grid render correctly. A `view` and a `swipe` (src seo) row from /recipes/winter-soups/ arrived in meals_events from the check device 9f57c4ea-0c71-4123-9f20-bdec290d5644, which reports should exclude. No new events were needed: `view`, `click` and `swipe` already carry the path.

Not done: the local preview server was declined in this run, so the visual check happened on production after the publish rather than before. Phone dark mode was not screenshotted; the pages reuse existing seo.css tokens, which already handle dark mode.

Experiment: E-003, running from Nov 30, readout Dec 28 (early check in the Dec 14 report).

Next: backlog 2 (Search Console striking distance, starting with the /recipes/bon-appetit/ title and description). Valentine's and Super Bowl pages are due in mid January.

## Nov 27, 2026: weekly report

Window: this week = Nov 20 to Nov 27 (rolling 7 days, prod, test devices and `props.bot` rows excluded). Last week = Nov 13 to Nov 20. The bot filter shipped Nov 23 at about 18:00 UTC, so raw `view` counts before then are still mostly crawlers. Engagement events (swipe, click) were never bot traffic and compare cleanly.

### Funnel, prod, distinct devices

| Page type | Views (raw) | Views after the filter (Nov 23 to 27) | From google.com | Engaged | To app | Signups | Rounds | Votes | Shares | Sunday | Outbound | WoW engaged |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| /s/ recipe | 333 (last week 677) | 6 | 12 | 6 | 0 | 0 | 0 | 0 | 0 | 0 | 6 | 0 to 6 |
| /recipes/ collection | 10 (104) | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 to 0 |
| Guide pages | 8 (4) | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 to 0 |
| / app | 246 (122) | 4 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 to 1 |

- Returning devices (2+ days): 0 this week, 0 last week.
- All 6 engaged recipe-page devices clicked out to the publisher (Bon Appetit, Smitten Kitchen). None swiped. The one app swipe session was 5 swipes, all left, on Nov 24.
- Referrers: www.google.com (12 devices). No other referrer, no utm sources.
- No events at all since Nov 24 21:12 UTC. I checked this is real and not broken tracking: the site and track.js?v=2 serve normally, nothing was deployed since Nov 23, Supabase API logs for the last 24 hours show only Googlebot and Reflectionbot calling the meals RPCs, GA4 also shows 0 users for Nov 25 to 27, and a recipe page loaded in Chrome sent its `view` insert (201) and its GA4 hits. Note: that check created one prod `view` row from device 68f5a922-ad2a-4142-923d-47928709cb58 on Nov 27. Exclude it.

### Database (meals only)

| Metric | This week | Last week | Total |
| --- | --- | --- | --- |
| New users (auth.users) | 0 | 4 | 4 |
| meals_user_swipes | 0 | 222 | 222 |
| meals_together rounds | 0 | 11 | 11 |
| Sunday pick on | | | 4 (unchanged) |

No signed-in app activity since Nov 19.

### GA4 (property forks)

- Last 7 days: about 29 active users (last week about 8), 29 sessions: 14 direct, 13 organic search, 1 referral (dataindex.pro, likely spam), 1 unassigned.
- Last 28 days: 74 views, 36 users. Top pages: / (35 views, 22 users), one /s/ recipe (10), Almost-Classic Sweet Potato Casserole (6), /swipe-together/ (4), /recipes/ and /recipes/high-protein/ (2 each).
- Nov 25 to 27: 0 users.

### Search Console (https://forkslist.com/, 28 days, data through Nov 25)

13 clicks (last report 4), 1,320 impressions (last report 225), 1.0% CTR, average position 13.5. 159 queries, 235 pages with impressions. Daily impressions: Nov 21 180, Nov 22 312, Nov 23 392, Nov 24 385, Nov 25 6 (the last day is usually partial, but this drop matches the zero traffic since Nov 24; check again next week).

Clicks came from recipe pages that rank 5 to 12 for "[publisher] + dish" queries: Almost-Classic Sweet Potato Casserole (5 clicks, 68 impressions, position 6.3) and seven other /s/ pages with 1 or 2 clicks each. Thanksgiving dishes drove most of it.

Striking-distance queries (position 8 to 30) and the page to improve:

| Query | Impr. | Pos. | Page |
| --- | --- | --- | --- |
| bonappetit recipes | 269 | 8.7 | /recipes/bon-appetit/ (276 impr., pos. 8.9, 0 clicks; was 23.8 last week) |
| smitten kitchen appetizers | 14 | 9.1 | /recipes/smitten-kitchen-appetizers/ |
| smitten kitchen sidecar | 9 | 9.3 | /recipes/smitten-kitchen-drinks/ (and "smitten kitchen cocktails", 6 at 6.0) |
| smitten kitchen broccoli slaw; smitten kitchen pasta e ceci | 9; 8 | 9.8; 8.5 | their /s/ pages |
| maple bourbon chicken with brussels sprouts | 8 | 9.8 | its /s/ page |
| bourbon caramel apple pie bon appetit (2 variants) | 10 | 9.3 to 10.0 | its /s/ page |
| half baked harvest apps; hbh appetizers; half baked harvest appetizers | 5; 4; 5 | 8.6; 9.0; 14.4 | /recipes/half-baked-harvest-appetizers/ |
| honey mustard chicken half baked harvest | 5 | 10.6 | its /s/ page |
| candied bacon pinwheels | 5 | 10.8 | its /s/ page |
| half baked harvest desserts; best half baked harvest desserts | 4; 2 | 17.2; 25.0 | /recipes/half-baked-harvest-desserts/ |
| dairy free recipes for short people, military | 7 | 9 to 10.5 | /recipes/dairy-free/ |

Demand we do not target yet: "dairy free appetizers" (14 impr., position 73), "dairy free dinner recipes" and 10 similar dairy-free dinner queries (positions 67 to 98), and about 12 "gluten free vegetarian meals" variants (positions 53 to 96).

### Experiments

No readouts due. E-002 (bot filter) reads out Dec 1. Early look, not a readout: first-party prod `view` devices fell from about 1,490 in the 14 days before to 11 in the 4 days after the filter, while GA4 kept counting humans, so the ratio is heading toward the target. The Nov 25 to 27 traffic gap will make the 7-day post window thin. E-001 stays planned (human /s/ views are about 10 a week, far under 400).

Smoke test (backlog 0b): `view` now confirmed from a real Chrome session, `click` (to=out) and `swipe` (src app) have real prod rows. Still unverified: signup, round_start, round_vote, share, sunday.

### Lessons

- Search impressions grew about 6x in a week. Thanksgiving recipes and the Bon Appetit collection did it; the site is now indexed well enough that seasonal pages can pay off.
- Recipe pages win clicks at position 6 to 10. The Bon Appetit collection got 269 impressions at 8.7 and no clicks, so its title and snippet do not win the click against bonappetit.com itself.
- Search visitors still click out and do not swipe (6 of 6 engaged recipe-page devices). H-1 holds.
- Traffic stopped completely after Nov 24. The cause is not confirmed; the likeliest one is that Thanksgiving recipe searches ended. Next week's Search Console data will show whether impressions recovered.

### Outreach gate

Not met. GA4: 74 pageviews in 28 days against 5,000 a month. Sunday subscribers: 4 against 300.

### Needs Andrew

- APPROVALS.md: nothing open.
- Gmail pitch drafts: none (pre-gate).
- Deal decisions: none.
- Still optional from Nov 26: submit forks to Launching Next by hand; decide on Fazier and King Arthur's Awin affiliate program.
- Nothing new since last week.

## Nov 26, 2026: partners and distribution run

- Prospects: added 10 brands to PIPELINE.md, each with the catalog recipes that use the product and a contact path: Diamond Crystal (153 recipes name it), Graza, Brightland, King Arthur Baking, Burlap & Barrel, Rancho Gordo, Guittard, Nielsen-Massey, Fly By Jing, Made In. Verified role addresses on the brand's own site for Burlap & Barrel, Rancho Gordo, Guittard and King Arthur (affiliates). Named leads come from third-party pages and are marked unverified. Skipped Kerrygold: no contact path found.
- Placement attribution: no utm-tagged placements exist yet. Clean prod traffic since the Nov 23 bot filter: 11 views from 10 devices, 5 swipes from 1 device, 4 clicks from 3 devices. The only referrer in 14 days is google.com (21 events, 12 devices).
- Distribution: no submissions this week. Checked three free directories and none could be done within the rules:
  - Launching Next (launchingnext.com/submit): free form, no account, but it has a "What is 2+3?" bot check, which I do not complete. Andrew can submit it in about 3 minutes. Tagged URL: https://forkslist.com/?utm_source=launchingnext&utm_medium=directory&utm_campaign=dir_launch_nov26
  - Fazier (fazier.com/submit): free tier needs an account and a backlink to Fazier on our homepage. Tagged URL if Andrew wants it: https://forkslist.com/?utm_source=fazier&utm_medium=directory&utm_campaign=dir_launch_nov26
  - Startup Stash: paid listings only. Skip.
  - Suggested copy for both: name "forks"; headline "Swipe to pick dinner, alone or together"; tags: recipes, cooking, meal planning, dinner ideas, food, couples. Description: "forks is a free recipe swiping app. Swipe through 1,200+ dinner ideas from Smitten Kitchen, Bon Appetit and Half Baked Harvest, keep the ones you want, and use Swipe Together to pick dinner with someone else. No account needed to start."
  - Lesson: general startup directories mostly gate on accounts, payments or bot checks. Next week, look at recipe-app roundups and food blogs that take tips by form instead.
- Outreach: gate not met (about 70 pageviews a month against 5,000; 4 Sunday subscribers against 300). No Gmail drafts. Wrote marketing/pitches/sponsored-deck-pitch.md: a pitch template in Andrew's voice with two subject-line variants, the current audience numbers to refresh, and a worked Diamond Crystal example.
- Comps: none. No prospect is at `talking`.

### Needs Andrew

- Optional: submit forks to Launching Next by hand (bot check) with the tagged URL and copy above.
- Optional: decide whether to join Fazier (account plus a homepage backlink) and King Arthur's Awin affiliate program (account and terms).
- APPROVALS.md: nothing open. Gmail drafts: none.

## Nov 23, 2026: build run, bot filter in track.js (E-002)

- Shipped track.js v2 to production (backlog item 0a). Automated browsers (webdriver, crawler and headless user agents) send nothing to `meals_events`; weaker signals (no languages, zero screen or window size) are sent with `props.bot = 1`. `view` now fires only after 1 second of continuous visibility, so prerendered and background tabs are not counted. GA4 calls are unchanged.
- Experiment: E-002, before/after against GA4 users. Baseline: 1,496 prod views from 1,491 devices in 14 days, 1,481 of them one view with no referrer and no other event; GA4 about 7 users a week. Readout Dec 1.
- Bumped `track.js?v=1` to `v=2` on all 886 pages and in tools/seo/build.js. I did not commit a full `node tools/seo/build.js` rebuild: it pulled about 190 new recipe pages and reshuffled collection cards from the live catalog, which would mix catalog changes into this measurement test. The next SEO build run will pick those up.
- Verified with a Node harness that runs track.js against simulated browsers (human, webdriver, Googlebot, HeadlessChrome, DuckDuckGo browser, no languages, hidden tab, tab left under 1 second, tab shown twice): each case sends or drops as intended. The built-in browser check was not possible because starting the local preview server was declined in this unattended run.
- Live: https://forkslist.com/ , https://forkslist.com/recipes/ , https://forkslist.com/compare/ and a sample /s/ page all serve track.js?v=2, and https://forkslist.com/track.js?v=2 has the new code. No prod rows arrived in the 30 minutes after publishing (expected with near-zero human traffic); the insert code path is unchanged.
- Left: item 0b, a real-browser smoke test of app events (swipe, round_start, round_vote, share, sunday, signup). Automated browsers are now dropped by design, so this needs a human session or a look at the first real rows. Reports should exclude rows where `props ? 'bot'`. Clean 14-day baseline for E-001 and later tests ends Dec 7.

## Nov 23, 2026: weekly report (first week of tracking)

Window: this week = Nov 16 to Nov 23 (rolling 7 days). Last week had no event tracking (track.js went live Nov 19), so funnel week-over-week is n/a. Database counts compare to the 7 days before.

### Data quality first

Supabase `meals_events` logged 1,475 views from 1,470 devices this week, almost all with one view, no referrer and no other event, peaking at 900 on Nov 20 (the day after the sitemap was read). GA4 (property forks, which filters known bots) shows 65 pageviews and 28 users for the last 28 days. Most `view` rows are crawlers that run JavaScript. Raw view counts are not usable until track.js filters them (backlog item 0).

### Funnel, prod, distinct devices

| Page type | Views (raw) | Views from google.com | Engaged | To app | Signups | Rounds started | Votes | Shares | Sunday opt-ins | Outbound clicks | WoW |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| /s/ recipe | 996 | 7 | 2 | 0 | 0 | 0 | 0 | 0 | 0 | 2 | n/a |
| /recipes/ collection | 111 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | n/a |
| Guide pages | 12 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | n/a |
| / app | 351 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | n/a |

- Returning devices (active on 2+ days): 1 (a google.com visitor who viewed the same recipe twice).
- Both engaged devices came from Google and clicked through to the publisher (Bon Appetit, Smitten Kitchen). Neither swiped.
- Referrers: google.com 8 views (7 devices); everything else had no referrer. No utm sources.
- GA4, 28 days: 65 views, 28 users. Top pages: / (33 views, 20 users), one recipe page (10), /swipe-together/ (4), /recipes/ (2), /recipes/high-protein/ (2).

### Database (meals only)

| Metric | This week | Previous 7 days | Total |
| --- | --- | --- | --- |
| New users (auth.users) | 0 | 4 | 4 |
| meals_user_swipes | 35 (1 user, all Nov 19) | 187 | 222 |
| meals_together rounds | 5 (all Nov 19) | 6 | 11 |
| Sunday pick on | | | 4 (unchanged since Nov 15) |

The last app swipe and the last round were both on Nov 19, before tracking went live. There has been no signed-in app activity since. The app swipe, round and Sunday events in track.js have never fired on prod, so they are unverified.

### Search Console (https://forkslist.com/, 28 days; data through Nov 21)

4 clicks, 225 impressions, 1.8% CTR, average position 15.1. 52 queries. The domain property sc-domain:forkslist.com is not visible to the signed-in account; the URL-prefix property works.

Striking-distance queries (position 8 to 30) and the page to improve:

| Query | Impr. | Pos. | Page |
| --- | --- | --- | --- |
| smitten kitchen appetizers | 6 | 10.0 | /recipes/smitten-kitchen-appetizers/ (8 impr., pos. 9.1) |
| smitten kitchen sidecar; smitten kitchen cocktails | 6; 3 | 9.0; 7.7 | /recipes/smitten-kitchen-drinks/ (7 impr., pos. 8.3) |
| half baked harvest apps; half baked harvest appetizers | 2; 1 | 9.0; 22.0 | /recipes/half-baked-harvest-appetizers/ (7 impr., pos. 10.3) |
| best half baked harvest desserts | 2 | 25.0 | /recipes/half-baked-harvest-desserts/ (7 impr., pos. 24.3) |
| bonappetit recipes | 4 | 23.8 | /recipes/bon-appetit/ (5 impr., pos. 20.8) |
| dairy free recipes for ... (military, short people, kid friendly) | 6 | 9 to 15 | /recipes/dairy-free/ (6 impr., pos. 22.7) |
| almost classic sweet potato casserole | 5 | 9.2 | its /s/ page (1 click) |
| maple bourbon chicken with brussels sprouts | 3 | 10.7 | its /s/ page |
| 30 minute vegetarian dinners | 1 | 10.0 | /recipes/30-minute-vegetarian-dinners/ |
| candied bacon pinwheels | 1 | 13.0 | its /s/ page |

Also: "bon appetit alternatives" at position 6.7 (3 impressions). The /compare/ page could target "[publisher] alternatives" and "apps like" queries.

### Experiments

No readouts due. E-001 (recipe-page deck A/B) stays planned: raw /s/ views look like 996 a week, but human views are closer to 10, far below the 400 a week start rule.

### Lessons

- First-party view counts are mostly bots. Gate decisions and A/B exposures must use GA4 or filtered events, never raw `view` rows.
- Almost all search demand is "[publisher] + [category or dish]". Publisher-by-category collections are the pages Google ranks first.
- Search visitors who engage click out to the publisher; none swiped. The deck on recipe pages has not yet shown it can turn a searcher into a swiper.

### Outreach gate

Not met. About 70 pageviews a month (GA4) against 5,000; 4 Sunday subscribers against 300.

### Needs Andrew

- APPROVALS.md: nothing open.
- Gmail pitch drafts: none (pipeline is empty; pre-gate research only).
- Deal decisions: none.
- Nothing new since last week.

## Nov 19, 2026: measurement live

- Added track.js: anonymous first-party events to Supabase meals_events and GA4 on every page (views, clicks, swipes, save prompts, signups, rounds, shares, Sunday opt-ins), with sticky A/B buckets via forksExp. Privacy page updated.
- Test-and-learn rules added to PLAYBOOK.md; EXPERIMENTS.md started. Baseline window runs to Dec 3.

## Nov 19, 2026: program set up

- Baseline: 4 users, 222 swipes, 55 guest swipes, 11 Swipe Together rounds, 4 Sunday subscribers,
  997 recipes, about 860 pages in the sitemap.
- Scheduled: build (Mondays 9:00), partners and distribution (Thursdays 9:00), report (Fridays 16:00).
