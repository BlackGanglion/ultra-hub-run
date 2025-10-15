'use client';

import { NextIntlClientProvider } from 'next-intl';
import { ReactNode, useEffect, useState } from 'react';
import {
  getCurrentLocale,
  saveLocale,
  SupportedLocale,
  defaultLocale,
} from '@/utils/locale';

interface LocaleProviderProps {
  children: ReactNode;
  messages: Record<string, any>;
}

export default function LocaleProvider({
  children,
  messages,
}: LocaleProviderProps) {
  const [locale, setLocale] = useState<SupportedLocale>(defaultLocale);
  const [currentMessages, setCurrentMessages] = useState(messages);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // 在客户端检测并设置语言
    const detectedLocale = getCurrentLocale();
    setLocale(detectedLocale);

    // 如果检测到的语言与默认语言不同，加载对应的翻译文件
    if (detectedLocale !== defaultLocale) {
      import(`@/messages/${detectedLocale}.json`)
        .then((module) => {
          setCurrentMessages(module.default);
          setIsLoading(false);
        })
        .catch((error) => {
          console.error('Failed to load locale messages:', error);
          setIsLoading(false);
        });
    } else {
      setIsLoading(false);
    }
  }, []);

  // 提供切换语言的方法
  const changeLocale = async (newLocale: SupportedLocale) => {
    setLocale(newLocale);
    saveLocale(newLocale);

    // 加载新语言的翻译文件
    try {
      const module = await import(`@/messages/${newLocale}.json`);
      setCurrentMessages(module.default);
    } catch (error) {
      console.error('Failed to load locale messages:', error);
    }
  };

  // 将切换语言的方法暴露给全局，方便其他组件使用
  useEffect(() => {
    (window as any).__changeLocale = changeLocale;
  }, []);

  if (isLoading) {
    // 可以显示一个加载状态，或者直接返回 null
    return null;
  }

  return (
    <NextIntlClientProvider locale={locale} messages={currentMessages}>
      {children}
    </NextIntlClientProvider>
  );
}
