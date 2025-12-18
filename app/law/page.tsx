// 法律合规页面
'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useLanguage } from '@/contexts/LanguageContext';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

export default function LawPage() {
  const { t } = useLanguage();
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1, initialVisible: true });

  return (
    <main className="min-h-screen bg-white dark:bg-gray-900">
      <Navbar />
      
      {/* 页面标题区域 */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 dark:text-white mb-6">
              <span className="bg-gradient-to-r from-red-500 to-red-600 bg-clip-text text-transparent">
                {t.law.title}
              </span>
            </h1>
            <div className="w-24 h-1 bg-gradient-to-r from-red-500 to-red-600 mx-auto mb-8"></div>
          </div>
        </div>
      </section>

      {/* 主要内容区域 */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div ref={ref} className={`max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          {/* 介绍段落 */}
          <div className="mb-12 prose prose-lg dark:prose-invert max-w-none">
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              {t.law.intro}
            </p>
          </div>

          {/* A. 竞争法 */}
          <div className="mb-12 p-8 rounded-2xl bg-gradient-to-br from-red-50 to-red-100/50 dark:from-red-900/20 dark:to-red-800/10 border border-red-200/50 dark:border-red-800/30">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4">
              {t.law.competition.title}
            </h2>
            <p className="text-base text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
              {t.law.competition.description}
            </p>
            <ul className="space-y-3 mb-6">
              {t.law.competition.items.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-red-500 text-white flex items-center justify-center text-sm font-bold mt-0.5">
                    {index + 1}
                  </span>
                  <span className="text-base text-gray-700 dark:text-gray-300">{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 p-4 bg-white/50 dark:bg-gray-800/50 rounded-lg border border-red-200/50 dark:border-red-800/30">
              <p className="text-sm text-gray-600 dark:text-gray-400 italic">
                {t.law.competition.note}
              </p>
            </div>
          </div>

          {/* B. 经济制裁 */}
          <div className="mb-12 p-8 rounded-2xl bg-gradient-to-br from-orange-50 to-orange-100/50 dark:from-orange-900/20 dark:to-orange-800/10 border border-orange-200/50 dark:border-orange-800/30">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4">
              {t.law.sanctions.title}
            </h2>
            <p className="text-base text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
              {t.law.sanctions.description}
            </p>
            <div className="mb-6 p-4 bg-red-100/50 dark:bg-red-900/30 rounded-lg border-l-4 border-red-500">
              <p className="text-sm font-semibold text-red-800 dark:text-red-300 mb-2">
                 {t.law.sanctions.warningLabel}
              </p>
              <p className="text-sm text-gray-700 dark:text-gray-300">
                {t.law.sanctions.warning}
              </p>
            </div>
            <div className="p-4 bg-white/50 dark:bg-gray-800/50 rounded-lg border border-orange-200/50 dark:border-orange-800/30">
              <p className="text-base text-gray-700 dark:text-gray-300 font-medium">
                {t.law.sanctions.commitment}
              </p>
            </div>
          </div>

          {/* C. 反贪腐/反贿络 */}
          <div className="mb-12 p-8 rounded-2xl bg-gradient-to-br from-blue-50 to-blue-100/50 dark:from-blue-900/20 dark:to-blue-800/10 border border-blue-200/50 dark:border-blue-800/30">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4">
              {t.law.antiCorruption.title}
            </h2>
            <p className="text-base text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
              {t.law.antiCorruption.description}
            </p>
            <div className="p-4 bg-white/50 dark:bg-gray-800/50 rounded-lg border border-blue-200/50 dark:border-blue-800/30">
              <p className="text-base text-gray-700 dark:text-gray-300">
                {t.law.antiCorruption.prohibition}
              </p>
            </div>
          </div>

          {/* D. 个人资料保护 */}
          <div className="mb-12 p-8 rounded-2xl bg-gradient-to-br from-green-50 to-green-100/50 dark:from-green-900/20 dark:to-green-800/10 border border-green-200/50 dark:border-green-800/30">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4">
              {t.law.dataProtection.title}
            </h2>
            <p className="text-base text-gray-700 dark:text-gray-300 leading-relaxed">
              {t.law.dataProtection.description}
            </p>
          </div>

          {/* 联系信息 */}
          <div className="p-8 rounded-2xl bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 border border-gray-200 dark:border-gray-700">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4">
              {t.law.contact.title}
            </h2>
            <p className="text-base text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
              {t.law.contact.description}
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                  <svg className="w-5 h-5 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{t.law.contact.position}</p>
                  <p className="text-base text-gray-900 dark:text-white">{t.law.contact.name}</p>
                </div>
              </div>
              {/* <div className="flex items-center gap-3">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                  <svg className="w-5 h-5 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400">电话</p>
                  <a 
                    href={`tel:${t.law.contact.phone.replace(/\s/g, '')}`}
                    className="text-base text-red-600 dark:text-red-400 hover:underline"
                  >
                    {t.law.contact.phone}
                  </a>
                </div>
              </div> */}
              <div className="flex items-center gap-3">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                  <svg className="w-5 h-5 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{t.law.contact.emailLabel}</p>
                  <a 
                    href={`mailto:${t.law.contact.email}`}
                    className="text-base text-red-600 dark:text-red-400 hover:underline"
                  >
                    {t.law.contact.email}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

