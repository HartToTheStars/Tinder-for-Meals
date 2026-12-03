# Pitch template: seasonal deck (pre-gate draft)

Written Dec 3, 2026 by the partners run. The outreach gate (5,000 monthly pageviews or 300 Sunday
subscribers) is not met, so this is a template only. Nothing goes to Gmail until the gate is met.
Written in Andrew's voice (my-writing-style profile).

This is the second angle, next to `sponsored-deck-pitch.md`. That one leads with "your product is
already in our recipes." This one leads with a moment in the calendar: the brand gets a labeled deck
for one season or holiday (Super Bowl snacks, Valentine's dinner for two, winter soups, holiday
baking). It is a smaller, time-boxed ask, which suits brands that run seasonal campaigns, and it
reuses the seasonal collections forks already builds 3 to 5 weeks ahead (E-003).

When there are 10+ pitches, test this angle against the product-fit angle and log reply rates per
variant in EXPERIMENTS.md.

## Numbers to refresh (as of Dec 3, 2026)

| Number | Value now | Source |
| --- | --- | --- |
| Recipes in the catalog | 1,196 (Half Baked Harvest, Bon Appetit, Smitten Kitchen) | meals_recipes, is_recipe and not is_roundup |
| Seasonal pages live | 4: Christmas cookies (48), holiday appetizers (32), New Year's Eve cocktails and snacks (24), winter soups (53) | tools/seo/build.js SEASON list |
| Monthly pageviews | about 74 (GA4, 28 days to Nov 27) | GA4 |
| Google impressions | 1,320 a month, average position 13.5, Thanksgiving week 13 clicks | Search Console, 28 days to Nov 25 |
| Sunday email subscribers | 4 | meals_email_prefs where sunday_pick |
| Swipe Together rounds and votes | 11 rounds, 93 votes | meals_together, meals_together_votes |

At the gate, lead with the seasonal page's own numbers (impressions and clicks for last year's or
this year's version of that holiday), since that is what the brand is buying.

## Seasons and best-fit prospects (from PIPELINE.md)

| Season (page due) | Deck idea | Best-fit brand | Catalog fit |
| --- | --- | --- | --- |
| Super Bowl (by Jan 20) | "Game day, with Cabot" | Cabot Creamery | 34 recipes with cheddar (Buffalo Chicken Mac and Cheese, Corn Fritters, Skillet Turkey Chili) |
| Valentine's (by Jan 10) | "Pasta night for two, with Rao's" | Rao's Homemade | 94 pasta recipes, 25 with tomato sauce or crushed tomatoes (Perfect Meatballs and Spaghetti, Penne alla Nada, Kimchi Bolognese) |
| Winter weekends | "Slow Sunday brunch, with Runamok" | Runamok Maple | 36 recipes with maple syrup (Lemon Ricotta Pancakes with Sauteed Apples, Maple Bacon Cabbage Wedges) |
| Winter soups and pasta | "Finish it with Parmigiano Reggiano" | Parmigiano Reggiano Consortium | 132 recipes with Parmesan (Pizza Beans, Linguine with Tomato Almond Pesto, Chicken Caesar Pasta Salad) |
| Any cold-weather season | "One skillet dinners, with Lodge" | Lodge Cast Iron | 26 skillet recipes (Skillet-Baked Macaroni and Cheese, Baked Skillet Pasta with Gouda) |

## Subject line options

- A (season): `A [Season] deck for [Brand] on forks`
- B (fit): `[N] forks recipes already call for [Product]` (the other template's line, as the control)

## Body (Gmail native spacing when drafted: one `<div>` per line, `<div><br></div>` for blank lines)

```
Hi [First name],

Hope you're having a great week! [One specific, true thing about the brand's current season or campaign.]

I run forks (forkslist.com). People swipe through dinner ideas from Smitten Kitchen, Bon Appetit and Half Baked Harvest, keep the ones they like, and pick dinner together with Swipe Together.

Every season we build a page people find on Google, like our [last seasonal page] page. For [Season], I'd love to make it a [Brand] deck: [N] recipes that use [Product], clearly labeled, swiped like any other deck, plus a spot in our Sunday dinner email. [Audience line.]

Happy to send a quick mockup first. Would that be helpful?

Thanks!
Andrew
```

About 110 words. Keep it under 130.

## Worked example: Cabot Creamery, Super Bowl

- Subject (A): `A game day deck for Cabot on forks`
- Opener: Cabot's run as the official grilled cheese of the Boston Red Sox (cabotcreamery.com blog,
  2025). Confirm it is still running before using it.
- Deck: "Game day, with Cabot": the 34 cheddar recipes, led by Buffalo Chicken Mac and Cheese and
  Skillet Turkey Chili, on the Super Bowl snacks page that is due by Jan 20.
- Contact path: Cabot has no partnerships address. Its community support form is built for
  nonprofits, so do not use it for this. Ask Andrew whether he has a contact, or find a named brand
  marketing lead at the gate.

## Rules for whoever sends this

- Andrew sends. Claude only drafts in Gmail once the gate is met.
- No price in the first email. Price anchors live in PLAYBOOK.md and are Andrew's call.
- Every link carries utm_source=[brand-slug], utm_medium=email, utm_campaign=partner_seasonal.
- The mockup (recipe-card comp) goes through APPROVALS.md before any brand sees it.
- Never pitch two brands for the same season and category in the same week.
