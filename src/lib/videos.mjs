/* Verified full-length How We Play Football films.
 * Formation watch pages are gated by reviewed formation guides. The broader
 * library separately lists already published coaching films that have a
 * reviewed site article, plus verified standalone explainers that play in-place.
 * Upload dates and running times are from the connected YouTube channel.
 */
import { publishedIssues } from './editorial.mjs';
import { coachingArticles } from './coaching.mjs';

const releases = [
  {
    format: '9v9', formation: '3-1-3-1', youtubeId: 'KEKPal0Upd4',
    title: '3-1-3-1 Formation Explained | 9v9 Football Tactics for Grassroots Coaches',
    uploadDate: '2026-10-22T12:26:06Z', durationSeconds: 292
  },
  {
    format: '7v7', formation: '2-3-1', youtubeId: 's_ENKf0Sb1E',
    title: '2-3-1 Formation Explained | 7v7 Football Tactics for Grassroots Coaches',
    uploadDate: '2026-10-24T10:09:10Z', durationSeconds: 311
  },
  {
    format: '9v9', formation: '3-2-3', youtubeId: 'tWzAKTaX2sI',
    title: '3-2-3 Football Formation Explained | 9v9 Football Tactics for Grassroots Coaches',
    uploadDate: '2026-10-28T13:16:41Z', durationSeconds: 227
  },
  {
    format: '9v9', formation: '3-3-2', youtubeId: 'CazFYOmIWqQ',
    title: '3-3-2 Formation Explained | 9v9 Football Tactics for Grassroots Coaches',
    uploadDate: '2026-10-31T15:43:08Z', durationSeconds: 311
  },
  {
    format: '7v7', formation: '2-1-2-1', youtubeId: 'T25DkHCSDHI',
    title: '2-1-2-1 Formation Explained | 7v7 Football Tactics for Grassroots Coaches',
    uploadDate: '2026-11-02T11:33:53Z', durationSeconds: 219
  },
  {
    format: '7v7', formation: '3-2-1', youtubeId: '5dEpPZEl7N8',
    title: '3-2-1 Formation Explained | 7v7 Football Tactics for Grassroots Coaches',
    uploadDate: '2026-11-16T21:55:16Z', durationSeconds: 263
  },
  {
    format: '9v9', formation: '2-2-3-1', youtubeId: 'EXjeIrXdNjA',
    title: '9v9 Formation With Wing-Backs | The 2-2-3-1 Explained',
    uploadDate: '2026-11-12T20:45:13Z', durationSeconds: 201
  }
];

