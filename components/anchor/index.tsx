'use client';

import React, { useState, useEffect } from 'react';
import { useTheme } from 'next-themes';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import type { GroupByType } from '@/types/runner';
import { getCountryCode } from '@/utils/countryCode';
import { sponsorList as sponsors } from '@database/sponsor';
import * as flags from 'country-flag-icons/react/3x2';

const STORAGE_KEY = 'anchor-nav-expanded';

interface AnchorNavProps {
  groupBy: GroupByType;
  groupKeys: string[];
}

// 国旗组件
function CountryFlag({ countryName }: { countryName: string }) {
  const countryCode = getCountryCode(countryName);

  if (!countryCode) {
    return <span className="text-xs">{countryName.substring(0, 2)}</span>;
  }

  const FlagComponent = (flags as any)[countryCode];

  if (!FlagComponent) {
    return <span className="text-xs">{countryName.substring(0, 2)}</span>;
  }

  return <FlagComponent className="w-4 h-3 rounded-sm" title={countryName} />;
}

export default function AnchorNav({ groupBy, groupKeys }: AnchorNavProps) {
  const { resolvedTheme } = useTheme();
  const [isExpanded, setIsExpanded] = useState(true);

  // 从 localStorage 加载展开状态
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved !== null) {
      setIsExpanded(saved === 'true');
    }
  }, []);

  // 切换展开/收起状态并保存到 localStorage
  const toggleExpanded = () => {
    const newState = !isExpanded;
    setIsExpanded(newState);
    localStorage.setItem(STORAGE_KEY, String(newState));
  };

  // 点击锚点跳转
  const handleAnchorClick = (key: string) => {
    const element = document.getElementById(`group-${key}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // 渲染按钮内容
  const renderButtonContent = (key: string) => {
    if (groupBy === 'alphabet') {
      return <span>{key}</span>;
    }

    if (groupBy === 'country') {
      return <CountryFlag countryName={key} />;
    }

    // 赞助商模式 - 显示 logo
    if (groupBy === 'sponsor' && sponsors[key]) {
      return (
        <img
          src={resolvedTheme === 'dark' ? sponsors[key]?.dark : sponsors[key]?.light}
          alt={key}
          className="w-10 h-10 object-contain"
        />
      );
    }

    return <span className="text-xs">{key.substring(0, 2)}</span>;
  };

  if (groupKeys.length === 0) {
    return null;
  }

  return (
    <div className="hidden md:block fixed right-0 top-1/2 -translate-y-1/2 z-40">
      <div className="flex items-center">
        {/* 展开/收起按钮 */}
        <button
          onClick={toggleExpanded}
          className="bg-[var(--card-bg)]/80 backdrop-blur-sm border border-[var(--border)]/30 rounded-l-lg shadow-lg px-1 py-2 hover:bg-[var(--primary)]/10 transition-all duration-200 cursor-pointer"
          title={isExpanded ? '收起' : '展开'}
        >
          {isExpanded ? (
            <ChevronRight className="w-3 h-3 text-[var(--foreground)]" />
          ) : (
            <ChevronLeft className="w-3 h-3 text-[var(--foreground)]" />
          )}
        </button>

        {/* 锚点列表面板 */}
        <div
          className={`bg-[var(--card-bg)]/80 backdrop-blur-sm border-y border-l border-[var(--border)]/30 shadow-lg transition-all duration-300 overflow-hidden ${
            isExpanded ? 'max-w-[200px] p-1.5 mr-2 lg:mr-3 rounded-l-lg' : 'max-w-0 p-0'
          }`}
        >
          <div className="flex flex-col gap-0.5 max-h-[80vh] overflow-y-auto">
            {groupKeys.map((key) => (
              <button
                key={key}
                onClick={() => handleAnchorClick(key)}
                title={key}
                className={`
                  cursor-pointer rounded transition-all duration-200
                  hover:bg-[var(--primary)]/10
                  flex items-center justify-center
                  whitespace-nowrap
                  ${
                    groupBy === 'alphabet'
                      ? 'px-2.5 py-1 min-w-[28px] text-xs font-medium text-[var(--foreground)]'
                      : groupBy === 'sponsor'
                        ? 'p-1.5 min-w-[48px] min-h-[48px]'
                        : 'p-1.5 min-w-[36px] min-h-[36px]'
                  }
                `}
              >
                {renderButtonContent(key)}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
