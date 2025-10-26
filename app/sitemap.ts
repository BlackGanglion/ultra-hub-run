import type { MetadataRoute } from 'next';
import { RunnerList } from '@database/runner';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://ultrahub.run';
  const currentDate = new Date();

  // Homepage
  const routes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 1.0,
    },
  ];

  // Runner detail pages
  const runnerRoutes: MetadataRoute.Sitemap = RunnerList.map((runner) => ({
    url: `${baseUrl}/runner/${runner.id}`,
    lastModified: currentDate,
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  return [...routes, ...runnerRoutes];
}
