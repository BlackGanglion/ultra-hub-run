'use client';

import { useState, useCallback } from 'react';
import { useTranslations } from 'next-intl';
import SearchBox from '@/components/search';
import SearchResult from '@/components/search/result';
import RunnerList from '@/components/runner/list';
import AnchorNav from '@/components/anchor';
import type { GroupByType } from '@/types/runner';

export default function IndexPage() {
  const t = useTranslations('home');
  const [groupBy, setGroupBy] = useState<GroupByType>('alphabet');
  const [groupKeys, setGroupKeys] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>('');

  const handleGroupChange = useCallback((newGroupBy: GroupByType, newGroupKeys: string[]) => {
    setGroupBy(newGroupBy);
    setGroupKeys(newGroupKeys);
  }, []);

  return (
    <div className="flex-grow">
      {/** 题头 */}
      <div className="mx-auto w-full pb-6 pt-6 md:pb-0 md:pt-10 lg:pt-[42px]">
        <div className="mx-auto flex max-w-7xl flex-col items-center text-center md:mb-8 lg:mb-12">
          <h1 className="font-sans-title text-3xl font-bold md:mb-6 md:text-5xl lg:text-[56px] flex items-center px-2">
            {t('title')}
          </h1>
          <p className="hidden md:block mx-auto max-w-3xl font-sans-title text-base text-secondary-fg md:max-w-4xl md:text-lg lg:text-xl px-6 lg:px-8">
            {t('description')} <br />
            {t('descriptionDetail')}
          </p>
        </div>
      </div>

      {/** 搜索框 */}
      <SearchBox onSearch={(query) => {
        setSearchTerm(query);
      }} />

      {/** 搜索结果 */}
      {searchTerm && <SearchResult searchTerm={searchTerm} />}

      {/** 运动员列表 */}
      {!searchTerm && <RunnerList onGroupChange={handleGroupChange} />}

      {/** 锚点导航条 */}
      {!searchTerm && <AnchorNav groupBy={groupBy} groupKeys={groupKeys} />}
    </div>
  );
}
