/* Source-led coaching stories with a verified YouTube explainer.
 * Use the video metadata supplied by the channel, not an inferred upload date.
 * A click-to-play film can share an article URL but retains its own VideoObject. */
export function coachingVideoStructuredData(site, article) {
  if (!article?.video?.id || !/^[A-Za-z0-9_-]{11}$/.test(article.video.id)) {
    throw new Error('Coaching video article requires a verified YouTube ID');
  }
  const base = site.url.replace(/\/$/, '');
  const page = base + article.href;
  const image = base + '/og/coaching/' + article.slug + '.png';
  const articleId = page + '#article';
  const videoId = page + '#video';
  const videoUrl = 'https://www.youtube.com/watch?v=' + article.video.id;
  const duration = article.video.durationSeconds;
  return [
    {
      '@context': 'https://schema.org', '@type': 'Article', '@id': articleId,
      url: page, headline: article.title, description: article.description,
      mainEntityOfPage: { '@id': page }, datePublished: article.published,
      inLanguage: 'en-GB', isAccessibleForFree: true, articleSection: article.category,
      image: [{ '@type': 'ImageObject', url: image, width: 1200, height: 630, caption: article.shortTitle }],
      author: { '@type': 'Person', '@id': base + '/about/#niall-walsh', name: site.author.name, url: base + site.author.url },
      publisher: { '@type': 'Organization', '@id': base + '/#publisher', name: site.name, url: base + '/' },
      video: { '@id': videoId }, isBasedOn: videoUrl,
      isPartOf: { '@id': base + '/coaching/', '@type': 'CollectionPage', name: 'Coaching guides' }
    },
    {
      '@context': 'https://schema.org', '@type': 'VideoObject', '@id': videoId,
      name: article.video.title, description: article.summary,
      thumbnailUrl: [image], uploadDate: article.video.uploaded,
      duration: 'PT' + Math.floor(duration / 60) + 'M' + (duration % 60) + 'S',
      embedUrl: 'https://www.youtube-nocookie.com/embed/' + article.video.id,
      contentUrl: undefined,
      url: videoUrl, isAccessibleForFree: true,
      publisher: { '@type': 'Organization', '@id': base + '/#publisher', name: site.name, url: base + '/' },
      mainEntityOfPage: { '@id': page }
    },
    {
      '@context': 'https://schema.org', '@type': 'WebPage', '@id': page,
      url: page, name: article.title, description: article.description,
      inLanguage: 'en-GB', isPartOf: { '@id': base + '/#website' },
      mainEntity: { '@id': articleId }, hasPart: [{ '@id': videoId }],
      primaryImageOfPage: { '@type': 'ImageObject', url: image, width: 1200, height: 630 }
    }
  ];
}
