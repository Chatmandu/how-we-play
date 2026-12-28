/* Page-specific social previews generated from real, published coaching content.
 * Paths are always deterministic; previews never expose draft illustrations.
 * This is also the single source of truth for OG tags and Article image JSON-LD. */
import { publishedIssues } from './editorial.mjs';
import { coachingArticles, cornerDiagrams } from './coaching.mjs';
import { publishedVideos, longFormVideoLibrary } from './videos.mjs';

export const DEFAULT_SOCIAL_IMAGE = '/og/default.png';

export function socialImageSpecs(model) {
  const issues = publishedIssues(model);
  const has5v5 = issues.some(f => f.format === '5v5');
  const specs = [
    { route: '/', image: '/og/pages/home.png', title: has5v5 ? '5V5, 7V7 & 9V9 FOOTBALL GUIDES' : 'FREE FOOTBALL COACHING GUIDES', eyebrow: 'HOW WE PLAY FOOTBALL', deck: 'Free illustrated formations. Four principles. A job for every player.', frame: issues.find(f => f.format === '9v9' && f.slug === '3-1-3-1')?.shape },
    { route: '/about/', image: '/og/pages/about.png', title: 'SEVEN YEARS ON THE TOUCHLINE', eyebrow: 'ABOUT HOW WE PLAY FOOTBALL', deck: 'From grassroots coaching experience to free formation playbooks.', frame: issues.find(f => f.format === '9v9' && f.slug === '3-1-3-1')?.shape }
  ];
  specs.push({
    route: '/coaching/', image: '/og/pages/coaching.png',
    title: 'FOOTBALL COACHING GUIDES', eyebrow: 'HOW WE PLAY FOOTBALL · FREE RESOURCES',
    deck: '7v7, 9v9 and 11v11 tactics. Clear answers, videos and original coaching diagrams.',
    frame: undefined
  });
  for (const a of coachingArticles) {
    specs.push({
      route: a.href, image: `/og/coaching/${a.slug}.png`,
      title: a.shortTitle, eyebrow: `${a.formats.join(' & ')} · ${a.category}`,
      deck: a.slug === 'moving-from-7v7-to-9v9-england'
        ? 'A bigger pitch. Offside. No retreat line. The England 2026/27 changes explained for coaches.'
        : a.summary,
      // Do not mislabel a generic corner formation as a PSG, half-space or 11v11 double-pivot graphic.
      // The brand social generator will draw its neutral tactical pitch for these video-led guides.
      visual: a.slug === 'moving-from-7v7-to-9v9-england' ? 'pitch-comparison' : undefined,
      frame: a.slug === 'attacking-corners' ? cornerDiagrams.setup9v9 : undefined
    });
  }
  const videos = publishedVideos(model);
  specs.push({
    route: '/videos/', image: '/og/pages/videos.png',
    title: 'FOOTBALL COACHING VIDEOS', eyebrow: 'HOW WE PLAY FOOTBALL · WATCH',
    deck: `${longFormVideoLibrary(model).length} full-length films: formations, tactics, pressing, offside and set pieces for grassroots coaches.`,
    frame: videos[0]?.f.shape
  });
  for (const v of videos) {
    specs.push({
      route: v.href, image: v.thumbnail,
      title: `${v.formation} EXPLAINED`,
      eyebrow: `${v.format} · FORMATION VIDEO`,
      deck: `Watch the complete ${v.formation} formation explainer. Four playing principles and player roles.`,
      frame: v.f.shape
    });
  }
  for (const format of ['5v5', '7v7', '9v9']) {
    const inFormat = issues.filter(f => f.format === format);
    const first = inFormat[0];
    specs.push({
      route: `/formations/${format}/`,
      image: `/og/formats/${format}.png`,
      title: `${format.toUpperCase()} FORMATION GUIDES`,
      eyebrow: 'HOW WE PLAY FOOTBALL · GRASSROOTS COACHING',
      deck: first ? `${inFormat.length} free illustrated guides: ${inFormat.map(f => f.name).join(', ')}. Four principles and player roles.` : 'New formation guides in development.',
      frame: first?.shape
    });
  }
  for (const f of issues) {
    const base = `/formations/${f.format}/${f.slug}/`;
    const imageBase = `/og/formations/${f.format}/${f.slug}/`;
    specs.push({
      route: base, image: imageBase + 'guide.png',
      title: `THE ${f.name} FORMATION`, eyebrow: `${f.format} · FREE FORMATION PLAYBOOK`,
      deck: 'Starting shape, four playing principles and player responsibilities.', frame: f.shape
    });
    for (const r of f.rules || []) {
      const steps = f.diagrams?.[r.diagram]?.frames || [];
      specs.push({
        route: base + r.id + '/', image: imageBase + r.id + '.png',
        title: r.title, eyebrow: `${f.format} · ${f.name} · PRINCIPLE ${r.n}`,
        deck: r.summary || r.tag || '', frame: steps.find(x => x.verdict === 'right') || steps.at(-1) || f.shape
      });
    }
    for (const r of f.roles || []) {
      const steps = f.diagrams?.[r.diagram]?.frames || [];
      specs.push({
        route: base + 'positions/' + r.id + '/', image: imageBase + 'positions/' + r.id + '.png',
        title: r.title, eyebrow: `${f.format} · ${f.name} · PLAYER ROLES`,
        deck: r.head || '', frame: steps[0] || f.shape
      });
    }
  }
  return specs;
}
export function socialImageForRoute(route, model) {
  const clean = route.endsWith('/') ? route : route + '/';
  const spec = socialImageSpecs(model).find(s => s.route === clean);
  if (!spec) return { image: DEFAULT_SOCIAL_IMAGE, alt: 'How We Play Football: grassroots football coaching publication' };
  return {
    image: spec.image,
    alt: spec.title + ': How We Play Football coaching illustration'
  };
}
