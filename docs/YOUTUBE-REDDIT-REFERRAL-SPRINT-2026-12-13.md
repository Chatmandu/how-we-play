# How We Play Football: YouTube and Reddit referral sprint

**Prepared:** 13 December 2026  
**Status:** ready to publish. These YouTube/Reddit account changes have **not** been posted or applied remotely.  
**Source of truth:** Seven currently published, David-reviewed formation guides and their YouTube IDs in `src/lib/videos.mjs`; Windsor.ai GA4; Reddit and YouTube published platform guidance.

## 1. What we know: website referral baseline

GA4, **15 November to 12 December 2026**, consented measurable traffic:

| Source | Sessions | Engaged sessions | A4 guides emailed (events) | Newsletter sign-up events |
|---|---:|---:|---:|---:|
| youtube.com + m.youtube.com | **21** | **12** | **1** | 0 |
| reddit.com + out.reddit.com | **14** | **8** | **3** | **1** |

- Reddit sent **11** sessions to `/formations/9v9/3-1-3-1` (8 engaged). Its guide requests are a useful *directional* signal, not a statistically meaningful conversion rate.
- YouTube sent **6** sessions to `/formations/7v7/2-1-2-1`; none met GA4's engaged-session definition. Another **2** mobile YouTube sessions landed on `/formations/7v7/2-3-1` (1 engaged). Our 2-3-1 mobile pilot is already live; do not change the other guide layouts prematurely.
- Other sessions went to the homepage or relevant formation pages. **Direct traffic is very high** and attribution may be incomplete. Page views and events are recorded only if analytics consent was granted.
- These are **events**, not necessarily distinct people: one person could trigger multiple events.

**Strategy:** Send viewers *directly to their exact formation guide*, not to the homepage or another copy of the YouTube video. Promote the practical asset (starting shape, roles, principles). Give Reddit readers useful advice without making every contribution an outbound link.

## 2. What to update on YouTube

In **YouTube Studio → Content → select the full-length video → Details**, add the two-line opening and the clearly labelled free-guide URL below. **Keep any existing chapters, source notes, useful description text and hashtags.** Then leave the pinned comment beneath that same full-length video. One change per video, checking the link after saving.

The `description` and `pinned` URL variants differ intentionally so GA4 can compare placements using `utm_content`. No redirects, tracking cookies or website code changes are required.

**Important:** YouTube says that clickable external links in *long-form* descriptions/comments require the channel's **advanced features**. URLs in **Shorts descriptions and comments are not clickable**. On Shorts, use the *Related video* feature to take people to the matching long-form explainer, then its description/pinned guide link. See [YouTube Help: Sharing links with audiences](https://support.google.com/youtube/answer/13748639?hl=en-GB).

### 9v9 3-1-3-1 | [YouTube video](https://www.youtube.com/watch?v=KEKPal0Upd4)

**Add at the start of its description (keep the rest):**

> See how the screen, wide players and striker connect in a 9v9 3-1-3-1.  
> **Free illustrated 9v9 3-1-3-1 formation guide:** https://howweplayfootball.com/formations/9v9/3-1-3-1/?utm_source=youtube&utm_medium=video&utm_campaign=formation_explainers&utm_content=9v9_3-1-3-1_description  
> Starting shape, player responsibilities and four playing principles, with diagrams you can use when planning a session.

**Pinned comment:**

> Coaching 9v9 and trying the 3-1-3-1? Our full illustrated guide is here: https://howweplayfootball.com/formations/9v9/3-1-3-1/?utm_source=youtube&utm_medium=video&utm_campaign=formation_explainers&utm_content=9v9_3-1-3-1_pinned  
> Which part of this shape is hardest for your players to recognise in a game?

**Landing URL to check:** https://howweplayfootball.com/formations/9v9/3-1-3-1/

### 7v7 2-3-1 | [YouTube video](https://www.youtube.com/watch?v=s_ENKf0Sb1E)

**Add at the start of its description (keep the rest):**

