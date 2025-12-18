// ESG 可持续发展组件 - 展示公司在环境、社会和治理方面的承诺
'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

// ESG 图标 SVG 组件数组
const esgIcons = [
  <svg key="environmental" className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>,
  <svg key="social" className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
  </svg>,
  <svg key="governance" className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
  </svg>,
];

export default function ESG() {
  const { t } = useLanguage();
  // 滚动动画：当元素 10% 可见时触发
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  // ESG 三个维度的数据配置 - 每个维度使用不同的颜色主题
  const esgSections = [
    {
      icon: esgIcons[0],
      ...t.esg.environmental, // 环境责任
      color: 'from-green-500 to-emerald-500', // 绿色主题
      bgColor: 'from-green-50 to-emerald-50',
      darkBgColor: 'dark:from-green-900/20 dark:to-emerald-900/20',
      borderColor: 'border-green-300 dark:border-green-600',
      textColor: 'text-green-600 dark:text-green-400',
    },
    {
      icon: esgIcons[1],
      ...t.esg.social, // 社会责任
      color: 'from-red-500 to-red-600', // 红色主题
      bgColor: 'from-red-50 to-red-50',
      darkBgColor: 'dark:from-red-900/20 dark:to-red-900/20',
      borderColor: 'border-red-300 dark:border-red-600',
      textColor: 'text-red-600 dark:text-red-400',
    },
    {
      icon: esgIcons[2],
      ...t.esg.governance, // 治理责任
      color: 'from-blue-500 to-indigo-500', // 蓝色主题
      bgColor: 'from-blue-50 to-indigo-50',
      darkBgColor: 'dark:from-blue-900/20 dark:to-indigo-900/20',
      borderColor: 'border-blue-300 dark:border-blue-600',
      textColor: 'text-blue-600 dark:text-blue-400',
    },
  ];

  return (
    // ESG 区块 - 展示可持续发展内容
    <section id="esg" className="py-24 bg-gradient-to-b from-white via-gray-50/50 to-white dark:from-gray-900 dark:via-gray-950/50 dark:to-gray-900 relative overflow-hidden">
      {/* 地球图案背景 */}
      <div className="absolute inset-0 globe-pattern opacity-10"></div>
      {/* 主要内容区域 */}
      <div ref={ref} className={`relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
        {/* 标题区域 */}
        <div className="text-center mb-16 sm:mb-20">
          {/* <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-red-100/80 dark:bg-red-900/30 backdrop-blur-sm rounded-full text-red-700 dark:text-red-300 text-sm font-semibold mb-6 border border-red-200/50 dark:border-red-800/50 shadow-sm">
            <span className="text-lg">🌱</span>
            <span>{t.esg.title}</span>
          </div> */}
          {/* 主标题 - 渐变文字 */}
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 dark:text-white mb-6 leading-tight tracking-tight">
            <span className="bg-gradient-to-r from-red-500 to-red-600 bg-clip-text text-transparent">
              {t.esg.title}
            </span>
          </h2>
          {/* 副标题描述 */}
          <p className="text-lg sm:text-xl text-gray-800 dark:text-gray-200 max-w-3xl mx-auto leading-relaxed">
            {t.esg.subtitle}
          </p>
        </div>

        {/* 移动端：横向滚动布局，桌面端：网格布局 */}
        <div className="lg:hidden relative">
          <div className="overflow-x-auto pb-4 -mx-4 px-4 snap-x snap-mandatory scrollbar-hide">
            <div className="flex gap-6 min-w-max">
            {/* ESG 卡片 - 移动端固定宽度，支持横向滚动 */}
            {esgSections.map((section, index) => (
              <div
                key={index}
                className={`group relative p-8 rounded-3xl bg-gradient-to-br ${section.bgColor} ${section.darkBgColor} backdrop-blur-sm border-2 ${section.borderColor} shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 overflow-hidden w-[85vw] flex-shrink-0 snap-start`}
              >
                {/* 装饰性渐变遮罩层 */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-white/20 to-transparent rounded-bl-full"></div>
                
                <div className="relative z-10">
                  {/* 图标容器 - 使用对应维度的颜色主题 */}
                  <div className={`inline-flex p-5 bg-gradient-to-br ${section.color} rounded-2xl mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg`}>
                    <div className="text-white">
                      {section.icon}
                    </div>
                  </div>
                  
                  {/* 标题 - 使用对应维度的文字颜色 */}
                  <h3 className={`text-2xl font-bold ${section.textColor} mb-4 group-hover:scale-105 transition-transform`}>
                    {section.title}
                  </h3>
                  
                  {/* 描述文字 */}
                  <p className="text-gray-800 dark:text-gray-200 mb-6 leading-relaxed text-base">
                    {section.description}
                  </p>
                  
                  {/* 要点列表 */}
                  <ul className="space-y-3">
                    {section.items.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-start gap-3">
                        {/* 勾选图标 - 使用对应维度的颜色 */}
                        <div className={`flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-br ${section.color} flex items-center justify-center mt-0.5`}>
                          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        {/* 列表项文字 */}
                        <span className="text-gray-800 dark:text-gray-200 text-sm leading-relaxed">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
            </div>
          </div>
          {/* Scroll indicator */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-8 h-16 bg-gradient-to-l from-gray-50 to-transparent dark:from-gray-950 dark:to-transparent pointer-events-none lg:hidden"></div>
        </div>

        {/* 桌面端：3列网格布局 */}
        <div className="hidden lg:grid lg:grid-cols-3 gap-8">
          {/* ESG 卡片 - 桌面端布局 */}
          {esgSections.map((section, index) => (
            <div
              key={index}
              className={`group relative p-6 sm:p-8 rounded-3xl bg-gradient-to-br ${section.bgColor} ${section.darkBgColor} backdrop-blur-md border-2 ${section.borderColor} shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden card-hover`}
            >
              {/* 装饰性渐变遮罩层 */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-white/20 to-transparent rounded-bl-full"></div>
              
              <div className="relative z-10">
                {/* 图标容器 */}
                <div className={`inline-flex p-5 bg-gradient-to-br ${section.color} rounded-2xl mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg`}>
                  <div className="text-white">
                    {section.icon}
                  </div>
                </div>
                
                {/* 标题 */}
                <h3 className={`text-2xl font-bold ${section.textColor} mb-4 group-hover:scale-105 transition-transform`}>
                  {section.title}
                </h3>
                
                {/* 描述文字 */}
                <p className="text-gray-800 dark:text-gray-200 mb-6 leading-relaxed text-base">
                  {section.description}
                </p>
                
                {/* 要点列表 */}
                <ul className="space-y-3">
                  {section.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start gap-3">
                      {/* 勾选图标 */}
                      <div className={`flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-br ${section.color} flex items-center justify-center mt-0.5`}>
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      {/* 列表项文字 */}
                      <span className="text-gray-800 dark:text-gray-200 text-sm leading-relaxed">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* ESG 承诺横幅 - 展示公司的 ESG 承诺 */}
        <div className="mt-16 p-8 rounded-3xl bg-gradient-to-r from-red-500 to-red-600 dark:from-red-600 dark:to-red-700 shadow-2xl">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
              {t.esg.commitment.title}
            </h3>
            <p className="text-lg text-red-50 leading-relaxed">
              {t.esg.commitment.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

