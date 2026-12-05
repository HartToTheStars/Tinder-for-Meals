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

## E-003: Christmas and winter seasonal collections
- Status: running (started Nov 30, 2026, prod version 01M8PQADNHVFJN7ENK1VJC3VKY)
- Hypothesis: If forks publishes seasonal collections 3 to 5 weeks before the season (Christmas cookies, holiday appetizers, New Year's Eve cocktails and snacks, cozy winter soups), each led by an on-page swipe deck and linked from the home page, the hub, publisher collections and every matching recipe page, then Search Console clicks in Christmas week beat Thanksgiving week, because seasonal "[dish]" searches drove almost every click so far (H-6).
- Primary metric / guardrail: Search Console clicks to forkslist.com for Dec 19 to 25, 2026, against Thanksgiving week's 13. Secondary: impressions and clicks on the four new /recipes/ pages (start at 0), and first-party `view` devices with a google.com referrer on those pages plus their `swipe` (src seo) and `click` rows. Guardrail: impressions on the publisher collections that now link to the seasonal pages (bon-appetit-desserts, smitten-kitchen-desserts, half-baked-harvest-appetizers) must not fall more than 20% vs the untouched control (bon-appetit-dinners, smitten-kitchen-dinners, half-baked-harvest-dinners).
- Pages and method: SEO before/after. New pages: /recipes/christmas-cookies/ (48), /recipes/holiday-appetizers/ (32), /recipes/new-years-eve-cocktails-and-snacks/ (24), /recipes/winter-soups/ (53). Control for site-wide clicks: the 28 days before launch, Thanksgiving week as the named comparison. Not an A/B test: /recipes/ pages had 0 human views in the last 7 days (far under 400 a week).
- Baseline (14 days to Nov 30, prod, bot rows and test device excluded): /recipes/ pages: 0 human view devices since the bot filter (Nov 23 18:00 UTC); all 114 earlier /recipes/ view devices were crawlers. Whole site since the filter: 13 human view devices (6 on /s/, 4 of them from google.com; 5 on /), 5 click devices, 2 swipe devices. Search Console (28 days to Nov 25): 13 clicks, 1,320 impressions, position 13.5; Thanksgiving week 13 clicks.
- Minimum effect worth acting on: any seasonal page reaching position 20 or better within 14 days, or Christmas week clicks at 13 or more. If none of the four pages has impressions by Dec 14, stop seasonal work and move to the striking-distance item (backlog 2).
- Started / readout date: started Nov 30, 2026; readout Dec 28, 2026 (Christmas week data lands about 2 days later), early check in the Dec 14 weekly report.
- Dec 4 note: Google dropped forks' ranking pages from its index on Nov 25 ("Crawled - currently not indexed"), so the four seasonal pages may never be indexed. The Dec 14 check also looks at URL Inspection for each page.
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
