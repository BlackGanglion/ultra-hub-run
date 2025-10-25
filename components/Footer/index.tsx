'use client';

import { useTranslations } from 'next-intl';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function IndexFooter() {
  const t = useTranslations('footer');
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme } = useTheme();

  // Avoid hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  const logoSrc =
    mounted && resolvedTheme === 'dark' ? '/common/logo-dark.png' : '/common/logo-light.png';

  return (
    <>
      <div className="h-px w-full bg-gradient-to-r from-transparent via-blue-400/60 dark:via-blue-500/40 to-transparent" />
      <footer className="py-8 md:py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Logo and Copyright Section - Left */}
            <div className="flex-shrink-0 space-y-3">
              <Link href="/" className="cursor-pointer block">
                <Image
                  src={logoSrc}
                  alt="Ultrahub Logo"
                  width={140}
                  height={37}
                  className="h-9 w-auto opacity-90 hover:opacity-100 transition-opacity"
                />
              </Link>
              <p className="text-sm text-gray-600 dark:text-white/60">
                {t('copyright', { year: new Date().getFullYear() })}
              </p>
            </div>

            {/* Contact Section - Right */}
            <div className="text-center md:text-right">
              <p className="text-sm text-gray-600 dark:text-white/60">
                {t('contact')}
              </p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
