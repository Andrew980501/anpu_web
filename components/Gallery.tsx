// 图片/视频展示组件 - 展示公司相关的图片和视频内容
'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { useLanguage } from '@/contexts/LanguageContext';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

export default function Gallery() {
  const { t } = useLanguage();
  // 滚动动画：当元素 10% 可见时触发
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });
  
  // 轮播图片状态
  const [currentSlide, setCurrentSlide] = useState(0);
  const warehouseImages = [
    '/gallery/NE1.jpg',
    '/gallery/NE2.jpg',
    '/gallery/NE3.jpg',
    '/gallery/GE1.jpg',
    '/gallery/GE2.jpg',
    '/gallery/GE3.jpg',
  ];

  // 自动轮播
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % warehouseImages.length);
    }, 4000); // 每4秒切换一次

    return () => clearInterval(interval);
  }, [warehouseImages.length]);

  // 媒体项 - 使用 gallery 文件夹中的真实图片和视频
  const mediaItems = [
    { type: 'image', aspectRatio: '16/9', index: 0, src: '/gallery/2025042238550049.jpg' },
    { type: 'image', aspectRatio: '16/9', index: 1, src: '/gallery/2025042251742225.png' },
    { type: 'video', aspectRatio: '16/9', index: 2, src: '/gallery/video.mp4' },
    { type: 'image', aspectRatio: '16/9', index: 3, src: '/gallery/crew1.jpg' },
    { type: 'image', aspectRatio: '16/9', index: 6, src: '/gallery/local.jpg' },
    { type: 'carousel', aspectRatio: '16/9', index: 7 }, // 轮播卡片
  ];

  // 获取文字说明
  const getItemText = (index: number) => {
    if (index === 7) {
      // 轮播卡片的文字说明
      return {
        title: t.gallery.warehouse.title,
        description: t.gallery.warehouse.description,
      };
    }
    if ('gallery' in t && 'items' in t.gallery && Array.isArray(t.gallery.items) && t.gallery.items[index]) {
      return t.gallery.items[index];
    }
    return { title: 'Media Item', description: 'Description for this media item' };
  };

  return (
    <section id="gallery" className="py-24 bg-gradient-to-b from-white via-gray-50/50 to-white dark:from-gray-900 dark:via-gray-950/50 dark:to-gray-900 relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-10"></div>
      {/* 主要内容区域 */}
      <div ref={ref} className={`relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
        {/* 标题区域 */}
        <div className="text-center mb-16 sm:mb-20">
          {/* <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-red-100/80 dark:bg-red-900/30 backdrop-blur-sm rounded-full text-red-700 dark:text-red-300 text-sm font-semibold mb-6 border border-red-200/50 dark:border-red-800/50 shadow-sm">
            <span className="text-lg">📸</span>
            <span>{'gallery' in t ? t.gallery.title : 'Gallery'}</span>
          </div> */}
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 dark:text-white mb-6 leading-tight tracking-tight">
            <span className="bg-gradient-to-r from-red-500 to-red-600 bg-clip-text text-transparent">
              {'gallery' in t ? t.gallery.title : 'Gallery'}
            </span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-800 dark:text-gray-200 max-w-3xl mx-auto leading-relaxed">
            {'gallery' in t ? t.gallery.subtitle : 'Explore our logistics operations and global network'}
          </p>
        </div>

        {/* 移动端：横向滚动布局 */}
        <div className="md:hidden relative">
          <div className="overflow-x-auto pb-4 -mx-4 px-4 snap-x snap-mandatory scrollbar-hide">
            <div className="flex gap-6 min-w-max">
              {mediaItems.map((item, index) => {
                const itemText = getItemText(item.index);
                return (
                  <div
                    key={index}
                    className="group relative rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 w-[85vw] flex-shrink-0 snap-start bg-white dark:bg-gray-800"
                  >
                    {/* 媒体区域 */}
                    <div
                      className="relative overflow-hidden"
                      style={{ aspectRatio: item.aspectRatio }}
                    >
                      {item.type === 'carousel' ? (
                        // 轮播展示
                        <>
                          {warehouseImages.map((src, imgIndex) => (
                            <div
                              key={imgIndex}
                              className={`absolute inset-0 transition-opacity duration-500 ${
                                imgIndex === currentSlide ? 'opacity-100' : 'opacity-0'
                              }`}
                            >
                              <Image
                                src={src}
                                alt={`${itemText.title} ${imgIndex + 1}`}
                                fill
                                className="object-cover"
                                sizes="85vw"
                              />
                            </div>
                          ))}
                          {/* 导航按钮 */}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setCurrentSlide((prev) => (prev - 1 + warehouseImages.length) % warehouseImages.length);
                            }}
                            className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-black/70 transition-all z-10"
                            aria-label="Previous image"
                          >
                            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                            </svg>
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setCurrentSlide((prev) => (prev + 1) % warehouseImages.length);
                            }}
                            className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-black/70 transition-all z-10"
                            aria-label="Next image"
                          >
                            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                          </button>
                          {/* 指示器 */}
                          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
                            {warehouseImages.map((_, imgIndex) => (
                              <button
                                key={imgIndex}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setCurrentSlide(imgIndex);
                                }}
                                className={`h-1.5 rounded-full transition-all ${
                                  imgIndex === currentSlide
                                    ? 'w-6 bg-white'
                                    : 'w-1.5 bg-white/50 hover:bg-white/75'
                                }`}
                                aria-label={`Go to slide ${imgIndex + 1}`}
                              />
                            ))}
                          </div>
                        </>
                      ) : item.type === 'image' && item.src ? (
                        <Image
                          src={item.src}
                          alt={itemText.title}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 85vw, 33vw"
                        />
                      ) : item.type === 'video' && item.src ? (
                        <video
                          src={item.src}
                          className="absolute inset-0 w-full h-full object-cover"
                          autoPlay
                          loop
                          muted
                          playsInline
                          webkit-playsinline="true"
                          preload="auto"
                        >
                          <source src={item.src} type="video/mp4" />
                          您的浏览器不支持视频播放。
                        </video>
                      ) : null}
                      {/* 视频播放图标覆盖层 */}
                      {item.type === 'video' && (
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                          <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:scale-110 transition-transform opacity-0 group-hover:opacity-100">
                            <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M8 5v14l11-7z" />
                            </svg>
                          </div>
                        </div>
                      )}
                      {/* 类型标签 */}
                      <div className="absolute top-4 right-4 px-3 py-1 bg-black/50 backdrop-blur-sm rounded-full text-white text-xs font-medium z-10">
                        {item.type === 'video' ? 'VIDEO' : item.type === 'carousel' ? 'GALLERY' : 'IMAGE'}
                      </div>
                      {/* 悬停时的遮罩层 */}
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300"></div>
                    </div>
                    {/* 文字说明区域 */}
                    <div className="p-5">
                      <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors">
                        {itemText.title}
                      </h3>
                      <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                        {itemText.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          {/* 滚动指示器 */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-8 h-16 bg-gradient-to-l from-gray-50 to-transparent dark:from-gray-950 dark:to-transparent pointer-events-none md:hidden"></div>
        </div>

        {/* 桌面端：网格布局 */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mediaItems.map((item, index) => {
            const itemText = getItemText(item.index);
            return (
              <div
                key={index}
                className="group relative rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 card-hover bg-white dark:bg-gray-800 flex flex-col"
              >
                {/* 媒体区域 */}
                <div
                  className="relative overflow-hidden"
                  style={{ aspectRatio: item.aspectRatio }}
                >
                  {item.type === 'carousel' ? (
                    // 轮播展示
                    <>
                      {warehouseImages.map((src, imgIndex) => (
                        <div
                          key={imgIndex}
                          className={`absolute inset-0 transition-opacity duration-500 ${
                            imgIndex === currentSlide ? 'opacity-100' : 'opacity-0'
                          }`}
                        >
                          <Image
                            src={src}
                            alt={`${itemText.title} ${imgIndex + 1}`}
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          />
                        </div>
                      ))}
                      {/* 导航按钮 */}
                      <button
                        onClick={() => setCurrentSlide((prev) => (prev - 1 + warehouseImages.length) % warehouseImages.length)}
                        className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-black/70 transition-all opacity-0 group-hover:opacity-100 z-10"
                        aria-label="Previous image"
                      >
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                      </button>
                      <button
                        onClick={() => setCurrentSlide((prev) => (prev + 1) % warehouseImages.length)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-black/70 transition-all opacity-0 group-hover:opacity-100 z-10"
                        aria-label="Next image"
                      >
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </button>
                      {/* 指示器 */}
                      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
                        {warehouseImages.map((_, imgIndex) => (
                          <button
                            key={imgIndex}
                            onClick={() => setCurrentSlide(imgIndex)}
                            className={`h-2 rounded-full transition-all ${
                              imgIndex === currentSlide
                                ? 'w-8 bg-white'
                                : 'w-2 bg-white/50 hover:bg-white/75'
                            }`}
                            aria-label={`Go to slide ${imgIndex + 1}`}
                          />
                        ))}
                      </div>
                    </>
                  ) : item.type === 'image' && item.src ? (
                    <Image
                      src={item.src}
                      alt={itemText.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  ) : item.type === 'video' && item.src ? (
                    <video
                      src={item.src}
                      className="absolute inset-0 w-full h-full object-cover"
                      autoPlay
                      loop
                      muted
                      playsInline
                      webkit-playsinline="true"
                      preload="auto"
                    >
                      <source src={item.src} type="video/mp4" />
                      您的浏览器不支持视频播放。
                    </video>
                  ) : null}
                  {/* 视频播放图标覆盖层 */}
                  {item.type === 'video' && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:scale-110 transition-transform opacity-0 group-hover:opacity-100">
                        <svg className="w-10 h-10 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                    </div>
                  )}
                  {/* 类型标签 */}
                  <div className="absolute top-4 right-4 px-3 py-1 bg-black/50 backdrop-blur-sm rounded-full text-white text-xs font-medium z-10">
                    {item.type === 'video' ? 'VIDEO' : item.type === 'carousel' ? 'GALLERY' : 'IMAGE'}
                  </div>
                  {/* 悬停时的遮罩层 */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300"></div>
                </div>
                {/* 文字说明区域 */}
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors">
                    {itemText.title}
                  </h3>
                  <p className="text-base text-gray-700 dark:text-gray-300 leading-relaxed flex-1">
                    {itemText.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

