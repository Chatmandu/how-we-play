#!/usr/bin/env node
/* Video SEO safeguards use the real public publication gate and the verified
 * channel inventory, not guessed upload dates or generic video descriptions. */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { loadModel, loadRaw } from './load-content.mjs';
import { buildModel } from '../src/lib/model.mjs';
import { publishedVideos, longFormVideoLibrary, standaloneLongFormVideos, videoForFormation, videoStructuredData, videoSitemapXml } from '../src/lib/videos.mjs';
import { socialImageForRoute } from '../src/lib/social-images.mjs';
import { coachingArticles } from '../src/lib/coaching.mjs';
import { coachingVideoStructuredData } from '../src/lib/coaching-video.mjs';

const repoFile = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8');
const pub = loadModel('public');
const pre = loadModel('preview');
const videos = publishedVideos(pub);
const ids = ['KEKPal0Upd4', 's_ENKf0Sb1E', 'tWzAKTaX2sI', 'CazFYOmIWqQ', 'T25DkHCSDHI', '5dEpPZEl7N8', 'EXjeIrXdNjA'];
assert.equal(videos.length, 7, 'seven complete explainers have approved public formation guides');
assert.deepEqual(videos.map(v => v.youtubeId), ids);
assert.equal(new Set(videos.map(v => v.href)).size, videos.length);
assert.equal(new Set(videos.map(v => v.youtubeId)).size, videos.length);
assert.equal(new Set(videos.map(v => v.thumbnail)).size, videos.length);
assert.equal(new Set(videos.map(v => v.title)).size, videos.length);
assert.equal(publishedVideos(pre).length, videos.length, 'same reviewed films allowed in private noindex preview');
const threeTwoOne = videoForFormation(pub, '7v7', '3-2-1');
assert.equal(threeTwoOne?.youtubeId, '5dEpPZEl7N8', 'new 3-2-1 YouTube video on reviewed 7v7 guide');
assert.equal(threeTwoOne?.href, '/videos/7v7-3-2-1/', '3-2-1 has a dedicated watch page');
assert.equal(threeTwoOne?.uploadDate, '2026-11-16T21:55:16Z', 'verified original YouTube publication timestamp');
assert.equal(threeTwoOne?.durationSeconds, 263, 'verified YouTube runtime');
assert.equal(videoForFormation(pre, '7v7', '3-2-1')?.youtubeId, '5dEpPZEl7N8', 'video also present in private build');

const newRelease = videoForFormation(pub, '9v9', '2-2-3-1');
assert.equal(newRelease?.youtubeId, 'EXjeIrXdNjA', 'new 2-2-3-1 video on reviewed guide and in library');
assert.equal(newRelease?.href, '/videos/9v9-2-2-3-1/', 'new video has a dedicated watch page');
assert.equal(videoForFormation(pre, '9v9', '2-2-3-1')?.youtubeId, 'EXjeIrXdNjA', 'new video available in preview');
assert.equal(newRelease?.uploadDate, '2026-11-12T20:45:13Z', 'verified original upload time');
assert.equal(newRelease?.durationSeconds, 201, 'verified runtime');


const expected = {
  KEKPal0Upd4: ['2026-10-22T12:26:06Z', 292],
  s_ENKf0Sb1E: ['2026-10-24T10:09:10Z', 311],
  tWzAKTaX2sI: ['2026-10-28T13:16:41Z', 227],
  CazFYOmIWqQ: ['2026-10-31T15:43:08Z', 311],
  T25DkHCSDHI: ['2026-11-02T11:33:53Z', 219],
  '5dEpPZEl7N8': ['2026-11-16T21:55:16Z', 263],
  EXjeIrXdNjA: ['2026-11-12T20:45:13Z', 201]
};
for (const v of videos) {
  assert.equal(v.uploadDate, expected[v.youtubeId][0]);
  assert.equal(v.durationSeconds, expected[v.youtubeId][1]);
  assert.equal(v.href, '/videos/' + v.slug + '/');
  assert.equal(v.guideHref, '/formations/' + v.format + '/' + v.formation + '/');
  assert.equal(v.thumbnail, '/og/videos/' + v.slug + '.png');
  assert.equal(videoForFormation(pub, v.format, v.formation)?.youtubeId, v.youtubeId);
  assert.equal(v.f.gate.allowed, true);
  assert.equal(v.f.register.content.status, 'reviewed');
  assert.equal(v.f.rules.length, 4);
  assert(v.f.rules.every(r => v.description.includes(r.title)), 'only list reviewed principles');
  assert.equal(socialImageForRoute(v.href, pub).image, v.thumbnail);
  const [video, webpage] = videoStructuredData(pub.site, v);
  assert.equal(video['@type'], 'VideoObject');
  assert.equal(video.name, v.title);
  assert.equal(video.description, v.description);
  assert.equal(video.uploadDate, v.uploadDate ?? undefined);
  assert.equal(video.duration, v.duration ?? undefined);
  assert.equal(video.embedUrl, v.embedUrl);
  assert.equal(video.thumbnailUrl[0], pub.site.url + v.thumbnail);
  assert.equal(video.contentUrl, undefined, 'YouTube file bytes are not ours to declare');
  assert.equal(webpage.mainEntity['@id'], video['@id']);
  assert.equal(webpage.url, pub.site.url + v.href);
}

