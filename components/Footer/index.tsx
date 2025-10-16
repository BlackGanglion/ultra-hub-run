'use client';

import { useTranslations } from 'next-intl';

export default function IndexFooter() {
  const t = useTranslations('footer');
  return (
    <>
      <div className="h-px w-full bg-gradient-to-r from-transparent via-blue-400/60 dark:via-blue-500/40 to-transparent" />
      <footer className="px-6 md:px-10 py-8 text-center text-sm text-gray-600 dark:text-white/60">
        <p>{t('copyright', { year: new Date().getFullYear() })}</p>
      </footer>
    </>
  );
}