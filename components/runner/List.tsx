'use client';

import { useState, useMemo } from 'react';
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
    <div className="min-h-screen bg-[var(--background)]">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[var(--card-bg)]/80 backdrop-blur-md border-b border-[var(--border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col lg:flex-row items-center gap-4">
            {/* Logo */}
            <div className="flex-shrink-0">
              <img
                src="/common/logo.png"
                alt="UltraHub Logo"
                className="h-12 w-auto"
              />
            </div>

            {/* Search Box */}
            <div className="flex-1 w-full max-w-2xl">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg
                    className="h-5 w-5 text-[var(--text-secondary)]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                </div>
                <input
                  type="text"
                  placeholder="搜索运动员姓名..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="block w-full pl-10 pr-3 py-3 bg-[var(--background)] border border-[var(--border)] rounded-lg text-[var(--foreground)] placeholder-[var(--text-secondary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent transition-all"
                />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Filter Buttons */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => setGroupBy('alphabet')}
            className={`px-6 py-2.5 rounded-lg font-medium transition-all ${
              groupBy === 'alphabet'
                ? 'bg-[var(--primary)] text-white shadow-lg shadow-blue-500/30'
                : 'bg-[var(--card-bg)] text-[var(--text-secondary)] hover:bg-[var(--card-hover)] hover:text-[var(--foreground)]'
            }`}
          >
            首字母排序
          </button>
          <button
            onClick={() => setGroupBy('country')}
            className={`px-6 py-2.5 rounded-lg font-medium transition-all ${
              groupBy === 'country'
                ? 'bg-[var(--primary)] text-white shadow-lg shadow-blue-500/30'
                : 'bg-[var(--card-bg)] text-[var(--text-secondary)] hover:bg-[var(--card-hover)] hover:text-[var(--foreground)]'
            }`}
          >
            国家分组
          </button>
          <button
            onClick={() => setGroupBy('sponsor')}
            className={`px-6 py-2.5 rounded-lg font-medium transition-all ${
              groupBy === 'sponsor'
                ? 'bg-[var(--primary)] text-white shadow-lg shadow-blue-500/30'
                : 'bg-[var(--card-bg)] text-[var(--text-secondary)] hover:bg-[var(--card-hover)] hover:text-[var(--foreground)]'
            }`}
          >
            赞助商分组
          </button>
        </div>
      </div>

      {/* Runner List */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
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
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        runner.gender === 'Men'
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