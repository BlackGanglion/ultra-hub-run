import { NextRequest, NextResponse } from 'next/server';
import createMiddleware from 'next-intl/middleware';
import { routing, type SupportedLocale } from './i18n/routing';

// Extend NextRequest to include geo property (available in Vercel/Cloudflare Edge)
interface NextRequestWithGeo extends NextRequest {
  geo?: {
    country?: string;
    region?: string;
    city?: string;
  };
}

// Create the next-intl middleware
const intlMiddleware = createMiddleware(routing);

export default function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  // Check if the pathname already includes a locale
  const pathnameHasLocale = routing.locales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  );

  // If the pathname already has a locale, use the default next-intl middleware
  if (pathnameHasLocale) {
    return intlMiddleware(request);
  }

  // Determine the best locale for the user
  let locale: SupportedLocale = routing.defaultLocale;

  // Priority 1: Check for saved locale in cookies
  const cookieLocale = request.cookies.get('NEXT_LOCALE')?.value;
  if (cookieLocale && routing.locales.includes(cookieLocale as SupportedLocale)) {
    locale = cookieLocale as SupportedLocale;
  } else {
    // Priority 2: Check geo location (Vercel/Cloudflare)
    const requestWithGeo = request as NextRequestWithGeo;
    const country = requestWithGeo.geo?.country || request.headers.get('x-vercel-ip-country');

    if (country) {
      // Map countries to locales
      const countryLocaleMap: Record<string, SupportedLocale> = {
        CN: 'zh',
        TW: 'zh-TW',
        HK: 'zh-TW',
        MO: 'zh-TW',
        US: 'en',
        GB: 'en',
        CA: 'en',
        AU: 'en',
        NZ: 'en',
        ES: 'es',
        MX: 'es',
        AR: 'es',
        PT: 'pt',
        BR: 'pt',
        FR: 'fr',
        DE: 'de',
        AT: 'de',
        CH: 'de',
        JP: 'ja',
        KR: 'ko',
        RU: 'ru',
      };

      const geoLocale = countryLocaleMap[country];
      if (geoLocale && routing.locales.includes(geoLocale)) {
        locale = geoLocale;
      }
    }

    // Priority 3: Check Accept-Language header
    if (locale === routing.defaultLocale) {
      const acceptLanguage = request.headers.get('accept-language');
      if (acceptLanguage) {
        // Parse accept-language header
        const languages = acceptLanguage
          .split(',')
          .map((lang) => {
            const [code, q = 'q=1'] = lang.trim().split(';');
            return { code: code.toLowerCase(), q: parseFloat(q.replace('q=', '')) };
          })
          .sort((a, b) => b.q - a.q);

        // Find the first matching locale
        for (const lang of languages) {
          const langCode = lang.code;

          // Special handling for Chinese variants
          if (
            langCode.startsWith('zh-tw') ||
            langCode.startsWith('zh-hant') ||
            langCode.startsWith('zh-hk') ||
            langCode.startsWith('zh-mo')
          ) {
            locale = 'zh-TW';
            break;
          }

          // Try exact match
          if (routing.locales.includes(langCode as SupportedLocale)) {
            locale = langCode as SupportedLocale;
            break;
          }

          // Try matching base language code
          const baseCode = langCode.split('-')[0];
          if (routing.locales.includes(baseCode as SupportedLocale)) {
            locale = baseCode as SupportedLocale;
            break;
          }
        }
      }
    }
  }

  // Redirect to the locale-prefixed URL
  const redirectUrl = new URL(`/${locale}${pathname}${search}`, request.url);
  const response = NextResponse.redirect(redirectUrl);

  // Set the locale cookie for future requests
  response.cookies.set('NEXT_LOCALE', locale, {
    path: '/',
    maxAge: 60 * 60 * 24 * 365, // 1 year
    sameSite: 'lax',
  });

  return response;
}

export const config = {
  // Match all pathnames except for:
  // - api routes
  // - _next (Next.js internals)
  // - _vercel (Vercel internals)
  // - files with extensions (e.g. favicon.ico, images, etc.)
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
};
