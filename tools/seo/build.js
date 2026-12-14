// Builds forks' crawlable pages from the recipe table. No browser needed.
//   node tools/seo/build.js
// Writes:
//   s/<id>/index.html          one real page per recipe (title, photo, source credit, tags, related recipes)
//   recipes/index.html         the hub listing every collection
//   recipes/<slug>/index.html  collections: courses, diets, sources and useful combinations
//   sitemap.xml                every page above plus the static pages
//   og/index.json              ids that have a share page (the app shares /s/<id>/ for these)
// Run after a harvest (and after tools/og/render.js if you want new share images), then publish.
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..", "..");
const ORIGIN = "https://forkslist.com";
const SUPABASE_URL = "https://dmwsylofgfocmbqvmgfe.supabase.co";
const ANON = fs.readFileSync(path.join(ROOT, "tools", "og", "render.js"), "utf8").match(/const ANON = "([^"]+)"/)[1];
const CSS = "/seo.css?v=9";
const SIGNALS = JSON.parse(fs.readFileSync(path.join(__dirname, "signals.json"), "utf8"));
const MIN_INDEX = 12; // collections smaller than this stay reachable but are noindex and out of the sitemap
const ICONS = Function(`return ${fs.readFileSync(path.join(ROOT, "icons.js"), "utf8").match(/export const ICONS = (\{[\s\S]*?\n\});/)[1]}`)();
const TAG_ICON = [["kid", "baby", "Kid friendly"], ["quick", "timer", "Under 30 min"], ["protein", "drumstick", "Protein-forward"],
  ["vegetarian", "carrot", "Vegetarian"], ["vegan", "sprout", "Vegan"], ["gluten-free", "wheat-off", "Gluten-free"], ["dairy-free", "milk-off", "Dairy-free"]];
const tagIcons = (tags) => TAG_ICON.filter(([k]) => (tags || []).includes(k)).slice(0, 3).map(([, i, l]) => [l, ICONS[i]]);
const SWJS = "/swipe.js?v=3";
const TRACKJS = "/track.js?v=2";
const MIN = 6; // a collection needs at least this many recipes to get a page

const JUNK = /(favorite things|weekend reads|gift guide|holiday guide|giveaway|link love|meal plan|^\d+:)/i;
const SMALL = new Set(["a", "an", "and", "or", "the", "with", "of", "in", "on", "for", "to", "de", "y"]);
const smartTitle = (t) => (t === t.toLowerCase()
  ? t.split(" ").map((w, i) => (i && SMALL.has(w) ? w : w.charAt(0).toUpperCase() + w.slice(1))).join(" ")
  : t).trim().replace(/\.$/, "");
