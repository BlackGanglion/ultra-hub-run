'use client';

import Image from 'next/image';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Globe } from 'lucide-react';
import type { Runner } from '@/types/runner';

interface SocialPlatform {
  name: string;
  key: keyof Runner;
  svgLogoDark?: string;
  svgLogoLight?: string;
  useLucideIcon?: boolean;
  showOnlyForLocales?: string[];
}

const SocialPlatforms: SocialPlatform[] = [
  {
    name: 'Strava',
    key: 'strava_url',
    svgLogoDark: '/common/strava-dark.svg',
    svgLogoLight: '/common/strava-light.svg',
  },
  {
    name: 'Instagram',
    key: 'instagram_url',
    svgLogoDark: '/common/Instagram-dark.svg',
    svgLogoLight: '/common/Instagram-light.svg',
  },
  {
    name: 'Substack',
    key: 'substack_url',
    svgLogoDark: '/common/substack-dark.svg',
    svgLogoLight: '/common/substack-light.svg',
  },
  {
    name: 'X',
    key: 'x_url',
    svgLogoDark: '/common/X-dark.svg',
    svgLogoLight: '/common/X-light.svg',
  },
  {
    name: 'Facebook',
    key: 'facebook_url',
    svgLogoDark: '/common/facebook-dark.svg',
    svgLogoLight: '/common/facebook-light.svg',
  },
  {
    name: 'TikTok',
    key: 'tiktok_url',
    svgLogoDark: '/common/tiktok-dark.svg',
    svgLogoLight: '/common/tiktok-light.svg',
  },
  {
    name: 'Wikipedia',
    key: 'wikipedia_url',
    svgLogoDark: '/common/wikipedia-dark.svg',
    svgLogoLight: '/common/wikipedia-light.svg',
  },
  {
    name: 'LinkedIn',
    key: 'linkedin_url',
    svgLogoDark: '/common/linkedin-dark.svg',
    svgLogoLight: '/common/linkedin-light.svg',
  },
  {
    name: 'Website',
    key: 'website_url',
    useLucideIcon: true,
  },
  {
    name: 'Xiaohongshu',
    key: 'xiaohongshu_url',
    svgLogoDark: '/common/xiaohongshu-dark.svg',
    svgLogoLight: '/common/xiaohongshu-light.svg',
    showOnlyForLocales: ['zh', 'zh-TW'],
  },
  {
    name: 'Weibo',
    key: 'weibo_url',
    svgLogoDark: '/common/weibo-dark.svg',
    svgLogoLight: '/common/weibo-light.svg',
    showOnlyForLocales: ['zh', 'zh-TW'],
  },
];

export default function SocialMediaLinks({ runner }: { runner: Runner }) {
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme } = useTheme();
  const locale = useLocale();
  const t = useTranslations('runnerDetail');

  // Avoid hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  // Filter platforms based on locale restrictions
  const visiblePlatforms = SocialPlatforms.filter((platform) => {
    if (platform.showOnlyForLocales) {
      return platform.showOnlyForLocales.includes(locale);
    }
    return true;
  });

  return (
    <div className="space-y-3">
      <h2 className="text-2xl font-medium text-foreground">{t('socialMedia')}</h2>
      <div className="grid grid-cols-5 gap-3">
        {visiblePlatforms.map((platform) => {
          const url = runner[platform.key] as string | null;
          const hasLink = url && url !== null;
          const isDark = mounted && resolvedTheme === 'dark';

          const content = (
            <div className="w-full h-full flex items-center justify-center">
              {platform.useLucideIcon ? (
                <Globe
                  size={60}
                  className={
                    hasLink ? (isDark ? 'text-white' : 'text-black') : 'text-gray-400 opacity-50'
                  }
                  strokeWidth={1.5}
                />
              ) : (
                <Image
                  src={isDark ? platform.svgLogoDark! : platform.svgLogoLight!}
                  alt={platform.name}
                  width={60}
                  height={60}
                  className={`w-full h-full max-w-full max-h-full object-contain ${
                    !hasLink ? 'opacity-30 grayscale' : ''
                  }`}
                />
              )}
            </div>
          );

          if (hasLink) {
            return (
              <a
                key={platform.key}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block py-3 px-4 rounded-lg hover:scale-110 hover:shadow-xl transition-all duration-300"
              >
                {content}
              </a>
            );
          }

          return (
            <div key={platform.key} className="block py-3 px-4 rounded-lg cursor-not-allowed">
              {content}
            </div>
          );
        })}
      </div>
    </div>
  );
}
