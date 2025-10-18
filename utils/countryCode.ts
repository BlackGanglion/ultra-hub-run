import countries from 'i18n-iso-countries';
import en from 'i18n-iso-countries/langs/en.json';

// 注册英语语言包
countries.registerLocale(en);

// 国家名称映射表（处理特殊情况和常见变体）
const countryNameMapping: Record<string, string> = {
  'United States of america': 'US',
  'United States': 'US',
  USA: 'US',
  'United Kingdom': 'GB',
  UK: 'GB',
  'New Zealand': 'NZ',
  Switzerland: 'CH',
  Spain: 'ES',
  France: 'FR',
  Italy: 'IT',
  Germany: 'DE',
  Norway: 'NO',
  Sweden: 'SE',
  Austria: 'AT',
  Canada: 'CA',
  Japan: 'JP',
  China: 'CN',
  'South Korea': 'KR',
  Australia: 'AU',
  Netherlands: 'NL',
  Belgium: 'BE',
  Poland: 'PL',
  'Czech Republic': 'CZ',
  Slovakia: 'SK',
  Slovenia: 'SI',
  Croatia: 'HR',
  Romania: 'RO',
  Bulgaria: 'BG',
  Greece: 'GR',
  Portugal: 'PT',
  Ireland: 'IE',
  Denmark: 'DK',
  Finland: 'FI',
  Iceland: 'IS',
};

/**
 * 将国家名称转换为 ISO 3166-1 alpha-2 代码
 * @param countryName 国家名称
 * @returns ISO 3166-1 alpha-2 代码，如果找不到则返回 undefined
 */
export function getCountryCode(countryName: string): string | undefined {
  if (!countryName) return undefined;

  // 首先检查映射表
  const mappedCode = countryNameMapping[countryName];
  if (mappedCode) return mappedCode;

  // 尝试使用 i18n-iso-countries 库进行转换
  const code = countries.getAlpha2Code(countryName, 'en');
  if (code) return code;

  // 尝试大小写不敏感的匹配
  const lowerCountryName = countryName.toLowerCase();
  for (const [key, value] of Object.entries(countryNameMapping)) {
    if (key.toLowerCase() === lowerCountryName) {
      return value;
    }
  }

  // 如果都找不到，返回 undefined
  console.warn(`Country code not found for: ${countryName}`);
  return undefined;
}

/**
 * 获取国家的完整信息
 * @param countryName 国家名称
 * @returns 包含国家代码和名称的对象
 */
export function getCountryInfo(countryName: string) {
  const code = getCountryCode(countryName);
  return {
    code,
    name: countryName,
  };
}
