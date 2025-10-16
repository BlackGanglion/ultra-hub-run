'use client';

import { useTranslations } from 'next-intl';
import IndexHeader from '@/components/Header';
import IndexFooter from '@/components/Footer';

export default function IndexPage() {
  const t = useTranslations('home');

  return (
    <main className="flex flex-col min-h-screen overflow-x-clip">
      <IndexHeader />
      <div className="flex-grow">
        <section className="relative mx-auto w-full pb-10 pt-6 md:pb-0 md:pt-10 lg:pt-[42px]">
          <div className="mx-auto flex max-w-7xl flex-col items-center text-center mb-14 lg:mb-10">
            <h1 className="mb-4 font-sans-title text-3xl font-bold md:mb-6 md:text-5xl lg:text-[56px] flex items-center px-2">
              {t('title')}
            </h1>
            <p className="hidden md:block mx-auto mb-8 max-w-3xl font-sans-title text-base text-secondary-fg md:mb-10 md:max-w-4xl md:text-lg lg:text-xl px-6 lg:px-8">
              {t('description')} <br />
              {t('descriptionDetail')}
            </p>
            <p className="md:hidden mx-auto mb-8 max-w-3xl font-sans-title text-base text-secondary-fg px-6">
              {t('description')} {t('descriptionDetail')}
            </p>
          </div>
        </section>
      </div>
      <IndexFooter />
    </main>
  );
}
