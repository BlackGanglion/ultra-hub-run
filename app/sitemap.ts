import type { MetadataRoute } from 'next';
import { RunnerList } from '@database/runner';
import { routing } from '@/i18n/routing';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://ultrahub.run';
  const currentDate = new Date();
  const routes: MetadataRoute.Sitemap = [];

  // Generate homepage for each locale
  routing.locales.forEach((locale) => {
    routes.push({
      url: `${baseUrl}/${locale}`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 1.0,
    });
  });

  // Generate runner detail pages for each locale
  routing.locales.forEach((locale) => {
    RunnerList.forEach((runner) => {
      routes.push({
        url: `${baseUrl}/${locale}/runner/${runner.id}`,
        lastModified: currentDate,
        changeFrequency: 'weekly',
        priority: 0.8,
      });
    });
  });

  return routes;
}
