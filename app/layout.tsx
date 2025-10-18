import type { Metadata } from 'next';
import LocaleProvider from '@/components/provider/LocaleProvider';
import { ThemeProvider } from '@/components/provider/ThemeProvider';
import zhMessages from '@/messages/zh.json';
import './globals.css';

export const metadata: Metadata = {
  title: 'Ultrahub - Trail Running Athletes Database',
  description:
    'ultrahub is the definitive database of elite trail runners from around the world. Find athlete profiles, social media links, race videos, and podcast interviews all in one place.',
  icons: {
    icon: '/common/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html suppressHydrationWarning>
      <body>
        <div className="mx-auto w-full px-4 md:px-12">
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            storageKey="ultrahub-theme"
            disableTransitionOnChange={false}
          >
            <LocaleProvider messages={zhMessages}>{children}</LocaleProvider>
          </ThemeProvider>
        </div>
      </body>
    </html>
  );
}
