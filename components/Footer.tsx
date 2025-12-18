// 页脚组件 - 展示公司信息、快速链接和联系方式
'use client';

import { useLanguage } from '@/contexts/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  return (
    // 页脚 - 深色渐变背景
    <footer className="bg-gradient-to-b from-gray-900 via-gray-950 to-black text-gray-300 py-16 border-t border-gray-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 主要内容网格布局 */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 sm:gap-12 mb-12">
          {/* 公司信息区域 - 占据2列 */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl sm:text-3xl font-bold text-red-500 dark:text-red-400 mb-4 sm:mb-6">
              {t.footer.companyName}
            </h3>
            <p className="text-gray-200 dark:text-gray-200 mb-6 text-base sm:text-lg leading-relaxed max-w-md">
              {t.footer.description}
            </p>
          </div>
          
          {/* 快速链接区域 */}
          <div>
            <h4 className="text-white font-semibold mb-4">{t.footer.quickLinks}</h4>
            <ul className="space-y-3">
              {/* 导航链接 - 悬停时变色并向右移动 */}
              <li>
                <a href="#home" className="hover:text-red-400 transition-colors inline-block hover:translate-x-1 transform duration-200">
                  {t.nav.home}
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-red-400 transition-colors inline-block hover:translate-x-1 transform duration-200">
                  {t.nav.services}
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-red-400 transition-colors inline-block hover:translate-x-1 transform duration-200">
                  {t.nav.about}
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-red-400 transition-colors inline-block hover:translate-x-1 transform duration-200">
                  {t.nav.contact}
                </a>
              </li>
            </ul>
          </div>

          {/* 联系方式区域 */}
          <div>
            <h4 className="text-white font-semibold mb-4">{t.footer.contact}</h4>
            <ul className="space-y-2 text-gray-200 dark:text-gray-200 text-sm sm:text-base">
              {/* 地址信息 */}
              <li className="break-words">{t.footer.address}: {t.footer.addressValue}</li>
              {/* 电话信息 */}
              <li>{t.footer.phone}: {t.footer.phoneValue}</li>
              {/* 邮箱信息 */}
              <li className="break-words">{t.footer.email}: {t.footer.emailValue}</li>
            </ul>
          </div>
        </div>

        {/* 版权信息区域 */}
        <div className="border-t border-gray-800 pt-8 text-center text-gray-300 dark:text-gray-300">
          <p>&copy; {new Date().getFullYear()} {t.footer.companyName}. {t.footer.copyright}.</p>
        </div>
      </div>
    </footer>
  );
}

