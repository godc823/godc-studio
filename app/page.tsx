'use client';

import { useEffect, useState } from 'react';

export default function Home() {
  const [scrollY, setScrollY] = useState(0);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    
    // 自动轮播
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % 3);
    }, 5000);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(interval);
    };
  }, []);

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (y - centerY) / 30;
    const rotateY = (centerX - x) / 30;
    
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  };

  const handleCardMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
  };

  return (
    <div className="min-h-screen bg-[#fafafa] text-black">
      {/* Header - 极简固定导航 */}
      <header className="fixed top-0 left-0 right-0 z-50 mix-blend-difference">
        <nav className="max-w-[95%] mx-auto px-8 py-8">
          <div className="text-sm font-bold tracking-wide text-white">
            GODC STUDIO
          </div>
        </nav>
      </header>

      {/* Hero - 全屏轮播 */}
      <section className="h-screen relative overflow-hidden">
        <div className="absolute inset-0">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="absolute inset-0 transition-opacity duration-1000"
              style={{
                opacity: currentSlide === i ? 1 : 0,
                background: `linear-gradient(135deg, 
                  ${i === 0 ? '#f8f8f8 0%, #ececec 100%' : ''}
                  ${i === 1 ? '#f0f0f0 0%, #e0e0e0 100%' : ''}
                  ${i === 2 ? '#f5f5f5 0%, #e8e8e8 100%' : ''}
                )`
              }}
            >
              {/* 作品占位 */}
              <div className="absolute inset-0 flex items-center justify-center p-20">
                <div className="w-full h-full bg-white/50 backdrop-blur-sm flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-[15rem] font-bold text-black/5 mb-4">
                      {i + 1}
                    </div>
                    <p className="text-sm text-black/30 tracking-widest">CASE STUDY</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 轮播指示器 */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10 flex gap-2">
          {[0, 1, 2].map((i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={`h-[1px] transition-all duration-500 ${
                currentSlide === i ? 'bg-black/60 w-12' : 'bg-black/20 w-6'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-40 px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-[4rem] md:text-[6rem] font-bold tracking-tighter leading-none mb-8">
            精准 · 高效 · 可靠
          </h1>
          <p className="text-lg text-black/60 leading-relaxed">
            AI 驱动的商业视觉解决方案。专注电商图像设计，从抠图到场景合成，让每个需求都得到完美满足。
          </p>
        </div>
      </section>

      {/* Selected Works - 大图展示 */}
      <section id="portfolio" className="py-20 px-8">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs tracking-widest text-black/40 mb-16">SELECTED WORKS</p>
          
          <div className="space-y-32">
            {[1, 2, 3].map((i) => (
              <div 
                key={i}
                className="group cursor-pointer"
                style={{ transformStyle: 'preserve-3d' }}
                onMouseMove={handleCardMouseMove}
                onMouseLeave={handleCardMouseLeave}
              >
                <div className="aspect-[16/10] bg-gradient-to-br from-gray-100 to-gray-200 mb-6 overflow-hidden transition-all duration-700">
                  <div className="w-full h-full flex items-center justify-center group-hover:scale-105 transition-transform duration-700">
                    <div className="text-9xl font-bold text-black/5">
                      {i}
                    </div>
                  </div>
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-2xl font-semibold mb-2">项目案例 {i}</h3>
                    <p className="text-black/50">商品抠图 + 场景合成</p>
                  </div>
                  <p className="text-sm text-black/40">2026</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services - 极简列表 */}
      <section id="services" className="py-40 px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs tracking-widest text-black/40 mb-16">SERVICES</p>
          
          <div className="space-y-8">
            {[
              { num: '01', title: '商品抠图', desc: '精准抠图，完美换背景', link: '/services/product-cutout' },
              { num: '02', title: '场景合成', desc: '高级场景渲染，提升质感', link: '/services/scene-composition' },
              { num: '03', title: '模特换装', desc: 'AI 模特生成，多样化展示', link: '/services/model-generation' },
              { num: '04', title: '批量处理', desc: '自动化流程，高效生产', link: '/services/batch-processing' },
              { num: '05', title: '如何收费', desc: '透明定价，按需选择', link: '/pricing' },
            ].map((service, i) => (
              <a
                key={i}
                href={service.link}
                className="group block py-8 border-b border-black/5 hover:border-black/20 transition-colors duration-300 cursor-pointer"
              >
                <div className="flex items-start gap-12">
                  <span className="text-sm text-black/30 font-mono">{service.num}</span>
                  <div className="flex-1">
                    <h3 className="text-3xl font-semibold mb-2 group-hover:translate-x-2 transition-transform duration-300">
                      {service.title}
                    </h3>
                    <p className="text-black/50">{service.desc}</p>
                  </div>
                  <svg className="w-6 h-6 text-black/20 group-hover:text-black/60 group-hover:translate-x-2 transition-all duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-40 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20">
            <h2 className="text-5xl font-bold">让我们开始合作</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-3xl">
            {[
              { label: 'WECHAT', value: 'godc' },
              { label: 'EMAIL', value: 'contact@godc.studio' },
            ].map((contact, i) => (
              <div key={i} className="group">
                <p className="text-xs text-black/40 mb-2">{contact.label}</p>
                <p className="text-2xl font-medium group-hover:translate-x-2 transition-transform duration-300">
                  {contact.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-8 border-t border-black/5">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-xs text-black/40">
          <p>© 2026 GODC STUDIO</p>
          <p>DESIGNED WITH PRECISION</p>
        </div>
      </footer>
    </div>
  );
}
