'use client';

import { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronDown } from 'lucide-react';
import { useTheme } from 'next-themes';
import { useTranslations, useLocale } from 'next-intl';
import { RunnerList } from '@database/runner';
import { SponsorList } from '@database/sponsor';
import type { GroupByType, GroupedRunners } from '@/types/runner';
import { getLocalizedRunnerName } from '@/utils/locale';
import CountryFlag from '@/components/common/CountryFlag';

interface RunnerListProps {
  onGroupChange?: (groupBy: GroupByType, groupKeys: string[]) => void;
}

export default function Runners({ onGroupChange }: RunnerListProps = {}) {
  const { resolvedTheme } = useTheme();
  const t = useTranslations('runner');
  const locale = useLocale();
  const [groupBy, setGroupBy] = useState<GroupByType>('alphabet');

  // 分组逻辑
  const groupedRunners = useMemo(() => {
    const groups: GroupedRunners = {};

    RunnerList.forEach((runner) => {
      let key = '';

      switch (groupBy) {
        case 'alphabet':
          key = runner.name.charAt(0).toUpperCase();
          break;
        case 'country':
          key = runner.nationality;
          break;
        case 'sponsor':
          runner.sponsors.forEach((sponsor) => {
            if (!groups[sponsor]) {
              groups[sponsor] = [];
            }
            groups[sponsor].push(runner);
          });
          return;
      }

      if (!groups[key]) {
        groups[key] = [];
      }
      groups[key].push(runner);
    });

    // 按照 key 排序（忽略大小写），并且对每个分组内的运动员按名字排序（忽略大小写）
    const sortedGroups: GroupedRunners = {};
    Object.keys(groups)
      .sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase()))
      .forEach((key) => {
        sortedGroups[key] = groups[key].sort((a, b) =>
          a.name.toLowerCase().localeCompare(b.name.toLowerCase())
        );
      });

    return sortedGroups;
  }, [groupBy]);

  // 通知父组件分组变化
  useEffect(() => {
    if (onGroupChange) {
      const groupKeys = Object.keys(groupedRunners);
      onGroupChange(groupBy, groupKeys);
    }
  }, [groupBy, groupedRunners, onGroupChange]);

  return (
    <div className="max-w-[1680px] mx-auto py-4 sm:py-12">
      {/* Sort By Section */}
      <div className="w-full mb-6 sm:mb-8">
        {/* 小屏显示下拉列表 */}
        <div className="sm:hidden flex items-center justify-end gap-3">
          <label
            htmlFor="sort-select"
            className="text-sm font-semibold text-[var(--foreground)] whitespace-nowrap"
          >
            {t('sortBy')}
          </label>
          <div className="relative max-w-[33.333%]">
            <select
              id="sort-select"
              value={groupBy}
              onChange={(e) => setGroupBy(e.target.value as GroupByType)}
              className="w-full px-3 py-1.5 pr-8 rounded-lg bg-[var(--card-bg)] text-[var(--foreground)] border border-[var(--border)] focus:border-[var(--primary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 text-sm transition-all duration-300 appearance-none cursor-pointer"
            >
              <option value="alphabet">{t('sortByAlphabet')}</option>
              <option value="country">{t('sortByCountry')}</option>
              <option value="sponsor">{t('sortBySponsor')}</option>
            </select>
            <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--foreground)] pointer-events-none" />
          </div>
        </div>

        {/* 大屏显示按钮组 */}
        <div className="hidden sm:flex flex-wrap items-center justify-end gap-3">
          <h2 className="text-lg font-semibold text-[var(--foreground)]">{t('sortBy')}</h2>
          <button
            onClick={() => setGroupBy('alphabet')}
            className={`px-4 py-2 rounded-lg font-medium text-sm transition-all cursor-pointer duration-300 ${
              groupBy === 'alphabet'
                ? 'bg-[var(--primary)] text-white shadow-md'
                : 'bg-[var(--card-bg)] text-[var(--foreground)] border border-[var(--border)] hover:border-[var(--primary)]'
            }`}
          >
            {t('sortByAlphabet')}
          </button>
          <button
            onClick={() => setGroupBy('country')}
            className={`px-4 py-2 rounded-lg font-medium text-sm transition-all cursor-pointer duration-300 ${
              groupBy === 'country'
                ? 'bg-[var(--primary)] text-white shadow-md'
                : 'bg-[var(--card-bg)] text-[var(--foreground)] border border-[var(--border)] hover:border-[var(--primary)]'
            }`}
          >
            {t('sortByCountry')}
          </button>
          <button
            onClick={() => setGroupBy('sponsor')}
            className={`px-4 py-2 rounded-lg font-medium text-sm transition-all cursor-pointer duration-300 ${
              groupBy === 'sponsor'
                ? 'bg-[var(--primary)] text-white shadow-md'
                : 'bg-[var(--card-bg)] text-[var(--foreground)] border border-[var(--border)] hover:border-[var(--primary)]'
            }`}
          >
            {t('sortBySponsor')}
          </button>
        </div>
      </div>

      {/* Runner List */}
      <div className="w-full">
        {Object.entries(groupedRunners).map(([groupKey, runners]) => (
          <div
            key={groupKey}
            id={`group-${groupKey}`}
            className="flex items-start gap-6 mb-4 border-b border-[var(--border)]/30 pb-4 scroll-mt-20"
          >
            {/* Group Letter or Flag */}
            <div
              className={`flex-shrink-0 flex items-center justify-center ${groupBy === 'sponsor' ? 'w-16 sm:w-32' : 'w-12'}`}
            >
              {groupBy === 'country' ? (
                <CountryFlag countryName={groupKey} size="lg" />
              ) : groupBy === 'sponsor' ? (
                <a
                  href={SponsorList[groupKey]?.official}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  <Image
                    src={
                      resolvedTheme === 'dark'
                        ? SponsorList[groupKey]?.dark
                        : SponsorList[groupKey]?.light
                    }
                    alt={groupKey}
                    width={112}
                    height={112}
                    className="w-16 h-16 sm:w-28 sm:h-28 object-contain hover:opacity-80 transition-opacity cursor-pointer"
                  />
                </a>
              ) : (
                <h2 className="text-4xl font-bold text-[var(--text-secondary)]/40">{groupKey}</h2>
              )}
            </div>

            {/* Runners Wrap Layout */}
            <div className="flex-1">
              <div className="flex flex-col gap-3 sm:grid sm:grid-cols-[repeat(auto-fill,240px)] sm:justify-between sm:gap-6">
                {runners.map((runner) => {
                  const localizedName = getLocalizedRunnerName(runner, locale);
                  return (
                    <div
                      key={runner.id}
                      className="group transition-transform duration-300 cursor-pointer"
                    >
                      {/* Mobile Layout - Horizontal */}
                      <div className="flex sm:hidden items-center gap-3">
                        {/* Avatar */}
                        <div className="w-16 h-16 flex-shrink-0 overflow-hidden rounded-lg bg-gray-100">
                          <Image
                            src={`/runner/${runner.id}/avatar.jpg`}
                            alt={runner.name}
                            width={64}
                            height={64}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        {/* Name and Flag - Allow text wrapping */}
                        <div className="flex-1 min-w-0">
                          <h3 className="font-bold text-base text-[var(--foreground)]">
                            {localizedName}
                          </h3>
                          <div className="flex items-center gap-2 mt-1">
                            <CountryFlag countryName={runner.nationality} />
                          </div>
                        </div>

                        {/* Discover More Button */}
                        <div className="flex-shrink-0 flex items-center">
                          <Link
                            href={`/runner/${runner.id}`}
                            className="text-[10px] font-light cursor-pointer text-[var(--foreground)] border-b-1 border-[var(--foreground)] pb-0.5 hover:text-[var(--primary)] hover:border-[var(--primary)] transition-colors duration-300 uppercase tracking-wide whitespace-nowrap"
                          >
                            {t('discoverMore')}
                          </Link>
                        </div>
                      </div>

                      {/* Desktop Layout - Vertical */}
                      <div className="hidden sm:block">
                        {/* Avatar */}
                        <div className="w-full aspect-square overflow-hidden bg-gray-100 mb-3">
                          <Image
                            src={`/runner/${runner.id}/avatar.jpg`}
                            alt={runner.name}
                            width={240}
                            height={240}
                            className="w-full h-full object-cover transition-all duration-300"
                          />
                        </div>

                        {/* Name and Flag Row */}
                        <div className="flex items-center justify-between mb-1">
                          <h3
                            className={`font-bold text-[var(--foreground)] flex-1 ${
                              localizedName.length > 18
                                ? 'text-sm'
                                : localizedName.length > 15
                                  ? 'text-base'
                                  : 'text-lg'
                            }`}
                          >
                            {localizedName}
                          </h3>
                          <div className="flex-shrink-0 ml-2">
                            <CountryFlag countryName={runner.nationality} />
                          </div>
                        </div>

                        {/* Discover More Button */}
                        <Link
                          href={`/runner/${runner.id}`}
                          className="text-xs font-light cursor-pointer text-[var(--foreground)] border-b-1 border-[var(--foreground)] pb-0.5 hover:text-[var(--primary)] hover:border-[var(--primary)] transition-colors duration-300 uppercase tracking-wide"
                        >
                          {t('discoverMore')}
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
