import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ultra ruuner hub',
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
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
