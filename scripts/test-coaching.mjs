#!/usr/bin/env node
/* Editorial safeguards for published coaching articles and diagrams. */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { validate } from '../design-system/diagrams/renderer.mjs';
import { coachingArticles, coachingTopics, cornerDiagrams } from '../src/lib/coaching.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = path => readFileSync(join(root, path), 'utf8');
assert.equal(coachingArticles.length, 5, 'retain both existing guides and add three source-led tactical video articles');
assert.equal(new Set(coachingArticles.map(a => a.slug)).size, coachingArticles.length);
for (const a of coachingArticles) {
  assert.match(a.published, /^\d{4}-\d{2}-\d{2}$/);
  assert(coachingTopics.some(t => t.id === a.topic), 'article must have a listed topic');
  assert(a.href === `/coaching/${a.slug}/`);
}
for (const [name, frame] of Object.entries(cornerDiagrams)) {
  const errors = validate(frame).filter(x => x.level === 'error');
  assert.deepEqual(errors, [], `${name} should be an accessible, valid pitch diagram`);
}
assert.equal(cornerDiagrams.setup9v9.players.filter(p => p.t === 'us').length, 8, '9v9 corner should show eight outfield players');
assert.equal(cornerDiagrams.setup7v7.players.filter(p => p.t === 'us').length, 6, '7v7 corner should show six outfield players');
assert(cornerDiagrams.setup9v9.players.some(p => p.id === 'us-cover-a'), 'leave cover behind');
// A video-led coaching article must have a real source video, its own clear page,
// internal discovery routes, source attribution, and no invented reviewed-by claim.
const videoGuides = [
  ['psg-tactics-for-grassroots-coaches', 'd_gvOSBReP0', 'PSG tactics explained'],
  ['half-spaces-explained', 'Fa4sUB0DJ9k', 'What are half-spaces'],
  ['double-pivot-explained', '3CeBWo_ou3w', 'What is a double pivot']
];
for (const [slug, youtubeId, phrase] of videoGuides) {
  const a = coachingArticles.find(x => x.slug === slug);
  assert(a, `missing new article metadata: ${slug}`);
  assert.equal(a.video?.id, youtubeId, 'use verified YouTube upload');
  assert.match(a.video.uploaded, /^2026-12-/);
  assert(a.video.durationSeconds > 0);
  assert.equal(a.published, '2026-12-28', 'article date must reflect publication, not video upload');
  assert.equal(a.reviewer, undefined, 'do not claim a coach reviewed new copy without an approval');
  assert(a.description.length >= 85 && a.description.length <= 165, 'SEO description must be useful and concise');
  const source = read(`src/pages/coaching/${slug}/index.astro`);
  assert(source.includes(phrase), `search intent must be directly addressed for ${slug}`);
  assert(source.includes('<CoachingFilm id='), `embed the original video on ${slug}`);
  assert(source.includes('<CoachingNotes placement="article" />'), 'offer optional newsletter');
  assert(source.includes('coachingVideoStructuredData(site, article)'), 'publish Article, WebPage and VideoObject schema');
  assert(source.includes('<nav class="coach-related"'), 'offer related coaching guides');
  assert(source.includes('About this guide:'), 'attribute the underlying video and disclose its limitations');
  assert(!source.includes('Reviewed by'), 'do not invent a reviewer');
}
const coachingFilm = read('src/components/CoachingFilm.astro');
assert(coachingFilm.includes('data-coach-film-play'), 'film must be a deliberate opt-in click');
assert(coachingFilm.includes('document.createElement(\'iframe\')'), 'embed only after click');
assert(coachingFilm.includes('youtube-nocookie.com/embed/'), 'use privacy-enhanced YouTube');
assert(coachingFilm.includes("track('video_play_click'"), 'track consent-aware video activation');
const hubTactics = read('src/pages/coaching/index.astro');
assert(hubTactics.includes('guideOrder.map(slug => articleBySlug.get(slug))'), 'show all five articles in one visible editorial library');
assert(hubTactics.includes('guides.map((article, i) =>'), 'render every article as a direct-link card');
assert(read('src/lib/social-images.mjs').includes("a.slug === 'attacking-corners' ? cornerDiagrams.setup9v9 : undefined"),
  'video guides must not misrepresent corner player locations as their own tactical diagrams');

// Search-led coaching library: no empty topic teasers and no oversized single
// corner image blocking access to other useful coaching articles.
assert(hubTactics.includes('Football Coaching Guides: 7v7, 9v9 & Tactics'), 'search title reflects real grassroots coaching demand');
assert(hubTactics.includes('<h1>Football coaching guides</h1>'), 'primary heading matches search intent');
assert(hubTactics.includes('questions.map((q, i) =>'), 'show five question-led entry points immediately');
assert(hubTactics.includes('coachingTopics.filter(topic => guides.some(a => a.topic === topic.id))'),
  'only show topic filters with published guides');
