// 行动号召（CTA）组件 - 引导用户进行咨询或联系
'use client';

import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

export default function CTA() {
  const { t } = useLanguage();
  const [isModalOpen, setIsModalOpen] = useState(false);
  // 滚动动画：当元素 30% 可见时触发，使用缩放动画
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.3 });

  return (
    // CTA 区块 - 使用红色渐变背景
    <section id="contact" className="py-24 relative bg-gradient-to-br from-red-500 via-red-600 to-red-700 dark:from-red-700 dark:via-red-800 dark:to-red-900 overflow-hidden">
      {/* 增强的动画背景 - 光晕效果 */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full filter blur-3xl animate-glow"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full filter blur-3xl animate-glow animation-delay-2000"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent_70%)]"></div>
      </div>
      
      {/* 主要内容区域 */}
      <div ref={ref} className={`relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10 ${isVisible ? 'animate-scale-in' : 'opacity-0'}`}>
        {/* 徽章标签 */}
        <div className="mb-8">
          {/* <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/20 backdrop-blur-md rounded-full text-white text-sm font-semibold mb-6 border border-white/20 shadow-sm">
            <span className="text-lg">🚀</span>
            <span>{t.cta.badge}</span>
          </div> */}
        </div>
        {/* 主标题 */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 sm:mb-8 leading-tight tracking-tight">
          {t.cta.title}
        </h2>
        {/* 副标题描述 */}
        <p className="text-lg sm:text-xl md:text-2xl text-red-50 mb-10 sm:mb-12 max-w-3xl mx-auto leading-relaxed">
          {t.cta.subtitle}
        </p>
        {/* 主要行动按钮 - 白色背景，带悬停效果和涟漪动画 */}
        <button
          onClick={() => setIsModalOpen(true)}
          className="group relative inline-flex items-center justify-center px-10 sm:px-12 py-5 sm:py-6 bg-white text-red-600 rounded-2xl font-bold text-base sm:text-lg hover:bg-gray-50 transition-all shadow-2xl hover:shadow-white/50 transform hover:-translate-y-2 hover:scale-105 active:scale-95 ripple min-w-[200px]"
        >
          <span>{t.cta.button}</span>
          {/* 箭头图标 - 悬停时向右移动 */}
          <svg className="ml-3 w-5 h-5 sm:w-6 sm:h-6 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </button>
      </div>

      {/* 联系信息弹窗 */}
      {isModalOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in"
          onClick={() => setIsModalOpen(false)}
        >
          <div 
            className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-md w-full p-8 animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            {/* 关闭按钮 */}
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors"
              aria-label="Close"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* 弹窗内容 */}
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                {t.cta.modal.title}
              </h3>
              
              <div className="space-y-4">
                {/* 地址 */}
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                    <svg className="w-5 h-5 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">
                      {t.cta.modal.address}
                    </p>
                    <p className="text-base text-gray-900 dark:text-white">
                      {t.cta.modal.addressValue}
                    </p>
                  </div>
                </div>

                {/* 电话 */}
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                    <svg className="w-5 h-5 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">
                      {t.cta.modal.phone}
                    </p>
                    <a 
                      href={`tel:${t.cta.modal.phoneValue.replace(/\s/g, '')}`}
                      className="text-base text-red-600 dark:text-red-400 hover:underline"
                    >
                      {t.cta.modal.phoneValue}
                    </a>
                  </div>
                </div>

                {/* 邮箱 */}
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                    <svg className="w-5 h-5 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">
                      {t.cta.modal.email}
                    </p>
                    <a 
                      href={`mailto:${t.cta.modal.emailValue}`}
                      className="text-base text-red-600 dark:text-red-400 hover:underline"
                    >
                      {t.cta.modal.emailValue}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

