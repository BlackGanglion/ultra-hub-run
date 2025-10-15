import { getRequestConfig } from 'next-intl/server';
import { defaultLocale } from '@/utils/locale'; 

export default getRequestConfig(async () => {
  // 在服务端使用默认语言，实际语言由客户端的 LocaleProvider 处理
  return {
    locale: defaultLocale,
    messages: (await import(`../messages/${defaultLocale}.json`)).default,
  };
});

