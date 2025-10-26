import { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import IndexPageClient from './page.client';
import { SupportedLocale } from '@/i18n/routing';
import { getHomeMetadata } from '@/utils/metadata';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  return getHomeMetadata(locale as SupportedLocale);
}

export default async function IndexPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale as SupportedLocale);

  return <IndexPageClient />;
}
