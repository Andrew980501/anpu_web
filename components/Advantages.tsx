// 公司优势展示组件 - 展示公司的核心竞争优势
'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

// 优势图标 SVG 组件数组
const advantageIcons = [
  <svg key="global" className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>,
  <svg key="experience" className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
  </svg>,
  <svg key="technology" className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
  </svg>,
  <svg key="service" className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
  </svg>,
];

export default function Advantages() {
  const { t } = useLanguage();
  // 滚动动画：当元素 10% 可见时触发
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  // 优势数据数组 - 将图标与翻译内容合并
  const advantages = [
    { icon: advantageIcons[0], ...t.advantages.global }, // 全球物流网络
    { icon: advantageIcons[1], ...t.advantages.experience }, // 丰富经验
    { icon: advantageIcons[2], ...t.advantages.technology }, // 先进技术
    { icon: advantageIcons[3], ...t.advantages.service }, // 优质服务
  ];

  return (
    <section id="about" className="py-24 bg-gradient-to-b from-gray-50 via-white to-gray-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-red-500/5 to-red-400/5"></div>
      <div ref={ref} className={`relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
        <div className="text-center mb-16 sm:mb-20">
          {/* <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-red-100/80 dark:bg-red-900/30 backdrop-blur-sm rounded-full text-red-700 dark:text-red-300 text-sm font-semibold mb-6 border border-red-200/50 dark:border-red-800/50 shadow-sm">
            <span className="text-lg">⭐</span>
            <span>{t.advantages.title}</span>
          </div> */}
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 dark:text-white mb-6 leading-tight tracking-tight">
            <span className="bg-gradient-to-r from-red-500 to-red-600 bg-clip-text text-transparent">
              {t.advantages.title}
            </span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-800 dark:text-gray-200 max-w-3xl mx-auto leading-relaxed">
            {t.advantages.subtitle}
          </p>
        </div>

        {/* Mobile: Horizontal scroll, Desktop: Grid */}
        <div className="md:hidden relative">
          <div className="overflow-x-auto pb-4 -mx-4 px-4 snap-x snap-mandatory scrollbar-hide">
            <div className="flex gap-6 min-w-max">
            {advantages.map((advantage, index) => (
              <div
                key={index}
                className="group relative p-8 rounded-3xl bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50 hover:border-red-300 dark:hover:border-red-600 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 overflow-hidden w-[85vw] flex-shrink-0 snap-start"
              >
                {/* Animated gradient background */}
                <div className="absolute inset-0 bg-gradient-to-br from-red-50/0 to-red-50/0 group-hover:from-red-50/50 group-hover:to-red-50/50 dark:group-hover:from-red-900/20 dark:group-hover:to-red-900/20 transition-all duration-500"></div>
                
                <div className="relative z-10 flex flex-col items-start gap-6">
                  <div className="flex-shrink-0 p-5 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                    <div className="text-white">
                      {advantage.icon}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-4 group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors leading-tight">
                      {advantage.title}
                    </h3>
                    <p className="text-base sm:text-lg text-gray-800 dark:text-gray-200 leading-relaxed">
                      {advantage.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
            </div>
          </div>
          {/* Scroll indicator */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-8 h-16 bg-gradient-to-l from-gray-50 to-transparent dark:from-gray-950 dark:to-transparent pointer-events-none md:hidden"></div>
        </div>

        {/* Desktop: Grid layout */}
        <div className="hidden md:grid md:grid-cols-2 gap-8 lg:gap-10">
          {advantages.map((advantage, index) => (
            <div
              key={index}
              className="group relative p-8 sm:p-10 rounded-3xl bg-white/90 dark:bg-gray-800/90 backdrop-blur-md border border-gray-200/60 dark:border-gray-700/60 hover:border-red-300 dark:hover:border-red-600 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden card-hover"
            >
              {/* Animated gradient background */}
              <div className="absolute inset-0 bg-gradient-to-br from-red-50/0 to-red-50/0 group-hover:from-red-50/50 group-hover:to-red-50/50 dark:group-hover:from-red-900/20 dark:group-hover:to-red-900/20 transition-all duration-500"></div>
              
              <div className="relative z-10 flex flex-col sm:flex-row items-start gap-6">
                <div className="flex-shrink-0 p-5 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                  <div className="text-white">
                    {advantage.icon}
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-4 group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors leading-tight">
                    {advantage.title}
                  </h3>
                  <p className="text-base sm:text-lg text-gray-800 dark:text-gray-200 leading-relaxed">
                    {advantage.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

