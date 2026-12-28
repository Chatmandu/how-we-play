# Coaching search-intent, page-title and AI-discovery audit

**Date:** 28 December 2026  
**Property:** https://howweplayfootball.com/  
**Scope:** coaching discovery homepage, existing formation/search titles, source-led tactical articles.  
**Implementation:** GitHub branch `growth/coaching-hub-search-intent-20261228`. This report distinguishes changes made on the branch from changes deliberately held for evidence.

## What we can and cannot prove

**Data used:**

1. **Google Search Console**, 1–25 December 2026, connected domain property `sc-domain:howweplayfootball.com`, via Windsor.ai: page clicks, impressions and average position, plus page/query pairs. Windsor's trial only exposes approximately 30 days of history, so there is no reliable longer pre/post title experiment here.
2. **Existing keyword research:** the supplied `autocomplete.csv`, 1,031 rows of Google UK/US and YouTube UK/US suggestions across 39 seed themes. Autocomplete is directional *language evidence*, **not monthly search volume** or a comparable score across seeds.
3. **Current GitHub source**, `src/lib/search-copy.mjs`, coaching article metadata, format-hub title props and `src/pages/coaching/index.astro`. Main has five source-led coaching articles.
4. Google Search Central's guidance: [title links](https://developers.google.com/search/docs/appearance/title-link), [helpful SEO](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) and [optimising for generative AI features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide).

**What we cannot conclude:** Our connector does not measure how often ChatGPT, Gemini or Google's AI features cite HWP pages. Google Search Console clicks/positions are **not AI citation counts**, and a few search impressions cannot prove that a title is ineffective. We have no reliable Google keyword-volume subscription in this analysis. The three video-led article pages were added on 28 December and have not had a fair indexing/traffic period.

Google advises unique descriptive titles, accurate visible headings, original useful content, clear site structure and accessible pages; it does **not** identify magic 'AI keywords', an LLMS.txt requirement or duplicate AI-optimised pages as a route to citations.

## Search demand: what the evidence actually supports

The UK/US autocomplete research contains relevant formulations:

- **Formation comparisons:** `best formation for 7v7 football`, `best formation for 7v7 soccer`, `best formation for 9v9 football`, `best 9v9 formations`, `9v9 formations with numbers`, `9v9 soccer formations pdf`.
- **Transition and rules:** `7v7 to 9v9 transition`, `is u12 9v9`, `7v7 goal kick rules`, `how to explain offside to a child`.
- **Coach problems:** `how to teach kids positions in football`, `how to teach defending in football`, `how to coach 9v9 soccer`, `how to coach pressing in football`.
- **Holding midfield:** `what is a holding midfielder`, `what does a holding midfielder do`. The double-pivot article explains related responsibilities, but it is **not a direct answer** to every holding-midfielder query. Don't change its title to a misleading synonym.

Autocomplete also contains false friends: `7v7` often means **American flag football**; `football coach` may mean **American college football**; `stop conceding goals` searches frequently refer to Football Manager/video games. Avoid projecting those suggestions as a huge addressable coaching audience.

The Search Console query report also contains irrelevant or ambiguous number strings, maths expressions and very broad terms such as `football how`, `how football` and `7v7 link`. This means page-level impressions can exceed the number of genuinely relevant coaching searches.

## Live page title pass

Search Console period: **1–25 December 2026**. Average position is a context-dependent average, **not a fixed placement** for every search.