const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fixImg = (u) => u?.replace(/^http:\/\//, "https://").replace(/^(https:\/\/[^/]+)\/www\.[^/]+\//, "$1/");
const slugify = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const hash = (s) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
const list = (a) => (a.length < 3 ? a.join(" and ") : `${a.slice(0, -1).join(", ")} and ${a[a.length - 1]}`);

// Courses and filters, worded for people searching (not app labels).
const CATS = {
  main: { slug: "dinners", noun: "dinners", title: "Dinner recipes", one: "dinner", app: "main" },
  appetizer: { slug: "appetizers", noun: "appetizers", title: "Appetizer recipes", one: "appetizer", app: "appetizer" },
  dessert: { slug: "desserts", noun: "desserts", title: "Dessert recipes", one: "dessert", app: "dessert" },
  drink: { slug: "drinks", noun: "drinks", title: "Drink recipes", one: "drink", app: "drink" },
};
const TAGS = {
  quick: { slug: "30-minute", adj: "30-minute", label: "Under 30 min", why: "ready in 30 minutes or less, going by each recipe's own cook time" },
  vegetarian: { slug: "vegetarian", adj: "vegetarian", label: "Vegetarian", why: "meatless, going by each recipe's ingredient list" },
  vegan: { slug: "vegan", adj: "vegan", label: "Vegan", why: "free of animal products, going by each recipe's ingredient list" },
  "gluten-free": { slug: "gluten-free", adj: "gluten-free", label: "Gluten-free", why: "made without wheat or gluten ingredients, going by each recipe's ingredient list" },
  "dairy-free": { slug: "dairy-free", adj: "dairy-free", label: "Dairy-free", why: "made without dairy, going by each recipe's ingredient list" },
  protein: { slug: "high-protein", adj: "high-protein", label: "Protein-forward", why: "built around a good amount of protein" },
  kid: { slug: "kid-friendly", adj: "kid-friendly", label: "Kid friendly", why: "familiar, crowd-pleasing dishes kids tend to eat" },
};
const DIET = new Set(["vegetarian", "vegan", "gluten-free", "dairy-free"]);


// ---------- facts only forks has (computed across publishers from the catalog and from swipes) ----------
// A usable ingredient list has 3+ short lines. Some harvested rows hold a whole post in one line; those are skipped.
// Some sources split a line at its commas ("2 medium onions", "peeled", "halved"), so prep fragments are dropped
// before counting: lines that start lowercase, or with a number followed by a prep word.
const PREP = /^[a-z(]|^\d+\s+(cut|thinly|finely|coarsely|peeled|halved|divided|chopped|sliced|trimmed|quartered|smashed|minced|diced|grated|crushed|torn|reserved|left|whole|separated|juiced|zested)\b/;
const cleanIng = (a) => {
  if (!Array.isArray(a) || a.length < 3 || !a.every((l) => typeof l === "string" && l.length < 220)) return null;
  const kept = a.map((l) => l.trim()).filter((l) => l && !PREP.test(l));
  return kept.length >= 3 ? kept : null;
};
// Drinks filed under another course would look odd in a "fastest dinners" list.
const DRINKISH = /\b(sour|fizz|margaritas?|martinis?|lemonade|americanos?|mai tai|cocktails?|spritz|eggnog|toddy|punch|sidecar|manhattan|paloma|negroni|mojito|sangria|smoothie|latte|hot chocolate|irish cream)\b/i;
// Ingredient words people recognize, most specific first within a family. [label, pattern, staple?]
const ING = [
  ["garlic", /\bgarlic\b/i, 1], ["olive oil", /\bolive oil\b/i, 1], ["butter", /\bbutter\b(?! lettuce|milk|nut)/i, 1], ["lemon", /\blemons?\b/i, 1], ["onion", /\bonions?\b/i, 1],
  ["eggs", /\beggs?\b(?!plant)/i, 1], ["flour", /\bflour\b/i, 1], ["sugar", /\bsugar\b/i, 1], ["black pepper", /\bblack pepper\b/i, 1], ["vanilla", /\bvanilla\b/i, 1],
  ["Parmesan", /\bparm(esan|igiano)\b/i], ["chicken", /\bchicken (thighs?|breasts?|legs?|wings?|drumsticks?)\b|\bwhole chicken\b|\bground chicken\b|\brotisserie chicken\b/i], ["tomatoes", /\btomato(es)?\b/i],
  ["lime", /\blimes?\b/i], ["ginger", /\bginger\b/i], ["cilantro", /\bcilantro\b/i], ["basil", /\bbasil\b/i], ["parsley", /\bparsley\b/i], ["thyme", /\bthyme\b/i], ["rosemary", /\brosemary\b/i],
  ["honey", /\bhoney\b/i], ["maple syrup", /\bmaple syrup\b/i], ["soy sauce", /\bsoy sauce\b|\btamari\b/i], ["cumin", /\bcumin\b/i], ["paprika", /\bpaprika\b/i], ["cinnamon", /\bcinnamon\b/i],
  ["chocolate", /\bchocolate\b/i], ["cocoa", /\bcocoa\b/i], ["heavy cream", /\bheavy cream\b|\bwhipping cream\b/i], ["cream cheese", /\bcream cheese\b/i], ["yogurt", /\byogurt\b/i], ["sour cream", /\bsour cream\b/i],
  ["feta", /\bfeta\b/i], ["mozzarella", /\bmozzarella\b/i], ["cheddar", /\bcheddar\b/i], ["goat cheese", /\bgoat cheese\b/i], ["ricotta", /\bricotta\b/i],
  ["bacon", /\bbacon\b/i], ["sausage", /\bsausage\b/i], ["ground beef", /\bground beef\b/i], ["steak", /\bsteaks?\b/i], ["pork", /\bpork\b/i], ["shrimp", /\bshrimp\b/i], ["salmon", /\bsalmon\b/i],
  ["pasta", /\bpasta\b|\bspaghetti\b|\bpenne\b|\brigatoni\b|\borzo\b|\blinguine\b|\bfettuccine\b|\bnoodles\b/i], ["rice", /\brice\b(?! vinegar| wine)/i], ["chickpeas", /\bchickpeas?\b/i], ["white beans", /\b(white|cannellini) beans\b/i], ["black beans", /\bblack beans\b/i], ["lentils", /\blentils?\b/i],
  ["potatoes", /\bpotato(es)?\b(?<!sweet potato(es)?)/i], ["sweet potatoes", /\bsweet potato(es)?\b/i], ["mushrooms", /\bmushrooms?\b/i], ["spinach", /\bspinach\b/i], ["kale", /\bkale\b/i], ["broccoli", /\bbroccoli\b/i],
  ["cauliflower", /\bcauliflower\b/i], ["zucchini", /\bzucchini\b/i], ["bell pepper", /\bbell peppers?\b/i], ["jalapeño", /\bjalape[nñ]os?\b/i], ["avocado", /\bavocados?\b/i], ["corn", /\bcorn\b(?! ?starch| syrup|meal)/i],
  ["carrots", /\bcarrots?\b/i], ["squash", /\bsquash\b/i], ["cabbage", /\bcabbage\b/i], ["scallions", /\bscallions?\b|\bgreen onions?\b/i], ["shallots", /\bshallots?\b/i],
  ["apples", /\bapples?\b(?! cider)/i], ["berries", /\b(straw|blue|rasp|black)berries\b/i], ["pecans", /\bpecans?\b/i], ["walnuts", /\bwalnuts?\b/i], ["almonds", /\balmonds?\b/i], ["peanut butter", /\bpeanut butter\b/i],
  ["coconut milk", /\bcoconut milk\b/i], ["tahini", /\btahini\b/i], ["miso", /\bmiso\b/i], ["harissa", /\bharissa\b/i], ["bourbon", /\bbourbon\b/i], ["tequila", /\btequila\b/i], ["gin", /\bgin\b/i], ["vodka", /\bvodka\b/i],
  ["pumpkin", /\bpumpkin\b(?! seeds?)/i], ["oats", /\boats\b/i], ["brown sugar", /\bbrown sugar\b/i], ["puff pastry", /\bpuff pastry\b/i], ["tortillas", /\btortillas?\b/i],
];
const ingOf = (r) => { if (!r.ing) return []; const t = r.ing.join("\n"); return ING.filter(([, re]) => re.test(t)).map(([l]) => l); };
const median = (a) => { const s = [...a].sort((x, y) => x - y); return s.length ? s[Math.floor((s.length - 1) / 2)] : null; };
const keptN = (r) => (SIGNALS.kept[r.id] || [0])[0];

// ---------- page chrome ----------
const LOGO = `<div class="brand"><a class="logo" href="/" aria-label="forks home">forks<span>.</span></a><p class="tagline">meet your next meal.</p></div>`;
function page({ title, desc, canonical, image = `${ORIGIN}/og/site.jpg`, imageAlt = "forks. meet your next meal.", body, ld = [], extraHead = "", noindex = false }) {
  const ldTag = ld.length ? `<script type="application/ld+json">${JSON.stringify(ld.length === 1 ? { "@context": "https://schema.org", ...ld[0] } : { "@context": "https://schema.org", "@graph": ld }).replace(/</g, "\\u003c")}</script>\n` : "";
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${canonical}">
${noindex ? `<meta name="robots" content="noindex,follow">\n` : ""}<meta name="theme-color" content="#f7f1e8">
<meta property="og:type" content="website">
<meta property="og:site_name" content="forks.">
<meta property="og:title" content="${esc(title.replace(/ \| forks\.$/, ""))}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${image}">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(imageAlt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title.replace(/ \| forks\.$/, ""))}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${image}">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23e8553e' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2'/%3E%3Cpath d='M7 2v20'/%3E%3Cpath d='M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7'/%3E%3C/svg%3E">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${CSS}">
${ldTag}${extraHead}<script src="${TRACKJS}" defer></script>
<script>
/* Google Analytics: production only, no private URL params or profile codes, no ad features. */
(function () {
  if (!/(^|[.])forkslist[.]com$/.test(location.hostname)) return;
  var id = "G-GY7HMLN3R5", u = new URL(location.href), keep = new URLSearchParams();
  u.searchParams.forEach(function (v, k) { if (/^(cat|want|start|utm_[a-z]+)$/.test(k)) keep.set(k, v); });
  var path = /^[/][A-Za-z]{3}[0-9]{4}[/]?$/.test(u.pathname) ? "/profile" : u.pathname, q = keep.toString();
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag("js", new Date());
  gtag("config", id, { page_location: u.origin + path + (q ? "?" + q : ""), allow_google_signals: false, allow_ad_personalization_signals: false });
  var s = document.createElement("script"); s.async = true; s.src = "https://www.googletagmanager.com/gtag/js?id=" + id; document.head.appendChild(s);
})();
</script>
</head>
<body>
<header class="top">${LOGO}<a class="top-go" href="/">Start swiping</a></header>
<main>
${body}
</main>
<footer class="foot">
  <nav aria-label="More from forks"><a href="/recipes/">All recipe collections</a><a href="/what-to-make-for-dinner/">What to make for dinner</a><a href="/swipe-together/">Decide dinner together</a><a href="/compare/">Recipe swipe apps compared</a><a href="/sources.html">Sources</a><a href="/privacy.html">Privacy</a></nav>
  <p>forks links to every recipe on its original site. Photos and recipes belong to their publishers.</p>
  <p class="foot-love">Made with <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg> for Kelly</p>
</footer>
</body>
</html>
`;
}
const crumbs = (items) => `<nav class="crumbs" aria-label="Breadcrumb"><ol>${items.map(([name, href], i) =>
  i === items.length - 1 ? `<li aria-current="page">${esc(name)}</li>` : `<li><a href="${href}">${esc(name)}</a></li>`).join("")}</ol></nav>`;
const crumbLd = (items) => ({ "@type": "BreadcrumbList", itemListElement: items.map(([name, href], i) => ({ "@type": "ListItem", position: i + 1, name, item: ORIGIN + href })) });
// "Swipe these with someone": starts a Swipe with someone round from this page's own recipes (E-005).
// The link carries the ids; on click they go to localStorage (forks:tgDeck) and the app reads them.
// data-keep="1" keeps the first id first (the recipe being viewed); the rest are shuffled.
const tgLabel = (h1) => (/^(Bon|Smitten|Half|New|Christmas)\b/.test(h1) ? h1 : h1.charAt(0).toLowerCase() + h1.slice(1));
const tgLine = (from, label, ids, text, keep) => `<p class="tg-line">Deciding with someone? <a class="tg-page" data-track="tg-page" href="/?start=together&amp;from=${encodeURIComponent(from)}" data-from="${esc(from)}" data-label="${esc(label)}" data-ids="${ids.slice(0, 60).join(",")}"${keep ? ' data-keep="1"' : ""}>${esc(text)}</a>.</p>
<script>document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a.tg-page");if(!a||a._tg)return;a._tg=1;var d=a.getAttribute("data-ids").split(","),k=a.getAttribute("data-keep")?1:0;for(var i=d.length-1;i>k;i--){var j=k+Math.floor(Math.random()*(i-k+1)),t=d[i];d[i]=d[j];d[j]=t;}try{localStorage.setItem("forks:tgDeck",JSON.stringify({from:a.getAttribute("data-from"),label:a.getAttribute("data-label"),ids:d,at:Date.now()}));}catch(x){}});</script>`;
const card = (r) => `<li><a class="card" href="/s/${r.id}/">
  <img src="${esc(r.image)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" width="400" height="300">
  <span class="card-t">${esc(r.title)}</span><span class="card-s">${esc(r.source)}${r.total_minutes ? `, ${r.total_minutes} min` : ""}</span>
</a></li>`;

// ---------- data ----------
async function load() {
  const q = "select=id,url,title,description,image,source,category,tags,ingredients,total_minutes,published_at,created_at&is_recipe=is.true&is_roundup=is.false&image=not.is.null&order=published_at.desc.nullslast,id.asc";
  const rows = process.env.RECIPES_JSON
    ? JSON.parse(fs.readFileSync(process.env.RECIPES_JSON, "utf8"))
    : await (async () => {
      // The REST API returns at most 1,000 rows per request, so page through with Range until a short page.
      const all = [];
      for (let from = 0; ; from += 1000) {
        const res = await (await fetch(`${SUPABASE_URL}/rest/v1/meals_recipes?${q}`, { headers: { apikey: ANON, Authorization: `Bearer ${ANON}`, Range: `${from}-${from + 999}` } })).json();
        if (!Array.isArray(res)) return res;
        all.push(...res);
        if (res.length < 1000) return all;
      }
    })();
  if (!Array.isArray(rows)) throw new Error(`recipes query failed: ${JSON.stringify(rows).slice(0, 200)}`);
  return rows.filter((r) => r.url && !JUNK.test(r.title)).map((r) => ({
    ...r, title: smartTitle(r.title), image: fixImg(r.image), category: r.category || "main",
    tags: (r.tags || []).filter((t) => TAGS[t]), ing: cleanIng(r.ingredients), ingredients: undefined, description: ((d) => (d && !/[.!?…"”)]$/.test(d) ? `${d}…` : d))((r.description || "").trim()),
  }));
}

(async () => {
  const recipes = await load();
  const today0 = new Date().toISOString().slice(0, 10);
  const hasOg = (id) => fs.existsSync(path.join(ROOT, "og", `${id}.jpg`));
  const sources = [...new Set(recipes.map((r) => r.source))].sort();
  console.log(`${recipes.length} recipes from ${sources.length} sources`);

  // ---------- collections ----------
  const cols = [];
  const add = (c) => { if (c.items.length >= MIN) cols.push(c); };
  for (const [k, c] of Object.entries(CATS)) {
    const items = recipes.filter((r) => r.category === k);
    add({ slug: c.slug, kind: "course", h1: c.title, title: `${c.title}`, items, app: `/?cat=${c.app}&want=`,
      intro: `${items.length} ${c.noun} from ${list(sources)}, gathered in one place. Tap any recipe to see it, then cook it from the original site.` });
  }
  for (const [k, t] of Object.entries(TAGS)) {
    const items = recipes.filter((r) => r.tags.includes(k));
    add({ slug: t.slug, kind: "filter", h1: `${t.adj[0].toUpperCase()}${t.adj.slice(1)} recipes`, title: `${t.adj[0].toUpperCase()}${t.adj.slice(1)} recipes`, items, tag: k, app: `/?cat=&want=${k}`,
      intro: k === "quick" ? `${items.length} recipes you can make in 30 minutes or less, from ${list(sources)}. Times come from each recipe's own cook time.` : `${items.length} ${t.adj} recipes from ${list(sources)}. Every one is ${t.why}.` });
    for (const [ck, c] of Object.entries(CATS)) {
      if (ck === "drink") continue;
      const sub = items.filter((r) => r.category === ck);
      add({ slug: `${t.slug}-${c.slug}`, kind: "combo", h1: `${t.adj[0].toUpperCase()}${t.adj.slice(1)} ${c.noun}`, title: `${t.adj[0].toUpperCase()}${t.adj.slice(1)} ${c.noun}`, items: sub, tag: k, cat: ck,
        app: `/?cat=${c.app}&want=${k}`, intro: k === "quick" ? `${sub.length} ${c.noun} you can make in 30 minutes or less, from ${list([...new Set(sub.map((r) => r.source))].sort())}. Times come from each recipe's own cook time.` : `${sub.length} ${t.adj} ${c.noun} from ${list([...new Set(sub.map((r) => r.source))].sort())}. Every one is ${t.why}.` });
    }
  }
  for (const s of sources) {
    const items = recipes.filter((r) => r.source === s);
    add({ slug: slugify(s), kind: "source", h1: `${s} recipes`, title: `${s} recipes`, items, source: s, app: "/",
      intro: `${items.length} recipes from ${s}, ready to swipe. Every one links straight to ${s} to cook.` });
    for (const [ck, c] of Object.entries(CATS)) {
      const sub = items.filter((r) => r.category === ck);
      add({ slug: `${slugify(s)}-${c.slug}`, kind: "source-course", h1: `${s} ${c.noun}`, title: `${s} ${c.noun}`, items: sub, source: s, cat: ck, app: `/?cat=${c.app}&want=`,
        intro: `${sub.length} ${c.noun} from ${s}. Tap one to see it, or swipe through them in forks.` });
    }
  }
  // Two filters on one course ("30-minute vegetarian dinners", "gluten-free dairy-free desserts"): the long tail people
  // actually type, and thin enough in search results to win.
  const ORDER = ["kid", "quick", "protein", "vegetarian", "vegan", "gluten-free", "dairy-free"];
  const SAME = new Set(["vegetarian|vegan", "vegan|dairy-free"]); // the first already implies the second
  const cap = (s) => s[0].toUpperCase() + s.slice(1);
  for (const ck of ["main", "dessert"]) {
    const c = CATS[ck];
    ORDER.forEach((a, i) => ORDER.slice(i + 1).forEach((b) => {
      if (SAME.has(`${a}|${b}`)) return;
      const sub = recipes.filter((r) => r.category === ck && r.tags.includes(a) && r.tags.includes(b));
      const name = `${cap(TAGS[a].adj)} ${TAGS[b].adj} ${c.noun}`;
      add({ slug: `${TAGS[a].slug}-${TAGS[b].slug}-${c.slug}`, kind: "combo2", h1: name, title: name, items: sub,
        tag: DIET.has(b) ? b : a, cat: ck, app: `/?cat=${c.app}&want=${a},${b}`,
        intro: `${sub.length} ${c.noun} that are both ${TAGS[a].label.toLowerCase()} and ${TAGS[b].label.toLowerCase()}, from ${list([...new Set(sub.map((r) => r.source))].sort())}.` });
    }));
  }

  // "Recipes like <source>": dishes from the other sites that share a source's favorite ingredients. Only forks can
  // cross blogs like this, and "recipes like Half Baked Harvest" style searches have little competition.
  const STOP = new Set([...SMALL, "recipe", "recipes", "easy", "best", "perfect", "simple", "homemade", "ever", "really", "very", "style", "your", "this", "that", "from", "into", "over", "make", "made", "time", "minute", "minutes", "with", "without"]);
  const words = (t) => [...new Set(t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").split(/[^a-z]+/).filter((w) => w.length > 3 && !STOP.has(w)))];
  const freq = (rs) => rs.reduce((m, r) => { for (const w of words(r.title)) m[w] = (m[w] || 0) + 1; return m; }, {});
  const allFreq = freq(recipes);
  for (const s of sources) {
    const mine = recipes.filter((r) => r.source === s);
    if (mine.length < 20) continue;
    const f = freq(mine);
    // How much more often a word shows up at this source than across all of forks (smoothed so rare words don't win).
    const lift = Object.fromEntries(Object.entries(f).filter(([, n]) => n >= 3).map(([w, n]) => [w, (n / mine.length) / ((allFreq[w] + 2) / (recipes.length + 20))]));
    const signature = Object.entries(lift).sort((a, b) => b[1] - a[1]).map(([w]) => w).filter((w) => f[w] >= 4).slice(0, 4);
    const items = recipes.filter((r) => r.source !== s)
      .map((r) => { const ws = words(r.title); return { r, sc: ws.reduce((t, w) => t + (f[w] ? Math.log(1 + f[w]) * Math.min(lift[w] || 1, 3) : 0), 0) / Math.sqrt(Math.max(ws.length, 2)) + (r.category === "main" ? 0.2 : 0) }; })
      .filter((o) => o.sc >= 1.2).sort((a, b) => b.sc - a.sc).slice(0, 48).map((o) => o.r);
    const others = [...new Set(items.map((r) => r.source))].sort();
    add({ slug: `like-${slugify(s)}`, kind: "like", h1: `Recipes like ${s}`, title: `Recipes like ${s}: ${items.length} picks from other food sites`, items, source: s, app: "/",
      intro: `Cook a lot from ${s}? These ${items.length} recipes from ${list(others)} share its favorite ingredients and dishes${signature.length ? `, like ${list(signature)}` : ""}. Each one links to its own site to cook.` });
  }
  // Seasonal collections: built 3 to 5 weeks before the season, because seasonal searches drove most clicks so far
  // (Thanksgiving, Nov 2026). Hand-tuned title rules, checked against the catalog; `not` drops lookalikes.
  const SEASON = [
    { slug: "christmas-cookies", h1: "Christmas cookies", title: "Christmas cookie recipes to swipe", noun: "cookies", cat: "dessert",
      when: "December",
      match: /cookie|shortbread|snickerdoodle|meringue|truffle|peppermint|gingerbread|crinkle|thumbprint|bark|biscotti|rugelach/i,
      not: /mummy|spider|granola|peach|pie bars|cupcake|sauce|pops|sundae|cake$|upside|banana|breakfast|pop tart|chex/i,
      intro: (n, src) => `${n} cookies for holiday baking and cookie swaps, from ${src}: shortbread, snickerdoodles, gingerbread, crinkles and a few chocolate ones. Swipe to pick a short list, then bake from the original recipe.`,
      faq: [["Which of these keep best for gifting?", "Shortbread, slice-and-bake cookies and meringues hold up for days in a tin. Check each recipe for its own storage notes."],
        ["How do I pick a few for a cookie swap?", "Swipe the deck above. Everything you keep lands in your keeps, so you can open the recipes later from any page on forks."]] },
    { slug: "holiday-appetizers", h1: "Holiday appetizers", title: "Holiday appetizers and party food", noun: "appetizers", cat: "appetizer",
      when: "December",
      match: /dip|pinwheel|cheese straw|deviled|crostini|bites|meatball|party|puff|pâté|pate|tapenade|candied nuts|wings|sliders|hummus|potsticker|dumplings|pretzel|focaccia|fritters|goldfish|whitefish/i,
      not: /breakfast|pop tarts|bowl|oreos|salad|subs|apple|plum|corn fritters|spring|cake|cookies|blondies|clam|parker house|spaghetti|orecchiette|rigatoni|curry|sub |soup|coconut broth|couscous|zucchini|summer|chicken and dumplings|apple dumplings|porridge|pot pie|sheet-pan meatballs with feta|chicken parmesan|everyday|perfect meatballs|cottage cheese|lamb meatballs|scallion meatballs|turkey pesto/i,
      intro: (n, src) => `${n} appetizers for holiday parties and long nights in, from ${src}: dips, pinwheels, cheese straws, little meatballs and things to put out with drinks. Swipe until you have a menu.`,
      faq: [["How many appetizers should I make for a party?", "For a party in place of dinner, plan on 4 to 6 kinds. Before a sit-down dinner, 2 or 3 is plenty."],
        ["Can I make these ahead?", "Dips, cheese straws and candied nuts usually can. Each card links to the original recipe, which has the make-ahead notes."]] },
    { slug: "new-years-eve-cocktails-and-snacks", h1: "New Year's Eve cocktails and snacks", title: "New Year's Eve cocktails and snacks", noun: "drinks and snacks", cat: "drink",
      when: "December 31",
      match: /martini|manhattan|sidecar|cosmopolitan|white russian|margarita|toddy|eggnog|french 75|bloody mary|spritz|paloma|party mix|candied nuts|cheese straw|pinwheel|party bread|dip$|smoky eggplant dip|pâté/i,
      not: /cookies|pizza|zucchini|watermelon|picnic|frozen|tomato martini/i,
      intro: (n, src) => `${n} cocktails and snacks for New Year's Eve, from ${src}: martinis for a crowd, a sidecar, a Manhattan, eggnog, and snacks that go with them. Swipe to plan the night.`,
      faq: [["What's an easy cocktail for a crowd?", "Batch drinks like Upside-Down Martinis for a Crowd or a pitcher of margaritas let you mix once and pour all night."],
        ["Is there anything without alcohol?", "The snacks are all fine for everyone. For drinks, look for the lemonades and hot chocolate in the drinks collection."]] },
    { slug: "winter-soups", h1: "Cozy winter soups", title: "Cozy winter soups and stews", noun: "soups", cat: "main",
      when: "December to February",
      match: /soup|stew|chowder|chili\b|pozole|ramen\b|matzo ball/i,
      not: /chili crisp|green chili crisp|chili peanut|chili meatballs|sweet thai chili|ramen noodle salad|ramen gratin|stroganoff ramen|summer|asparagus|cucumber|corn chowder|chili sour cream and cheddar biscuits$|bake$|katsu/i,
      intro: (n, src) => `${n} soups, stews and chilis for cold nights, from ${src}: chicken noodle, French onion, white bean, lentil, ramen and a pot of chili. Swipe until one sounds right for tonight.`,
      faq: [["Which soups freeze well?", "Bean soups, lentil soups, chilis and most stews freeze well. Soups with pasta or potatoes are better made fresh."],
        ["What's quickest for a weeknight?", "Look for the ones with a time under 45 minutes on the card, like tomato soup or a 20-minute ramen."]] },
  ];
  for (const s of SEASON) {
    const items = recipes.filter((r) => s.match.test(r.title) && !s.not.test(r.title));
    const src = list([...new Set(items.map((r) => r.source))].sort());
    const c = CATS[s.cat];
    add({ slug: s.slug, kind: "season", h1: s.h1, title: s.title, items, season: s, app: `/?cat=${c.app}&want=`,
      intro: s.intro(items.length, src) });
  }

  const bySlug = Object.fromEntries(cols.map((c) => [c.slug, c]));
  // Seasonal pages come first in "Find more like it", since they're the timely ones.
  const colsFor = (r) => cols.filter((c) => c.items.includes(r)).sort((a, b) => (b.kind === "season") - (a.kind === "season"));
  const seasonCols = cols.filter((c) => c.kind === "season");

  // ---------- which pages ask to be indexed (E-004) ----------
  // Collections: 12+ recipes, seasonal pages, or pages that earned impressions. Recipe pages: only the ones forks
  // has something of its own to say about (kept 2+ times in swipes) or that earned impressions. The rest stay
  // live and linked, with noindex,follow, and out of the sitemap.
  const colIndexed = (c) => c.items.length >= MIN_INDEX || c.kind === "season" || SIGNALS.earned.recipes.includes(c.slug);
  const sIndexed = (r) => keptN(r) >= 2 || SIGNALS.earned.s.includes(r.id);

  // ---------- facts for a group of recipes ----------
  const ingCache = new Map(recipes.map((r) => [r, ingOf(r)]));
  const STAPLE = new Set(ING.filter((i) => i[2]).map((i) => i[0]));
  const ingAll = {};
  for (const r of recipes) for (const l of ingCache.get(r)) ingAll[l] = (ingAll[l] || 0) + 1;
  const link = (r, extra = "") => `<a href="/s/${r.id}/" data-track="col-facts">${esc(r.title)}</a>${extra}`;
  const times = (n) => (n === 2 ? "twice" : `${n} times`);
  function colFacts(c) {
    const rows = [];
    const drinks = c.cat === "drink" || /drink|cocktail/.test(c.slug);
    const ok = (r) => drinks || !DRINKISH.test(r.title);
    const bySrc = sources.map((s) => [s, c.items.filter((r) => r.source === s).length]).filter(([, n]) => n).sort((a, b) => b[1] - a[1]);
    if (bySrc.length > 1) rows.push(["Where they come from", `${esc(list(bySrc.map(([s, n]) => `${n} from ${s}`)))}.`]);
    const withIng = c.items.filter((r) => r.ing);
    if (withIng.length >= 8) {
      const cnt = {};
      for (const r of withIng) for (const l of ingCache.get(r)) cnt[l] = (cnt[l] || 0) + 1;
      const top = Object.entries(cnt).filter(([l, n]) => !STAPLE.has(l) && n >= 3).sort((a, b) => b[1] - a[1]).slice(0, 4);
      if (top.length >= 3) rows.push(["What you'll cook with most", `Of the ${withIng.length} recipes here with a full ingredient list, ${esc(list(top.map(([l, n]) => `${n} use ${l}`)))}.`]);
      const perSrc = bySrc.map(([s]) => [s, withIng.filter((r) => r.source === s).map((r) => r.ing.length)]).filter(([, a]) => a.length >= 5).map(([s, a]) => [s, median(a)]).sort((a, b) => b[1] - a[1]);
      if (perSrc.length >= 2 && perSrc[0][1] - perSrc[perSrc.length - 1][1] >= 2) {
        rows.push(["How long the ingredient lists run", `The typical ${esc(perSrc[0][0])} recipe here has ${perSrc[0][1]} ingredients. The typical ${esc(perSrc[perSrc.length - 1][0])} recipe has ${perSrc[perSrc.length - 1][1]}.`]);
      } else {
        const short = withIng.filter(ok).sort((a, b) => a.ing.length - b.ing.length).slice(0, 3);
        rows.push(["How long the ingredient lists run", `The typical recipe here has ${median(withIng.map((r) => r.ing.length))} ingredients. The shortest lists: ${short.map((r) => link(r, ` (${r.ing.length} ingredients)`)).join(", ")}.`]);
      }
    }
    const timed = c.items.filter((r) => r.total_minutes && ok(r));
    if (timed.length >= 5 && c.tag !== "quick") {
      const fast = [...timed].sort((a, b) => a.total_minutes - b.total_minutes).slice(0, 3);
      rows.push(["How long they take", `${timed.length} of these recipes list a time, and half of those are ready in ${median(timed.map((r) => r.total_minutes))} minutes or less. The fastest: ${fast.map((r) => link(r, ` (${r.total_minutes} min)`)).join(", ")}.`]);
    }
    const kept = c.items.filter((r) => keptN(r) >= 2 && ok(r)).sort((a, b) => keptN(b) - keptN(a)).slice(0, 5);
    if (kept.length >= 2) rows.push(["Kept most on forks", `People swiping on forks have kept these more than once: ${kept.map((r) => link(r, ` (${times(keptN(r))})`)).join(", ")}.`]);
    return rows.length >= 2 ? `<section aria-labelledby="factsT"><h2 id="factsT">What's in these ${c.items.length} recipes</h2>
<dl class="faq">${rows.map(([q, a]) => `<dt>${q}</dt><dd>${a}</dd>`).join("")}</dl>
<p class="r-note">Counted by forks from each recipe's ingredient list and from swipes on forks, ${new Date(SIGNALS.asof + "T12:00:00Z").toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" })}.</p></section>` : "";
  }
  // One or two sentences forks can say about a single recipe.
  function recipeFacts(r) {
    const out = [];
    const k = keptN(r);
    if (k >= 2) out.push(`Kept ${times(k)} by people swiping on forks.`);
    if (r.ing) {
      const mine = ingCache.get(r).filter((l) => !STAPLE.has(l)).sort((a, b) => ingAll[a] - ingAll[b]).slice(0, 3);
      const peers = recipes.filter((x) => x.category === r.category && x.ing).map((x) => x.ing.length);
      const med = median(peers), cat = CATS[r.category] || CATS.main;
      out.push(`${r.ing.length} ingredients${mine.length >= 2 ? `, including ${list(mine)}` : ""}. The typical ${cat.one} on forks has ${med}.`);
    }
    return out.join(" ");
  }

  // ---------- recipe pages ----------
  const ids = [];
  for (const r of recipes) {
    const cat = CATS[r.category] || CATS.main;
    const catCol = bySlug[cat.slug];
    const tagNames = r.tags.map((t) => TAGS[t].label);
    const ranked = recipes.filter((x) => x.id !== r.id && x.category === r.category)
      .map((x) => ({ x, s: x.tags.filter((t) => r.tags.includes(t)).length * 3 + (x.source !== r.source ? 1 : 0) + (hash(r.id + x.id) % 100) / 100 }))
      .sort((a, b) => b.s - a.s).map((o) => o.x);
    const related = ranked.slice(0, 6);
    const swDeck = ranked.slice(6, 11).map((x) => ({ id: x.id, url: x.url, title: x.title, description: x.description, image: x.image, source: x.source, category: x.category, tags: x.tags, ti: tagIcons(x.tags) }));
    const more = colsFor(r).filter((c) => c.kind !== "course").slice(0, 8);
    const lead = r.description || `A ${tagNames.length ? `${tagNames.map((t) => t.toLowerCase()).join(", ")} ` : ""}${cat.one} from ${r.source}.`;
    const desc = `${r.description ? `${r.description.replace(/\.?$/, ".")} ` : ""}${r.title} from ${r.source}${r.total_minutes ? `, ready in ${r.total_minutes} minutes` : ""}. See it on forks, then cook it from ${r.source}.`.slice(0, 300);
    const facts = recipeFacts(r);
    const trail = [["Recipes", "/recipes/"], ...(catCol ? [[catCol.h1, `/recipes/${catCol.slug}/`]] : []), [r.title, `/s/${r.id}/`]];
    const body = `${crumbs(trail)}
<article class="recipe">
  <div class="r-photo"><img src="${esc(r.image)}" alt="${esc(r.title)}" referrerpolicy="no-referrer" width="800" height="600" fetchpriority="high"></div>
  <div class="r-body">
    <span class="r-source">${esc(r.source)}</span>
    <h1>${esc(r.title)}</h1>
    <p class="r-lead">${esc(lead)}</p>
    ${r.total_minutes || tagNames.length ? `<ul class="r-facts">${r.total_minutes ? `<li>Ready in ${r.total_minutes} min</li>` : ""}${tagNames.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}
    <div class="r-acts">
      <a class="btn" href="${esc(r.url)}" rel="noopener">Get the recipe on ${esc(r.source)}</a>
      <a class="btn btn-ghost" id="swipeMore" href="/?r=${r.id}">Swipe more like this</a>
    </div>
    ${tgLine(`s-${r.id}`, `${cat.noun}, starting with ${r.title}`, [r.id, ...ranked.slice(0, 23).map((x) => x.id)], "Swipe this and 11 more together", true)}
    ${facts ? `<p class="r-own">${esc(facts)}</p>` : ""}
    ${r.tags.some((t) => DIET.has(t)) ? `<p class="r-note">Diet tags come from the recipe's ingredient list. Check the original before cooking for allergies.</p>` : ""}
  </div>
</article>
${swDeck.length >= 2 ? `<section class="sw" id="sw" aria-labelledby="swT" hidden data-sb="${SUPABASE_URL}" data-key="${ANON}" data-more="/?cat=${cat.app}&amp;want=" data-noun="${esc(cat.noun)}">
  <div class="sw-head"><h2 id="swT">Not tonight? Swipe a few<span class="dot">.</span></h2><button class="sw-pill" type="button" hidden></button></div>
  <p class="sw-sub" aria-live="polite"></p>
  <div class="sw-stage"></div>
  <div class="sw-acts"><button class="sw-act sw-act-undo" type="button" aria-label="Undo" title="Undo (⌫)" disabled></button><button class="sw-act sw-act-nope" type="button" aria-label="Nope" title="Nope (←)"></button><button class="sw-act sw-act-like" type="button" aria-label="Keep" title="Keep (→)"></button><a class="sw-act sw-act-open" href="#" aria-label="Open recipe" title="Open recipe" target="_blank" rel="noopener"></a></div>
  <div class="sw-done" hidden><h3 class="sw-done-t"></h3><p class="sw-done-p"></p><div class="sw-done-thumbs"></div>
    <a class="btn" href="/?cat=${cat.app}&amp;want=">Keep swiping ${esc(cat.noun)}</a><button class="sw-text sw-strong sw-see" type="button">See your keeps</button></div>
</section>
<script type="application/json" id="swDeck">${JSON.stringify(swDeck).replace(/</g, "\\u003c")}</script>
<script src="${SWJS}" defer></script>` : ""}
${more.length ? `<section class="chips-sec" aria-labelledby="moreT"><h2 id="moreT">Find more like it</h2><ul class="chips">${more.map((c) => `<li><a href="/recipes/${c.slug}/">${esc(c.h1)}</a></li>`).join("")}</ul></section>` : ""}
${related.length ? `<section aria-labelledby="relT"><h2 id="relT">More ${esc(cat.noun)} you might like</h2><ul class="grid">${related.map(card).join("")}</ul></section>` : ""}
<script>(function(){var b=new URLSearchParams(location.search).get("by");if(b&&/^[a-z0-9_]{2,24}$/i.test(b)){var a=document.getElementById("swipeMore");a.href+="&by="+encodeURIComponent(b);}})();</script>`;
    const dir = path.join(ROOT, "s", r.id);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "index.html"), page({
      title: `${r.title} | forks.`, desc, canonical: `${ORIGIN}/s/${r.id}/`,
      image: hasOg(r.id) ? `${ORIGIN}/og/${r.id}.jpg` : `${ORIGIN}/og/site.jpg`, imageAlt: r.title, body, noindex: !sIndexed(r),
      ld: [crumbLd(trail), { "@type": "WebPage", name: r.title, url: `${ORIGIN}/s/${r.id}/`, description: desc,
        primaryImageOfPage: r.image, isBasedOn: r.url, about: { "@type": "Thing", name: r.title }, publisher: { "@type": "Organization", name: "forks.", url: ORIGIN } }],
    }));
    ids.push(r.id);
  }
  // Recipes no longer listed keep their old share link working (people may have sent it), but stay out of search.
  const keep = new Set(ids);
  for (const d of fs.readdirSync(path.join(ROOT, "s"))) {
    if (keep.has(d) || !/^[0-9a-f-]{36}$/.test(d)) continue;
    fs.writeFileSync(path.join(ROOT, "s", d, "index.html"), `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex"><title>forks.</title>
<script>location.replace("/?r=${d}");</script><noscript><meta http-equiv="refresh" content="0;url=/?r=${d}"></noscript>
</head><body style="background:#f7f1e8"></body></html>
`);
  }
  fs.writeFileSync(path.join(ROOT, "og", "index.json"), JSON.stringify(ids));

  // ---------- collection pages ----------
  fs.rmSync(path.join(ROOT, "recipes"), { recursive: true, force: true });
  for (const c of cols) {
    const trail = [["Recipes", "/recipes/"], [c.h1, `/recipes/${c.slug}/`]];
    // Seasonal pages that share 3+ recipes with this one lead the related links (so publisher collections point at them).
    const seasonal = c.kind === "season" ? seasonCols.filter((o) => o !== c)
      : seasonCols.filter((o) => o.items.filter((r) => c.items.includes(r)).length >= 3);
    const siblings = [...seasonal, ...cols.filter((o) => o !== c && o.kind !== "season" && ((c.tag && o.tag === c.tag) || (c.cat && o.cat === c.cat) || (c.source && o.source === c.source)
      || (c.kind === "course" && o.cat === Object.keys(CATS).find((k) => CATS[k].slug === c.slug))))].slice(0, 10);
    const shown = c.items.slice(0, 120);
    if (c.kind === "season") {
      const s = c.season, cat = CATS[s.cat];
      const deck = c.items.slice(0, 60).map((x) => ({ id: x.id, url: x.url, title: x.title, description: x.description, image: x.image, source: x.source, category: x.category, tags: x.tags, ti: tagIcons(x.tags) }));
      const more = [...seasonCols.filter((o) => o !== c).map((o) => [o.h1, `/recipes/${o.slug}/`]),
        ...(bySlug[cat.slug] ? [[bySlug[cat.slug].h1, `/recipes/${cat.slug}/`]] : []), ["Decide with someone", "/swipe-together/"]];
      const body = `${crumbs(trail)}
<section class="col-head gen-head">
  <h1>${esc(c.h1)}<span class="dot">.</span></h1>
  <p>${esc(c.intro)}</p>
  ${tgLine(c.slug, tgLabel(c.h1), c.items.map((x) => x.id), "Swipe these together")}
</section>
<section class="sw" id="sw" aria-labelledby="swT" hidden data-sb="${SUPABASE_URL}" data-key="${ANON}" data-more="${esc(c.app)}" data-noun="${esc(s.noun)}">
  <div class="sw-head"><h2 id="swT">Swipe the ${esc(s.noun)}<span class="dot">.</span></h2><button class="sw-pill" type="button" hidden></button></div>
  <p class="sw-sub" aria-live="polite"></p>
  <div class="sw-stage"></div>
  <div class="sw-acts"><button class="sw-act sw-act-undo" type="button" aria-label="Undo" title="Undo (⌫)" disabled></button><button class="sw-act sw-act-nope" type="button" aria-label="Nope" title="Nope (←)"></button><button class="sw-act sw-act-like" type="button" aria-label="Keep" title="Keep (→)"></button><a class="sw-act sw-act-open" href="#" aria-label="Open recipe" title="Open recipe" target="_blank" rel="noopener"></a></div>
  <div class="sw-done" hidden><h3 class="sw-done-t"></h3><p class="sw-done-p"></p><div class="sw-done-thumbs"></div>
    <a class="btn" href="${esc(c.app)}">Keep swiping ${esc(cat.noun)}</a><button class="sw-text sw-strong sw-see" type="button">See your keeps</button></div>
</section>
<script type="application/json" id="swDeck">${JSON.stringify(deck).replace(/</g, "\\u003c")}</script>
<script>(function(){var e=document.getElementById("swDeck");try{var d=JSON.parse(e.textContent);for(var i=d.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=d[i];d[i]=d[j];d[j]=t;}e.textContent=JSON.stringify(d).replace(/</g,"\\u003c");}catch(x){}})();</script>
<script src="${SWJS}" defer></script>
<section aria-labelledby="allT"><h2 id="allT">All ${c.items.length} ${esc(s.noun)}</h2><ul class="grid">${shown.map(card).join("")}</ul></section>
${colFacts(c)}
<section aria-labelledby="faqT"><h2 id="faqT">Questions</h2>
<dl class="faq">${s.faq.map(([q, a]) => `<dt>${esc(q)}</dt><dd>${esc(a)}</dd>`).join("")}</dl></section>
<section class="chips-sec" aria-labelledby="sibT"><h2 id="sibT">More for the season</h2><ul class="chips">${more.map(([n, h]) => `<li><a href="${h}">${esc(n)}</a></li>`).join("")}</ul></section>`;
      const dir = path.join(ROOT, "recipes", c.slug);
      fs.mkdirSync(dir, { recursive: true });
      const desc = c.intro.slice(0, 300);
      fs.writeFileSync(path.join(dir, "index.html"), page({
        title: `${c.title} (${c.items.length}) | forks.`, desc, canonical: `${ORIGIN}/recipes/${c.slug}/`, body,
        ld: [crumbLd(trail), { "@type": "CollectionPage", name: c.h1, url: `${ORIGIN}/recipes/${c.slug}/`, description: desc,
          mainEntity: { "@type": "ItemList", numberOfItems: shown.length, itemListElement: shown.map((r, i) => ({ "@type": "ListItem", position: i + 1, url: `${ORIGIN}/s/${r.id}/`, name: r.title })) } },
          { "@type": "FAQPage", mainEntity: s.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }],
      }));
      continue;
    }
    const body = `${crumbs(trail)}
<section class="col-head col-deck">
  <div class="cd-copy">
    <h1>${esc(c.h1)}<span class="dot">.</span></h1>
    <p>${esc(c.intro)}</p>
    ${c.tag && DIET.has(c.tag) ? `<p class="r-note">Diet labels come from each recipe's ingredient list. Check the original before cooking for allergies.</p>` : ""}
  </div>
  <a class="cd-fan" href="${c.app}" aria-label="Swipe these ${c.items.length} ${esc(c.h1.toLowerCase())} in forks">
    <img class="cd-l" src="${esc(c.items[1].image)}" alt="" referrerpolicy="no-referrer" width="300" height="380">
    <img class="cd-r" src="${esc(c.items[2].image)}" alt="" referrerpolicy="no-referrer" width="300" height="380">
    <span class="cd-top"><img src="${esc(c.items[0].image)}" alt="" referrerpolicy="no-referrer" width="320" height="400"><span class="cd-stamp">KEEP</span><span class="cd-t">${esc(c.items[0].title)}</span></span>
  </a>
  <div class="cd-go"><a class="btn" href="${c.app}">Swipe these ${c.items.length}</a>${tgLine(c.slug, tgLabel(c.h1), c.items.map((x) => x.id), "Swipe these together")}</div>
</section>
<ul class="grid">${shown.map(card).join("")}</ul>
${colIndexed(c) ? colFacts(c) : ""}
${siblings.length ? `<section class="chips-sec" aria-labelledby="sibT"><h2 id="sibT">Related collections</h2><ul class="chips">${siblings.map((o) => `<li><a href="/recipes/${o.slug}/">${esc(o.h1)}</a></li>`).join("")}</ul></section>` : ""}`;
    const dir = path.join(ROOT, "recipes", c.slug);
    fs.mkdirSync(dir, { recursive: true });
    const desc = c.intro.slice(0, 300);
    fs.writeFileSync(path.join(dir, "index.html"), page({
      title: `${c.title} (${c.items.length}) | forks.`, desc, canonical: `${ORIGIN}/recipes/${c.slug}/`, body, noindex: !colIndexed(c),
      ld: [crumbLd(trail), { "@type": "CollectionPage", name: c.h1, url: `${ORIGIN}/recipes/${c.slug}/`, description: desc,
        mainEntity: { "@type": "ItemList", numberOfItems: shown.length, itemListElement: shown.map((r, i) => ({ "@type": "ListItem", position: i + 1, url: `${ORIGIN}/s/${r.id}/`, name: r.title })) } }],
    }));
  }

  // ---------- hub ----------
  const group = (kinds, h) => {
    const g = cols.filter((c) => kinds.includes(c.kind));
    return g.length ? `<section aria-label="${esc(h)}"><h2>${esc(h)}</h2><ul class="chips">${g.map((c) => `<li><a href="/recipes/${c.slug}/">${esc(c.h1)} <small>${c.items.length}</small></a></li>`).join("")}</ul></section>` : "";
  };
  fs.writeFileSync(path.join(ROOT, "recipes", "index.html"), page({
    title: "Recipe collections | forks.", canonical: `${ORIGIN}/recipes/`,
    desc: `${recipes.length} recipes from ${list(sources)}, sorted into dinners, desserts, quick weeknight meals, vegetarian, vegan, gluten-free and more.`,
    body: `${crumbs([["Recipes", "/recipes/"]])}
<section class="col-head">
  <h1>Find your next meal<span class="dot">.</span></h1>
  <p>${recipes.length} recipes from ${esc(list(sources))}, sorted the way you actually decide what to cook. Or skip the browsing and swipe.</p>
  <a class="btn" href="/">Start swiping</a>
</section>
${group(["season"], "In season")}
${group(["course"], "By course")}
${group(["filter"], "By diet and time")}
${group(["combo"], "Weeknight ideas")}
${group(["combo2"], "Narrow it down")}
${group(["source", "source-course"], "By source")}
${group(["like"], "If you like a site")}`,
    ld: [crumbLd([["Recipes", "/recipes/"]])],
  }));

  // ---------- Swipe with someone explainer (for "how do we decide what to cook" searches and AI answers) ----------
  const faq = [
    ["How does Swipe with someone work?", "One person taps Swipe with someone on forkslist.com and sends the link. Everyone who opens it swipes the same 12 dinners on their own phone. forks then shows the dinners everyone kept."],
    ["Does everyone need an account?", "No. Whoever opens the link can swipe right away. Signing in only matters if you want your keeps saved across devices."],
    ["How many people can swipe in one round?", "Up to 8 people, which covers couples, roommates and most families."],
    ["Where do the recipes come from?", `From ${list(sources)}. Every match links to the original recipe on that site.`],
    ["What happens to the recipes we pick?", "The dinners you swipe right on also land in your own keeps, so you can find them later. A round that sits idle for 2 hours starts fresh next time."],
  ];
  // Real recipes for the drawings: a named dinner if it's still listed, else the newest dinners with photos.
  const dinners = recipes.filter((r) => r.category === "main" && r.image);
  const byTitle = (t) => dinners.find((r) => r.title === t);
  const tgHero = byTitle("Chili Meatballs and Spaghetti") || dinners[0];
  const tgSteps = [byTitle("Grilled Feta with Asparagus Chimichurri"), byTitle("Eggplant Roasted in Satay Sauce"), byTitle("Cornmeal Fried Pork Chops Goat Cheese Smashed Potatoes")]
    .filter(Boolean).concat(dinners.filter((r) => r !== tgHero)).slice(0, 3);
  fs.mkdirSync(path.join(ROOT, "swipe-together"), { recursive: true });
  fs.writeFileSync(path.join(ROOT, "swipe-together", "index.html"), page({
    title: "Decide what to cook together: swipe dinners as a couple or family | forks.", canonical: `${ORIGIN}/swipe-together/`,
    desc: "Can't agree on dinner? Each of you swipes the same 12 recipes on your own phone, and forks shows the ones you all said yes to. No account needed.",
    body: `${crumbs([["Decide dinner together", "/swipe-together/"]])}
<section class="tg-hero">
  <div class="tg-copy">
    <h1>Decide dinner together<span class="dot">.</span></h1>
    <p>Can't agree on what to cook? Start a round of Swipe with someone. You each swipe the same 12 dinners on your own phone, and forks shows you the ones you all said yes to.</p>
    <div class="tg-cta"><a class="btn" href="/?start=together">Start a round</a><span class="tg-fine">Free. No account needed. Up to 8 people.</span></div>
  </div>
  <div class="tg-scene" role="img" aria-label="Two phones swiping the same dinner. Both people keep it, and forks shows the match.">
    <div class="tg-ph tg-ph-a"><span class="tg-who" style="--h:12">A</span><div class="tg-scr"><img src="${esc(tgHero.image)}" alt="" referrerpolicy="no-referrer" width="400" height="560"><span class="tg-stamp">KEEP</span></div></div>
    <div class="tg-ph tg-ph-b"><span class="tg-who" style="--h:150">S</span><div class="tg-scr"><img src="${esc(tgHero.image)}" alt="" referrerpolicy="no-referrer" width="400" height="560"><span class="tg-stamp">KEEP</span></div></div>
    <div class="tg-match"><img src="${esc(tgHero.image)}" alt="" referrerpolicy="no-referrer" width="120" height="120"><div><p class="tg-match-k">You both kept it</p><p class="tg-match-t">${esc(tgHero.title)}</p></div></div>
  </div>
</section>
<section aria-labelledby="howT"><h2 id="howT">How it works</h2>
<ol class="tg-steps">
  <li><div class="tg-sc" aria-hidden="true"><span class="tg-bubble">Dinner? Swipe with me</span><span class="tg-link"><b>forks<i>.</i></b>Swipe with Alex</span></div>
    <div><b>Start a round</b><span>Tap Swipe with someone and send the link by text, or any way you like.</span></div></li>
  <li><div class="tg-sc tg-sc-two" aria-hidden="true"><span class="tg-mini tg-mini-a"><img src="${esc(tgSteps[0].image)}" alt="" referrerpolicy="no-referrer" loading="lazy"><i class="tg-who" style="--h:12">A</i></span><span class="tg-mini tg-mini-b"><img src="${esc(tgSteps[0].image)}" alt="" referrerpolicy="no-referrer" loading="lazy"><i class="tg-who" style="--h:150">S</i></span><span class="tg-count">7 of 12</span></div>
    <div><b>Everyone swipes</b><span>The same 12 dinners for everyone. Right to keep, left to pass. No account needed.</span></div></li>
  <li><div class="tg-sc tg-sc-list" aria-hidden="true">${tgSteps.map((r) => `<span class="tg-row"><img src="${esc(r.image)}" alt="" referrerpolicy="no-referrer" loading="lazy"><i class="tg-bar"></i><i class="tg-dot" style="--h:12"></i><i class="tg-dot" style="--h:150"></i></span>`).join("")}<span class="tg-count tg-ok">${tgSteps.length} matches</span></div>
    <div><b>See your matches</b><span>forks shows the dinners everyone kept. Pick one and cook it from the original recipe.</span></div></li>
</ol></section>
<section aria-labelledby="faqT"><h2 id="faqT">Questions</h2>
<dl class="faq">${faq.map(([q, a]) => `<dt>${esc(q)}</dt><dd>${esc(a)}</dd>`).join("")}</dl></section>
<section class="chips-sec" aria-labelledby="ideasT"><h2 id="ideasT">Short on ideas?</h2><ul class="chips">${["30-minute-dinners", "vegetarian-dinners", "kid-friendly-dinners", "high-protein-dinners", "dinners"].filter((k) => bySlug[k]).map((k) => `<li><a href="/recipes/${k}/">${esc(bySlug[k].h1)}</a></li>`).join("")}</ul></section>`,
    ld: [crumbLd([["Decide dinner together", "/swipe-together/"]]), { "@type": "FAQPage", mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }],
  }));

  // ---------- What to make for dinner: the deck is the answer (for "what should I make for dinner" and generator searches) ----------
  const pool = dinners.filter((r) => r.description).length >= 60 ? dinners.filter((r) => r.description) : dinners;
  const genDeck = pool.slice(0, 160).map((r) => ({ r, k: hash(r.id + today0) })).sort((a, b) => a.k - b.k).slice(0, 60).map(({ r }) => r);
  const genJSON = genDeck.map((x) => ({ id: x.id, url: x.url, title: x.title, description: x.description, image: x.image, source: x.source, category: x.category, tags: x.tags, ti: tagIcons(x.tags) }));
  const genFaq = [
    ["How does this pick dinners?", `It shuffles ${genDeck.length} recent dinners from ${list(sources)} every time you open the page. Swipe right on anything that sounds good, left to see the next one.`],
    ["Can I narrow it down?", "Yes. Open a collection below, like 30-minute or vegetarian dinners, or tap Keep swiping to filter by course, diet and time in forks."],
    ["My partner and I can never agree. Can we pick together?", "Start a round of Swipe with someone. You each swipe the same 12 dinners on your own phone, and forks shows the ones you both kept."],
    ["Is it free?", "Yes. No app to install and no account needed. Sign in only if you want your keeps on more than one device."],
  ];
  const ideas = ["30-minute-dinners", "vegetarian-dinners", "kid-friendly-dinners", "high-protein-dinners", "kid-friendly-30-minute-dinners", "30-minute-vegetarian-dinners", "gluten-free-dinners", "dinners"].filter((k) => bySlug[k]);
  fs.mkdirSync(path.join(ROOT, "what-to-make-for-dinner"), { recursive: true });
  fs.writeFileSync(path.join(ROOT, "what-to-make-for-dinner", "index.html"), page({
    title: "What should I make for dinner? Swipe until one sounds good | forks.", canonical: `${ORIGIN}/what-to-make-for-dinner/`,
    desc: `Can't decide what to cook tonight? Swipe through ${genDeck.length} shuffled dinners from ${list(sources)}. Keep the ones that sound good. Free, no app needed.`,
    body: `${crumbs([["What to make for dinner", "/what-to-make-for-dinner/"]])}
<section class="col-head gen-head">
  <h1>What should I make for dinner?</h1>
  <p>Swipe until something sounds good. Right to keep it, left for the next idea. ${genDeck.length} dinners from ${esc(list(sources))}, shuffled every time.</p>
</section>
<section class="sw" id="sw" aria-labelledby="swT" hidden data-sb="${SUPABASE_URL}" data-key="${ANON}" data-more="/?cat=main&amp;want=" data-noun="dinners">
  <div class="sw-head"><h2 id="swT">Tonight's options<span class="dot">.</span></h2><button class="sw-pill" type="button" hidden></button></div>
  <p class="sw-sub" aria-live="polite"></p>
  <div class="sw-stage"></div>
  <div class="sw-acts"><button class="sw-act sw-act-undo" type="button" aria-label="Undo" title="Undo (⌫)" disabled></button><button class="sw-act sw-act-nope" type="button" aria-label="Nope" title="Nope (←)"></button><button class="sw-act sw-act-like" type="button" aria-label="Keep" title="Keep (→)"></button><a class="sw-act sw-act-open" href="#" aria-label="Open recipe" title="Open recipe" target="_blank" rel="noopener"></a></div>
  <div class="sw-done" hidden><h3 class="sw-done-t"></h3><p class="sw-done-p"></p><div class="sw-done-thumbs"></div>
    <a class="btn" href="/?cat=main&amp;want=">Keep swiping dinners</a><button class="sw-text sw-strong sw-see" type="button">See your keeps</button></div>
</section>
<script type="application/json" id="swDeck">${JSON.stringify(genJSON).replace(/</g, "\\u003c")}</script>
<script>(function(){var e=document.getElementById("swDeck");try{var d=JSON.parse(e.textContent);for(var i=d.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=d[i];d[i]=d[j];d[j]=t;}e.textContent=JSON.stringify(d).replace(/</g,"\\u003c");}catch(x){}})();</script>
<script src="${SWJS}" defer></script>
<section class="chips-sec" aria-labelledby="narrowT"><h2 id="narrowT">Narrow it down</h2><ul class="chips">${ideas.map((k) => `<li><a href="/recipes/${k}/">${esc(bySlug[k].h1)}</a></li>`).join("")}<li><a href="/swipe-together/">Decide with someone</a></li></ul></section>
<section aria-labelledby="startT"><h2 id="startT">A few to start with</h2><ul class="grid">${genDeck.slice(0, 12).map(card).join("")}</ul></section>
<section aria-labelledby="faqT"><h2 id="faqT">Questions</h2>
<dl class="faq">${genFaq.map(([q, a]) => `<dt>${esc(q)}</dt><dd>${esc(a)}</dd>`).join("")}</dl></section>`,
    ld: [crumbLd([["What to make for dinner", "/what-to-make-for-dinner/"]]), { "@type": "FAQPage", mainEntity: genFaq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }],
  }));

  // ---------- Recipe swipe apps compared (comparison pages are what AI answers cite most for "is there an app that...") ----------
  // Facts about other apps come from their own sites and App Store listings, checked November 2026. Re-check before editing.
  const CMP_CHECKED = "November 2026";
  const apps = [
    ["forks.", "Web: any phone or computer, nothing to install", "Yes, up to 8 people swipe the same 12 dinners", "Free", `Links to ${list(sources)}`],
    ["Dinners", "iPhone app", "Yes, a household swipes and matches", "Free to start, one-time purchase for filters", "Its own catalog"],
    ["WhatDinner", "iPhone app", "Yes, couples get a daily set to swipe", "Subscription", "Its own catalog"],
    ["Cloche", "Not launched yet (waitlist)", "Planned, for couples and families", "Subscription planned", "Not yet known"],
    ["Plaite, Mori, Meal Swipe and similar", "iPhone apps", "Mostly no, built for one person", "Varies, often subscription", "Varies"],
  ];
  const cmpFaq = [
    ["Is there an app like Tinder for recipes?", `Yes, several. forks is one that runs in a web browser, so it works on any phone or computer with nothing to install. You swipe right on recipes from ${list(sources)} to keep them and left to pass.`],
    ["Which recipe swipe app works for couples?", "forks, Dinners and WhatDinner all let two people swipe and see matches. forks is free, needs no account for the people you invite, and works for up to 8 people in a round."],
    ["Is there a free recipe swipe app without a subscription?", "forks is free with no subscription and no ads. Several iPhone swipe apps charge a subscription or a one-time fee for filters."],
    ["How is a swipe app different from Mealime or Paprika?", "Meal planners and recipe boxes like Mealime, Paprika and AnyList are for organizing recipes you already chose. A swipe app helps you choose: it shows one idea at a time so you can decide fast, alone or together."],
  ];
  fs.mkdirSync(path.join(ROOT, "compare"), { recursive: true });
  fs.writeFileSync(path.join(ROOT, "compare", "index.html"), page({
    title: "Tinder for recipes: swipe apps for deciding dinner, compared | forks.", canonical: `${ORIGIN}/compare/`,
    desc: "Recipe swipe apps compared: forks, Dinners, WhatDinner, Cloche and others. Which work on the web, which let couples match on dinner, and what they cost.",
    body: `${crumbs([["Recipe swipe apps compared", "/compare/"]])}
<section class="col-head">
  <h1>Recipe swipe apps, compared<span class="dot">.</span></h1>
  <p>Apps that work like Tinder for recipes show one dish at a time: swipe right to keep it, left to pass. Here's how the ones people ask about differ. We make forks, so weigh that, and check each app's own site for the latest.</p>
</section>
<section aria-labelledby="cmpT"><h2 id="cmpT">At a glance</h2>
<div class="cmp-wrap" role="region" aria-labelledby="cmpT" tabindex="0"><table class="cmp">
  <thead><tr><th scope="col">App</th><th scope="col">Where it runs</th><th scope="col">Decide together</th><th scope="col">Cost</th><th scope="col">Recipes</th></tr></thead>
  <tbody>${apps.map(([n, ...cells], i) => `<tr${i === 0 ? ' class="cmp-us"' : ""}><th scope="row">${esc(n)}</th>${cells.map((x, j) => `<td data-label="${["Where it runs", "Decide together", "Cost", "Recipes"][j]}">${esc(x)}</td>`).join("")}</tr>`).join("")}</tbody>
</table></div>
<p class="cmp-note">Checked ${CMP_CHECKED} from each app's own site and App Store listing.</p></section>
<section aria-labelledby="pickT"><h2 id="pickT">Which one fits</h2>
<dl class="faq">
  <dt>You want to start right now, on any device</dt><dd>forks runs in the browser, so there's nothing to download. <a href="/">Start swiping</a>.</dd>
  <dt>You and a partner can't agree on dinner</dt><dd>forks, Dinners and WhatDinner all match two people. forks lets the other person join from a link with no account. <a href="/swipe-together/">See how it works</a>.</dd>
  <dt>You already know what you want to cook</dt><dd>A meal planner or recipe box like Mealime, Paprika or AnyList is the better tool for organizing and shopping.</dd>
</dl></section>
<section aria-labelledby="faqT"><h2 id="faqT">Questions</h2>
<dl class="faq">${cmpFaq.map(([q, a]) => `<dt>${esc(q)}</dt><dd>${esc(a)}</dd>`).join("")}</dl></section>`,
    ld: [crumbLd([["Recipe swipe apps compared", "/compare/"]]), { "@type": "FAQPage", mainEntity: cmpFaq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }],
  }));

  // ---------- sitemap ----------
  const day = (d) => (d ? new Date(d).toISOString().slice(0, 10) : null);
  const today = new Date().toISOString().slice(0, 10);
  const urls = [
    [`${ORIGIN}/`, today, "daily", "1.0"],
    [`${ORIGIN}/swipe-together/`, null, "monthly", "0.8"],
    [`${ORIGIN}/what-to-make-for-dinner/`, today, "daily", "0.8"],
    [`${ORIGIN}/compare/`, null, "monthly", "0.7"],
    [`${ORIGIN}/recipes/`, today, "weekly", "0.8"],
    ...cols.filter(colIndexed).map((c) => [`${ORIGIN}/recipes/${c.slug}/`, today, "weekly", "0.7"]),
    ...recipes.filter(sIndexed).map((r) => [`${ORIGIN}/s/${r.id}/`, day(r.published_at || r.created_at), "monthly", "0.6"]),
    [`${ORIGIN}/sources.html`, null, "monthly", "0.4"],
  ];
  fs.writeFileSync(path.join(ROOT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(([u, m, f, p]) => `  <url><loc>${u}</loc>${m ? `<lastmod>${m}</lastmod>` : ""}<changefreq>${f}</changefreq><priority>${p}</priority></url>`).join("\n")}
</urlset>
`);
  console.log(`${ids.length} recipe pages (${recipes.filter(sIndexed).length} indexable), ${cols.length} collections (${cols.filter(colIndexed).length} indexable), ${urls.length} sitemap urls`);
})();
