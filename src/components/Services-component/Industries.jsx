/**
 * Component: Industries — auto-rotating sector tabs.
 * Styling is Tailwind utilities (there is no Services.css).
 * GSAP markers kept: intro-section-header, industry-content.
 */
import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import healthcareImg from '../../assets/images/hero-new.png';
import retailImg from '../../assets/images/project-1.png';
import industrialImg from '../../assets/images/project-2.png';
import residentialImg from '../../assets/images/project-3.png';

const industries = [
  { id: 'hc', title: 'Healthcare', img: healthcareImg, desc: 'Advanced sterile environments and medical layouts designed for patient well-being.' },
  { id: 'ret', title: 'Retail & Hospitality', img: retailImg, desc: 'Curating luxury brand experiences through immersive architectural storytelling.' },
  { id: 'ind', title: 'Industrial', img: industrialImg, desc: 'Maximum efficiency and structural longevity for modern warehouses and factories.' },
  { id: 'res', title: 'Residential', img: residentialImg, desc: 'Exquisite living spaces defined by bespoke design and refined architectural finishes.' },
];

const Industries = () => {
  const [activeTab, setActiveTab] = useState(industries[0]);
  const sectionRef = useRef(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTab((prev) => {
        const nextIndex = (industries.findIndex((ind) => ind.id === prev.id) + 1) % industries.length;
        return industries[nextIndex];
      });
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const header = sectionRef.current.querySelector('.intro-section-header');
      if (header) {
        gsap.fromTo(header,
          {
            x: () => {
              if (!header || !sectionRef.current) return 0;
              const leftPadding = sectionRef.current.offsetWidth * 0.05;
              const currentCenterOffset = (sectionRef.current.offsetWidth - header.offsetWidth) / 2;
              return -(currentCenterOffset - leftPadding);
            },
          },
          {
            x: 0, ease: 'none',
            scrollTrigger: { trigger: sectionRef.current, start: 'top 95%', end: 'top 30%', scrub: 1, invalidateOnRefresh: true },
          },
        );
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    gsap.fromTo('.industry-content', { opacity: 0, scale: 0.98 }, { opacity: 1, scale: 1, duration: 0.8, ease: 'power2.out' });
  }, [activeTab]);

  return (
    <section ref={sectionRef} data-nav-theme="dark" className="bg-[#0c0c0c] px-5 py-[150px] text-white max-md:py-16">
      <div className="intro-section-header -mt-[60px] mx-auto mb-[90px] grid w-full justify-center justify-items-start max-md:mt-0 max-md:mb-10">
        <span className="block font-logo text-[clamp(2.5rem,6vw,4.5rem)] font-bold leading-none tracking-[-0.02em] text-white">Sector Expertise</span>
        <h2 className="-ml-[3px] font-logo text-[clamp(2.5rem,6vw,4.5rem)] font-bold leading-none tracking-[-0.02em] text-white">Industries We Serve.</h2>
      </div>

      <div className="mb-20 flex justify-center gap-10 border-b border-white/10 max-md:mb-10 max-md:grid max-md:grid-cols-2 max-md:gap-2.5">
        {industries.map((ind) => (
          <button
            key={ind.id}
            onClick={() => setActiveTab(ind)}
            className={`cursor-pointer border-0 bg-transparent py-2.5 text-[1.1rem] max-md:p-3 max-md:text-[0.85rem] ${
              activeTab.id === ind.id ? 'border-b-2 border-white text-white' : 'text-[#666]'
            }`}
          >
            {ind.title}
          </button>
        ))}
      </div>

      <div className="industry-content mx-auto grid max-w-[1400px] grid-cols-[1.1fr_1.2fr] items-center gap-[100px] max-lg:grid-cols-1 max-lg:gap-10 max-md:gap-[30px]">
        <div className="max-w-[600px]">
          <h3 className="mb-[25px] font-logo text-[clamp(2rem,4vw,3.5rem)] leading-[1.1] text-white">Making an impact in {activeTab.title}</h3>
          <p className="text-[1.1rem] leading-[1.6] text-white/70">
            {activeTab.desc} We understand the unique demands of this sector and provide tailored solutions that ensure both functionality and aesthetic brilliance.
          </p>
        </div>
        <div className="h-[clamp(400px,40vw,650px)] overflow-hidden rounded">
          <img src={activeTab.img} alt={activeTab.title} className="h-full w-full object-cover" />
        </div>
      </div>
    </section>
  );
};

export default Industries;
