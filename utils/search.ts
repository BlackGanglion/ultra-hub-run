import type { Runner } from '@/types/runner';

/**
 * 搜索结果接口，包含运动员信息和匹配分数
 */
export interface SearchResult {
  runner: Runner;
  score: number; // 匹配分数，越高越相关
  matchedField: string; // 匹配的字段名
}

/**
 * 计算字符串匹配分数
 * @param searchTerm 搜索词
 * @param targetText 目标文本
 * @returns 匹配分数 (0-100)
 */
function calculateMatchScore(searchTerm: string, targetText: string): number {
  if (!targetText) return 0;

  const search = searchTerm.toLowerCase().trim();
  const target = targetText.toLowerCase().trim();

  if (!search || !target) return 0;

  // 完全匹配
  if (target === search) return 100;

  // 开头匹配
  if (target.startsWith(search)) return 80;

  // 包含匹配
  if (target.includes(search)) return 60;

  // 模糊匹配（每个字符都存在）
  let allCharsPresent = true;
  for (const char of search) {
    if (!target.includes(char)) {
      allCharsPresent = false;
      break;
    }
  }
  if (allCharsPresent) return 40;

  return 0;
}

/**
 * 搜索运动员
 * @param runners 运动员列表
 * @param searchTerm 搜索词
 * @returns 排序后的搜索结果数组
 */
export function searchRunners(runners: Runner[], searchTerm: string): SearchResult[] {
  if (!searchTerm || !searchTerm.trim()) {
    return [];
  }

  const results: SearchResult[] = [];

  runners.forEach((runner) => {
    let bestScore = 0;
    let bestMatchedField = 'name';

    // 搜索所有名称字段
    const nameFields = [
      'name',
      'name:zh',
      'name:zh-TW',
      'name:en',
      'name:es',
      'name:pt',
      'name:fr',
      'name:de',
      'name:ja',
      'name:ko',
      'name:ru',
    ];

    nameFields.forEach((field) => {
      const value = runner[field as keyof Runner];
      if (typeof value === 'string') {
        const score = calculateMatchScore(searchTerm, value);
        if (score > bestScore) {
          bestScore = score;
          bestMatchedField = field;
        }
      }
    });

    // 只保留有匹配的结果
    if (bestScore > 0) {
      results.push({
        runner,
        score: bestScore,
        matchedField: bestMatchedField,
      });
    }
  });

  // 按分数降序排序
  return results.sort((a, b) => b.score - a.score);
}
