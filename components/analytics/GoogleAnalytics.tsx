'use client';

import { GoogleAnalytics as GA } from '@next/third-parties/google';

export default function GoogleAnalytics() {
  const gaId = 'G-JQJJVXH7WK';

  if (!gaId) {
    return null;
  }

  return <GA gaId={gaId} />;
}
