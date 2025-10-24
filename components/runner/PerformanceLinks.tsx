'use client';

import Image from 'next/image';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import type { Runner } from '@/types/runner';

interface PerformancePlatform {
  name: string;
  key: keyof Runner;
  svgLogoDark: string;
  svgLogoLight: string;
  color: string;
}

const PerformancePlatforms: PerformancePlatform[] = [
  {
    name: 'ITRA',
    key: 'itra_url',
    svgLogoDark: '/common/itra-dark.svg',
    svgLogoLight: '/common/itra-light.svg',
    color: 'rgb(41, 45, 50)',
  },
  {
    name: 'UTMB',
    key: 'utmb_url',
    svgLogoDark: '/common/utmb-dark.svg',
    svgLogoLight: '/common/utmb-light.svg',
    color: 'rgb(0, 13, 68)',
  },
];

export default function PerformanceLinks({ runner }: { runner: Runner }) {
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme } = useTheme();
  const t = useTranslations('runnerDetail');

  // Avoid hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);
  const availableLinks = PerformancePlatforms.filter(
    (platform) => runner[platform.key] && runner[platform.key] !== null
  );

  if (availableLinks.length === 0) {
    return null;
  }

  return (
    <div className="space-y-3">
      <h2 className="text-2xl font-medium text-[var(--foreground)]">{t('performance')}</h2>
      <div className="grid grid-cols-2 gap-4">
        {availableLinks.map((platform) => {
          const url = runner[platform.key] as string;
          const logoSrc =
            mounted && resolvedTheme === 'dark' ? platform.svgLogoDark : platform.svgLogoLight;

          return (
            <a
              key={platform.key}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block py-4 px-6 sm:py-5 sm:px-8 rounded-lg hover:scale-110 hover:shadow-xl transition-all duration-300"
            >
              <div className="w-full h-full flex items-center justify-center">
                <Image
                  src={logoSrc}
                  alt={platform.name}
                  width={200}
                  height={80}
                  className="w-full h-full max-w-full max-h-full object-contain"
                />
              </div>
            </a>
          );
        })}
      </div>
    </div>
  );
}
