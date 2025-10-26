import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import RunnerDetail from '@/components/runner/Detail';
import { RunnerList } from '@database/runner';
import type { SupportedLocale } from '@/i18n/routing';
import { getRunnerMetadata } from '@/utils/metadata';
import { getLocalizedRunnerName } from '@/utils/locale';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}): Promise<Metadata> {
  const { locale, id } = await params;
  const runner = RunnerList.find((r) => r.id === id);

  if (!runner) {
    const t = await getTranslations({ locale, namespace: 'seo.runner' });

    return {
      title: t('notFoundTitle'),
      description: t('notFoundDescription'),
    };
  }

  // Use localized name for the current locale
  const localizedName = getLocalizedRunnerName(runner, locale);

  return getRunnerMetadata(locale as SupportedLocale, id, localizedName);
}

export default async function RunnerDetailPage({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale, id } = await params;
  setRequestLocale(locale);

  // Check if runner exists
  const runner = RunnerList.find((r) => r.id === id);
  if (!runner) {
    notFound();
  }

  // Build sameAs array with non-null social media links
  const sameAs = [
    runner.instagram_url,
    runner.x_url,
    runner.facebook_url,
    runner.tiktok_url,
    runner.strava_url,
    runner.wikipedia_url,
    runner.linkedin_url,
    runner.website_url,
    runner.xiaohongshu_url,
    runner.weibo_url,
  ].filter((url): url is string => url !== null);

  // Build JSON-LD structured data
  const localizedName = getLocalizedRunnerName(runner, locale);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: localizedName,
    nationality: {
      '@type': 'Country',
      name: runner.nationality,
    },
    jobTitle: 'Professional Trail Runner',
    url: `https://ultrahub.run/${locale}/runner/${runner.id}`,
    ...(sameAs.length > 0 && { sameAs }),
    ...(runner.sponsors.length > 0 && {
      affiliation: runner.sponsors.map((sponsor) => ({
        '@type': 'Organization',
        name: sponsor,
      })),
    }),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <RunnerDetail id={id} />
    </>
  );
}
