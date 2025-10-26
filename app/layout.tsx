import type { Metadata } from 'next';
import LocaleProvider from '@/components/provider/LocaleProvider';
import { ThemeProvider } from '@/components/provider/ThemeProvider';
import enMessages from '@/messages/en.json';
import IndexFooter from '@/components/footer';
import IndexHeader from '@/components/header';
import { inter, notoSansSC } from '@/utils/fonts';
import GoogleAnalytics from '@/components/analytics/GoogleAnalytics';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';

import './globals.css';

export const metadata: Metadata = {
  title: 'Ultrahub - Trail Running Elites Database',
  description:
    'Ultrahub is the definitive database of trail running elites from around the world. Find elite profiles, social media links, race videos, and podcast interviews all in one place.',
  icons: {
    icon: '/common/favicon.ico',
  },
  alternates: {
    canonical: 'https://ultrahub.run',
    languages: {
      zh: 'https://ultrahub.run',
      'zh-TW': 'https://ultrahub.run',
      en: 'https://ultrahub.run',
      es: 'https://ultrahub.run',
      pt: 'https://ultrahub.run',
      fr: 'https://ultrahub.run',
      de: 'https://ultrahub.run',
      ja: 'https://ultrahub.run',
      ko: 'https://ultrahub.run',
      ru: 'https://ultrahub.run',
      'x-default': 'https://ultrahub.run',
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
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
            <LocaleProvider messages={enMessages}>
              <main className="flex flex-col min-h-screen overflow-x-clip">
                <IndexHeader />
                {children}
                <IndexFooter />
              </main>
            </LocaleProvider>
          </ThemeProvider>
        </div>
      </body>
    </html>
  );
}
