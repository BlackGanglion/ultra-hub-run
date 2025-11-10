'use client';

import { useMemo, useState, useEffect } from 'react';
import Image from 'next/image';
import { Link } from '@/i18n/routing';
import { useTheme } from 'next-themes';
import { useTranslations, useLocale } from 'next-intl';
import { RunnerList } from '@database/runner';
import { SponsorList } from '@database/sponsor';
import { getLocalizedRunnerName } from '@/utils/locale';
import { searchRunners } from '@/utils/search';
import CountryFlag from '@/components/common/CountryFlag';
import AvatarImage from '@/components/runner/AvatarImage';

interface SearchResultProps {
  searchTerm: string;
}

export default function SearchResult({ searchTerm }: SearchResultProps) {
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme } = useTheme();
  const tRunner = useTranslations('runner');
  const tSearch = useTranslations('search');
  const locale = useLocale();

  useEffect(() => {
    setMounted(true);
  }, []);

  const searchResults = useMemo(() => {
    return searchRunners(RunnerList, searchTerm);
  }, [searchTerm]);

  if (searchResults.length === 0) {
    return (
      <div className="max-w-5xl mx-auto py-12 sm:px-4">
        <div className="text-center text-muted-foreground">
          <p className="text-lg">{tSearch('noResults', { searchTerm })}</p>
          <p className="text-sm mt-2">{tSearch('tryDifferent')}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto py-8 sm:px-4">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-foreground">
          {tSearch('foundResults', { count: searchResults.length })}
        </h2>
      </div>

      <div className="space-y-3">
        {searchResults.map(({ runner }) => {
          const localizedName = getLocalizedRunnerName(runner, locale);

          return (
            <div
              key={runner.id}
              className="flex items-center gap-4 p-3 sm:p-4 bg-card rounded-lg border border-border hover:border-primary transition-all duration-300 hover:shadow-md"
            >
              <div className="shrink-0">
                <AvatarImage
                  runnerId={runner.id}
                  runnerName={localizedName}
                  width={80}
                  height={80}
                  className="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-lg"
                />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="font-bold text-base sm:text-lg text-foreground truncate">
                    {localizedName}
                  </h3>
                  <div className="shrink-0">
                    <CountryFlag countryName={runner.nationality} />
                  </div>
                </div>

                {runner.sponsors && runner.sponsors.length > 0 && (
                  <div className="flex items-center gap-2 flex-wrap">
                    {runner.sponsors.map((sponsor) => {
                      const sponsorInfo = SponsorList[sponsor];
                      if (!sponsorInfo) return null;

                      const logoSrc =
                        mounted && resolvedTheme === 'dark' ? sponsorInfo.dark : sponsorInfo.light;

                      return (
                        <a
                          key={sponsor}
                          href={sponsorInfo.official}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <Image
                            src={logoSrc}
                            alt={sponsor}
                            width={80}
                            height={24}
                            className="h-5 sm:h-6 w-auto max-w-[60px] sm:max-w-[80px] object-contain opacity-70 hover:opacity-100 transition-opacity"
                          />
                        </a>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="shrink-0">
                <Link
                  href={`/runner/${runner.id}`}
                  className="text-[10px] sm:text-xs font-light cursor-pointer text-foreground border-b border-foreground pb-0.5 hover:text-primary hover:border-primary transition-colors duration-300 uppercase tracking-wide whitespace-nowrap"
                >
                  {tRunner('discoverMore')}
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
