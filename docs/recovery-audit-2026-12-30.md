# Recovery audit — 30 December 2026

SleepBetterHub (`https://sleepmask.tech`) lost almost all Google Search impressions from 14 December 2026. This note records what Search Console and the live site showed on 30 December 2026, which quality problems remain after the 28 December prune, and what this recovery pass changes.

## What Search Console showed

Property: `https://sleepmask.tech/` (site owner). Data state `all`, including incomplete recent days.

| Date | Impressions | Clicks |
| --- | --- | --- |
| 1–13 December 2026 | about 95–217 a day (around 130–210 on most days) | 0, except 1 click on 7 December |
| 14 December 2026 | 13 | 0 |
| 15–29 December 2026 | 0–2 a day | 0 |

There is no manual action and no security issue on the property, and crawling is allowed. URL Inspection on 30 December 2026 still reported the homepage and `/blog/best-sleep-mask-uk` as “Submitted and indexed”, with robots.txt allowed. The homepage was last crawled on 19 December 2026. The UK sleep-mask guide was last crawled on 24 November 2026, so Google has not yet recrawled the later rewrites of that page.

The sitemap submitted in Search Console was last downloaded on 28 December 2026 and listed 99 URLs. The live sitemap on 30 December listed **112** URLs, because later overnight passes added more sleep-mask pages after the prune to 83.

Pages that had impressions in the 20 November–13 December window, before the drop, included:

- `/blog/best-sleep-mask-uk` — 366 impressions, average position about 21
- `/blog/sleep-headphones-uk` — 204
- `/blog/sunrise-alarm-clocks-uk` — 169
- `/blog/white-noise-machines-uk` — 149
- `/blog/best-sleep-mask-for-side-sleepers` — 140
- `/blog/best-earplugs-uk` — 121
- `/blog/best-earplugs-for-side-sleepers` — 93
- `/blog/how-much-sleep-do-i-need` — 74
- `/blog/what-tog-duvet` — 65

After 14 December those same URLs showed 0–3 impressions. The drop is site-wide, not one URL.

## What core and helpful-content systems tend to punish

Google’s public guidance on core updates and helpful content is about whether a site as a whole is useful, original, and written for people. The checks below are the ones that still applied on 30 December 2026.

### 1. Too many similar sleep-mask URLs (scaled / near-duplicate)

The 28 December consolidation cut the sitemap from 115 URLs to 83. Overnight passes on 28 and 29 December then added a cluster of short caution and fit pages. By 30 December the live sitemap was back to 112 URLs. Many of those new pages answer a one-line variant of the same mask question: strap pressure, slipping off, light at the nose, back sleepers, stomach sleepers, glasses, a partner’s light, shared rooms, a sunrise alarm, washing silk versus foam, replacing a mask, contact lenses, hearing aids, a blocked nose, conjunctivitis, a stye, and cataract surgery.

Each page is honest (“not a wear test”, NHS links, no star ratings). The problem is the pattern: a large set of similar URLs, published in a few days, with overlapping intros, the same bedroom photograph, and the same affiliate disclosure. That is the scaled-content pattern helpful-content systems are built to discount.

The footer listed dozens of those mask URLs on every page. The sleep-mask selector and the “find a guide” chooser pointed at the same thin cluster.

### 2. Templated product notes and “best X” pages

Product URLs still live under `/reviews/`, even though the pages themselves say they are listing notes, not scored reviews. The template is the same on every product: who it is for, pros and cons restated from the listing, a shop button. That is acceptable if the note is specific. It is weaker when several notes in one category repeat the same structure and the same “not a wear test” sentence without a buying table or a clear skip-this-if.

There are still several “best” or chooser pages in one topic (UK sleep mask, side-sleeper mask, travel mask, weighted mask, lash-extension mask). Those can stay if each one answers a different question. The extra fit pages around them should not.

### 3. Author and E-E-A-T

Every guide byline was “SleepBetterHub Editorial Team”. The About page said there is no doctor on staff, which is honest, but it did not name the publisher. The legal pages already name Stewart Rawson as the data controller. A named publisher, with no invented medical credentials, is clearer than an unnamed team.

About, how-we-research, and the editorial policy were last dated 30 November 2026. They already say products are not tested. They needed a 30 December update, a named author, and a shorter path from each article to those pages.

### 4. Affiliate-style leftovers

The Amazon UK Associates account was closed on 30 November 2026. Live Amazon URLs on 30 December had no `tag=` parameter. Remaining problems:

- Shop buttons still used `rel="sponsored"`, which tells Google the link is paid.
- The homepage FAQ still said shop links may earn a commission.
- README copy still describes an affiliate programme. That file is not a public ranking page, but it is out of date.
- Product routes are still named `/reviews/` and `/go/`. Changing those URLs would create another wave of redirects. This pass leaves the paths and labels the pages as listing notes.

### 5. Titles, schema, and internal links

Titles are generally short. Some still lead with “Best …” even when the page says there is no winner. Meta descriptions are clipped at 160 characters.

Article, FAQ, and BreadcrumbList JSON-LD are present. Search Console’s URL Inspection still reported a breadcrumb rich result with an “Unnamed item”. The breadcrumb `item` field was a `WebPage` object rather than the URL string Google’s breadcrumb documentation uses. Author markup used an Organization named “SleepBetterHub Editorial Team”.

Internal links pointed at the thin cluster, so a reader (and a crawler) met many near-duplicate URLs from the hub, the footer, and the selector.

### 6. Speed and Core Web Vitals

The homepage hero already lazy-loads a background video after `window` load, with a poster as the LCP image, and skips the video for reduced motion or Data Saver. The desktop WebM is about 1.4 MB and the mobile WebM about 650 KB. That is acceptable if it stays off the critical path. The AI chat widget already loads only after a click.

No lab Core Web Vitals run was required to see the content problem. This pass keeps the lazy video, avoids adding new client JavaScript, and does not add a second hero asset.

### 7. Broken links, orphans, robots, sitemap

- Merged URLs from 28 December already 301 to the kept page.
- `/find`, `/quiz`, and `/search` are `noindex, follow` and stay out of the sitemap.
- `/categories/gadgets`, `/categories/supplements`, and `/blog/sleep-guides-for-us-readers` stay noindex.
- `robots.txt` allows `/` and points at `https://sleepmask.tech/sitemap.xml`. `/api/`, `/admin/`, and `/go/` stay disallowed.
- Canonicals are hard-coded to `https://sleepmask.tech`.
- The live sitemap on 30 December was larger than the sitemap Google last downloaded.

Orphan risk was low for the new mask pages because the footer linked them. After those URLs are merged, the footer and hubs must point at the kept pages so nothing important is left unlinked.

### 8. Honesty constraint

This site has not worn, washed, or lab-tested the products it lists. Recovery copy keeps “Not a wear test” and research-based wording. It does not add hands-on claims, star ratings, or Review schema.

## What this pass changes

1. 301-merge the overlapping 28–29 December mask pages, plus the January routine page that repeats the bedtime routine, into the stronger URL that already covers the question.
2. Fold the unique caution (NHS point, what a mask cannot do, when to get help) into the kept page, so the information is not lost.
3. Point the hub, selector, footer, blog index, and llms.txt at the kept URLs.
4. Name Stewart Rawson as publisher on About, how-we-research, the editorial policy, article bylines, and Article schema. No medical title is added.
5. Stop marking unpaid shop links as `sponsored`.
6. Use a URL `item` in BreadcrumbList JSON-LD.
7. Rewrite the opening of the pages that had the most pre-drop impressions so the first screen answers the question.
8. Keep the domain, robots allow rules, and an accurate sitemap.

## URLs to resubmit after deploy

Submit `https://sleepmask.tech/sitemap.xml` in Search Console, then request indexing for:

- `https://sleepmask.tech/`
- `https://sleepmask.tech/about`
- `https://sleepmask.tech/how-we-research`
- `https://sleepmask.tech/blog/best-sleep-mask-uk`
- `https://sleepmask.tech/blog/best-sleep-mask-for-side-sleepers`
- `https://sleepmask.tech/blog/best-earplugs-uk`
- `https://sleepmask.tech/blog/sunrise-alarm-clocks-uk`
- `https://sleepmask.tech/blog/sleep-headphones-uk`
- `https://sleepmask.tech/blog/white-noise-machines-uk`
- `https://sleepmask.tech/blog/how-to-wash-a-sleep-mask`
- `https://sleepmask.tech/blog/sleep-masks-and-dry-eyes`
- `https://sleepmask.tech/sitemap.xml`

Merged URLs should be left to the 301. Do not ask Google to index a URL that now redirects.

## Left for a later pass

- Product listing notes under `/reviews/` can be deepened further; this pass does not rewrite every product page.
- Dated Amazon prices from 30 November and 19 December 2026 are still dated snapshots. They were not re-opened on 30 December.
- PR #61 and PR #66 were left untouched, as instructed.
- Ranking recovery after a core update is not instant. Recrawl and the next core update still decide whether impressions return.
