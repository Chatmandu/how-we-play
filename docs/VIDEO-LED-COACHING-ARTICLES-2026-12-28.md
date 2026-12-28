# Video-led coaching article rollout: PSG, half-spaces and the double pivot

**Publication date:** 28 December 2026  
**Status:** three full Astro website articles, planned for publication subject to GitHub review/build checks.  
**Source of truth:** the exact video titles, descriptions, upload dates, running times and chapter headings retrieved from the connected **How We Play Football** YouTube channel through Windsor.ai on 28 December 2026. Video descriptions are a source, not a claim that a filmed transcript has been checked frame by frame.

## Three source-led pages

| Source video | Video uploaded | Website article | Search topic |
|---|---|---|---|
| [PSG Tactics Explained: 5 Ideas Grassroots Coaches Can Use](https://youtu.be/d_gvOSBReP0) | 27 Dec 2026, 11:35 | [PSG tactics explained](https://howweplayfootball.com/coaching/psg-tactics-for-grassroots-coaches/) | PSG tactics / Luis Enrique coaching ideas / tactics for 9v9 |
| [Half-Spaces Explained in Youth Football](https://youtu.be/Fa4sUB0DJ9k) | 12 Dec 2026, 7:45 | [What are half-spaces?](https://howweplayfootball.com/coaching/half-spaces-explained/) | half-spaces in football / 9v9 passing angles |
| [Double Pivot Explained](https://youtu.be/3CeBWo_ou3w) | 20 Dec 2026, 8:33 | [What is a double pivot?](https://howweplayfootball.com/coaching/double-pivot-explained/) | double pivot football / 11v11 / 4-2-3-1 |

These are explanatory articles *built from the videos*, not verbatim transcripts. PSG keeps the five specific principles from the video, three stated training ideas and the exact YouTube chapter timecodes; the half-spaces article keeps the five-channel picture and its number 7/number 10 example; the double-pivot article keeps the number 6/number 8 examples and three named coaching cues.

**Not represented as externally validated:** approval from coach David Wilson, exact match-play examples from Paris Saint-Germain, original tactical movement charts or independently reviewed full audio transcripts. Adaptable coaching interpretation is labelled accordingly. Original article authorship is the site owner, not PSG, UEFA or The FA.

## SEO and technical implementation

- Search-intent H1, distinct HTML `<title>`, standfirst and approximately 140–155 character meta descriptions.
- Early, direct answers in article body; descriptive H2 sections; accessible topic navigation; practical coaching examples and cross-linked formations.
- Privacy-first brand player that only loads `youtube-nocookie.com` on user click. GA4 `video_play_click` is consent-aware and means activation, **not proof of playback**.
- Separate Article, WebPage and VideoObject structured data with video metadata verified from the HWP YouTube account. Source video URL, date, duration and accessible branded OG images.
- Video sitemap entry for all three article pages; ordinary sitemap and page-specific social previews inherited from the existing coachingArticles and OG pipeline.
- Visible related coaching guides; three linkable new cards on the Coaching Guides hub; every guide within a topic is browseable rather than only the first one.
- No invented formation starting diagrams. The half-space visual identifies only the five pitch channels, with descriptive SVG title/desc. Neutral tactical pitch illustration for new OG previews.

## Suggested YouTube video description additions (after confirming website deployment)

These updates are **not automatically published on YouTube**. Check each URL is publicly reachable first, then place the relevant article link near the top of the existing video description without removing its original chapters or source notes.

**PSG video** `d_gvOSBReP0`

> Read the free grassroots coaching article, with five PSG-inspired ideas and training examples:
> https://howweplayfootball.com/coaching/psg-tactics-for-grassroots-coaches/?utm_source=youtube&utm_medium=video&utm_campaign=tactics_articles&utm_content=psg_description

**Half-spaces video** `Fa4sUB0DJ9k`

> Half-spaces explained in writing, with a five-channel pitch guide and a 9v9 example:
> https://howweplayfootball.com/coaching/half-spaces-explained/?utm_source=youtube&utm_medium=video&utm_campaign=tactics_articles&utm_content=half_spaces_description

**Double pivot video** `3CeBWo_ou3w`

> A free guide to the double pivot, including three coaching cues and the move from 9v9 to 11v11:
> https://howweplayfootball.com/coaching/double-pivot-explained/?utm_source=youtube&utm_medium=video&utm_campaign=tactics_articles&utm_content=double_pivot_description

## Measurement

Measure Search Console clicks/impressions and queries at **page level**; compare after indexing, rather than assuming Google will show the articles immediately. GA4: sessions and engagement on each article, `video_play_click` and consented `guide_email_sent`, with `utm_campaign=tactics_articles` after YouTube links go live. Titles and thumbnail treatments may be tested after enough data accumulate; not all three pages need an early change.

**Publishing gate:** Existing approved coaching guidance and formations remain intact. No new reviewer claim is introduced. Do not declare live Cloudflare publication on the strength of a GitHub merge alone.
