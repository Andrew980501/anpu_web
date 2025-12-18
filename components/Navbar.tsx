// 导航栏组件 - 包含 Logo、导航链接和语言切换器
'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/contexts/LanguageContext';
import LanguageSwitcher from './LanguageSwitcher';

export default function Navbar() {
  const { t } = useLanguage();
  const pathname = usePathname();
  // 移动端菜单展开/收起状态
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  // 根据当前路径生成导航链接
  const getNavLink = (section: string) => {
    return pathname === '/law' ? `/#${section}` : `#${section}`;
  };

  return (
    // 固定导航栏 - 使用毛玻璃效果
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/20 dark:bg-gray-900/20 backdrop-blur-xl border-b border-white/20 dark:border-white/10 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo 区域 */}
          <div className="flex-shrink-0">
            <Link href="/" className="group relative">
              <Image
                src="/logo.png"
                alt={t.nav.companyName}
                width={120}
                height={40}
                className="h-8 sm:h-10 w-auto object-contain transition-all duration-300 ease-in-out group-hover:drop-shadow-[0_0_15px_rgba(239,68,68,0.6)] group-hover:brightness-110"
                priority
              />
              {/* 悬停时的光晕效果 */}
              <div className="absolute inset-0 bg-red-500/0 group-hover:bg-red-500/20 rounded-lg blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-in-out -z-10"></div>
            </Link>
          </div>

          {/* 桌面端导航菜单 */}
          <div className="hidden md:flex items-center space-x-2">
            {/* 导航链接 - 带悬停动画效果 */}
            <Link href={getNavLink('home')} className="relative px-4 py-2 text-white hover:text-red-300 dark:text-white dark:hover:text-red-300 transition-all rounded-lg hover:bg-white/10 dark:hover:bg-white/10 font-medium group backdrop-blur-sm">
              <span className="relative z-10">{t.nav.home}</span>
              {/* 悬停时的背景缩放动画 */}
              <span className="absolute inset-0 bg-red-500/10 rounded-lg scale-0 group-hover:scale-100 transition-transform origin-center"></span>
            </Link>
            <Link href={getNavLink('services')} className="relative px-4 py-2 text-white hover:text-red-300 dark:text-white dark:hover:text-red-300 transition-all rounded-lg hover:bg-white/10 dark:hover:bg-white/10 font-medium group backdrop-blur-sm">
              <span className="relative z-10">{t.nav.services}</span>
              <span className="absolute inset-0 bg-red-500/10 rounded-lg scale-0 group-hover:scale-100 transition-transform origin-center"></span>
            </Link>
            <Link href={getNavLink('about')} className="relative px-4 py-2 text-white hover:text-red-300 dark:text-white dark:hover:text-red-300 transition-all rounded-lg hover:bg-white/10 dark:hover:bg-white/10 font-medium group backdrop-blur-sm">
              <span className="relative z-10">{t.nav.about}</span>
              <span className="absolute inset-0 bg-red-500/10 rounded-lg scale-0 group-hover:scale-100 transition-transform origin-center"></span>
            </Link>
            <Link href={getNavLink('esg')} className="relative px-4 py-2 text-white hover:text-red-300 dark:text-white dark:hover:text-red-300 transition-all rounded-lg hover:bg-white/10 dark:hover:bg-white/10 font-medium group backdrop-blur-sm">
              <span className="relative z-10">{t.nav.esg}</span>
              <span className="absolute inset-0 bg-red-500/10 rounded-lg scale-0 group-hover:scale-100 transition-transform origin-center"></span>
            </Link>
            <Link href="/law" className="relative px-4 py-2 text-white hover:text-red-300 dark:text-white dark:hover:text-red-300 transition-all rounded-lg hover:bg-white/10 dark:hover:bg-white/10 font-medium group backdrop-blur-sm">
              <span className="relative z-10">{t.nav.law}</span>
              <span className="absolute inset-0 bg-red-500/10 rounded-lg scale-0 group-hover:scale-100 transition-transform origin-center"></span>
            </Link>
            <Link href={getNavLink('contact')} className="relative px-4 py-2 text-white hover:text-red-300 dark:text-white dark:hover:text-red-300 transition-all rounded-lg hover:bg-white/10 dark:hover:bg-white/10 font-medium group backdrop-blur-sm">
              <span className="relative z-10">{t.nav.contact}</span>
              <span className="absolute inset-0 bg-red-500/10 rounded-lg scale-0 group-hover:scale-100 transition-transform origin-center"></span>
            </Link>
            <div className="ml-4">
              <LanguageSwitcher />
            </div>
          </div>

          {/* 移动端菜单按钮 */}
          <div className="md:hidden flex items-center gap-4">
            <LanguageSwitcher />
            {/* 汉堡菜单按钮 - 点击切换菜单显示状态 */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white hover:text-red-300 dark:text-white dark:hover:text-red-300"
              aria-label="Toggle menu"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {/* 根据菜单状态显示不同的图标（X 或 三横线） */}
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* 移动端下拉菜单 */}
        {isMenuOpen && (
          <div className="md:hidden py-4 space-y-4">
            {/* 移动端导航链接 - 点击后关闭菜单 */}
            <Link
              href={getNavLink('home')}
              onClick={() => setIsMenuOpen(false)}
              className="block text-white hover:text-red-300 dark:text-white dark:hover:text-red-300 transition-colors"
            >
              {t.nav.home}
            </Link>
            <Link
              href={getNavLink('services')}
              onClick={() => setIsMenuOpen(false)}
              className="block text-white hover:text-red-300 dark:text-white dark:hover:text-red-300 transition-colors"
            >
              {t.nav.services}
            </Link>
            <Link
              href={getNavLink('about')}
              onClick={() => setIsMenuOpen(false)}
              className="block text-white hover:text-red-300 dark:text-white dark:hover:text-red-300 transition-colors"
            >
              {t.nav.about}
            </Link>
            <Link
              href={getNavLink('esg')}
              onClick={() => setIsMenuOpen(false)}
              className="block text-white hover:text-red-300 dark:text-white dark:hover:text-red-300 transition-colors"
            >
              {t.nav.esg}
            </Link>
            <Link
              href="/law"
              onClick={() => setIsMenuOpen(false)}
              className="block text-white hover:text-red-300 dark:text-white dark:hover:text-red-300 transition-colors"
            >
              {t.nav.law}
            </Link>
            <Link
              href={getNavLink('contact')}
              onClick={() => setIsMenuOpen(false)}
              className="block text-white hover:text-red-300 dark:text-white dark:hover:text-red-300 transition-colors"
            >
              {t.nav.contact}
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}

