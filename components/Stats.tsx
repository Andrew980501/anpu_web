// 数据统计展示组件 - 展示公司的关键业务数据
'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

export default function Stats() {
  const { t } = useLanguage();
  // 滚动动画：当元素 20% 可见时触发
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 });

  // 统计数据数组
  const stats = [
    { value: '200+', label: t.stats.countries }, // 覆盖国家数
    { value: '100K+', label: t.stats.clients }, // 服务客户数
    { value: '5M+', label: t.stats.shipments }, // 年处理包裹数
    { value: '99%', label: t.stats.satisfaction }, // 客户满意度
  ];

  return (
    // 统计区块 - 使用红色渐变背景
    <section className="py-24 relative bg-gradient-to-br from-red-500 via-red-600 to-red-700 dark:from-red-700 dark:via-red-800 dark:to-red-900 overflow-hidden">
      {/* 动画背景元素 - 径向渐变光效 */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.1),transparent_50%)]"></div>
        <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_70%_80%,rgba(255,255,255,0.1),transparent_50%)]"></div>
      </div>
      
      {/* 主要内容区域 */}
      <div ref={ref} className={`relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
        {/* 标题区域 */}
        <div className="text-center mb-12 sm:mb-16">
          {/* <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/20 backdrop-blur-md rounded-full text-white text-sm font-semibold mb-6 border border-white/20 shadow-sm">
            <span className="text-lg">📊</span>
            <span>{t.stats.subtitle || t.stats.title}</span>
          </div> */}
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mb-4 leading-tight tracking-tight">
            {t.stats.title}
          </h2>
        </div>
        {/* 移动端：横向滚动布局，桌面端：网格布局 */}
        <div className="lg:hidden relative">
          <div className="overflow-x-auto pb-4 -mx-4 px-4 snap-x snap-mandatory scrollbar-hide">
            <div className="flex gap-6 min-w-max">
            {stats.map((stat, index) => (
              <div 
                key={index} 
                className="group text-center p-8 rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 hover:border-white/30 transition-all duration-300 hover:scale-105 hover:shadow-2xl w-[70vw] flex-shrink-0 snap-start"
              >
                <div className="text-4xl sm:text-5xl font-extrabold text-white mb-3 bg-gradient-to-br from-white to-red-100 bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300">
                  {stat.value}
                </div>
                <div className="text-base sm:text-lg text-red-100 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
            </div>
          </div>
          {/* 滚动指示器 */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-8 h-16 bg-gradient-to-l from-red-600/20 to-transparent dark:from-red-800/20 dark:to-transparent pointer-events-none lg:hidden"></div>
        </div>

        {/* 桌面端：4列网格布局 */}
        <div className="hidden lg:grid lg:grid-cols-4 gap-6 sm:gap-8">
          {stats.map((stat, index) => (
            <div 
              key={index} 
              className="group text-center p-8 rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 hover:border-white/30 transition-all duration-300 hover:scale-105 hover:shadow-2xl"
            >
              <div className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white mb-3 bg-gradient-to-br from-white to-red-100 bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300">
                {stat.value}
              </div>
              <div className="text-base sm:text-lg md:text-xl lg:text-2xl text-red-100 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

