'use client';

import { useLocale, useTranslations } from 'next-intl';
import { useState } from 'react';
import {
  Listbox,
  ListboxButton,
  ListboxOptions,
  ListboxOption,
} from '@headlessui/react';
import { ChevronDown, Check } from 'lucide-react';
import { SupportedLocale } from '@/utils/locale';

const locales = [
  { code: 'zh' as SupportedLocale, flag: '🇨🇳' },
  { code: 'en' as SupportedLocale, flag: '🇬🇧' },
  { code: 'de' as SupportedLocale, flag: '🇩🇪' },
  { code: 'fr' as SupportedLocale, flag: '🇫🇷' },
  { code: 'ja' as SupportedLocale, flag: '🇯🇵' },
  { code: 'ko' as SupportedLocale, flag: '🇰🇷' },
  { code: 'es' as SupportedLocale, flag: '🇪🇸' },
  { code: 'ru' as SupportedLocale, flag: '🇷🇺' },
] as const;

export default function LanguageSwitcher() {
  const t = useTranslations('language');
  const locale = useLocale();
  const [isChanging, setIsChanging] = useState(false);

  const changeLocale = async (newLocale: SupportedLocale) => {
    if (newLocale === locale || isChanging) return;

    setIsChanging(true);

    // 调用全局的语言切换函数
    if ((window as any).__changeLocale) {
      await (window as any).__changeLocale(newLocale);
    }

    setIsChanging(false);
  };

  const currentLocale = locales.find((l) => l.code === locale) || locales[0];

  return (
    <Listbox value={locale as SupportedLocale} onChange={changeLocale} disabled={isChanging}>
      <div className="relative">
        <ListboxButton className="relative w-full px-2 py-1.5 rounded-md bg-gray-100 hover:bg-gray-200 dark:bg-white/5 dark:hover:bg-white/10 text-gray-900 dark:text-white text-sm transition-all disabled:opacity-50 cursor-pointer border border-gray-300 hover:border-gray-400 dark:border-white/10 dark:hover:border-white/20 flex items-center gap-1.5 min-w-[90px] backdrop-blur-sm">
          <span className="text-base leading-none">{currentLocale.flag}</span>
          <span className="flex-1 text-left truncate text-xs font-medium">{t(locale)}</span>
          <ChevronDown
            className={`w-3 h-3 transition-all ${isChanging ? 'opacity-50 animate-pulse' : 'opacity-70'}`}
            aria-hidden="true"
          />
        </ListboxButton>

        <ListboxOptions
          transition
          className="absolute right-0 mt-1.5 w-full min-w-[140px] origin-top-right rounded-md bg-white dark:bg-gray-900/95 backdrop-blur-md border border-gray-200 dark:border-white/10 shadow-2xl ring-1 ring-black/5 dark:ring-black/20 focus:outline-none overflow-hidden z-50 transition duration-150 ease-out data-[closed]:scale-95 data-[closed]:opacity-0 py-1"
        >
          {locales.map((loc) => (
            <ListboxOption
              key={loc.code}
              value={loc.code}
              className="relative cursor-pointer select-none py-1.5 px-2.5 transition-all data-[focus]:bg-gray-100 dark:data-[focus]:bg-white/10 data-[focus]:pl-3"
            >
              {({ selected }) => (
                <div className="flex items-center gap-1.5">
                  <span className="text-base leading-none">{loc.flag}</span>
                  <span
                    className={`flex-1 truncate text-xs transition-all ${
                      selected ? 'font-semibold text-gray-900 dark:text-white' : 'text-gray-600 dark:text-gray-400 font-medium'
                    }`}
                  >
                    {t(loc.code)}
                  </span>
                  {selected && (
                    <Check className="w-3 h-3 text-blue-500 dark:text-blue-400" aria-hidden="true" />
                  )}
                </div>
              )}
            </ListboxOption>
          ))}
        </ListboxOptions>
      </div>
    </Listbox>
  );
}

