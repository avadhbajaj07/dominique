import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: '/', priority: 1 },
    { path: '/about-dominique', priority: 0.9 },
    { path: '/coaching', priority: 0.9 },
    { path: '/french-tutoring', priority: 0.9 },
    { path: '/lets-connect', priority: 0.8 },
  ];

  return routes.map(({ path, priority }) => ({
    url: `https://dominiquevellutini.com${path}`,
    changeFrequency: 'monthly',
    priority,
  }));
}
