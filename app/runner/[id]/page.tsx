import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import RunnerDetail from '@/components/runner/Detail';
import { RunnerList } from '@database/runner';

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

  return {
    title: `${runner.name} - Trail Running Elite | Ultrahub`,
    description: `View ${runner.name}'s complete trail running profile from ${runner.nationality}. Find race results, social media links, videos, and sponsor information on Ultrahub.`,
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
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: runner.name,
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
