# Analytics: GA4 (G-NRDDNYR138)

## How it loads
- Configured once in `content/site.json` (`analytics.ga4`, `analytics.hosts`). The tag is never pasted into pages.
- `src/components/Consent.astro` (in the shared layout) and `src/scripts/analytics.mjs`.
- Runs only when **all** are true: public build, host is `howweplayfootball.com` or `www.howweplayfootball.com`, and the visitor chose **Accept analytics**. Previews, `*.workers.dev` and local development never load it.
- Before consent: no Google script, no request, no cookie. On accept: Consent Mode set (`analytics_storage` granted; all ad storage denied), then `gtag/js?id=G-NRDDNYR138` loads once and one `page_view` is sent. Google signals and ad personalisation are off.
- Reject, or switching off later via **Cookie settings**: GA is disabled for the page, consent updated to denied, `_ga` cookies deleted.
- The site is static (no client-side routing), so each page load sends exactly one page view.

## Page metadata (sent with every page view)
| Parameter | Values | Example |
|---|---|---|
| `content_type` | `home`, `format`, `formation_issue`, `lesson`, `position`, `about` | `formation_issue` |
| `content_group` | Home, Formats, Formation issues, Lessons, Positions, About | Formation issues |
| `format` | `5v5`, `7v7`, `9v9` | `9v9` |
| `issue_number` | number within the format | `1` |
| `formation` | formation slug | `3-1-3-1` |

Register `content_type`, `format`, `issue_number` and `formation` as **event-scoped custom dimensions** in GA4 (Admin → Custom definitions) to report on them. `content_group` is built in.

## Custom events
| Event | When | Parameters |
|---|---|---|
| `support_click` | Click on any Ko-fi link (interest, not payment) | `link_location` (`footer`, `issue`), `link_url` |
| `newsletter_submit` | A valid email is submitted (an attempt) | `form_location` |
| `newsletter_signup` | Mailchimp accepts the signup (double opt-in: pending confirmation) | `form_location`, `status` = `pending_confirmation` |
| `newsletter_error` | Signup rejected or failed | `reason` (`already_subscribed`, `rejected`, `timeout`, `network`) |
| `playbook_download` | Click on a link marked `data-playbook="<formation>"` | `formation`, `file_name` |
| `video_play_click` | Visitor deliberately presses Play on a click-to-load YouTube poster. **Does not prove playback or completion.** | `video_id`, `format`, `formation` |
| `formation_quick_positions` | Click the positions quick link on the 7v7 2-3-1 pilot | `format`, `formation` |
| `formation_quick_principles` | Click the four principles quick link on the 7v7 2-3-1 pilot | `format`, `formation` |
| `formation_quick_watch` | Click the watch quick link on the 7v7 2-3-1 pilot | `format`, `formation` |
| `transition_quick_rules` | Click the comparison shortcut on the England 7v7-to-9v9 article | None |
| `transition_quick_formations` | Click the 9v9 formation shortcut on the England transition article | None |
| `transition_quick_seven` | Click the 7v7 guides shortcut on the England transition article | None |

Never sent: email addresses, names, form text, player names or personalised playbook details. Button clicks are never counted as subscriptions.

## Configure GA4 key events: guide sends and newsletter requests

**Action required in GA4 Admin, property `559722984` (howweplayfootball.com).** Windsor.ai can read GA4 but cannot edit the property's event settings. No change to the website tag is needed.

### Verified baseline

GA4 via Windsor.ai, **15 November to 12 December 2026**:

| Event | Count | Key-event count | What it really means |
|---|---:|---:|---|
| `guide_email_request` | 10 | 0 | Valid submission; the delivery service may still fail. Do **not** mark as a key event. |
| `guide_email_sent` | 10 | 0 | The guide-email API returned success after receiving the request. Primary outcome; **mark as a key event**. Not proof that the recipient opened the email. |
| `newsletter_signup` | 4 | 0 | Mailchimp accepted a subscription request, **pending double opt-in email confirmation**. Optional secondary outcome; mark as a key event only when reported as **newsletter requests**, never confirmed subscribers. |

The property reports **zero key events overall** for the period, even though the two useful outcomes have been tracked as regular events. There is no reason to track `guide_email_request` as a success merely because it happened to equal the number of sends during this period.

**Implementation (requires GA4 property Editor access):**

