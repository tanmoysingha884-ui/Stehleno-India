/**
 * Component: WhyChooseUs (Services) — advantage cards with parallax backgrounds.
 * Styling is Tailwind utilities (there is no Services.css).
 * GSAP markers kept: advantage-title-group, advantage-section,
 * advantage-feature-card, card-parallax-bg, card-inner-content.
 */
import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

import bg1 from '../../assets/images/project-1.png';
import bg2 from '../../assets/images/project-2.png';
import bg3 from '../../assets/images/project-1.png';
import bg4 from '../../assets/images/card-3.png';
import bg5 from '../../assets/images/hero-4k.png';
import bg6 from '../../assets/images/hero-8k.png';

const reasons = [
  { title: 'Global Standards', desc: 'Implementing international engineering practices and safety protocols.', bg: bg1 },
  { title: 'Timely Delivery', desc: 'Precision-based project management ensuring every development meets deadlines.', bg: bg2 },
  { title: 'Eco-Forward', desc: 'Architecting for the future with energy-efficient designs and sustainable procurement.', bg: bg3 },
  { title: 'Bespoke Design', desc: 'Creative architectural solutions specifically crafted for each project’s unique vision.', bg: bg4 },
  { title: 'Structural Integrity', desc: 'Using high-grade steel and advanced fabrication techniques for enduring industrial strength.', bg: bg5 },
  { title: 'Client First', desc: 'A transparent, collaborative process focusing on value creation and long-term trust.', bg: bg6 },
];

const FeatureCard = ({ reason, index, active, onToggle }) => (
  <div
    onClick={onToggle}
    className={`advantage-feature-card group relative flex h-[400px] flex-col justify-end overflow-hidden rounded bg-black px-[30px] py-10 [transform:translateZ(0)] max-md:aspect-square max-md:h-auto max-md:items-center max-md:justify-center max-md:p-[1.25rem_0.75rem] max-md:text-center ${active ? 'active' : ''}`}
  >
    <div
      className="card-parallax-bg absolute left-0 top-[-20%] z-[1] h-[140%] w-full bg-cover bg-center [filter:brightness(0.4)_grayscale(0.5)] transition-[filter] duration-[400ms] group-hover:[filter:brightness(0.5)_grayscale(0)]"
      style={{ backgroundImage: `url(${reason.bg})` }}
    />
    <div className="absolute inset-0 z-[2] bg-[linear-gradient(to_top,rgba(0,0,0,0.9)_0%,rgba(0,0,0,0.4)_100%)]" />
    <div className="card-inner-content relative z-[3]">
      <span className="mb-2.5 block text-[4rem] font-extrabold !text-white transition-transform duration-[400ms] ease-expo group-hover:-translate-y-1 max-md:mb-0.5 max-md:text-[1.8rem] max-md:leading-none max-[480px]:text-[2rem]">0{index + 1}</span>
      <h3 className="mb-5 text-[2rem] !text-white transition-transform duration-[400ms] ease-expo group-hover:-translate-y-1 max-md:mb-0 max-md:text-[1.1rem] max-md:font-bold max-md:leading-[1.1] max-[480px]:text-[1.2rem]">{reason.title}</h3>
      <p
        className={`translate-y-[15px] text-base !text-white/80 opacity-0 transition-all duration-[400ms] ease-expo group-hover:translate-y-0 group-hover:opacity-100 max-md:text-[0.72rem] max-md:leading-[1.25] max-md:[-webkit-box-orient:vertical] max-md:[-webkit-line-clamp:4] max-md:[display:-webkit-box] max-md:overflow-hidden ${
          active ? 'max-md:translate-y-0 max-md:opacity-100' : ''
        }`}
      >
        {reason.desc}
      </p>
    </div>
  </div>
);

const WhyChooseUs = () => {
  const sectionRef = useRef(null);
  const [activeCard, setActiveCard] = useState(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.advantage-title-group > *',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, stagger: 0.15, ease: 'power3.out', scrollTrigger: { trigger: '.advantage-section', start: 'top 75%', once: true } },
      );

      gsap.utils.toArray('.advantage-feature-card').forEach((card) => {
        gsap.to(card.querySelector('.card-parallax-bg'), {
          yPercent: 20, ease: 'none',
          scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: true, invalidateOnRefresh: true },
        });
        gsap.fromTo(card.querySelectorAll('.card-inner-content > *'),
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 1, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: card, start: 'top 85%', once: true } },
        );
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const toggleCard = (index) => {
    if (window.innerWidth < 768) setActiveCard(activeCard === index ? null : index);
  };

  return (
    <section ref={sectionRef} data-nav-theme="light" className="advantage-section bg-white py-[150px] text-[#1a1a1a] max-md:py-16 max-md:px-3">
      <div className="mx-auto max-w-[1400px] px-[5%] max-md:max-w-[100vw] max-md:px-3">
        <div className="relative left-1/2 mb-5 grid w-[96vw] -translate-x-1/2 grid-cols-[1fr_2.5fr] gap-[60px] max-lg:left-0 max-lg:w-full max-lg:translate-x-0 max-lg:grid-cols-1 max-lg:px-[5%]">
          <div className="advantage-title-group">
            <span className="mb-5 block text-sm font-medium uppercase tracking-[0.2em] text-[#666]">The Advantage</span>
            <h2 className="mt-[7vh] font-logo text-[clamp(3rem,6vw,5rem)] leading-[1.1] text-[#1a1a1a]">A Legacy Of Trust.</h2>
          </div>

          <div className="grid grid-cols-2 gap-[15px] max-lg:gap-3">
            {reasons.slice(0, 2).map((reason, i) => (
              <FeatureCard key={i} reason={reason} index={i} active={activeCard === i} onToggle={() => toggleCard(i)} />
            ))}
          </div>
        </div>

        <div className="relative left-1/2 mt-5 grid w-[96vw] -translate-x-1/2 grid-cols-4 gap-[15px] max-lg:left-0 max-lg:w-full max-lg:translate-x-0 max-lg:grid-cols-2 max-lg:gap-3 max-md:grid-cols-2 max-md:gap-3">
          {reasons.slice(2).map((reason, i) => (
            <FeatureCard key={i + 2} reason={reason} index={i + 2} active={activeCard === i + 2} onToggle={() => toggleCard(i + 2)} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
