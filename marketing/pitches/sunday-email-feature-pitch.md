# Pitch template: Sunday email feature, small first test (pre-gate draft)

Written Dec 4, 2026 by the partners run. The outreach gate (5,000 monthly pageviews or 300 Sunday
subscribers) is not met, so this is a template only. Nothing goes to Gmail until the gate is met.
Written in Andrew's voice (my-writing-style profile).

This is the third angle, next to `sponsored-deck-pitch.md` (product fit) and `seasonal-deck-pitch.md`
(a season or holiday). This one asks for less: one labeled recipe card in the Sunday dinner email for
four weeks, with a short report after. It suits small brands that want proof before a full deck, and
it only makes sense once the Sunday list is the asset (the 300-subscriber half of the gate). If the
gate is met through pageviews instead, use one of the other two angles.

When there are 10+ pitches, this can be a third arm in the angle test. Log reply rates per variant in
EXPERIMENTS.md.

## Numbers to refresh (as of Dec 4, 2026)

| Number | Value now | Source |
| --- | --- | --- |
| Sunday email subscribers | 4 | meals_email_prefs where sunday_pick |
| Recipes in the catalog | 1,196 (Half Baked Harvest, Bon Appetit, Smitten Kitchen) | meals_recipes, is_recipe and not is_roundup |
| Swipe Together rounds | 11 | meals_together |
| Monthly pageviews | about 74 (GA4, 28 days to Nov 27) | GA4 |

At the gate, add the email's open rate and click rate from the last four Sundays. Those are the
numbers this angle sells.

## Best-fit prospects (from PIPELINE.md)

| Brand | Card idea | Catalog fit | Contact path |
| --- | --- | --- | --- |
| Maldon Salt | "Finish it with Maldon": one salted dessert a week through the holidays | 67 recipes with flaky salt, 7 name Maldon (Salt Bread, Tomato Galette, Blondies) | marketing@maldonsaltusa.com (verified) |
| Runamok Maple | "Sunday brunch, with Runamok" | 36 maple recipes | info@runamokmaple.com (verified) |
| Burlap & Barrel | "One spice, one dinner" | 60 cumin recipes | partnerships@burlapandbarrel.com (verified) |
| Rancho Gordo | "Bean of the week" | 31 chickpea, 18 lentil recipes | marketing@ranchogordo.com (verified) |

## Subject line options

- C (small test): `A small test for [Brand] in our Sunday dinner email`
- A and B stay as written in the other two templates.

## Body (Gmail native spacing when drafted: one `<div>` per line, `<div><br></div>` for blank lines)

```
Hi [First name],

Hope you're having a great week! [One specific, true thing about the brand or a recent product.]

I run forks (forkslist.com). Every Sunday, [N] home cooks get one dinner pick from us, chosen from Smitten Kitchen, Bon Appetit and Half Baked Harvest recipes.

I'd love to try something small with [Brand]. For four Sundays, we'd add one recipe that uses [Product], clearly labeled as yours. [N recipes] in our catalog already call for it, like [Recipe 1] and [Recipe 2]. After the four weeks, I'll send you the opens and clicks.

Happy to send a quick mockup first. Would that be helpful?

Thanks!
Andrew
```

About 115 words. Keep it under 130.

## Worked example: Maldon Salt

- Subject (C): `A small test for Maldon in our Sunday dinner email`
- Opener: needs one true, current fact about Maldon (for example a new U.S. product or flavor).
  Search for it at the gate. Do not reuse a UK-only launch as if it were U.S. news.
- Card: "Finish it with Maldon": Salt Bread, Tomato Galette, Blondies and Apple Latkes, one per
  Sunday. All four name flaky salt in the recipe.
- Contact path: marketing@maldonsaltusa.com, listed for "PR / marketing enquiries" on
  maldonsalt.com/us/contact-us/ (checked Dec 4, 2026). No named person yet.
- Do not send in the same week as a Diamond Crystal pitch. Both are salt.

## Rules for whoever sends this

- Andrew sends. Claude only drafts in Gmail once the gate is met.
- No price in the first email. Price anchors live in PLAYBOOK.md and are Andrew's call.
- Every link carries utm_source=[brand-slug], utm_medium=email, utm_campaign=partner_sunday.
- The email card comp goes through APPROVALS.md before any brand sees it, and links in the Sunday
  email need Andrew's approval (PLAYBOOK.md, "Who decides what").
- The four-week report uses the real numbers, including weak ones.
