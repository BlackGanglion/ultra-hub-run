import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { ThemeProvider } from '@/components/provider/ThemeProvider';
import IndexFooter from '@/components/footer';
import IndexHeader from '@/components/header';
import GoogleAnalytics from '@/components/analytics/GoogleAnalytics';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { routing } from '@/i18n/routing';
import { SupportedLocale } from '@/i18n/routing';
import { inter, notoSansSC } from '@/utils/fonts';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  // Validate locale
  if (!routing.locales.includes(locale as SupportedLocale)) {
    notFound();
  }

  return {
    title: 'Ultrahub - Trail Running Elites Database',
    description:
      'Ultrahub is the definitive database of trail running elites from around the world. Find elite profiles, social media links, race videos, and podcast interviews all in one place.',
    icons: {
      icon: '/common/favicon.ico',
    },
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

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;

  // Validate that the incoming `locale` parameter is valid
  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  // Enable static rendering
  setRequestLocale(locale);

  // Get messages for the locale
  const messages = await getMessages();

  return (
    <html lang={locale} suppressHydrationWarning>
      <body className={`${inter.className} ${notoSansSC.className}`}>
        <GoogleAnalytics />
        <Analytics />
        <SpeedInsights />
        <div className="mx-auto w-full px-4 md:px-12">
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            storageKey="ultrahub-theme"
            disableTransitionOnChange={false}
          >
            <NextIntlClientProvider locale={locale} messages={messages}>
              <main className="flex flex-col min-h-screen overflow-x-clip">
                <IndexHeader />
                {children}
                <IndexFooter />
              </main>
            </NextIntlClientProvider>
          </ThemeProvider>
        </div>
      </body>
    </html>
  );
}