| Page | Existing title/intent | Impressions | Clicks | Average position | Decision |
|---|---|---:|---:|---:|---|
| `/coaching/` | Practical Football Coaching Guides | 36 | 1 | 31.75 | **CHANGE:** Front-load `Football Coaching Guides`, make the index visibly answer question-led grassroots searches. |
| `/formations/7v7/` | 7v7 Football Formations: Compare 3 Shapes | 164 | 3 | 15.25 | **KEEP:** format + comparison matches autocomplete. Position still weak; title isn't the only issue. |
| `/formations/9v9/` | 9v9 Football Formations: Compare 4 Shapes | 144 | 1 | 19.51 | **KEEP:** direct comparison intent, no unsupported 'best formation' ranking. |
| `/formations/7v7/2-3-1/` | 2-3-1 Formation for 7v7: Positions & Coaching Guide | 102 | 0 | 6.84 | **HOLD/TEST LATER:** only four `2-3-1 soccer formation` page/query impressions; mixed irrelevant searches. Preserve existing mobile page pilot. |
| `/formations/9v9/3-1-3-1/` | 3-1-3-1 Formation for 9v9: Positions & Coaching Guide | 182 | 3 | 7.68 | **KEEP:** descriptive and format-specific. Improve distribution and test an actual title variant after more qualified traffic. |
| `/coaching/moving-from-7v7-to-9v9-england/` | 7v7 to 9v9: England's 2026/27 Rules | 47 | 0 | 5.66 | **KEEP:** matches documented transition searches and the current England rules. Current indexed copy may lag the 13 December presentation change. |
| `/coaching/attacking-corners/` | How to Set Up for Attacking Corners in 9v9 & 7v7 | 25 | 0 | 9.24 | **KEEP:** small sample; content offers one setup and two options, not a ranking of 'best 9v9 set-piece routines'. |
| `/videos/` | Football Formation Videos: 7v7 & 9v9 Explained | 71 | 1 | 10.17 | **KEEP:** already specific about format and medium; distribute the collection through YouTube first. |
| `/coaching/psg-tactics-for-grassroots-coaches/` | PSG Tactics Explained: 5 Ideas for Grassroots Coaches | Not yet measurable | Not yet measurable | N/A | **KEEP:** specific tactical example and clear disclaimer; do not imply PSG affiliation. |
| `/coaching/half-spaces-explained/` | What Are Half-Spaces in Football? 9v9 Explained | Not yet measurable | Not yet measurable | N/A | **KEEP:** direct answerable question, five-channel diagram, age-group example. |
| `/coaching/double-pivot-explained/` | What Is a Double Pivot in Football? 11v11 Guide | Not yet measurable | Not yet measurable | N/A | **KEEP:** answer-first 11v11 topic, transferable 9v9 example. |

### Coaching hub implemented on this branch

- **New title:** `Football Coaching Guides: 7v7, 9v9 & Tactics | How We Play Football`.
- **New H1:** `Football coaching guides`.
- **New description:** `Free grassroots football coaching guides for 7v7, 9v9 and 11v11. Explore formations, half-spaces, corners and player roles with videos and diagrams.`
- **Compact hero** leads with an immediately useful explanation and direct links to five coaching questions, each matching one real article.
- **All five existing guides** have prominent editorial cards with the title, topic, format, summary, read time, a distinct already-generated HWP branded preview and a descriptive link. No invented new resources.
- **Only categories with published guides** are used in the jump navigation. The previous unfilled 'winning the ball back' topic is no longer promoted as if it had a guide.
- **Formation comparisons** are one click away, using comparison language supported by the content. We explicitly avoid claiming a single 'best' formation.
- **The oversize first-page corner diagram is removed from the hub**; the original diagram remains in its full attacking-corners article.
- **Click tracking:** consent-aware `coaching_guide_select` on direct question links and guide cards, carrying `guide_slug` and `placement` parameters. To see parameter-level breakdowns in standard GA4 reports, register appropriate event-scoped custom definitions; the event count itself is measurable.
- **Social OG preview** now describes the full coaching library, not just attacking corners. The design system continues to generate its first-party social image. No new external tracking or YouTube embed.

## AI answer suitability and citations

- **Helpful signals:** Direct early answers, distinctive original pitch illustrations and video explanations, real authorship, source notes, specific football context, canonical and indexable pages, and Article/VideoObject data matching visible material.
- **Not a citation guarantee:** Those are inputs to discoverability and trust. External AI services choose their own sources, may summarise a guide without attribution, and may not cite the site even when the information is useful.
- **No 'AI-ready' gimmicks:** Don't create near-duplicate answer pages for every autocomplete variation, generate fake FAQs, invent schema claims or add unverified testimonials.
- **Measurement:** Use tracked referrals from known AI assistants as a separate acquisition indicator. When access to direct AI-citation monitoring exists, establish an audited prompt list and document timestamps and links; don't mistake manual single-prompt checks for comprehensive citation statistics.

## How to judge this change

1. **Check deployment** of `/coaching/` and all five cards, first on desktop and mobile.
2. **Search Console:** follow impressions, clicks, CTR and **non-branded** queries for `/coaching/`, over at least 4 weeks after indexing the new page. The pre-change baseline is **36 impressions, one click** (25 days), too small for firm conclusions.
3. **GA4:** count visits from Google, YouTube and AI referrals; track `coaching_guide_select` and later `guide_email_sent`. If breaking down event params, configure custom definitions first.
4. **Keep other page titles stable** during the first observation window; only revise after inspecting query-specific CTR with meaningful impressions.
5. **Use verified search language** in visible links and summaries, but preserve the credibility and readability of original coaching copy.

**Publishing caveat:** A passing GitHub public build and merge establishes source changes. It does not independently confirm Cloudflare has deployed them. Don't claim live deployment until checked.
