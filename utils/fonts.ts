import { Inter, Noto_Sans_SC } from 'next/font/google';

// 主字体：Inter - 用于拉丁字母（英语、西班牙语、葡萄牙语、德语、法语、俄语）
export const inter = Inter({
  subsets: ['latin', 'latin-ext', 'cyrillic'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

// 中文字体：Noto Sans SC - 简体中文
// 注意：Noto Sans SC 同时也能很好地支持繁体中文、日语、韩语的汉字部分
export const notoSansSC = Noto_Sans_SC({
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  preload: false, // CJK 字体文件较大，按需加载
});
