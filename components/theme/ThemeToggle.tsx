'use client';

import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import { Moon, Sun, Monitor } from 'lucide-react';

export function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  // Avoid hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <button
        className="rounded-lg p-2 transition-colors hover:bg-(--card-hover)]"
        aria-label="Toggle theme"
      >
        <div className="h-5 w-5" />
      </button>
    );
  }

  const cycleTheme = () => {
    if (theme === 'light') {
      setTheme('dark');
    } else if (theme === 'dark') {
      setTheme('system');
    } else {
      setTheme('light');
    }
  };

  const getIcon = () => {
    switch (theme) {
      case 'light':
        return <Sun className="h-5 w-5 text-foreground" />;
      case 'dark':
        return <Moon className="h-5 w-5 text-foreground" />;
      case 'system':
        return <Monitor className="h-5 w-5 text-foreground" />;
      default:
        return <Monitor className="h-5 w-5 text-foreground" />;
    }
  };

  return (
    <button
      onClick={cycleTheme}
      className="rounded-lg p-2 transition-colors hover:bg-(--card-hover)]"
      aria-label="Toggle theme"
      title={`Current theme: ${theme}`}
    >
      {getIcon()}
    </button>
  );
}
