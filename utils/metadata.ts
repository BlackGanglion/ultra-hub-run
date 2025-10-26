import { getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
import type { SupportedLocale } from '@/i18n/routing';

const BASE_URL = 'https://ultrahub.run';

/**
 * Generate alternates for all supported locales
 */
function generateAlternates(path: string = '') {
  const locales: SupportedLocale[] = [
    'zh',
    'zh-TW',
    'en',
    'es',
    'pt',
    'fr',
    'de',
    'ja',
    'ko',
    'ru',
  ];

  const languages: Record<string, string> = {};

  locales.forEach((locale) => {
    languages[locale] = `${BASE_URL}/${locale}${path}`;
  });

  languages['x-default'] = `${BASE_URL}/en${path}`;

  return languages;
}

/**
 * Get localized metadata for home page
 */
export async function getHomeMetadata(locale: SupportedLocale): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'seo.home' });

  return {
    title: t('title'),
    description: t('description'),
    alternates: {
      canonical: `${BASE_URL}/${locale}`,
      languages: generateAlternates(),
    },
  };
}

/**
 * Get localized metadata for runner detail page
 */
export async function getRunnerMetadata(
  locale: SupportedLocale,
  runnerId: string,
  runnerName: string
): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'seo.runner' });

  const title = t('titleTemplate', { name: runnerName });
  const description = t('descriptionTemplate', { name: runnerName });

  return {
    title,
    description,
    alternates: {
      canonical: `${BASE_URL}/${locale}/runner/${runnerId}`,
      languages: generateAlternates(`/runner/${runnerId}`),
    },
  };
}
