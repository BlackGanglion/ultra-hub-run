'use client';

import { useState, useMemo } from 'react';
import { ChevronDown } from 'lucide-react';
import { runnerList } from '@database/runner';
import type { Runner, GroupByType, GroupedRunners } from '@/types/runner';

export default function RunnerList() {
  const [searchTerm, setSearchTerm] = useState('');
  const [groupBy, setGroupBy] = useState<GroupByType>('alphabet');

  // 搜索过滤
  const filteredRunners = useMemo(() => {
    if (!searchTerm) return runnerList;
    const term = searchTerm.toLowerCase();
    return runnerList.filter((runner) =>
      runner.name.toLowerCase().includes(term)
    );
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

    // 按照 key 排序
    const sortedGroups: GroupedRunners = {};
    Object.keys(groups)
      .sort()
      .forEach((key) => {
        sortedGroups[key] = groups[key];
      });

    return sortedGroups;
  }, [filteredRunners, groupBy]);

  return (
    <div className="min-h-screen bg-[var(--background)] py-6 sm:py-12">
      {/* Sort By Section */}
      <div className="mb-6 sm:mb-8">
        {/* 小屏显示下拉列表 */}
        <div className="sm:hidden px-4 flex items-center justify-end gap-3">
          <label htmlFor="sort-select" className="text-sm font-semibold text-[var(--foreground)] whitespace-nowrap">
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
            className={`px-4 py-2 rounded-lg font-medium text-sm transition-all cursor-pointer duration-300 ${groupBy === 'alphabet'
              ? 'bg-[var(--primary)] text-white shadow-md'
              : 'bg-[var(--card-bg)] text-[var(--foreground)] border border-[var(--border)] hover:border-[var(--primary)]'
              }`}
          >
            Name (A-Z)
          </button>
          <button
            onClick={() => setGroupBy('country')}
            className={`px-4 py-2 rounded-lg font-medium text-sm transition-all cursor-pointer duration-300 ${groupBy === 'country'
              ? 'bg-[var(--primary)] text-white shadow-md'
              : 'bg-[var(--card-bg)] text-[var(--foreground)] border border-[var(--border)] hover:border-[var(--primary)]'
              }`}
          >
            Country
          </button>
          <button
            onClick={() => setGroupBy('sponsor')}
            className={`px-4 py-2 rounded-lg font-medium text-sm transition-all cursor-pointer duration-300 ${groupBy === 'sponsor'
              ? 'bg-[var(--primary)] text-white shadow-md'
              : 'bg-[var(--card-bg)] text-[var(--foreground)] border border-[var(--border)] hover:border-[var(--primary)]'
              }`}
          >
            Sponsor
          </button>
        </div>
      </div>

      {/* Runner List */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 pt-8">
        {Object.entries(groupedRunners).map(([groupKey, runners]) => (
          <div key={groupKey} className="mb-10">
            {/* Group Title */}
            <h2 className="text-2xl font-bold text-[var(--primary)] mb-6 flex items-center">
              <span className="bg-[var(--primary)]/10 px-4 py-2 rounded-lg">
                {groupKey}
              </span>
              <span className="ml-3 text-sm text-[var(--text-secondary)] font-normal">
                {runners.length} 位运动员
              </span>
            </h2>

            {/* Runner Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {runners.map((runner) => (
                <div
                  key={runner.id}
                  className="bg-[var(--card-bg)] rounded-xl p-6 border border-[var(--border)] hover:border-[var(--primary)] hover:shadow-lg hover:shadow-blue-500/20 hover:-translate-y-1 transition-all duration-300 cursor-pointer"
                >
                  {/* Avatar */}
                  <div className="flex justify-center mb-4">
                    <img
                      src={`/runner/${runner.id}/avatar.jpg`}
                      alt={runner.name}
                      className="w-24 h-24 rounded-full object-cover border-4 border-[var(--border)] hover:border-[var(--primary)] transition-colors"
                      onError={(e) => {
                        e.currentTarget.src =
                          'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"%3E%3Ccircle cx="50" cy="50" r="50" fill="%23141b2d"/%3E%3Ctext x="50" y="50" text-anchor="middle" dy=".3em" fill="%233b82f6" font-size="40" font-weight="bold"%3E' +
                          runner.name.charAt(0) +
                          '%3C/text%3E%3C/svg%3E';
                      }}
                    />
                  </div>

                  {/* Name */}
                  <h3 className="text-lg font-semibold text-center mb-2 text-[var(--foreground)] truncate">
                    {runner.name}
                  </h3>

                  {/* Gender & Nationality */}
                  <div className="flex items-center justify-center gap-2 mb-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${runner.gender === 'Men'
                        ? 'bg-blue-500/20 text-blue-400'
                        : 'bg-pink-500/20 text-pink-400'
                        }`}
                    >
                      {runner.gender === 'Men' ? '♂ 男' : '♀ 女'}
                    </span>
                  </div>

                  {/* Nationality */}
                  <p className="text-sm text-[var(--text-secondary)] text-center mb-3 truncate">
                    {runner.nationality}
                  </p>

                  {/* Sponsors */}
                  <div className="flex flex-wrap gap-2 justify-center">
                    {runner.sponsors.map((sponsor, index) => (
                      <span
                        key={index}
                        className="px-2.5 py-1 bg-[var(--primary)]/10 text-[var(--primary)] rounded-md text-xs font-medium border border-[var(--primary)]/20"
                      >
                        {sponsor}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* No Results */}
        {Object.keys(groupedRunners).length === 0 && (
          <div className="text-center py-20">
            <svg
              className="mx-auto h-16 w-16 text-[var(--text-secondary)] mb-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <p className="text-xl text-[var(--text-secondary)]">
              未找到匹配的运动员
            </p>
          </div>
        )}
      </div>
    </div>
  );
}