// 首屏英雄区块组件 - 展示公司主要信息和行动号召
'use client';

import Image from 'next/image';
import { useLanguage } from '@/contexts/LanguageContext';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

export default function Hero() {
  const { t } = useLanguage();
  // 首屏内容应该立即可见
  const { ref, isVisible } = useScrollAnimation({ 
    threshold: 0.3,
    initialVisible: true // 首屏默认可见
  });

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* 背景图片 */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/gallery/youshi_bg.jpg"
          alt="Background"
          fill
          className="object-cover"
          priority
          quality={90}
        />
        {/* 深色遮罩层 - 确保文字可读性 */}
        <div className="absolute inset-0 bg-black/40 dark:bg-black/60"></div>
        {/* 红色渐变遮罩 - 增强视觉效果 */}
        <div className="absolute inset-0 bg-gradient-to-br from-red-900/20 via-transparent to-transparent"></div>
      </div>
      
      {/* 动画背景元素 - 创建动态视觉效果 */}
      <div className="absolute inset-0 overflow-hidden z-0">
        {/* 红色渐变光斑 - 使用 blob 动画 */}
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-red-400 to-red-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-br from-red-300 to-red-400 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-2000"></div>
        {/* 网格线背景 - 降低透明度 */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      </div>
      
      {/* 主要内容区域 - 根据滚动动画状态显示/隐藏 */}
      <div ref={ref} className={`relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center z-10 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
        {/* 徽章标签 - 浮动动画 */}
        {/* <div className="mb-8 animate-float">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md rounded-full text-red-600 dark:text-red-400 text-sm font-semibold mb-6 border border-red-200/50 dark:border-red-800/50 shadow-lg">
            <span className="text-lg">🌍</span>
            <span>{t.hero.badge}</span>
          </div>
        </div> */}
        {/* 主标题 - 渐变文字效果 */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold mb-8 leading-[1.1] tracking-tight">
          <span className="bg-gradient-to-r from-red-500 via-red-600 to-red-700 bg-clip-text text-transparent animate-gradient">
            {t.hero.title}
          </span>
        </h1>
        {/* 副标题描述 */}
        <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-white mb-12 max-w-4xl mx-auto leading-relaxed font-light drop-shadow-lg">
          {t.hero.subtitle}
        </p>
        {/* 行动按钮组 */}
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center">
          {/* 主要行动按钮 - 渐变背景，带悬停效果和涟漪动画 */}
          <a
            href="#contact"
            className="group relative inline-flex items-center justify-center px-8 sm:px-10 py-4 sm:py-5 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-2xl font-semibold text-base sm:text-lg hover:from-red-600 hover:to-red-700 transition-all shadow-2xl hover:shadow-red-500/50 transform hover:-translate-y-1 hover:scale-105 active:scale-95 ripple min-w-[160px]"
          >
            <span>{t.hero.cta}</span>
            {/* 箭头图标 - 悬停时向右移动 */}
            <svg className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>
          {/* 次要行动按钮 - 白色背景，带边框 */}
          <a
            href="#services"
            className="inline-flex items-center justify-center px-8 sm:px-10 py-4 sm:py-5 bg-white/90 dark:bg-gray-800/90 backdrop-blur-md text-gray-900 dark:text-white rounded-2xl font-semibold text-base sm:text-lg border-2 border-gray-200 dark:border-gray-700 hover:border-red-500 dark:hover:border-red-500 hover:bg-white dark:hover:bg-gray-800 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1 active:scale-95 min-w-[160px]"
          >
            {t.hero.ctaSecondary}
          </a>
        </div>
        
        {/* 滚动提示指示器 - 引导用户向下滚动 */}
        <div className="mt-16 animate-bounce">
          <a href="#services" className="inline-flex flex-col items-center gap-2 text-white/90 hover:text-white transition-colors group">
            <span className="text-sm font-medium group-hover:scale-110 transition-transform drop-shadow-md">{t.hero.scrollHint}</span>
            {/* 向下箭头图标 */}
            <svg className="w-6 h-6 group-hover:translate-y-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}

