'use client';

import Image from 'next/image';
import { Link } from '@/i18n/routing';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import LanguageSwitcher from '@/components/languageSwitcher';
import { ThemeToggle } from '@/components/theme/ThemeToggle';

export default function IndexHeader() {
  const [mounted, setMounted] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { resolvedTheme } = useTheme();

  // Avoid hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  // 监听滚动事件
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const logoSrc =
    mounted && resolvedTheme === 'dark' ? '/common/logo-dark.png' : '/common/logo-light.png';

  return (
    <header
      className={`sticky top-0 pointer-events-auto left-0 right-0 z-50 w-full backdrop-blur-md bg-white/80 dark:bg-[#0a0e1a]/80 ${
        isScrolled ? 'border-b border-gray-200/20 dark:border-white/10' : ''
      }`}
    >
      <div className="flex h-14 w-full flex-row items-center justify-between">
        <Link href="/" className="cursor-pointer">
          <Image
            src={logoSrc}
            alt="Ultrahub Logo"
            width={120}
            height={32}
            className="h-8 w-auto"
            priority
          />
        </Link>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <LanguageSwitcher />
        </div>
      </div>
    </header>
  );
}
