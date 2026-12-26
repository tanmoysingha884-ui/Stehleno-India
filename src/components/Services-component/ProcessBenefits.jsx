/**
 * Component: ProcessBenefits — animated implementation-flow timeline.
 * Styling is Tailwind utilities (there is no Services.css).
 * GSAP markers kept: timeline-line, timeline-step, timeline-dot,
 * process-timeline, intro-section-header.
 */
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const steps = [
  { title: 'Vision & Strategy', num: '01', desc: 'Detailed conceptualization based on initial client requirements and site analysis.' },
  { title: 'Structural Design', num: '02', desc: 'Developing 3D models and structural blueprints using the latest engineering software.' },
  { title: 'Precision Execution', num: '03', desc: 'On-site construction with rigorous quality control and technical supervision.' },
  { title: 'Handoff & Delivery', num: '04', desc: 'Comprehensive final inspection to ensure the vision is fully realized.' },
  { title: 'Client Satisfaction', num: '05', desc: 'Ensuring long-term value through post-delivery support and relationship building.' },
];

const ProcessBenefits = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.timeline-line', {
        scaleY: 0, transformOrigin: 'top', duration: 2, ease: 'none',
        scrollTrigger: { trigger: '.process-timeline', start: 'top 80%', end: 'bottom 20%', scrub: true },
      });

      gsap.utils.toArray('.timeline-step').forEach((step, i) => {
        gsap.from(step, {
          x: i % 2 === 0 ? 50 : -50, opacity: 0, duration: 1, ease: 'power3.out',
          scrollTrigger: { trigger: step, start: 'top 85%', toggleActions: 'play none none reverse' },
        });
        gsap.from(step.querySelector('.timeline-dot'), {
          scale: 0, duration: 0.5, ease: 'back.out(1.7)',
          scrollTrigger: { trigger: step, start: 'top 85%' },
        });
      });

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

  return (
    <section ref={sectionRef} data-nav-theme="light" className="bg-white py-[150px] text-[#1a1a1a] max-md:px-5 max-md:py-16">
      <div className="intro-section-header mx-auto mb-[90px] grid w-full justify-center justify-items-center max-md:mb-10">
        <span className="block font-logo text-[clamp(2.5rem,6vw,4.5rem)] font-bold leading-none tracking-[-0.02em] text-[#1a1a1a]">Implementation Flow</span>
        <h2 className="-ml-[3px] font-logo text-[clamp(2.5rem,6vw,4.5rem)] font-bold leading-none tracking-[-0.02em] text-[#1a1a1a]">A Legacy In Every Layer.</h2>
      </div>

      <div className="process-timeline relative mx-auto mt-20 flex max-w-[1200px] flex-col max-lg:mt-0 max-lg:grid max-lg:grid-cols-2 max-lg:gap-x-5 max-lg:gap-y-10 max-lg:px-[5%] max-md:flex max-md:flex-col max-md:gap-10 max-md:px-0">
        <div className="timeline-line absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-black/10 max-lg:hidden" />
        {steps.map((step, i) => {
          const isLeft = i % 2 === 0;
          return (
            <div
              key={step.num}
              className={`timeline-step relative w-1/2 px-[60px] py-10 max-lg:flex max-lg:w-full max-lg:flex-col max-lg:p-0 max-md:text-left ${
                isLeft ? 'self-start text-right' : 'self-end text-left'
              }`}
            >
              <div
                className={`timeline-dot absolute top-[50px] z-10 h-3 w-3 rounded-full bg-[#1a1a1a] max-lg:hidden ${
                  isLeft ? 'right-[-6px]' : 'left-[-6px]'
                }`}
              />
              <div className="rounded bg-[#0c0c0c] p-10 text-white max-lg:h-full max-lg:grow max-lg:p-[35px_25px] max-md:p-[25px]">
                <span className="mb-[15px] block text-[0.8rem] tracking-[0.3em] text-white">PHASE {step.num}</span>
                <h3 className="mb-5 text-[2.2rem] text-white max-md:text-[1.3rem]">{step.title}</h3>
                <p className="text-[1.05rem] text-white/70 max-md:text-[0.85rem]">{step.desc}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default ProcessBenefits;
