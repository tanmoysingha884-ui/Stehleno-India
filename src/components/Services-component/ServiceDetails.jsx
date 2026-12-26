/**
 * Component: ServiceDetails — deep-dive panel for a selected service.
 * Styling is Tailwind utilities (there is no Services.css).
 */
import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';

const FEATURES = [
  { h: 'Innovative Engineering', body: 'Utilizing state-of-the-art structural standards to ensure durability across all' },
  { h: 'Cost-Effective Solutions', body: 'Optimizing materials and construction speed to deliver high-value results within budget.' },
  { h: 'Safety & Standards', body: 'Every structure meets or exceeds modern safety protocols and building codes.' },
  { h: 'Tailored Planning', body: 'Individualized design approach to meet the specific requirements of our clients and their industries.' },
];

const ServiceDetails = ({ activeService }) => {
  const detailsRef = useRef(null);

  useEffect(() => {
    if (activeService) {
      gsap.fromTo(detailsRef.current, { opacity: 0, x: 50 }, { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out' });
    }
  }, [activeService]);

  if (!activeService) return null;

  return (
    <section
      ref={detailsRef}
      id="service-details"
      data-nav-theme="light"
      className="bg-white py-[120px] text-[#1a1a1a]"
    >
      <div className="mx-auto grid max-w-[1200px] grid-cols-2 items-center gap-20 px-10 max-lg:grid-cols-1 max-lg:gap-10 max-lg:px-5">
        <div>
          <span className="section-eyebrow block text-sm font-medium uppercase tracking-[0.2em] opacity-60">Service Deep-Dive</span>
          <h2 className="mb-[30px] mt-3 text-[3rem] font-semibold max-md:text-[2rem]">{activeService.title}</h2>
          <p className="mb-8 text-[1.1rem] leading-[1.6] opacity-80">{activeService.description}</p>
          <div className="grid grid-cols-2 gap-10 max-md:grid-cols-1 max-md:gap-6">
            {FEATURES.map((f) => (
              <div key={f.h}>
                <h4 className="mb-2 font-logo text-[1.15rem] font-semibold">{f.h}</h4>
                <p className="text-[0.95rem] leading-[1.6] opacity-70">
                  {f.h === 'Innovative Engineering' ? `${f.body} ${activeService.title} projects.` : f.body}
                </p>
              </div>
            ))}
          </div>
        </div>
        <div className="overflow-hidden rounded max-lg:order-first">
          <img src={activeService.img} alt={activeService.title} className="h-full w-full object-cover" />
        </div>
      </div>
    </section>
  );
};

export default ServiceDetails;
