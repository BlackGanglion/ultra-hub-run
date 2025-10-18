'use client';

import { useTranslations } from 'next-intl';
import { useState, useRef } from 'react';
import { Search, X } from 'lucide-react';

interface SearchBoxProps {
  onSearch?: (query: string) => void;
}

export default function SearchBox({ onSearch }: SearchBoxProps) {
  const t = useTranslations('search');
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);

    if (onSearch) {
      onSearch(value);
    }
  };

  const clearSearch = () => {
    setQuery('');
    inputRef.current?.focus();
    if (onSearch) {
      onSearch('');
    }
  };

  return (
    <div className="relative w-full max-w-3xl mx-auto px-4 md:px-0">
      <div
        className={`
            relative flex items-center
            bg-white dark:bg-card
            rounded-2xl
            transition-all duration-200 ease-in-out
            shadow-lg
            hover:shadow-xl
            focus-within:shadow-2xl
            dark:shadow-[0_8px_30px_rgb(0,0,0,0.4)]
            dark:hover:shadow-[0_12px_40px_rgb(0,0,0,0.5)]
            dark:focus-within:shadow-[0_20px_60px_rgb(0,0,0,0.6)]
          `}
      >
        <div className="absolute left-4 md:left-5 pointer-events-none">
          <Search className="w-5 h-5 md:w-6 md:h-6 text-text-secondary" />
        </div>

        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={handleInputChange}
          placeholder={t('placeholder')}
          className={`
              flex-1
              py-3.5 md:py-4
              pl-12 md:pl-14
              pr-12 md:pr-14
              text-base md:text-lg
              bg-transparent
              text-foreground
              placeholder-text-secondary
              outline-none
              rounded-2xl
              w-full
            `}
          aria-label={t('placeholder')}
          autoComplete="off"
        />

        {query && (
          <button
            onClick={clearSearch}
            className="
                absolute right-4 md:right-5
                p-1
                rounded-full
                text-text-secondary
                hover:text-foreground
                hover:bg-card-hover
                transition-colors
                duration-150
                cursor-pointer
              "
            aria-label={t('clear')}
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>
    </div>
  );
}