// Channel inventory verified on 28 December 2026. These widescreen/standard
// longer explainers do not have separate site watch pages; the library lets
// visitors play them in place and navigate to related coaching resources.
// The 1:51 England transition film is a full, landscape explainer, not a Short.
export const standaloneLongFormVideos = [
  {
    youtubeId: 'hxA6DVNotys', title: "Gegenpressing Explained | Klopp's Germany & Football Coaching",
    displayTitle: 'What is gegenpressing? Pressing after losing the ball',
    description: 'Learn how counter-pressing works, why timing and teammates matter, and how to adapt the idea for grassroots coaching.',
    uploadDate: '2026-12-28T11:11:04Z', durationSeconds: 563,
    group: 'tactics', format: 'Football tactics', guideHref: '/formations/9v9/',
    guideLabel: 'Explore 9v9 coaching principles'
  },
  {
    youtubeId: 'BEem3RKfSd4', title: 'Which 9v9 Football Formation Should You Use? 4 Shapes Explained | Soccer',
    displayTitle: 'Which 9v9 football formation should you use?',
    description: 'Compare the 3-1-3-1, 3-3-2, 3-2-3 and 2-2-3-1. Understand the choices and trade-offs instead of looking for one perfect shape.',
    uploadDate: '2026-11-14T17:27:14Z', durationSeconds: 539,
    group: 'formations', format: '9v9', guideHref: '/formations/9v9/',
    guideLabel: 'Compare all four 9v9 formations'
  },
  {
    youtubeId: 'gNn6oJWGbEs', title: '9 Clever Corner Kick Ideas Every Grassroots Coach Should Know | The Corner Playbook',
    displayTitle: 'The Corner Playbook: nine attacking corner ideas',
    description: 'Nine practical corner-routine examples for grassroots teams, with different runs, short combinations and finishing options.',
    uploadDate: '2026-12-06T17:46:04Z', durationSeconds: 468,
    group: 'set-pieces', format: '9v9', guideHref: '/coaching/attacking-corners/',
    guideLabel: 'Read the attacking-corners guide'
  },
  {
    youtubeId: '3zNgiD4tG7I', title: 'Playing Out From the Back in 9v9 Football | 4 Formations Explained',
    displayTitle: 'Playing out from the back in 9v9',
    description: 'How can your team restart against pressure when the 7v7 retreat line no longer applies? Compare four 9v9 playing-out options.',
    uploadDate: '2026-11-17T20:23:54Z', durationSeconds: 336,
    group: 'tactics', format: '9v9', guideHref: '/coaching/moving-from-7v7-to-9v9-england/',
    guideLabel: 'Understand the 7v7 to 9v9 rule changes'
  },
  {
    youtubeId: 'rxewFQbXv9c', title: 'Offside Rule Explained for Kids | 9v9 Football & Defending',
    displayTitle: 'Offside explained for young footballers',
    description: 'A clear animated introduction to when a player is onside, when they are offside and how the defensive line can work together.',
    uploadDate: '2026-11-03T21:28:42Z', durationSeconds: 264,
    group: 'rules', format: '9v9', guideHref: '/coaching/moving-from-7v7-to-9v9-england/',
    guideLabel: 'See when offside starts in England'
  },
  {
    youtubeId: 'RXJ1r1jUmFE', title: '5v5 Football: The 1-2-1 Formation Explained | 4 Simple Principles',
    displayTitle: '5v5 football: the 1-2-1 formation explained',
    description: 'Introduce young players to a simple 1-2-1 shape, supportive positions and four easy-to-teach principles, without fixed roles.',
    uploadDate: '2026-11-20T17:45:23Z', durationSeconds: 196,
    group: 'formations', format: '5v5', guideHref: '/formations/5v5/1-2-1/',
    guideLabel: 'Read the 5v5 1-2-1 formation guide'
  },
  {
    youtubeId: 'BuROkk8HoLA', title: 'How to Press in 9v9 Football | 3 Simple Rules for Young Teams',
    displayTitle: 'How to press together in 9v9 football',
    description: 'Three simple ways to help your team press as a unit, rather than chasing the ball and leaving space behind.',
    uploadDate: '2026-11-11T20:49:17Z', durationSeconds: 194,
    group: 'tactics', format: '9v9', guideHref: '/formations/9v9/',
    guideLabel: 'Explore 9v9 defending principles'
  },
  {
    youtubeId: 'CC20fNEkQ5w', title: '7v7 to 9v9 Football: 5 Big Changes Every Coach Should Know',
    displayTitle: 'Moving from 7v7 to 9v9: five changes',
    description: 'A concise England-focused introduction to the bigger pitch, offside, goal kicks and other changes when teams move up to 9v9.',
    uploadDate: '2026-11-03T19:15:18Z', durationSeconds: 111,
    group: 'rules', format: '7v7 → 9v9', guideHref: '/coaching/moving-from-7v7-to-9v9-england/',
    guideLabel: 'Read the full England transition guide'
  }
];

export function longFormVideoLibrary(model) {
  const formationFilms = publishedVideos(model).map(v => ({
    youtubeId: v.youtubeId, title: v.title,
    displayTitle: `${v.format} ${v.formation} formation explained`,
    description: `Starting shape, player responsibilities and four reviewed coaching principles for the ${v.formation} in ${v.format} football.`,
    uploadDate: v.uploadDate, durationSeconds: v.durationSeconds,
    group: 'formations', format: v.format,
    href: v.href, image: v.thumbnail, guideHref: v.guideHref,
    guideLabel: 'Read the illustrated formation guide',
    kind: 'formation'
  }));
  const articleFilms = coachingArticles.filter(a => a.video).map(a => ({
    youtubeId: a.video.id, title: a.video.title,
    displayTitle: a.title, description: a.summary,
    uploadDate: a.video.uploaded, durationSeconds: a.video.durationSeconds,
    group: 'tactics', format: a.formats.join(' / '),
    href: a.href, image: '/og/coaching/' + a.slug + '.png',
    guideHref: a.href, guideLabel: 'Read the complete coaching article',
    kind: 'article'
  }));
  const standaloneFilms = standaloneLongFormVideos.map(v => ({
    ...v, href: '/videos/#watch-' + v.youtubeId,
    kind: 'in-page'
  }));
  const all = [...formationFilms, ...articleFilms, ...standaloneFilms];
  if (new Set(all.map(v => v.youtubeId)).size !== all.length) {
    throw new Error('Duplicate video in long-form library');
  }
  return all.sort((a, b) => b.uploadDate.localeCompare(a.uploadDate));
}

