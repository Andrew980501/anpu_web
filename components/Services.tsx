// 服务展示组件 - 展示公司的核心物流服务
'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

// 服务图标 SVG 组件数组
const serviceIcons = [
  <svg key="air" className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
  </svg>,
  <svg key="sea" className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
  </svg>,
  <svg key="express" className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
  </svg>,
  <svg key="customs" className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
  </svg>,
  <svg key="warehouse" className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
  </svg>,
  <svg key="tracking" className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
  </svg>,
];

export default function Services() {
  const { t } = useLanguage();
  // 滚动动画：当元素 10% 可见时触发
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  // 服务数据数组 - 将图标与翻译内容合并
  const services = [
    { icon: serviceIcons[0], ...t.services.fclFreight }, // 海运整柜
    { icon: serviceIcons[1], ...t.services.lclFreight }, // 海运拼箱
    { icon: serviceIcons[2], ...t.services.express }, // 快递服务
    { icon: serviceIcons[3], ...t.services.customs }, // 清关服务
    { icon: serviceIcons[4], ...t.services.warehousing }, // 仓储服务
    { icon: serviceIcons[5], ...t.services.tracking }, // 物流追踪
  ];

  return (
    <section id="services" className="py-24 bg-gradient-to-b from-white via-gray-50/50 to-white dark:from-gray-900 dark:via-gray-950/50 dark:to-gray-900 relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-10"></div>
      <div ref={ref} className={`relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
        <div className="text-center mb-16 sm:mb-20">
          {/* <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-red-100/80 dark:bg-red-900/30 backdrop-blur-sm rounded-full text-red-700 dark:text-red-300 text-sm font-semibold mb-6 border border-red-200/50 dark:border-red-800/50 shadow-sm">
            <span className="text-lg">✨</span>
            <span>{t.services.title}</span>
          </div> */}
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 dark:text-white mb-6 leading-tight tracking-tight">
            <span className="bg-gradient-to-r from-red-500 to-red-600 bg-clip-text text-transparent">
              {t.services.title}
            </span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-800 dark:text-gray-200 max-w-3xl mx-auto leading-relaxed">
            {t.services.subtitle}
          </p>
        </div>

        {/* 移动端：横向滚动布局，桌面端：网格布局 */}
        <div className="md:hidden relative">
          {/* 横向滚动容器 - 使用 snap 实现卡片对齐 */}
          <div className="overflow-x-auto pb-4 -mx-4 px-4 snap-x snap-mandatory scrollbar-hide">
            <div className="flex gap-6 min-w-max">
            {/* 服务卡片列表 - 移动端固定宽度，支持横向滚动 */}
            {services.map((service, index) => (
              <div
                key={index}
                className="group relative p-8 rounded-3xl bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50 hover:border-red-300 dark:hover:border-red-600 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 overflow-hidden w-[85vw] flex-shrink-0 snap-start"
              >
                {/* 悬停时的渐变遮罩层 */}
                <div className="absolute inset-0 bg-gradient-to-br from-red-50/0 to-red-50/0 group-hover:from-red-50/50 group-hover:to-red-50/50 dark:group-hover:from-red-900/20 dark:group-hover:to-red-900/20 transition-all duration-500"></div>
                
                <div className="relative z-10">
                  <div className="inline-flex p-4 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
                    <div className="text-white">
                      {service.icon}
                    </div>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-4 group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors leading-tight">
                    {service.title}
                  </h3>
                  <p className="text-sm sm:text-base text-gray-800 dark:text-gray-200 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
            </div>
          </div>
          {/* 滚动指示器 - 提示用户可以横向滚动 */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-8 h-16 bg-gradient-to-l from-gray-50 to-transparent dark:from-gray-950 dark:to-transparent pointer-events-none md:hidden"></div>
        </div>

        {/* 桌面端：网格布局 - 响应式列数（中等屏幕2列，大屏幕3列） */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
                className="group relative p-6 sm:p-8 rounded-3xl bg-white/90 dark:bg-gray-800/90 backdrop-blur-md border border-gray-200/60 dark:border-gray-700/60 hover:border-red-300 dark:hover:border-red-600 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 overflow-hidden card-hover"
            >
              {/* Gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-red-50/0 to-red-50/0 group-hover:from-red-50/50 group-hover:to-red-50/50 dark:group-hover:from-red-900/20 dark:group-hover:to-red-900/20 transition-all duration-500"></div>
              
              <div className="relative z-10">
                <div className="inline-flex p-4 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg">
                  <div className="text-white">
                    {service.icon}
                  </div>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-4 group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors leading-tight">
                  {service.title}
                </h3>
                <p className="text-sm sm:text-base text-gray-800 dark:text-gray-200 leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

