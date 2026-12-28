# Complete full-length video library: 28 December 2026

## Scope and verification

Connected YouTube account `194790` returned 48 published videos on 28 December 2026, with video IDs, original publication timestamps, durations and descriptions. The website's `/videos/` page previously showed **seven** full formation videos only. It now lists **18 longer published films**, comprising:

- **Seven** formation explainers with existing dedicated watch pages and reviewed formation guides (three 7v7, four 9v9).
- **Three** source-led tactical explainers with full coaching articles (PSG, half-spaces, double pivot).
- **Eight** additional published longer films (Gegenpressing, four 9v9 formations compared, Corner Playbook, playing out from the back, offside, 5v5 1-2-1, pressing as a team, and the 7v7-to-9v9 transition).

The 7v7-to-9v9 transition film is 1:51 but is a **full landscape explainer**, so it belongs with the longer videos. Short-form vertical routines, most under 90 seconds, remain on YouTube and out of this main library. This is **not** an automated sync of every future YouTube upload: new longer films should be added to the verified editorial inventory after review.

### Four categories

| Category | Count | Contents |
|---|---:|---|
| Coaching tactics and ideas | 6 | Gegenpressing, PSG, double pivot, half-spaces, playing out, pressing together |
| Formation explainers | 9 | Seven existing 7v7/9v9 formation guides, plus 5v5 1-2-1 and 9v9 shape comparison |
| Set-piece playbooks | 1 | Nine ideas in the Corner Playbook |
| Rules and moving up | 2 | Offside and moving from 7v7 to 9v9 |
| **Total** | **18** | No duplicate source YouTube IDs |

### Viewer experience

- The library title, H1, short description, page header, OG preview and CollectionPage ItemList now accurately represent all long-form coaching films, not just 7v7 and 9v9 formations.
- A category navigation at the top jumps to each of the four groups.
- Every film has a concise title, duration, football format, summary and a relevant site resource link.
- Existing formation films remain linked to their dedicated `/videos/<format>-<formation>/` watch pages; PSG, half-spaces and double pivot link to their full coaching articles.
- Eight previously missing longer films play **inside the library** through a branded, first-party poster with a click-to-play privacy-enhanced YouTube embed. No YouTube iframe or image is requested before a visitor clicks Play.
- Consent-aware GA4 `video_play_click` tracks deliberate player activation, **not confirmed playback**.
- The complete video library now carries a substantive sitemap last-modified date of **28 December 2026**. The existing individually indexed formation watch pages and video sitemap remain focused on films with dedicated watch/coaching pages.

### Important boundaries

- Filmed coaching content, YouTube titles, thumbnails, uploads and descriptions were **not** edited in this website-only change.
- YouTube's current upload date and duration were verified for two previously undated formation films: 7v7 3-2-1 (16 November, 4:23) and 9v9 2-2-3-1 (12 November, 3:21). The full 3-1-3-1 duration is 4:52.
- The new Gegenpressing film's title contains a contemporary reference to Klopp and Germany, but the **website display title and short coaching summary avoid asserting his current official job title**.
- The eight standalone in-page films are **not** presented as eight independent watch pages in Google's video sitemap. If SEO evidence later supports building individual written guides, those can gain their own suitable watch/article pages.
- The website is not automatically updated by new YouTube uploads. A periodic comparison against the channel inventory is recommended.
- A successful GitHub public build and merge do not independently prove that Cloudflare has deployed the changes.

### Suggested measurement

Check GA4 `video_play_click` events for newly listed film IDs, navigation to formation and coaching guides, Search Console impressions/clicks for `/videos/`, and consented `guide_email_sent` after visits. Wait for an appropriate post-publication window before judging the impact of new copy or links.
