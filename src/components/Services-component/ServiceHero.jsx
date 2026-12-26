/**
 * Component: ServiceHero — cinematic intro for the Services page.
 * Styling is Tailwind utilities (there is no Services.css).
 */
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import heroBg from '../../assets/images/hero-bg.png';

const ServiceHero = () => {
  const titleRef = useRef(null);
  const descRef = useRef(null);
  const bgRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.fromTo(bgRef.current, { opacity: 0 }, { opacity: 1, duration: 1.5 })
      .fromTo(titleRef.current, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 1 }, '-=1')
      .fromTo(descRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 1 }, '-=0.7');
  }, []);

  return (
    <section data-nav-theme="dark" className="relative flex h-screen w-full items-center justify-center overflow-hidden bg-[#0a0a0a]">
      <img ref={bgRef} src={heroBg} alt="Stehleno Services" className="absolute left-0 top-0 h-full w-full object-cover" />
      <div className="relative z-[2] max-w-[900px] px-5 text-center">
        <h1 ref={titleRef} className="mb-[30px] text-[clamp(3rem,10vw,6rem)] font-normal leading-none text-white">
          Architecting <br /> The Future
        </h1>
        <p ref={descRef} className="mx-auto max-w-[600px] text-[1.3rem] text-[rgb(237,235,235)]">
          We combine structural engineering with visionary design to create spaces that inspire, endure, and redefine architectural excellence.
        </p>
      </div>
    </section>
  );
};

export default ServiceHero;
