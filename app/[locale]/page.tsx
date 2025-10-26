import { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import IndexPageClient from './page.client';
import { SupportedLocale } from '@/i18n/routing';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  return {
    title: 'Ultrahub - Trail Running Elites Database',
    description:
      'Ultrahub is the definitive database of trail running elites from around the world. Find elite profiles, social media links, race videos, and podcast interviews all in one place.',
    alternates: {
      canonical: `https://ultrahub.run/${locale}`,
      languages: {
        zh: 'https://ultrahub.run/zh',
        'zh-TW': 'https://ultrahub.run/zh-TW',
        en: 'https://ultrahub.run/en',
        es: 'https://ultrahub.run/es',
        pt: 'https://ultrahub.run/pt',
        fr: 'https://ultrahub.run/fr',
        de: 'https://ultrahub.run/de',
        ja: 'https://ultrahub.run/ja',
        ko: 'https://ultrahub.run/ko',
        ru: 'https://ultrahub.run/ru',
        'x-default': 'https://ultrahub.run/en',
      },
    },
  };
}

export default async function IndexPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale as SupportedLocale);

  return <IndexPageClient />;
}
