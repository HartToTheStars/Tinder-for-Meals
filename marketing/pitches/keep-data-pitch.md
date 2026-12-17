# Pitch template: what home cooks keep (pre-gate draft)

Written Dec 17, 2026 by the partners run. The outreach gate (5,000 monthly pageviews or 300 Sunday
subscribers) is not met, so this is a template only. Nothing goes to Gmail until the gate is met.
Written in Andrew's voice (my-writing-style profile).

This is the fifth angle, next to `sponsored-deck-pitch.md` (product fit), `seasonal-deck-pitch.md`
(a season or holiday), `sunday-email-feature-pitch.md` (a small email test) and
`swipe-together-deck-pitch.md` (two people deciding). This one leads with something useful to the
brand: which recipes with their ingredient people keep, and which ones they skip. Recipe sites can
report views. forks can report a yes or a no on each recipe. It suits brands and boards that already
publish a lot of recipe content and have to choose which recipes to push (California Walnuts, Vermont Creamery,
San-J).

When there are 10+ pitches, this can be a fifth arm in the angle test. Log reply rates per variant in
EXPERIMENTS.md.

## Numbers to refresh (as of Dec 17, 2026)

| Number | Value now | Source |
| --- | --- | --- |
| Recipes in the catalog | 1,567 (Half Baked Harvest, Bon Appetit, Smitten Kitchen) | meals_recipes, is_recipe and not is_roundup |
| Signed-in swipes, all time | 268, from 4 accounts | meals_user_swipes |
| Swipes on current catalog recipes that have an ingredient list | 149, 48% kept | meals_user_swipes joined to meals_recipes |
| Swipes on walnut recipes | 3, 1 kept | same, ingredients match "walnut" |
| Swipes on soy sauce or tamari recipes | 14, 7 kept | same |
| Swipes on goat cheese, creme fraiche or mascarpone recipes | 8, 4 kept | same |
| Sunday email subscribers | 4 | meals_email_prefs where sunday_pick |
| Monthly pageviews | about 160 at the current pace (GA4, Dec 4 to 10) | GA4, Dec 11 report |

## When this angle can be used

The outreach gate comes first. This angle also needs enough data to be true:

- At least 200 swipes from at least 50 different people on recipes with the brand's ingredient.
- Compare with the keep rate for all recipes over the same dates. Share the number even if the
  ingredient does worse than average, or use another angle.
- Share totals only. Never share anything about one person's swipes.

Today's counts come from 4 accounts. They say nothing about home cooks in general, so never quote them.

## Best-fit prospects (from PIPELINE.md)

| Brand | Deck idea | Catalog fit | Contact path |
| --- | --- | --- | --- |
| California Walnuts | "Walnuts for dinner" | 60 walnut recipes | Christine Lott, clott@walnuts.org (media contact, verified on release) |
| Vermont Creamery | "Creamy weeknight pasta" | 67 recipes with goat cheese, creme fraiche or mascarpone | Kara Young, media@vermontcreamery.com (verified) |
| San-J | "Better than takeout" | 70 soy sauce or tamari recipes | Press email on san-j.com/media-center/ (confirm in a browser) |

## Subject line options

- E (data): `Which [ingredient] recipes home cooks keep`
- A, B, C and D stay as written in the other four templates.

## Body (Gmail native spacing when drafted: one `<div>` per line, `<div><br></div>` for blank lines)

```
Hi [First name],

Hope you're having a great week! [One specific, true thing about the brand or a recent campaign.]

I run forks (forkslist.com). People swipe through dinner ideas from Smitten Kitchen, Bon Appetit and Half Baked Harvest and keep the ones they want to cook.

Last month [N] people swiped on our [ingredient] recipes. They kept [Recipe 1] the most, and [Recipe 2] came in second. I thought you might love to see the full list, so I'm happy to send it over.

I'd also love to build a [Brand] deck with those recipes, clearly labeled as yours. After a month I'll send you what people kept and what they skipped.

Would the list be helpful?

Thanks!
Andrew
```

About 105 words. Keep it under 130.

## Worked example: California Walnuts (do not send before the gate)

- Subject (E): `Which walnut recipes home cooks keep`

```
Hi Christine,

Hope you're having a great week! I loved seeing Katie Lee Biegel cook with walnuts for the holidays.

I run forks (forkslist.com). People swipe through dinner ideas from Smitten Kitchen, Bon Appetit and Half Baked Harvest and keep the ones they want to cook.

Last month [N] people swiped on our 60 walnut recipes. They kept [Recipe 1] the most, and [Recipe 2] came in second. I thought you might love to see the full list, so I'm happy to send it over.

I'd also love to build a "Walnuts for dinner" deck with those recipes, clearly labeled as yours. After a month I'll send you what people kept and what they skipped.

Would the list be helpful?

Thanks!
Andrew
```

Refresh the opener at the gate. The Katie Lee Biegel program is from the 2026 holiday season, and Andrew
should only say he loved it if he has seen it. Christine Lott is the media contact, so she may pass this
to whoever runs the creator program.

Every link carries utm_source=[brand-slug], utm_medium=email, utm_campaign=partner_pitch. No price in the
first email.

Signature: the "andrew.r.hartman@gmail.com - Forks" Gmail signature, added by the draft tool. Never
the Time Boss signatures.
