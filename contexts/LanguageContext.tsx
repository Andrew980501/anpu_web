// 语言上下文 - 提供全局语言切换和翻译功能
'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Language, translations } from '@/lib/i18n';

// 语言上下文类型定义
interface LanguageContextType {
  language: Language; // 当前语言
  setLanguage: (lang: Language) => void; // 设置语言函数
  t: typeof translations.zh | typeof translations.en; // 当前语言的翻译对象
}

// 创建语言上下文
const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// 语言提供者组件 - 管理全局语言状态
export function LanguageProvider({ children }: { children: React.ReactNode }) {
  // 默认语言为中文
  const [language, setLanguageState] = useState<Language>('zh');

  // 组件挂载时从本地存储读取保存的语言设置
  useEffect(() => {
    const savedLang = localStorage.getItem('language') as Language;
    // 验证语言设置是否有效
    if (savedLang && (savedLang === 'zh' || savedLang === 'en')) {
      setLanguageState(savedLang);
    }
  }, []);

  // 设置语言并保存到本地存储
  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('language', lang);
  };

  // 获取当前语言的翻译对象
  const t = translations[language];

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

// 自定义 Hook - 用于在组件中访问语言上下文
export function useLanguage() {
  const context = useContext(LanguageContext);
  // 确保在 LanguageProvider 内部使用
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}