const coachingFilms = coachingArticles.filter(a => a.video);
assert.equal(coachingFilms.length, 3, 'three verified source-led coaching videos');
for (const a of coachingFilms) {
  const [article, video, webpage] = coachingVideoStructuredData(pub.site, a);
  assert.equal(article.video['@id'], video['@id']);
  assert.equal(video.uploadDate, a.video.uploaded);
  assert.equal(video.duration, 'PT' + Math.floor(a.video.durationSeconds / 60) + 'M' + (a.video.durationSeconds % 60) + 'S');
  assert.equal(video.embedUrl, 'https://www.youtube-nocookie.com/embed/' + a.video.id);
  assert.equal(video.thumbnailUrl[0], pub.site.url + '/og/coaching/' + a.slug + '.png');
  assert.equal(video.contentUrl, undefined, 'embedded video is owned by YouTube, not hosted by HWP');
  assert.equal(webpage.mainEntity['@id'], article['@id']);
}
const verified = videos.filter(v => v.uploadDate && v.durationSeconds != null);
const xml = videoSitemapXml(pub);
assert(xml.includes('xmlns:video="http://www.google.com/schemas/sitemap-video/1.1"'));
assert.equal((xml.match(/<video:video>/g) || []).length, videos.length + coachingFilms.length);
assert.equal((xml.match(/<loc>/g) || []).length, videos.length + coachingFilms.length);
for (const v of videos) {
  assert(xml.includes('<loc>' + pub.site.url + v.href + '</loc>'));
  assert(xml.includes('<video:thumbnail_loc>' + pub.site.url + v.thumbnail + '</video:thumbnail_loc>'));
  assert(xml.includes('<video:player_loc>' + v.embedUrl + '</video:player_loc>'));
  // Date and duration are optional XML fields. Include only verified values.
  if (v.uploadDate) assert(xml.includes('<video:publication_date>' + v.uploadDate + '</video:publication_date>'));
  if (v.durationSeconds != null) assert(xml.includes('<video:duration>' + v.durationSeconds + '</video:duration>'));
}
assert.equal((xml.match(/<video:publication_date>/g) || []).length, verified.length + coachingFilms.length);
assert.equal((xml.match(/<video:duration>/g) || []).length, verified.length + coachingFilms.length);
for (const a of coachingFilms) {
  assert(xml.includes('<loc>' + pub.site.url + a.href + '</loc>'), 'index coaching article in video sitemap');
  assert(xml.includes('<video:thumbnail_loc>' + pub.site.url + '/og/coaching/' + a.slug + '.png</video:thumbnail_loc>'));
  assert(xml.includes('<video:publication_date>' + a.video.uploaded + '</video:publication_date>'));
}
assert(!xml.includes('<video:publication_date>null</video:publication_date>'), 'never invent unknown dates');
assert(!xml.includes('<video:duration>null</video:duration>'), 'never invent unknown times');
assert(!xml.includes('eLIhEpv2QYA'), 'unembedded Shorts not in site watch page sitemap');
assert(xml.includes('5dEpPZEl7N8') && xml.includes('EXjeIrXdNjA'), 'new and previous videos must both be discoverable');

