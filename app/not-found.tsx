'use client';

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { useTranslations } from 'next-intl';

export default function NotFound() {
  const t = useTranslations('notFound');

  return (
    <div className="flex-1 flex items-center justify-center">
      <div className="text-center space-y-6 py-20">
        <h1 className="text-6xl font-bold text-[var(--foreground)]">{t('title')}</h1>
        <h2 className="text-2xl font-semibold text-[var(--foreground)]">{t('heading')}</h2>
        <p className="text-lg text-[var(--text-secondary)]">
          {t('description')}
        </p>
        <div className="pt-4">
          <Link
            href="/"
            className="group inline-flex items-center gap-2 px-8 py-3 text-sm font-medium text-[var(--foreground)] border-2 border-[var(--foreground)] hover:bg-[var(--foreground)] hover:text-[var(--background)] transition-all duration-300 uppercase tracking-wider"
          >
            <ArrowLeft className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" />
            <span>{t('backToHome')}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