1. Sign in to [Google Analytics](https://analytics.google.com/) and select the **howweplayfootball.com** property (property ID `559722984`).
2. Go to **Admin → Data display → Events**, then **Recent events**. Search for `guide_email_sent`.
3. Select its **star** to **mark as a key event**. Do **not** select `guide_email_request`, `guide_email_error`, `newsletter_submit` or `support_click`.
4. Optionally select the star for `newsletter_signup`, but label it in reporting as *newsletter opt-in requests*, not confirmed subscribers.
5. Don't create new events with duplicate names: both events are already collected by the site. Google notes that marking an event as key does **not** backfill historical metrics.
6. Check **Reports → Engagement → Events** and **Traffic acquisition** after new traffic generates these events. Allow up to a day for ordinary reports to reflect the change. The 10 historic sends / 4 newsletter requests remain ordinary events in the previous period.

**Source:** [Google Analytics Help: Mark events as key events](https://support.google.com/analytics/answer/13128484?hl=en-GB).

**Tracking quality:** the guide-email event fires only after the `/api/guide-email` endpoint reports success, and `newsletter_signup` is sent when Mailchimp responds with a **pending confirmation** status. These are **event counts**, not unique coaches or confirmed Mailchimp subscribers. Actual delivery and subscription confirmation require additional server/Mailchimp evidence.

**Reporting once enabled:**

- Main north-star outcome: `guide_email_sent` events and key events by source and landing page.
- Secondary: `newsletter_signup` events (pending confirmation), initially track separately from the main guide-delivery outcome.
- Efficiency: engaged sessions, guide sends per 100 measured sessions and search clicks. Avoid assuming consented GA4 represents all visits.
- YouTube/Reddit links tagged with UTMs may appear under new source/medium values. Use both campaign dimensions and referrals.
- Do not compare key events across the activation date as if GA4 had tracked them historically. Compare `event_count` for the full period or use key-event data **only after activation**.

**`playbook_download`:** the PDF isn't released, so nothing fires yet. When it is, add `data-playbook="3-1-3-1"` to the download link and **switch off "File downloads" in GA4 Enhanced measurement** so downloads aren't counted twice. Enhanced measurement's "Outbound clicks" will also log Ko-fi clicks as `click`; use `support_click` for reporting.

## England 7v7-to-9v9 search and navigation update (13 December 2026)

- **Page:** `/coaching/moving-from-7v7-to-9v9-england/`.
- **Baseline:** Search Console, 15 November–10 December: **46 search impressions, 0 clicks, average position 5.7**. Google does not expose the page's matching queries in the query-plus-page report, so do not attribute these impressions to a particular target term.
- **Changes:** Search-led title and description; answer-first summary of four already reviewed points; clear shortcuts to rules, 9v9 and 7v7; add the fourth published 9v9 formation guide. No changes to the FA rules table or David's reviewed coaching guidance.
- **Events:** `transition_quick_rules`, `transition_quick_formations`, `transition_quick_seven` work through the existing consent-first `track()` function.
- **Success measures:** After the search listing is recrawled, compare page-level organic clicks/impressions, engaged sessions and outbound journeys to formation guides. Consider at least 28 days, with small-sample cautions. A changed average position alone is not proof of an improvement.
- **Editorial dates:** Original publication and David Wilson review remain **11 November 2026**. The new `modified` date is **13 December 2026** for page presentation, search copy and navigation.

## YouTube housekeeping sprint 03: existing content optimisation (13 December 2026)

- **Implementation log and Studio handover:** [YouTube housekeeping sprint 03](./YOUTUBE-HOUSEKEEPING-SPRINT-03-2026-12-13.md).
- **Completed directly on YouTube:** eight metadata fixes (including five corrected tag typos and two clearer Shorts titles); five new long-form `WATCH NEXT` descriptions; three additions to the existing Explainers playlist, all verified by a fresh YouTube read.
- **Caption metadata:** 10 of 43 videos flagged `video_has_captions=true`; 33 flagged `false`. Seven longer explainers need a Studio captions check. A `false` metadata flag alone does not prove that no auto-captions are available.
- **Not applied:** channel name/homepage/website link, caption tracks, exact chapter timing, Shorts Related video, native cards/end screens, and native A/B test. These require YouTube Studio and should not be recorded as live.
- **Measures:** YouTube subscriber gains, playlists, Shorts content-link and end-screen referrals; and GA4 `guide_email_sent` across tracked video landing campaigns. Tags are housekeeping, not evidence of growth.

## YouTube growth sprint 02: playlists and connected journeys (13 December 2026)

- **Implementation log and Studio queue:** [YouTube growth sprint 02](./YOUTUBE-GROWTH-SPRINT-02-2026-12-13.md).
- Windsor.ai confirmed eight new placements in three existing playlists and ten updated full-length descriptions with `WATCH NEXT` links and/or new direct guide links.
- Two practical video descriptions now contain `utm_campaign=coaching_explainers` (England 7v7-to-9v9 transition and Corner Playbook). The seven formation videos retain `utm_campaign=formation_explainers` from the first sprint.
- The connected YouTube tools cannot set Shorts Related videos, end screens or native A/B tests, and cannot create a new set-piece playlist. These are separately listed as manual YouTube Studio actions; do **not** report them as implemented.
- **Video traffic baseline (15 Nov–13 Dec):** 14,960 views, 8,928 Shorts feed views, 2,849 YouTube Search views, eight Shorts content-link views, 12 end-screen views. Subscriber snapshot 137; 91 channel subscribers gained, two lost. Data is platform-reported, and different breakdowns have different attribution rules.
- Compare future GA4 tracked guide requests (`guide_email_sent`) by `utm_campaign` and downstream channel-level YouTube growth. YouTube viewing does not automatically equal website visits.

## YouTube and Reddit growth attribution (13 December 2026)

- **Publishing pack:** [Seven YouTube description and pinned-comment links, community replies and rollout](./YOUTUBE-REDDIT-REFERRAL-SPRINT-2026-12-13.md).
- **GA4 baseline (15 Nov–12 Dec):** YouTube `youtube.com + m.youtube.com` 21 sessions, 12 engaged and 1 `guide_email_sent` event. Reddit `reddit.com + out.reddit.com` 14 sessions, 8 engaged, 3 `guide_email_sent` and 1 `newsletter_signup` event. Attribution does not identify a specific Reddit post.
- **Campaign UTMs:** `utm_source=youtube&utm_medium=video&utm_campaign=formation_explainers`; each long-form video uses distinct `utm_content` for `description` and `pinned`. Reddit uses `utm_source=reddit&utm_medium=social&utm_campaign=coach_community` when links are allowed.
- **Important reporting change:** Tagged links may move visits out of the historical `youtube.com / referral` and `reddit.com / referral` buckets. Compare **all** related sources/mediums and the campaigns, not the referral categories alone.
- **Measurement:** `guide_email_sent` and `newsletter_signup` are event counts, not confirmed unique individuals or key events. No new cookies or attribution scripts are introduced by tagged URLs. Assess after 28 days from actual publication, with consent and small-sample caveats.

## 7v7 2-3-1 mobile quick-start pilot (13 December 2026)

- **Scope:** Only `/formations/7v7/2-3-1/` shows the starting-shape picture in its cover, direct positions/principles/video choices, and Chapter 1 before the film. All approved coaching guidance remains unchanged.
- **Before baseline:** 15 November to 12 December: 25 mobile landing sessions, 6 engaged sessions (24% engagement rate), 7.7 seconds average engagement per session. Small sample, so treat differences as directional.
- **Measurement:** Once published, inspect GA4 Landing page + Device category (`/formations/7v7/2-3-1`, mobile) for engaged sessions, engagement rate and average engagement time. Compare with 7v7 2-1-2-1 and 3-2-1 without assuming a causal A/B test.
- **Navigation:** Three distinct `formation_quick_*` events appear in ordinary GA4 Events reporting without custom dimensions. If you want `format` and `formation` breakdowns, register those event-scoped dimensions.
- **Video:** `video_play_click` counts activation of the YouTube embed, not actual play time. Google only loads after pressing Play. GA4 only receives this event with analytics consent.
- **Outcomes:** Monitor `guide_email_sent` and `newsletter_signup` alongside engagement. These are currently ordinary events unless explicitly marked as key events in GA4, so the Key events total may stay zero.
- **Decision point:** Reassess after at least about 30 new measured mobile landing sessions, rather than judging the change on the first few visits; also manually check the page on a small phone.
- **Privacy:** No analytics requests without consent, no new cookies and no personal data in these events.

**Future paid playbooks:** use GA4's recommended ecommerce events (`view_item`, `begin_checkout`, `purchase`) under the same consent rules. Not implemented.
