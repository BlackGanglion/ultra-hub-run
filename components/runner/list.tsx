'use client';

import { useState, useMemo } from 'react';
import { ChevronDown } from 'lucide-react';
import { runnerList } from '@database/runner';
import type { Runner, GroupByType, GroupedRunners } from '@/types/runner';
import { getCountryCode } from '@/utils/countryCode';
import * as flags from 'country-flag-icons/react/3x2';

// 国旗组件
function CountryFlag({ countryName }: { countryName: string }) {
  const countryCode = getCountryCode(countryName);

  if (!countryCode) {
    return null;
  }

  const FlagComponent = (flags as any)[countryCode];

  if (!FlagComponent) {
    return null;
  }

  return <FlagComponent className="w-5 h-4 rounded-sm" title={countryName} />;
}

export default function RunnerList() {
  const [searchTerm, setSearchTerm] = useState('');
  const [groupBy, setGroupBy] = useState<GroupByType>('alphabet');

  // 搜索过滤
  const filteredRunners = useMemo(() => {
    if (!searchTerm) return runnerList;
    const term = searchTerm.toLowerCase();
    return runnerList.filter((runner) => runner.name.toLowerCase().includes(term));
  }, [searchTerm]);

  // 分组逻辑
  const groupedRunners = useMemo(() => {
    const groups: GroupedRunners = {};

    filteredRunners.forEach((runner) => {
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

    // 按照 key 排序，并且对每个分组内的运动员按名字排序
    const sortedGroups: GroupedRunners = {};
    Object.keys(groups)
      .sort()
      .forEach((key) => {
        sortedGroups[key] = groups[key].sort((a, b) => a.name.localeCompare(b.name));
      });

    return sortedGroups;
  }, [filteredRunners, groupBy]);

  return (
    <div className="w-full py-6 sm:py-12">
      {/* Sort By Section */}
      <div className="w-full mb-6 sm:mb-8">
        {/* 小屏显示下拉列表 */}
        <div className="sm:hidden px-4 flex items-center justify-end gap-3">
          <label
            htmlFor="sort-select"
            className="text-sm font-semibold text-[var(--foreground)] whitespace-nowrap"
          >
            Sort by:
          </label>
          <div className="relative max-w-[33.333%]">
            <select
              id="sort-select"
              value={groupBy}
              onChange={(e) => setGroupBy(e.target.value as GroupByType)}
              className="w-full px-3 py-1.5 pr-8 rounded-lg bg-[var(--card-bg)] text-[var(--foreground)] border border-[var(--border)] focus:border-[var(--primary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 text-sm transition-all duration-300 appearance-none cursor-pointer"
            >
              <option value="alphabet">Name (A-Z)</option>
              <option value="country">Country</option>
              <option value="sponsor">Sponsor</option>
            </select>
            <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--foreground)] pointer-events-none" />
          </div>
        </div>

        {/* 大屏显示按钮组 */}
        <div className="hidden sm:flex flex-wrap items-center justify-end gap-3">
          <h2 className="text-lg font-semibold text-[var(--foreground)]">Sort by:</h2>
          <button
            onClick={() => setGroupBy('alphabet')}
            className={`px-4 py-2 rounded-lg font-medium text-sm transition-all cursor-pointer duration-300 ${
              groupBy === 'alphabet'
                ? 'bg-[var(--primary)] text-white shadow-md'
                : 'bg-[var(--card-bg)] text-[var(--foreground)] border border-[var(--border)] hover:border-[var(--primary)]'
            }`}
          >
            Name (A-Z)
          </button>
          <button
            onClick={() => setGroupBy('country')}
            className={`px-4 py-2 rounded-lg font-medium text-sm transition-all cursor-pointer duration-300 ${
              groupBy === 'country'
                ? 'bg-[var(--primary)] text-white shadow-md'
                : 'bg-[var(--card-bg)] text-[var(--foreground)] border border-[var(--border)] hover:border-[var(--primary)]'
            }`}
          >
            Country
          </button>
          <button
            onClick={() => setGroupBy('sponsor')}
            className={`px-4 py-2 rounded-lg font-medium text-sm transition-all cursor-pointer duration-300 ${
              groupBy === 'sponsor'
                ? 'bg-[var(--primary)] text-white shadow-md'
                : 'bg-[var(--card-bg)] text-[var(--foreground)] border border-[var(--border)] hover:border-[var(--primary)]'
            }`}
          >
            Sponsor
          </button>
        </div>
      </div>

      {/* Runner List */}
      <div className="w-full">
        {Object.entries(groupedRunners).map(([groupKey, runners]) => (
          <div
            key={groupKey}
            className="flex items-start gap-6 mb-4 border-b border-[var(--border)]/30 pb-4"
          >
            {/* Group Letter */}
            <div className="flex-shrink-0 w-12 pt-2">
              <h2 className="text-4xl font-bold text-[var(--text-secondary)]/40">{groupKey}</h2>
            </div>

            {/* Runners Horizontal Scroll */}
            <div className="flex-1 overflow-x-auto">
              <div className="flex gap-6">
                {runners.map((runner) => (
                  <div
                    key={runner.id}
                    className="flex-shrink-0 w-[200px] hover:scale-105 transition-transform duration-300 cursor-pointer"
                  >
                    {/* Avatar and Info */}
                    <div className="flex flex-col items-center">
                      <img
                        src={`/runner/${runner.id}/avatar.jpg`}
                        alt={runner.name}
                        className="w-20 h-20 rounded-full object-cover border-2 border-[var(--border)] mb-3 mt-1"
                      />

                      {/* Name with Flag */}
                      <div className="flex items-center justify-center gap-2 mb-1 w-full px-2">
                        <div className="flex-shrink-0">
                          <CountryFlag countryName={runner.nationality} />
                        </div>
                        <h3
                          className={`font-bold text-[var(--foreground)] text-center ${
                            runner.name.length > 15
                              ? 'text-sm leading-tight'
                              : runner.name.length > 12
                                ? 'text-[15px] leading-snug'
                                : 'text-base'
                          }`}
                        >
                          {runner.name}
                        </h3>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
