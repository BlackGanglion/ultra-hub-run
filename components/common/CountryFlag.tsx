'use client';

import * as flags from 'country-flag-icons/react/3x2';
import { getCountryCode } from '@/utils/countryCode';

export type CountryFlagSize = 'xs' | 'sm' | 'md' | 'lg';

interface CountryFlagProps {
  countryName: string;
  size?: CountryFlagSize;
  className?: string;
  showFallback?: boolean;
}

const SIZE_CLASSES: Record<CountryFlagSize, string> = {
  xs: 'w-4 h-3',
  sm: 'w-5 h-4',
  md: 'w-6 h-5',
  lg: 'w-12 h-9',
};

export default function CountryFlag({
  countryName,
  size = 'sm',
  className = '',
  showFallback = false,
}: CountryFlagProps) {
  const countryCode = getCountryCode(countryName);

  if (!countryCode) {
    if (showFallback) {
      return <span className="text-xs">{countryName.substring(0, 2)}</span>;
    }
    return null;
  }

  const FlagComponent = (flags as any)[countryCode];

  if (!FlagComponent) {
    if (showFallback) {
      return <span className="text-xs">{countryName.substring(0, 2)}</span>;
    }
    return null;
  }

  const sizeClass = SIZE_CLASSES[size];

  return (
    <FlagComponent
      className={`${sizeClass} rounded-sm ${className}`}
      title={countryName}
    />
  );
}