> See how two defenders, three midfielders and a striker work together in the 7v7 2-3-1.  
> **Free illustrated 7v7 2-3-1 formation guide:** https://howweplayfootball.com/formations/7v7/2-3-1/?utm_source=youtube&utm_medium=video&utm_campaign=formation_explainers&utm_content=7v7_2-3-1_description  
> Starting shape, player responsibilities and four playing principles, with diagrams you can use when planning a session.

**Pinned comment:**

> Coaching 7v7 and trying the 2-3-1? Our full illustrated guide is here: https://howweplayfootball.com/formations/7v7/2-3-1/?utm_source=youtube&utm_medium=video&utm_campaign=formation_explainers&utm_content=7v7_2-3-1_pinned  
> Which part of this shape is hardest for your players to recognise in a game?

**Landing URL to check:** https://howweplayfootball.com/formations/7v7/2-3-1/

### 9v9 3-2-3 | [YouTube video](https://www.youtube.com/watch?v=tWzAKTaX2sI)

**Add at the start of its description (keep the rest):**

> Explore the 9v9 3-2-3, with a midfield pair connecting three defenders and three forwards.  
> **Free illustrated 9v9 3-2-3 formation guide:** https://howweplayfootball.com/formations/9v9/3-2-3/?utm_source=youtube&utm_medium=video&utm_campaign=formation_explainers&utm_content=9v9_3-2-3_description  
> Starting shape, player responsibilities and four playing principles, with diagrams you can use when planning a session.

**Pinned comment:**

> Coaching 9v9 and trying the 3-2-3? Our full illustrated guide is here: https://howweplayfootball.com/formations/9v9/3-2-3/?utm_source=youtube&utm_medium=video&utm_campaign=formation_explainers&utm_content=9v9_3-2-3_pinned  
> Which part of this shape is hardest for your players to recognise in a game?

**Landing URL to check:** https://howweplayfootball.com/formations/9v9/3-2-3/

### 9v9 3-3-2 | [YouTube video](https://www.youtube.com/watch?v=CazFYOmIWqQ)

**Add at the start of its description (keep the rest):**

> Explore the 9v9 3-3-2, with three across midfield and two forwards.  
> **Free illustrated 9v9 3-3-2 formation guide:** https://howweplayfootball.com/formations/9v9/3-3-2/?utm_source=youtube&utm_medium=video&utm_campaign=formation_explainers&utm_content=9v9_3-3-2_description  
> Starting shape, player responsibilities and four playing principles, with diagrams you can use when planning a session.

**Pinned comment:**

> Coaching 9v9 and trying the 3-3-2? Our full illustrated guide is here: https://howweplayfootball.com/formations/9v9/3-3-2/?utm_source=youtube&utm_medium=video&utm_campaign=formation_explainers&utm_content=9v9_3-3-2_pinned  
> Which part of this shape is hardest for your players to recognise in a game?

**Landing URL to check:** https://howweplayfootball.com/formations/9v9/3-3-2/

### 7v7 2-1-2-1 | [YouTube video](https://www.youtube.com/watch?v=T25DkHCSDHI)

**Add at the start of its description (keep the rest):**

> See how the central link connects the defensive pair with the attack in the 7v7 2-1-2-1.  
> **Free illustrated 7v7 2-1-2-1 formation guide:** https://howweplayfootball.com/formations/7v7/2-1-2-1/?utm_source=youtube&utm_medium=video&utm_campaign=formation_explainers&utm_content=7v7_2-1-2-1_description  
> Starting shape, player responsibilities and four playing principles, with diagrams you can use when planning a session.

**Pinned comment:**

> Coaching 7v7 and trying the 2-1-2-1? Our full illustrated guide is here: https://howweplayfootball.com/formations/7v7/2-1-2-1/?utm_source=youtube&utm_medium=video&utm_campaign=formation_explainers&utm_content=7v7_2-1-2-1_pinned  
> Which part of this shape is hardest for your players to recognise in a game?

**Landing URL to check:** https://howweplayfootball.com/formations/7v7/2-1-2-1/

### 7v7 3-2-1 | [YouTube video](https://www.youtube.com/watch?v=5dEpPZEl7N8)