export function publishedVideos(model) {
  const issues = new Map(publishedIssues(model).map(f => [`${f.format}/${f.slug}`, f]));
  return releases.flatMap(v => {
    const f = issues.get(`${v.format}/${v.formation}`);
    if (!f || !f.gate.allowed || f.register.content.status !== 'reviewed' || !f.issue?.published) return [];
    const slug = `${v.format}-${v.formation}`;
    const href = `/videos/${slug}/`;
    const guideHref = `/formations/${v.format}/${v.formation}/`;
    const description = `Watch the ${v.formation} formation explained for ${v.format} football. Learn the starting shape, player roles and four playing principles: ${f.rules.map(r => r.title).join(', ')}.`;
    return [{
      ...v,
      slug, href, guideHref, description, f,
      embedUrl: `https://www.youtube-nocookie.com/embed/${v.youtubeId}`,
      youtubeUrl: `https://www.youtube.com/watch?v=${v.youtubeId}`,
      thumbnail: `/og/videos/${slug}.png`,
      duration: v.durationSeconds == null ? null : `PT${Math.floor(v.durationSeconds / 60)}M${v.durationSeconds % 60}S`
    }];
  });
}

export function videoForFormation(model, format, formation) {
  return publishedVideos(model).find(v => v.format === format && v.formation === formation) || null;
}

export function videoStructuredData(site, v) {
  const siteBase = site.url.replace(/\/$/, '');
  const page = siteBase + v.href;
  const videoId = page + '#video';
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'VideoObject',
      '@id': videoId,
      name: v.title,
      description: v.description,
      thumbnailUrl: [siteBase + v.thumbnail],
      ...(v.uploadDate ? { uploadDate: v.uploadDate } : {}),
      ...(v.duration ? { duration: v.duration } : {}),
      embedUrl: v.embedUrl,
      url: page,
      isAccessibleForFree: true,
      publisher: { '@type': 'Organization', '@id': siteBase + '/#publisher', name: site.name, url: siteBase + '/' }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': page,
      url: page,
      name: v.title,
      description: v.description,
      inLanguage: 'en-GB',
      mainEntity: { '@id': videoId },
      isPartOf: { '@id': siteBase + '/videos/', '@type': 'CollectionPage', name: 'Football formation video explainers' }
    }
  ];
}

export function videoSitemapXml(model) {
  const siteBase = model.site.url.replace(/\/$/, '');
  const escapeXml = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[c]));
  // Google's video sitemap requires the thumbnail, title, description and
  // playable URL. Publication date and running time are OPTIONAL in the XML.
  // Include each approved video without making up unknown YouTube metadata.
  const rows = publishedVideos(model).map(v => [
    '  <url>',
    `    <loc>${escapeXml(siteBase + v.href)}</loc>`,
    '    <video:video>',
    `      <video:thumbnail_loc>${escapeXml(siteBase + v.thumbnail)}</video:thumbnail_loc>`,
    `      <video:title>${escapeXml(v.title)}</video:title>`,
    `      <video:description>${escapeXml(v.description)}</video:description>`,
    `      <video:player_loc>${escapeXml(v.embedUrl)}</video:player_loc>`,
    ...(v.durationSeconds != null ? [`      <video:duration>${v.durationSeconds}</video:duration>`] : []),
    ...(v.uploadDate ? [`      <video:publication_date>${v.uploadDate}</video:publication_date>`] : []),
    '    </video:video>',
    '  </url>'
  ].join('\n'));
  // Index the three verified video-led coaching articles alongside formation watch pages.
  // Their OG thumbnails are generated from the brand's original art.
  const coachingRows = coachingArticles.filter(a => a.video).map(a => [
    '  <url>',
    `    <loc>${escapeXml(siteBase + a.href)}</loc>`,
    '    <video:video>',
    `      <video:thumbnail_loc>${escapeXml(siteBase + '/og/coaching/' + a.slug + '.png')}</video:thumbnail_loc>`,
    `      <video:title>${escapeXml(a.video.title)}</video:title>`,
    `      <video:description>${escapeXml(a.description)}</video:description>`,
    `      <video:player_loc>${escapeXml('https://www.youtube-nocookie.com/embed/' + a.video.id)}</video:player_loc>`,
    `      <video:duration>${a.video.durationSeconds}</video:duration>`,
    `      <video:publication_date>${a.video.uploaded}</video:publication_date>`,
    '    </video:video>',
    '  </url>'
  ].join('\n'));
  return '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">\n' +
    [...rows, ...coachingRows].join('\n') + '\n</urlset>\n';
}
