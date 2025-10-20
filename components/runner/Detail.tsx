'use client';

import { useLocale } from 'next-intl';
import { runnerList as runners } from '@database/runner';
import { sponsorList as sponsors } from '@database/sponsor';
import { getLocalizedRunnerName } from '@/utils/locale';
import CountryFlag from '@/components/common/CountryFlag';
import { useTheme } from 'next-themes';

export default function RunnerDetail(props: { id: string }) {
  const locale = useLocale();
  const { resolvedTheme } = useTheme();
  const runner = runners.find((r) => r.id === props.id);

  // This should not happen as we check in the page component
  if (!runner) {
    return null;
  }

  const localizedName = getLocalizedRunnerName(runner, locale);

  return (
    <div className="container mx-auto px-4 py-8 sm:py-12">
      <div className="max-w-6xl mx-auto">
        {/* Main Content - Photo Left, Info Right */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {/* Left - Square Photo */}
          <div className="w-full aspect-square overflow-hidden bg-gray-100">
            <img
              src={`/runner/${runner.id}/avatar.jpg`}
              alt={localizedName}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right - Basic Info */}
          <div className="flex flex-col justify-center gap-6">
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
              <div className="space-y-4">
                <h2 className="text-2xl font-semibold text-[var(--foreground)]">Sponsors</h2>
                <div className="flex flex-wrap gap-6">
                  {runner.sponsors.map((sponsor) => {
                    const sponsorInfo = sponsors[sponsor];
                    if (!sponsorInfo) return null;

                    return (
                      <a
                        key={sponsor}
                        href={sponsorInfo.official}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block hover:opacity-80 transition-opacity"
                      >
                        <img
                          src={resolvedTheme === 'dark' ? sponsorInfo.dark : sponsorInfo.light}
                          alt={sponsor}
                          className="h-12 object-contain"
                        />
                      </a>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
