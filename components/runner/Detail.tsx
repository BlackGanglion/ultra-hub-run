'use client';

import { useLocale, useTranslations } from 'next-intl';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import { RunnerList } from '@database/runner';
import { SponsorList } from '@database/sponsor';
import { getLocalizedRunnerName } from '@/utils/locale';
import CountryFlag from '@/components/common/CountryFlag';
import { useTheme } from 'next-themes';
import SocialMediaLinks from './SocialMediaLinks';
import PerformanceLinks from './PerformanceLinks';
import PromoVideo from './PromoVideo';
import PostcardVideo from './PostcardVideo';

export default function RunnerDetail(props: { id: string }) {
  const [mounted, setMounted] = useState(false);
  const locale = useLocale();
  const t = useTranslations('runnerDetail');
  const { resolvedTheme } = useTheme();
  const runner = RunnerList.find((r) => r.id === props.id);

  useEffect(() => {
    setMounted(true);
  }, []);

  // This should not happen as we check in the page component
  if (!runner) {
    return null;
  }

  const localizedName = getLocalizedRunnerName(runner, locale);

  return (
    <div className="w-full max-w-5xl mx-auto py-12">
      {/* Main Content - Photo Left, Info Right */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
        {/* Left - Square Photo */}
        <div className="md:sticky md:top-4 md:self-start w-full aspect-square overflow-hidden bg-gray-100">
          <Image
            src={`/runner/${runner.id}/avatar.jpg`}
            alt={localizedName}
            width={600}
            height={600}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right - Basic Info */}
        <div className="flex flex-col gap-6">
          {/* Name */}
          <h1 className="text-4xl sm:text-5xl font-bold text-[var(--foreground)]">
            {localizedName}
          </h1>

          {/* Nationality */}
          <div className="flex items-center gap-3">
            <CountryFlag countryName={runner.nationality} size="lg" />
            <span className="text-xl text-[var(--foreground)]">{runner.nationality}</span>
          </div>

          {/* Sponsors */}
          {runner.sponsors.length > 0 && (
            <div className="space-y-3">
              <h2 className="text-2xl font-medium text-[var(--foreground)]">{t('sponsors')}</h2>
              <div className="grid grid-cols-4 gap-4">
                {runner.sponsors.map((sponsor) => {
                  const sponsorInfo = SponsorList[sponsor];
                  if (!sponsorInfo) return null;

                  return (
                    <a
                      key={sponsor}
                      href={sponsorInfo.official}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group block aspect-square p-2 rounded-lg hover:scale-110 hover:shadow-xl transition-all duration-300"
                    >
                      <Image
                        src={
                          mounted && resolvedTheme === 'dark' ? sponsorInfo.dark : sponsorInfo.light
                        }
                        alt={sponsor}
                        width={120}
                        height={120}
                        className="w-full h-full object-contain"
                      />
                    </a>
                  );
                })}
              </div>
            </div>
          )}

          {/** Performance */}
          <PerformanceLinks runner={runner} />

          {/* Social Media Links */}
          <SocialMediaLinks runner={runner} />
        </div>
      </div>

      {/* Video Section */}
      <PromoVideo promoIds={runner.promo_ids} />

      {/* Postcard Section */}
      <PostcardVideo postcardIds={runner.postcard_ids} />
    </div>
  );
}