**Add at the start of its description (keep the rest):**

> Explore the 7v7 3-2-1, with three defenders supporting two midfielders and one striker.  
> **Free illustrated 7v7 3-2-1 formation guide:** https://howweplayfootball.com/formations/7v7/3-2-1/?utm_source=youtube&utm_medium=video&utm_campaign=formation_explainers&utm_content=7v7_3-2-1_description  
> Starting shape, player responsibilities and four playing principles, with diagrams you can use when planning a session.

**Pinned comment:**

> Coaching 7v7 and trying the 3-2-1? Our full illustrated guide is here: https://howweplayfootball.com/formations/7v7/3-2-1/?utm_source=youtube&utm_medium=video&utm_campaign=formation_explainers&utm_content=7v7_3-2-1_pinned  
> Which part of this shape is hardest for your players to recognise in a game?

**Landing URL to check:** https://howweplayfootball.com/formations/7v7/3-2-1/

### 9v9 2-2-3-1 | [YouTube video](https://www.youtube.com/watch?v=EXjeIrXdNjA)

**Add at the start of its description (keep the rest):**

> Explore the 9v9 2-2-3-1 and the decisions around wide support and defensive cover.  
> **Free illustrated 9v9 2-2-3-1 formation guide:** https://howweplayfootball.com/formations/9v9/2-2-3-1/?utm_source=youtube&utm_medium=video&utm_campaign=formation_explainers&utm_content=9v9_2-2-3-1_description  
> Starting shape, player responsibilities and four playing principles, with diagrams you can use when planning a session.

**Pinned comment:**

> Coaching 9v9 and trying the 2-2-3-1? Our full illustrated guide is here: https://howweplayfootball.com/formations/9v9/2-2-3-1/?utm_source=youtube&utm_medium=video&utm_campaign=formation_explainers&utm_content=9v9_2-2-3-1_pinned  
> Which part of this shape is hardest for your players to recognise in a game?

**Landing URL to check:** https://howweplayfootball.com/formations/9v9/2-2-3-1/

## 3. Channel profile and Shorts

- **Channel profile / About link:** `https://howweplayfootball.com/?utm_source=youtube&utm_medium=video&utm_campaign=channel_profile&utm_content=profile_link`. Give it the label **Free football coaching guides**.
- For the existing Shorts introducing **2-3-1**, **3-3-2**, **3-2-3** and other formations, choose the matching **Related video**, where available. The Short should promise the guide, but should not depend on an unclickable outbound URL.
- Do **not** paste the same generic web link into every Shorts pinned comment and expect it to work. YouTube's own guidance states that Shorts comment/description URLs aren't clickable.
- On the next video edit, favour a clear spoken end-line such as: *“For the starting shape, positions and the full free guide, visit How We Play Football.”* Keep the existing video itself unchanged for this sprint.

## 4. Reddit: answer coaching questions, don't spam links

We have measurable Reddit referrals, but the source/medium breakdown does **not** identify which subreddit or thread sent the traffic. We cannot honestly credit any particular community or post with the three guide requests.

**Explore these discussions first, and check their current community rules before commenting:**

