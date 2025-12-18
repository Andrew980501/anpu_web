// 主页面组件 - 整合所有页面区块
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Advantages from "@/components/Advantages";
import Stats from "@/components/Stats";
import Gallery from "@/components/Gallery";
import ESG from "@/components/ESG";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* 导航栏 */}
      <Navbar />
      {/* 首屏英雄区块 */}
      <Hero />
      {/* 核心服务展示 */}
      <Services />
      {/* 公司优势介绍 */}
      <Advantages />
      {/* 数据统计展示 */}
      <Stats />
      {/* 图片/视频展示 */}
      <Gallery />
      {/* ESG可持续发展内容 */}
      <ESG />
      {/* 行动号召区块 */}
      <CTA />
      {/* 页脚信息 */}
      <Footer />
      </main>
  );
}
