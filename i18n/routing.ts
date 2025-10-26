import { defineRouting } from 'next-intl/routing';
import { createNavigation } from 'next-intl/navigation';

export type SupportedLocale =
  | 'zh'
  | 'zh-TW'
  | 'en'
  | 'es'
  | 'pt'
  | 'fr'
  | 'de'
  | 'ja'
  | 'ko'
  | 'ru';

export const routing = defineRouting({
  locales: ['zh', 'zh-TW', 'en', 'es', 'pt', 'fr', 'de', 'ja', 'ko', 'ru'],
  defaultLocale: 'en',
  localePrefix: 'always',
});

export const { Link, redirect, usePathname, useRouter, getPathname } = createNavigation(routing);