const watch = repoFile('src/pages/videos/[slug]/index.astro');
const library = repoFile('src/pages/videos/index.astro');
const player = repoFile('src/components/IssueVideo.astro');
const base = repoFile('src/layouts/Base.astro');
assert(watch.includes('getStaticPaths()') && watch.includes('videoStructuredData(model.site, v)'), 'static watch routes have video metadata');
assert(watch.includes('ids={[f.registerId]}'), 'watch pages gated by reviewed formation');
assert(watch.includes('principlesHref={v.guideHref + \'#principles\'}'), 'watch page principle link points to real guide');
const allFilms = longFormVideoLibrary(pub);
assert.equal(allFilms.length, 18, 'all 18 verified long-form YouTube releases are in the website video library');
assert.equal(standaloneLongFormVideos.length, 8, 'eight missing standalone films restored');
assert.equal(allFilms.filter(v => v.kind === 'formation').length, 7);
assert.equal(allFilms.filter(v => v.kind === 'article').length, 3);
assert.equal(allFilms.filter(v => v.kind === 'in-page').length, 8);
assert.equal(new Set(allFilms.map(v => v.youtubeId)).size, allFilms.length, 'never duplicate the same video');
assert.equal(new Set(allFilms.map(v => v.href)).size, allFilms.length, 'every video has a distinct on-page or dedicated destination');
for (const film of allFilms) {
  assert.match(film.youtubeId, /^[A-Za-z0-9_-]{11}$/);
  assert(film.uploadDate?.startsWith('2026-'), 'each included video has verified upload metadata');
  assert(film.durationSeconds >= 90, 'exclude regular short-form clips');
  assert(film.guideHref.startsWith('/'), 'all videos point to a related site resource');
}
for (const id of ['d_gvOSBReP0', 'Fa4sUB0DJ9k', '3CeBWo_ou3w',
  'hxA6DVNotys', 'BEem3RKfSd4', 'gNn6oJWGbEs', '3zNgiD4tG7I',
  'RXJ1r1jUmFE', 'BuROkk8HoLA', 'rxewFQbXv9c', 'CC20fNEkQ5w']) {
  assert(allFilms.some(v => v.youtubeId === id), `missing previously unpublished longer film: ${id}`);
}
assert.deepEqual(allFilms.map(v => v.uploadDate), allFilms.map(v => v.uploadDate).slice().sort().reverse(),
  'longer films sorted from newest to oldest');
assert(library.includes('longFormVideoLibrary(model)') && library.includes('v.kind === \'in-page\''),
  'video index must include all verified long-form films, not only formation watches');
assert(library.includes('VideoLibraryPlayer') && library.includes('href={v.href}'),
  'show standalone films on-site and keep existing watch/article destinations');
assert(library.includes('group.videos.map(v =>'), 'render every category and each film');
assert(library.includes('guideHref'), 'give each video a route into relevant coaching resources');
const standalonePlayer = repoFile('src/components/VideoLibraryPlayer.astro');
assert(standalonePlayer.includes('data-library-play'), 'standalone films load by deliberate click');
assert(standalonePlayer.includes('youtube-nocookie.com/embed/'), 'privacy-enhanced YouTube player');
assert(standalonePlayer.includes("track('video_play_click'"), 'track optional player activation');
assert(standalonePlayer.includes("document.createElement('iframe')"), 'create an iframe only on interaction');
assert(!standalonePlayer.includes('<iframe'), 'no YouTube iframe in initial server HTML');
assert(base.includes("label: 'Videos'") && base.includes("href: '/videos/'"), 'videos discoverable from nav and footer');
assert(player.includes('data-youtube-play') && player.includes('watchPageHref'), 'consent-first player links to video pages');
assert(!player.includes('<iframe'), 'no static iframe on initial page');
for (const format of ['7v7', '9v9']) {
  const guide = repoFile(`src/pages/formations/${format}/[formation]/index.astro`);
  assert(guide.includes('videoForFormation(model, f.format, f.slug)'), format + ' guide uses central video inventory');
  assert(guide.includes('watchPageHref={explainer.href}'), format + ' guide links to video watch page');
}
const raw = loadRaw();
const changed = raw.formations.find(f => f.format === '9v9' && f.slug === '3-1-3-1');
changed.rules[0].cue += ' ';
const gateClosed = buildModel(raw, 'public');
assert(!publishedVideos(gateClosed).some(v => v.youtubeId === 'KEKPal0Upd4'), 'losing review approval removes a video watch page');
console.log('PASS  Complete 18-film long-form library, 7 approved formation watch pages, 3 coaching articles, click-to-play and video sitemap');
