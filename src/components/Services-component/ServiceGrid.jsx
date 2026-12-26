/**
 * Component: ServiceGrid — interactive grid of all services.
 * Styling is Tailwind utilities (there is no Services.css).
 * GSAP selectors kept as bare markers: service-card, intro-section-header.
 */
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import {
  InteriorIcon, VillaIcon, PEBIcon, MSIcon, MultiStoriedIcon,
  FactoryIcon, LGSFIcon, WarehouseIcon, GlobalIcon,
} from './Icons';

import interiorImg from '../../assets/images/project-4.png';
import villaImg from '../../assets/images/project-5.png';
import pebImg from '../../assets/images/stehleno-bg.png';
import msImg from '../../assets/images/stehleno-logo.png';
import multiImg from '../../assets/images/about-main.png';
import factoryImg from '../../assets/images/about-small.png';
import lgsfImg from '../../assets/images/card-1.png';
import warehouseImg from '../../assets/images/card-2-new.png';
import commercialImg from '../../assets/images/card-2.png';

const services = [
  { id: 'interior', title: 'Interior Design', img: interiorImg, icon: <InteriorIcon />, description: 'We perfect every detail — space, materials, lighting, décor — for interiors both stunning and practical.' },
  { id: 'villa', title: 'House & Villa', img: villaImg, icon: <VillaIcon />, description: 'Our architects and engineers deliver innovative, detailed, and structurally excellent projects with comfort.' },
  { id: 'peb', title: 'Pre-Engineering Building', img: pebImg, icon: <PEBIcon />, description: 'Stehleno India Pvt. Ltd. delivers innovative, durable, cost-effective PEB solutions for industries.' },
  { id: 'ms', title: 'MS Structure', img: msImg, icon: <MSIcon />, description: 'Our MS structures provide strength, flexibility, and durability for optimal performance and value.' },
  { id: 'multi', title: 'Multi-Storied', img: multiImg, icon: <MultiStoriedIcon />, description: 'Our skilled engineers and architects ensure precise planning, superior design, and quality execution.' },
  { id: 'factory', title: 'Factory Building', img: factoryImg, icon: <FactoryIcon />, description: 'Our engineering ensures factory structures are precise, durable, and meet modern safety standards.' },
  { id: 'lgsf', title: 'LGSF Building', img: lgsfImg, icon: <LGSFIcon />, description: 'LGSF technology ensures faster construction, superior strength, and flexible designs for all projects.' },
  { id: 'warehouse', title: 'Warehouse', img: warehouseImg, icon: <WarehouseIcon />, description: 'Our expert team provides tailored warehouse solutions for optimal efficiency, durability, and space.' },
  { id: 'commercial', title: 'Commercial Complexes', img: commercialImg, icon: <GlobalIcon />, description: 'State-of-the-art office and retail spaces designed for productivity, safety, and modern aesthetics.' },
];

const ServiceGrid = ({ onServiceClick }) => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.service-card', {
        y: 60, scale: 0.96, opacity: 0, duration: 0.8, stagger: 0.08, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', toggleActions: 'play none none reverse', once: true },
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
            scrollTrigger: { trigger: sectionRef.current, start: 'top 90%', end: 'top 40%', scrub: 0.5, invalidateOnRefresh: true, once: true },
          },
        );
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} data-nav-theme="dark" className="bg-[#0c0c0c] pb-[150px] pt-[100px] max-md:px-5 max-md:py-16">
      <div className="intro-section-header mx-auto mb-[90px] grid w-full justify-center justify-items-start max-md:mb-10">
        <span className="block font-logo text-[clamp(2.5rem,6vw,4.5rem)] font-bold leading-none tracking-[-0.02em] text-white">Our Solutions.</span>
        <h2 className="-ml-[3px] font-logo text-[clamp(2.5rem,6vw,4.5rem)] font-bold leading-none tracking-[-0.02em] text-white">Your Vision Realized.</h2>
      </div>

      <div className="mx-auto grid max-w-[1600px] grid-cols-3 gap-[15px] px-[3%] max-md:grid-cols-2 max-md:gap-2.5 max-md:px-2.5 max-[480px]:gap-2">
        {services.map((service) => (
          <div
            key={service.id}
            onClick={() => onServiceClick(service)}
            className="group relative aspect-[1/1.4] cursor-pointer overflow-hidden bg-[#0c0c0c] [transform:translateZ(0)] max-md:aspect-[1/1.25]"
          >
            <div className="relative h-full w-full">
              <img src={service.img} alt={service.title} className="h-full w-full object-cover [filter:brightness(0.8)_contrast(1.1)] transition-transform duration-1000 ease-expo group-hover:scale-[1.06]" />
              <div className="absolute inset-0 z-[1] bg-[linear-gradient(to_top,rgba(0,0,0,0.85)_0%,rgba(0,0,0,0.2)_60%,transparent_100%)]" />
              <div className="absolute bottom-0 left-0 z-[2] w-full p-10 text-white max-md:p-6">
                <span className="mb-[30px] block h-8 w-8 text-white max-md:mb-3 max-md:h-6 max-md:w-6">{service.icon}</span>
                <h3 className="mb-[15px] font-logo text-[2rem] font-semibold max-md:text-[1.25rem] max-md:leading-[1.1] max-[480px]:text-[1.1rem]">{service.title}</h3>
                <p className="mb-[25px] translate-y-[15px] text-[0.95rem] leading-[1.5] text-white/70 opacity-0 transition-all duration-[400ms] ease-expo group-hover:translate-y-0 group-hover:opacity-100 max-md:hidden">
                  {service.description}
                </p>
                <div className="flex translate-y-2 items-center gap-2.5 text-[0.8rem] font-bold uppercase tracking-[2px] text-white opacity-0 transition-all delay-[50ms] duration-[400ms] ease-expo group-hover:translate-y-0 group-hover:opacity-100 max-md:hidden">
                  View Detail <span>→</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ServiceGrid;
