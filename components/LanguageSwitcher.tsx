// 语言切换器组件 - 允许用户在中文和英文之间切换
'use client';

import { useLanguage } from '@/contexts/LanguageContext';

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex items-center gap-1 sm:gap-2 rounded-lg border border-gray-200 bg-white p-0.5 sm:p-1 dark:border-gray-700 dark:bg-gray-800">
      {/* 中文按钮 - 当前语言高亮显示 */}
      <button
        onClick={() => setLanguage('zh')}
        className={`px-2 sm:px-3 py-1 sm:py-1.5 rounded-md text-xs sm:text-sm font-medium transition-colors ${
          language === 'zh'
            ? 'bg-red-500 text-white' // 选中状态：红色背景
            : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700' // 未选中状态：灰色文字，悬停时显示背景
        }`}
      >
        中文
      </button>
      {/* 英文按钮 - 当前语言高亮显示 */}
      <button
        onClick={() => setLanguage('en')}
        className={`px-2 sm:px-3 py-1 sm:py-1.5 rounded-md text-xs sm:text-sm font-medium transition-colors ${
          language === 'en'
            ? 'bg-red-500 text-white' // 选中状态：红色背景
            : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700' // 未选中状态：灰色文字，悬停时显示背景
        }`}
      >
        EN
      </button>
    </div>
  );
}

