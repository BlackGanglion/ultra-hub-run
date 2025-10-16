import { defineRouting } from 'next-intl/routing';
import { createNavigation } from 'next-intl/navigation';

export const routing = defineRouting({
  locales: ['zh', 'zh-TW', 'en', 'es', 'pt', 'fr', 'de', 'ja', 'ko', 'ru'],
  defaultLocale: 'zh',
});

export const { Link, redirect, usePathname, useRouter } =
  createNavigation(routing);