assert(hubTactics.includes('data-coaching-location="guide-card"'), 'track guide selection across the full article grid');
assert(hubTactics.includes("track('coaching_guide_select'"), 'consent-first measurement of coaching guide selections');
assert(hubTactics.includes('id="all-coaching-guides"'), 'allow immediate jump to the complete collection');
assert(hubTactics.includes('class="coach-discovery__cards"'), 'use a visible, responsive card layout');
assert(!hubTactics.includes('featuredPitch') && !hubTactics.includes('coach-feature__pitch'),
  'do not make a single corner diagram the main coaching hub feature');
assert(!hubTactics.includes('More guides coming'), 'avoid empty category cards before published guides');
for (const href of ['/formations/5v5/', '/formations/7v7/', '/formations/9v9/']) {
  assert(hubTactics.includes(href), 'retain pathways to free formation comparisons');
}
assert(read('src/lib/social-images.mjs').includes("title: 'FOOTBALL COACHING GUIDES'"),
  'social preview reflects complete coaching library rather than just set pieces');

const article = read('src/pages/coaching/attacking-corners/index.astro');
const hub = read('src/pages/coaching/index.astro');
assert(article.includes('no deliberate heading') || article.includes('deliberate heading is not allowed'), '7v7 must mention U11 heading restrictions');
assert(article.includes('2026–27'), 'refer to the current season for rules');
assert(article.includes('englandfootball.com/participate/learn/brain-health/heading-in-football'), 'link to official heading rules');
assert(article.includes('<CoachingNotes placement="article" />'), 'article needs its newsletter');
const transition = read('src/pages/coaching/moving-from-7v7-to-9v9-england/index.astro');
const transitionRecord = coachingArticles.find(a => a.slug === 'moving-from-7v7-to-9v9-england');
assert.equal(transitionRecord?.published, '2026-11-11', 'retain original approved publication date');
assert.equal(transitionRecord?.reviewer.approved, '2026-11-11', 'retain David Wilson review record');
assert.equal(transitionRecord?.modified, '2026-12-13', 'date genuine editorial update');
assert.equal(transitionRecord?.title, '7v7 to 9v9: what changes in England?', 'match on-page title and structured data');
assert(transition.includes("title=\"7v7 to 9v9: England's 2026/27 Rules"), 'give transition a focused SERP title');
assert(transition.includes('id="quick-answer"') && transition.includes('id="quick-answer-title"'), 'surface useful summary before the article');
assert(transition.indexOf('id="quick-answer"') < transition.indexOf('id="age-groups"'), 'quick answers should precede detailed sections');
for(const choice of ['rules', 'formations', 'seven']) {
  assert(transition.includes('data-transition-choice="' + choice + '"'), 'track route to ' + choice);
}
assert(transition.includes('four different starting shapes'), 'update prose to reflect fourth published 9v9 guide');
assert(transition.includes('href="/formations/9v9/2-2-3-1/"'), 'link new 2-2-3-1 formation alongside other three');
assert(transition.includes('href="/videos/9v9-3-1-3-1/"'), 'give interested visitors a matching 9v9 video route');
assert(transition.includes('dateModified: article.modified'), 'reflect genuine page presentation change in Article schema');
assert(read('src/scripts/analytics.mjs').includes("track(`transition_quick_${transition}`)"), 'measure transitions with existing consent-first analytics');
assert(transition.includes('Reviewed by {article.reviewer.name}'), 'only publish with reviewer acknowledgement');
assert(transition.includes('2026/27') && transition.includes('U10 and U11 play 7v7'), 'state the England FutureFit age pathway');
assert(transition.includes('2,035 square metres') && transition.includes('3,358 square metres'), 'publish correct pitch areas');
assert(transition.includes('offside is introduced') && transition.includes('there is no retreat line'), 'explain the two main rule changes');
assert(transition.includes('7v7-vs-9v9-england.svg'), 'use an original pitch comparison');
assert(transition.includes('<CoachingNotes placement="article" />'), 'transition article needs newsletter');
assert(!transition.includes('[DAVID REVIEW') && !transition.includes('[EDITORIAL CHECK'), 'never expose internal review annotations');
assert(read('public/graphics/coaching/7v7-vs-9v9-england.svg').includes('Shared scale: 7 px = 1 metre'), 'show both pitches at a consistent scale');
assert(read('src/pages/formations/7v7/index.astro').includes('/coaching/moving-from-7v7-to-9v9-england/'), 'link from 7v7 formation hub');
assert(read('src/pages/formations/9v9/index.astro').includes('/coaching/moving-from-7v7-to-9v9-england/'), 'link from 9v9 formation hub');
assert(hub.includes('coachingTopics'), 'hub should be organised by categories');
assert(read('src/layouts/Base.astro').includes("label: 'Coaching Guides'"), 'main nav link');
assert(read('src/pages/index.astro').includes('coach-feature--home'), 'homepage discovery');
assert(read('src/lib/social-images.mjs').includes('/og/coaching/'), 'first-party social previews');
// The 9v9 hub is a comparison page, not a duplicate of four full team sheets.
const nineHub = read('src/pages/formations/9v9/index.astro');
const nineComparison = read('src/components/NineV9Comparison.astro');
const sevenHub = read('src/pages/formations/7v7/index.astro');
assert(nineHub.includes('<NineV9Comparison issues={published} />'), 'published 9v9 guides should use the comparison');
assert(nineHub.includes('Compare 4 Shapes') && nineHub.includes('Compare four 9v9 football formations'), '9v9 hub should have comparison-led SEO metadata');
assert(nineHub.includes('href="#compare-9v9"'), '9v9 introduction must link to the comparison');
assert(nineComparison.includes('id="compare-9v9"') && nineComparison.includes('id="nine-previews-title"'), 'both comparison and diagrams need labelled sections');
assert(!nineHub.includes('<TeamSheet') && !nineHub.includes('<FormationChooser'), 'remove duplicated 9v9 hub team sheets');
const sevenComparison = read('src/components/SevenV7Comparison.astro');
assert(sevenHub.includes('<SevenV7Comparison issues={published} />'), '7v7 published issues should use the comparison layout');
assert(sevenHub.includes('Compare 3 Shapes') && sevenHub.includes('href="#compare-7v7"'), '7v7 hub needs comparison metadata and jump link');
assert(!sevenHub.includes('<FormationChooser') && !sevenHub.includes('published.map(f => ('), 'remove repeated public 7v7 team sheets');
assert(sevenHub.includes('preview && preparing.map(f => (') && sevenHub.includes('<TeamSheet f={f}'), 'keep private 7v7 reviewer team sheets');
assert(sevenComparison.includes('id="compare-7v7"') && sevenComparison.includes('id="seven-previews-title"'), '7v7 comparison and illustrated previews need labelled sections');
for (const slug of ['2-3-1', '3-2-1', '2-1-2-1']) {
  assert(sevenComparison.includes(`'${slug}': {`), `missing reviewed 7v7 formation ${slug}`);
}
assert.equal((sevenComparison.match(/question:/g) || []).length, 3, 'one question per 7v7 formation');
assert.equal((sevenComparison.match(/preview:/g) || []).length, 3, 'one illustrated preview per 7v7 formation');
assert(sevenComparison.includes('renderPitch('), 'reuse reviewed 7v7 pitch diagrams');
assert(sevenHub.includes('Another season at 7v7?'), 'include the second-season route');
assert(sevenHub.includes('/coaching/moving-from-7v7-to-9v9-england/') && sevenHub.includes('/coaching/attacking-corners/'), 'preserve 7v7 coaching-resource links');
for (const slug of ['3-1-3-1', '3-3-2', '2-2-3-1', '3-2-3']) {
  assert(nineComparison.includes(`'${slug}': {`), `missing 9v9 comparison copy for ${slug}`);
}
assert.equal((nineComparison.match(/question:/g) || []).length, 4, 'one coaching consideration per formation');
assert.equal((nineComparison.match(/preview:/g) || []).length, 4, 'one preview summary per formation');
assert(nineComparison.includes('An alternative to explore'), '2-2-3-1 needs an explicit alternative label');
assert(nineComparison.includes('renderPitch('), 'use approved diagram data rather than a replacement image');
assert(nineHub.includes('/coaching/moving-from-7v7-to-9v9-england/') && nineHub.includes('/coaching/attacking-corners/'), 'preserve the coaching resource links');
// Public 5v5 discovery: two reviewed guides, no duplicate team sheets and
// original private preview gate. Preserve the already improved 7v7/9v9 pages.
const fiveHub = read('src/pages/formations/[format]/index.astro');
const fiveComparison = read('src/components/FiveV5Comparison.astro');
assert(fiveHub.includes('<FiveV5Comparison issues={published} />'), '5v5 public hub should compare published issues');
assert(fiveHub.includes('Compare 1-2-1 & 2-2') && fiveHub.includes('href="#compare-5v5"'), '5v5 hub needs search-led metadata and comparison jump');
assert(!fiveHub.includes('<FormationChooser') && !fiveHub.includes('published.map(f => ('), 'remove repeated public 5v5 team sheets');
assert(fiveHub.includes('preview && preparing.filter(f => f.gate.allowed).map(f => (') && fiveHub.includes('<TeamSheet f={f}'), 'retain gated reviewer-only 5v5 team sheets');
assert(fiveHub.includes('noindex={!published.length}'), 'never index a 5v5 hub without published guides');
assert(fiveHub.includes('id="five-roles-heading"'), 'describe rotation and shared roles');
assert(fiveComparison.includes('id="compare-5v5"') && fiveComparison.includes('id="five-previews-title"'), '5v5 comparison and pitch previews need labelled sections');
for (const slug of ['1-2-1', '2-2']) assert(fiveComparison.includes(`'${slug}': {`), `missing reviewed 5v5 shape ${slug}`);
assert.equal((fiveComparison.match(/question:/g) || []).length, 2, 'one grounded coaching question per 5v5 formation');
assert.equal((fiveComparison.match(/preview:/g) || []).length, 2, 'one starting-shape preview per 5v5 formation');
assert(fiveComparison.includes('renderPitch('), 're-use reviewed 5v5 diagram data');
assert(sevenHub.includes('href="/formations/5v5/"'), 'link back to 5v5 from the 7v7 introduction');
console.log('Coaching content, diagrams, age-group guidance and discovery checks passed');