- [r/SoccerCoachResources: Biggest differences from 7v7 to 9v9?](https://www.reddit.com/r/SoccerCoachResources/comments/1v73dkf/biggest_differences_from_7v7_to_9v9/) (US/other contexts: do not apply England FA retreat-line or offside rules automatically).
- [r/SoccerCoachResources: 7v7 2-3-1 formation coaching points](https://www.reddit.com/r/SoccerCoachResources/comments/1w4rtyx/7v7_231_formation_coaching_points_feedback_and/).
- [r/youthsoccer: Head coach playing formation wrong](https://www.reddit.com/r/youthsoccer/comments/1ya9g10/head_coach_playing_formation_wrong/) (December 2026, discuss communication and player development rather than insisting on one formation).
- [r/SoccerCoaching: Tips for going from 7v7 to 9v9 in rec?](https://www.reddit.com/r/SoccerCoaching/comments/1u6x2ex/tips_for_going_from_7v7_to_9v9_in_rec/) (older conversation, useful audience research rather than an automatic posting target).

**Suggested text-only reply to a 7v7-to-9v9 coaching question** (tailor to the actual question, **no link required**):

> I would start with what players already understand rather than introducing a completely new set of instructions. The bigger pitch means the distance to support a teammate changes, so I'd spend the first few sessions on recognising a passing option, noticing the space when the ball changes sides and recovering together after losing it.
>
> I'd introduce one new decision at a time, then let the players work it out in small-sided games. The formation is useful as a starting picture, but the habits matter more than where everyone stands at kick-off. What has been the biggest adjustment for your team?

**Suggested reply to a 7v7 formation discussion** (**no link required**):

> With a 2-3-1, I'd keep the coaching language really simple. The shape only helps if the players recognise when to give the player on the ball an option and when the team needs to recover together. Rather than asking them to hold a fixed spot, I look for whether they can still recognise those relationships as the game moves. That's usually a better discussion after a match than whether everyone stayed in the diagram.

**Optional transparent resource link only if asked and explicitly allowed by moderators:**

> I help put together free formation guides at How We Play Football. If a diagram would be useful, here's our illustrated 9v9 3-1-3-1 guide: https://howweplayfootball.com/formations/9v9/3-1-3-1/?utm_source=reddit&utm_medium=social&utm_campaign=coach_community&utm_content=reddit_3131_resource. It's a starting point to adapt, not a prescription.

**Suggested stand-alone discussion prompt** (only if such text posts are allowed):

> **When your team moved from 7v7 to 9v9, what was the hardest habit to change?**
>
> I'm interested in the practical coaching side rather than a debate about which formation wins more games. A larger pitch can make the same passing and recovery decisions harder, even when the team understands the ideas in 7v7. Did you find spacing, defending together, the goalkeeper's decisions or something else was the biggest adjustment? What helped your players understand it?

Reddit's official [spam policy](https://support.reddithelp.com/hc/en-us/articles/360043504051-Spam) and [Reddit for Business community guidance](https://www.business.reddit.com/learning-hub/articles/find-subreddits-for-your-business) both favour authentic participation and respect for each subreddit's promotion rules. **Do not post seven links in seven communities** or add an outbound link to unrelated answers. No account actions are automated here.

## 5. How we will measure results

**Baseline:** 15 November–12 December 2026 (above). **First review:** after at least 28 days following the first edited description/post.

In Windsor.ai / GA4 property for `howweplayfootball.com`:

1. **Traffic acquisition:** sessions and engaged sessions by `session_source_medium`. After tagged links go live, check **all youtube and reddit sources**, not only historical `youtube.com / referral` and `reddit.com / referral`. Tagged sessions may be grouped differently.
2. **Campaign performance:** filter `session_manual_campaign` for `formation_explainers`, `channel_profile` and `coach_community` and break down by source/medium; for the placement test, inspect the UTM content parameter via an appropriately registered dimension/report. If Windsor doesn't expose `utm_content`, don't pretend it does.
3. **Landing-page quality:** mobile engaged-session rate and average engagement time on 7v7 2-1-2-1 and our 2-3-1 pilot; the 9v9 3-1-3-1 page is our highest-value Reddit landing baseline.
4. **Meaningful actions:** `guide_email_sent` and `newsletter_signup` by session source. These are standard GA4 **events** until made **key events**, so the current key-event report can still be zero.

### Execution checklist

- [ ] Update the seven long-form video descriptions with the **description** links.
- [ ] Add the seven matching **pinned** comments, avoiding duplicates.
- [ ] Check channel-profile website link and add matching Related videos to appropriate Shorts.
- [ ] Take part in one or two relevant Reddit discussions **without links**, after checking their current rules.
- [ ] Only share a disclosed, tagged guide link when a community permits it and the reader would benefit.
- [ ] Record the actual YouTube edit/post date, then review GA4 at 28 days.

**Why this sprint:** channel attribution and direct content journeys, not another website redesign. The 7v7 2-3-1 mobile layout experiment should run uninterrupted.
