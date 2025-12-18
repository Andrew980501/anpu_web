// 滚动动画 Hook - 使用 IntersectionObserver 检测元素是否进入视口
'use client';

import { useEffect, useRef, useState } from 'react';

export function useScrollAnimation(options: {
  threshold?: number;
  rootMargin?: string;
  triggerOnce?: boolean;
  initialVisible?: boolean; // 新增：首屏内容可以设为 true
} = {}) {
  const { 
    threshold = 0.1, 
    rootMargin = '0px', 
    triggerOnce = true,
    initialVisible = false 
  } = options;
  
  const [isVisible, setIsVisible] = useState(initialVisible);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // 检查 IntersectionObserver 是否支持
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      // 如果不支持，直接显示内容（降级处理）
      setIsVisible(true);
      return;
    }

    // 关键修复：立即检查元素是否已经在视口中
    let shouldObserve = true;
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect();
      const windowHeight = window.innerHeight || document.documentElement.clientHeight;
      const windowWidth = window.innerWidth || document.documentElement.clientWidth;
      
      // 如果元素已经在视口中（或部分可见），立即显示
      const isAlreadyVisible = (
        rect.top < windowHeight && 
        rect.bottom > 0 &&
        rect.left < windowWidth &&
        rect.right > 0
      );

      if (isAlreadyVisible) {
        setIsVisible(true);
        // 如果只触发一次且已经可见，就不需要观察了
        if (triggerOnce) {
          shouldObserve = false;
        }
      }
    }

    // 如果元素已经在视口中且只触发一次，就不需要创建 Observer
    if (!shouldObserve) {
      return;
    }

    // 创建 IntersectionObserver 实例
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (triggerOnce && ref.current) {
            observer.unobserve(ref.current);
          }
        } else if (!triggerOnce) {
          setIsVisible(false);
        }
      },
      { threshold, rootMargin }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [threshold, rootMargin, triggerOnce]);

  return { ref, isVisible };
}

