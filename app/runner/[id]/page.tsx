import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import RunnerDetail from '@/components/runner/Detail';
import { RunnerList } from '@database/runner';
import type { Runner } from '@/types/runner';

// Get display name with localized version if available
function getDisplayName(runner: Runner): string {
  const localeKeys: (keyof Runner)[] = [
    'name:zh',
    'name:zh-TW',
    'name:ja',
    'name:ko',
    'name:es',
    'name:pt',
    'name:fr',
    'name:de',
    'name:ru',
  ];

  // Find the first localized name that exists
  for (const key of localeKeys) {
    const localizedName = runner[key];
    if (localizedName && typeof localizedName === 'string') {
      // Format: English Name (本地名称)
      return `${runner.name} (${localizedName})`;
    }
  }

  return runner.name;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const runner = RunnerList.find((r) => r.id === id);

  if (!runner) {
    return {
      title: 'Runner Not Found - Ultrahub',
      description: 'The requested runner profile could not be found.',
    };
  }

  const displayName = getDisplayName(runner);

  return {
    title: `${displayName} - Trail Running Elite | Ultrahub`,
    description: `View ${displayName}'s complete trail running profile from ${runner.nationality}. Find race results, social media links, videos, and sponsor information on Ultrahub.`,
    alternates: {
      canonical: `https://ultrahub.run/runner/${id}`,
      languages: {
        zh: `https://ultrahub.run/runner/${id}`,
        'zh-TW': `https://ultrahub.run/runner/${id}`,
        en: `https://ultrahub.run/runner/${id}`,
        es: `https://ultrahub.run/runner/${id}`,
        pt: `https://ultrahub.run/runner/${id}`,
        fr: `https://ultrahub.run/runner/${id}`,
        de: `https://ultrahub.run/runner/${id}`,
        ja: `https://ultrahub.run/runner/${id}`,
        ko: `https://ultrahub.run/runner/${id}`,
        ru: `https://ultrahub.run/runner/${id}`,
        'x-default': `https://ultrahub.run/runner/${id}`,
      },
    },
  };
}

export default async function RunnerDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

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
  const displayName = getDisplayName(runner);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: displayName,
    nationality: {
      '@type': 'Country',
      name: runner.nationality,
    },
    jobTitle: 'Professional Trail Runner',
    url: `https://ultrahub.run/runner/${runner.id}`,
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
