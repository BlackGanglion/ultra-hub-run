'use client';

import { useTranslations } from 'next-intl';
import IndexHeader from '@/components/header';
import IndexFooter from '@/components/footer';
import SearchBox from '@/components/search';
import RunnerList from '@/components/runner/list';

export default function IndexPage() {
  const t = useTranslations('home');

  return (
    <main className="flex flex-col min-h-screen overflow-x-clip">
      <IndexHeader />
      <div className="flex-grow">
        {/** 题头 */}
        <div className="relative mx-auto w-full pb-6 pt-6 md:pb-0 md:pt-10 lg:pt-[42px]">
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
        <SearchBox onSearch={(query) => console.log('搜索:', query)} />

        {/** 运动员列表 */}
        <RunnerList />
      </div>
      <IndexFooter />
    </main>
  );
  
}
