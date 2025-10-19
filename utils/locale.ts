const LOCALE_STORAGE_KEY = 'preferred-locale';

export const supportedLocales = [
  'zh',
  'zh-TW',
  'en',
  'es',
  'pt',
  'fr',
  'de',
  'ja',
  'ko',
  'ru',
] as const;
export type SupportedLocale = (typeof supportedLocales)[number];
export const defaultLocale: SupportedLocale = 'zh';

/**
 * 检测浏览器/系统语言
 */
export function detectBrowserLocale(): SupportedLocale {
  if (typeof window === 'undefined') {
    return defaultLocale;
  }

  // 获取浏览器语言列表
  const browserLocales = navigator.languages || [navigator.language];

  // 尝试匹配完整的语言代码（如 zh-CN）或简化的语言代码（如 zh）
  for (const locale of browserLocales) {
    const normalizedLocale = locale.toLowerCase();

    // 特殊处理繁体中文
    if (
      normalizedLocale.startsWith('zh-tw') ||
      normalizedLocale.startsWith('zh-hant') ||
      normalizedLocale.startsWith('zh-hk') ||
      normalizedLocale.startsWith('zh-mo')
    ) {
      return 'zh-TW';
    }

    // 尝试完整匹配
    if (supportedLocales.includes(normalizedLocale as SupportedLocale)) {
      return normalizedLocale as SupportedLocale;
    }

    // 尝试匹配简化的语言代码
    const simplifiedLocale = normalizedLocale.split('-')[0];
    if (supportedLocales.includes(simplifiedLocale as SupportedLocale)) {
      return simplifiedLocale as SupportedLocale;
    }
  }

  return defaultLocale;
}

/**
 * 从 localStorage 获取保存的语言
 */
export function getSavedLocale(): SupportedLocale | null {
  if (typeof window === 'undefined') {
    return null;
  }

  try {
    const saved = localStorage.getItem(LOCALE_STORAGE_KEY);
    if (saved && supportedLocales.includes(saved as SupportedLocale)) {
      return saved as SupportedLocale;
    }
  } catch (error) {
    console.error('Failed to get saved locale:', error);
  }

  return null;
}

/**
 * 保存语言到 localStorage
 */
export function saveLocale(locale: SupportedLocale): void {
  if (typeof window === 'undefined') {
    return;
  }

  try {
    localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  } catch (error) {
    console.error('Failed to save locale:', error);
  }
}

/**
 * 获取当前应该使用的语言
 * 优先级：localStorage > 浏览器语言 > 默认语言
 */
export function getCurrentLocale(): SupportedLocale {
  const saved = getSavedLocale();
  if (saved) {
    return saved;
  }

  return detectBrowserLocale();
}

/**
 * 获取本地化的运动员名称
 * @param runner 运动员对象
 * @param locale 当前语言
 * @returns 本地化的名称,如果没有对应语言的名称则返回默认名称
 */
export function getLocalizedRunnerName(
  runner: { name: string; [key: string]: any },
  locale: string
): string {
  // 构建语言键，例如 "name:zh"
  const localeKey = `name:${locale}`;

  // 如果存在对应语言的名称且不为 null，则返回该名称
  if (runner[localeKey] && runner[localeKey] !== null) {
    return runner[localeKey];
  }

  // 否则返回默认名称
  return runner.name;
}
