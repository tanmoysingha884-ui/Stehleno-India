/**
 * @file AboutPage.jsx
 * @author Dishi Gautam
 */
import React, { useLayoutEffect, useRef, useState } from 'react';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';

import ContactSidebar from '../components/ContactSidebar/ContactSidebar';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Core Assets - Using existing working files
import heroBg from '../assets/images/hero-bg.png';
import thirdSectionImage from '../assets/images/hero-bg.png';

// Grid Assets
import phase1 from '../assets/images/project-1.png';
import phase2 from '../assets/images/project-2.png';
import phase3 from '../assets/images/project-3.png';
import phase4 from '../assets/images/project-4.png';
import proj1 from '../assets/images/project-1.png';
import proj2 from '../assets/images/project-2.png';
import proj3 from '../assets/images/project-3.png';
import proj4 from '../assets/images/project-4.png';
import proj5 from '../assets/images/project-5.png';
import pebReveal from '../assets/images/hero-high-quality.png';
import team1 from '../assets/images/hero-new.png';
import team2 from '../assets/images/project-1.png';

gsap.registerPlugin(ScrollTrigger);

/**
 * Configuration for the animated wave track components.
 * Each item contains an image and branding titles.
 */
const waveItems = [
  { img: proj1, title: "Modern Logistics", sub: "Supply Chain Excellence" },
  { img: proj2, title: "Steel Framework", sub: "Fast-Track Structural PEB" },
  { img: proj3, title: "Integrated Glass", sub: "Solar-Responsive Facades" },
  { img: proj4, title: "Sustainable Design", sub: "Net-Zero Industrial Hubs" },
  { img: proj5, title: "Smart Warehouse", sub: "Automated Fulfillment Centers" },
  { img: phase1, title: "Industrial Park", sub: "Multipurpose Steel Clusters" },
  { img: phase2, title: "Precision Engineering", sub: "Advanced Metalwork" }
];

/**
 * About Page Component
 * Implements a complex cinematic experience using multiple pinned GSAP sections,
 * split-panel reveals, and an interactive wave-animation portfolio track.
 */
/**
 * AboutPage component: A cinematic, single-page presentation of the company.
 * Logic Hierarchy:
 * 1. Initial entrance animations (Title/Subtitle).
 * 2. Multi-phase pinning system: Pins sections to the viewport while content reveals via clip-paths.
 * 3. Portfolio Wave Track: Mouse-driven magnification logic for a high-end interactive feel.
 * 4. Responsive CSS Overrides: Injected style tag handles mobile layout shifts for complex grid components.
 */
const AboutPage = () => {
  // UI State management
  const [contactOpen, setContactOpen] = useState(false);
  const [isNavbarHidden, setIsNavbarHidden] = useState(false);
  const [activeWaveIndex, setActiveWaveIndex] = useState(null);

  // DOM References for GSAP animations
  const containerRef = useRef(null);
  const leftPanelRef = useRef(null);
  const rightPanelRef = useRef(null);
  const founderOneMetaRef = useRef(null);
  const founderTwoMetaRef = useRef(null);
  const thirdSectionRef = useRef(null);
  const thirdPanelRef = useRef(null);
  const thirdContentRef = useRef(null);
  const fifthPanelRef = useRef(null);
  const fifthImagesRef = useRef([]);
  const fifthTextsRef = useRef([]);
  const sixthPanelRef = useRef(null);
  const trackRef = useRef(null);
  const footerPanelRef = useRef(null);

  // Project data for the 'Works' section reveal
  const projects = [
    { title: "Structural Excellence", sub: "Phase 01: Core Architecture", img: phase1 },
    { title: "Industrial Innovation", sub: "Phase 02: Steel Structure", img: phase2 },
    { title: "Modern Residential", sub: "Phase 03: Glass & Concrete", img: phase3 },
    { title: "Commercial Hub", sub: "Phase 04: Urban Development", img: phase4 },
    { title: "Premium PEB", sub: "Phase 05: Prefabricated Tech", img: pebReveal },
  ];

  useLayoutEffect(() => {
    // Global mouse tracking used for interaction-based animations
    const mousePos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const handleGlobalMouseMove = (e) => {
      mousePos.x = e.clientX;
      mousePos.y = e.clientY;
    };
    window.addEventListener('mousemove', handleGlobalMouseMove);

    // Cleanup for the wave-track listeners, assigned from inside the gsap.context
    // callback (whose own return value is ignored by gsap).
    let cleanupTrack = () => {};

    const ctx = gsap.context(() => {

      /**
       * HERO ENTRANCE LOGIC
       * Fades in the main heading and images on page load.
       */
      const heroTimeline = gsap.timeline({ delay: 0.2 });
      
      heroTimeline.fromTo('.new-hero-eyebrow', 
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
      );
      
      heroTimeline.fromTo('.title-line',
        { y: 80, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, stagger: 0.1, ease: 'power3.out' },
        "-=0.5"
      );

      heroTimeline.fromTo('.new-hero-desc',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: 'power3.out' },
        "-=0.8"
      );

      heroTimeline.fromTo('.new-hero-img-wrapper',
        { y: 100, opacity: 0, scale: 0.95 },
        { y: 0, opacity: 1, scale: 1, duration: 1.5, stagger: 0.2, ease: 'power3.out' },
        "-=1.2"
      );

      /**
       * PHASE 1: FOUNDER SPLIT REVEAL - OPTIMIZED
       * Logic: Pins the hero and slides in two panels (left/right) from bottom/top.
       * Effect: Creates a mirror-like split as you scroll.
       */
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '+=200%', 
          scrub: 0.8,
          pin: true,
          anticipatePin: 1
        }
      });

      tl.fromTo(leftPanelRef.current,
        { clipPath: 'inset(100% 0% 0% 0%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none' },
        0
      );

      tl.fromTo(rightPanelRef.current,
        { clipPath: 'inset(0% 0% 100% 0%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none' },
        0
      );

      tl.fromTo([founderOneMetaRef.current, founderTwoMetaRef.current],
        { yPercent: 10, opacity: 0 },
        { yPercent: 0, opacity: 1, stagger: 0.08, ease: 'power2.out' },
        0.4
      );

      /**
       * PHASE 2: MASTER STORYTELLING TIMELINE - OPTIMIZED
       * This is the largest logic block in the file. 
       * Trigger: thirdSectionRef
       * MECHANISM: A massive scroll duration that controls multiple section transitions sequentially.
       */
      const thirdTl = gsap.timeline({
        scrollTrigger: {
          trigger: thirdSectionRef.current,
          start: 'top top',
          end: '+=800%', 
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          scrub: 1, 
          onUpdate: (self) => {
            // Navbar visibility logic: hides navbar when we reach the footer portion of the pin
            if (self.progress > 0.93) setIsNavbarHidden(true);
            else setIsNavbarHidden(false);
          }
        }
      });

      // SECTION A: Residences Panel Reveal (starts at label 'founders' end) - OPTIMIZED
      thirdTl.addLabel('founders', 0);
      thirdTl.addLabel('residences', 1.5);
      thirdTl.fromTo(thirdPanelRef.current,
        { clipPath: 'inset(100% 0% 0% 0%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', ease: 'power2.inOut', duration: 3.0 }, 
        0.8
      );

      thirdTl.fromTo(thirdContentRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 3.0, ease: 'power2.out' }, 
        1.5
      );

      // SECTION C: Selected Works (Horizontal/Fullscreen Project Reveal) - OPTIMIZED
      thirdTl.addLabel('works', 6.0);
      thirdTl.fromTo(fifthPanelRef.current,
        { clipPath: 'inset(100% 0% 0% 0%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', ease: 'power2.inOut', duration: 3.0 }, 
        4.5
      );

      // Project sequence: Iteratively reveals each project within the pinned container - OPTIMIZED
      projects.forEach((_, i) => {
        if (fifthImagesRef.current[i]) {
          const startTime = 4.5 + (i * 4.5); 

          if (i > 0) {
            const direction = (i % 2 === 0)
              ? 'inset(0% 100% 0% 0%)'
              : 'inset(0% 0% 0% 100%)';

            thirdTl.fromTo(fifthImagesRef.current[i],
              { clipPath: direction },
              { clipPath: 'inset(0% 0% 0% 0%)', ease: 'power2.inOut', duration: 2.5 },
              startTime
            );
          }

          thirdTl.fromTo(fifthImagesRef.current[i],
            { scale: 1.12 },
            { scale: 1.0, duration: 4.5, ease: 'power1.inOut' },
            startTime
          );

          if (fifthTextsRef.current[i]) {
            const labelTime = startTime + 1.2;
            thirdTl.addLabel(`project-${i}`, labelTime);

            thirdTl.fromTo(fifthTextsRef.current[i],
              { opacity: 0, x: -30 },
              { opacity: 1, x: 0, duration: 2.0, ease: 'power3.out' },
              labelTime - 0.8
            );

            if (i > 0 && fifthTextsRef.current[i - 1]) {
              thirdTl.to(fifthTextsRef.current[i - 1], { opacity: 0, x: -30, duration: 1.5 }, startTime);
            }
          }
        }
      });

      // SECTION D: Innovation Wave Strip - OPTIMIZED
      const waveStartTime = 4.5 + (projects.length * 4.5) + 3.0;
      thirdTl.addLabel('innovations', waveStartTime);
      thirdTl.fromTo(sixthPanelRef.current,
        { clipPath: 'inset(100% 0% 0% 0%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', ease: 'power2.inOut', duration: 2.5 },
        waveStartTime - 1.5
      );

      // SECTION E: Footer Reveal (Final sub-section of the pin) - OPTIMIZED
      const footerStartTime = waveStartTime + 4.5;
      thirdTl.addLabel('footer', footerStartTime);
      thirdTl.fromTo(footerPanelRef.current,
        { clipPath: 'inset(100% 0% 0% 0%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', ease: 'power2.inOut', duration: 2.5 },
        footerStartTime - 1.5
      );

      thirdTl.to({}, { duration: 2.0 }, "+=0.8");

      /**
       * INTERACTIVE LOGIC: Portfolio Wave Magnification
       * MECHANISM: Mousemove on trackRef
       * LOGIC: Calculates distance of mouse from each card and applies a power-eased growth effect.
       */
      const track = trackRef.current;
      if (track) {
        const handleMouseMove = (e) => {
          const rect = track.getBoundingClientRect();
          const mouseX = e.clientX - rect.left;

          const items = track.querySelectorAll('.about-wave-item');
          let closestIndex = null;
          let minDistance = Infinity;

          items.forEach((item, i) => {
            const itemRect = item.getBoundingClientRect();
            const itemCenter = (itemRect.left + itemRect.right) / 2 - rect.left;
            const distance = Math.abs(mouseX - itemCenter);

            if (distance < minDistance) {
              minDistance = distance;
              closestIndex = i;
            }

            // Power logic for smooth magnification falloff
            const power = Math.max(0, 1 - (distance / (window.innerWidth * 0.4)));
            const easePower = Math.pow(power, 3);

            gsap.to(item, {
              flex: 1 + (3.5 * easePower), 
              height: `${35 + (25 * easePower)}vh`, 
              duration: 1.2,
              ease: 'power3.out',
              overwrite: 'auto'
            });

            const img = item.querySelector('img');
            if (img) {
              gsap.to(img, {
                scale: 1 + (easePower * 0.12),
                duration: 1.4,
                ease: 'power3.out',
                overwrite: 'auto'
              });
            }
          });

          // Updates the state for title display based on proximity
          if (closestIndex !== null && minDistance < 150) {
            if (activeWaveIndex !== closestIndex) setActiveWaveIndex(closestIndex);
          } else if (minDistance > 300) {
            setActiveWaveIndex(null);
          }
        };

        const handleMouseLeave = () => {
          setActiveWaveIndex(null);
          const items = track.querySelectorAll('.about-wave-item');
          gsap.to(items, {
            flex: 1,
            height: '35vh',
            duration: 1.5,
            ease: 'power3.out',
            overwrite: 'auto'
          });
        };

        track.addEventListener('mousemove', handleMouseMove);
        track.addEventListener('mouseleave', handleMouseLeave);
        cleanupTrack = () => {
          track.removeEventListener('mousemove', handleMouseMove);
          track.removeEventListener('mouseleave', handleMouseLeave);
        };
      }
    });

    return () => {
      window.removeEventListener('mousemove', handleGlobalMouseMove);
      cleanupTrack();
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      {/* Navbar: hidden prop used for the final footer reveal stage */}
      <Navbar introComplete={true} onContactClick={() => setContactOpen(true)} hidden={isNavbarHidden} />

      <main className="relative isolate w-full overflow-clip bg-black">
        {/* PHASE 1: PIN CONTAINER */}
        <div className="relative h-screen w-full overflow-hidden bg-black" ref={containerRef}>
          <section
            className="absolute inset-0 z-[1] flex items-center justify-center overflow-hidden bg-[#0c0c0c]"
            data-nav-theme="dark"
          >
            <div className="pointer-events-none absolute -right-[10%] -top-[20%] z-0 h-[60vw] w-[60vw] rounded-full bg-[radial-gradient(circle,rgba(138,162,187,0.15)_0%,rgba(0,0,0,0)_70%)]" />

            <div className="relative z-[2] flex w-full max-w-[1600px] items-center justify-between gap-16 px-[5%] max-lg:flex-col max-lg:justify-center max-lg:gap-8 max-lg:pt-[100px]">
              <div className="max-w-[650px] flex-1 max-lg:flex max-lg:flex-col max-lg:items-center max-lg:text-center">
                <p className="new-hero-eyebrow mb-8 font-sans text-[0.9rem] font-semibold uppercase tracking-[0.3em] text-[#8aa2bb]">Since 2011</p>
                <h1 className="mb-8 flex flex-col font-serif text-[clamp(3rem,6vw,5.5rem)] leading-[1.05] text-white max-md:text-[clamp(2.5rem,8vw,4rem)]">
                  <span className="title-line block">Engineering</span>
                  <span className="title-line block">Tomorrow's</span>
                  <span className="title-line block">Landscapes</span>
                </h1>
                <p className="new-hero-desc max-w-[500px] font-sans text-[1.1rem] leading-[1.8] text-white/70 max-md:text-[0.95rem]">We are Stehleno India, a premier construction and pre-engineered building firm delivering excellence across industrial, commercial, and residential sectors.</p>
              </div>

              <div className="relative flex h-[70vh] flex-1 items-center justify-center max-lg:h-[40vh] max-lg:w-full">
                <div className="new-hero-img-wrapper group absolute right-[10%] top-[5%] h-[75%] w-[60%] overflow-hidden rounded-xl shadow-[0_30px_60px_rgba(0,0,0,0.4)]">
                  <img src={heroBg} alt="Stehleno Projects" className="h-full w-full object-cover transition-transform duration-[600ms] ease-out group-hover:scale-105" />
                </div>
                <div className="new-hero-img-wrapper group absolute bottom-[5%] right-[45%] z-[2] h-[55%] w-[45%] overflow-hidden rounded-xl border-4 border-[#0c0c0c] shadow-[0_30px_60px_rgba(0,0,0,0.4)]">
                  <img src={phase1} alt="Industrial" className="h-full w-full object-cover transition-transform duration-[600ms] ease-out group-hover:scale-105" />
                </div>
              </div>
            </div>
          </section>

          <section className="pointer-events-none absolute inset-0 z-[5] flex flex-col lg:flex-row" data-nav-theme="dark">
            {/* Logic: split panels described in GSAP block */}
            <div className="pointer-events-auto absolute h-1/2 w-full bg-black [clip-path:inset(100%_0_0_0)] lg:h-full lg:w-1/2" ref={leftPanelRef}>
              <article className="group relative flex h-full w-full flex-col items-center justify-start px-6 pb-[4vh] pt-[8vh] text-center max-lg:justify-center max-lg:pb-[2vh] max-lg:pt-[5vh]">
                <div className="mb-8 max-md:mb-6 max-[480px]:mb-4">
                  <img className="aspect-[1/1.25] w-[clamp(180px,15vw,320px)] rounded-[4px] border border-[rgba(196,155,102,0.2)] object-cover object-top shadow-[0_30px_60px_rgba(0,0,0,0.5)] transition-transform duration-500 ease-expo will-change-transform group-hover:-translate-y-2 group-hover:scale-[1.02] group-hover:contrast-[1.1] max-md:w-[clamp(140px,20vw,240px)] max-[480px]:w-[clamp(120px,35vw,180px)]" src={team1} alt="Jatindranath Mondal" />
                </div>
                <div className="flex w-full flex-col items-center" ref={founderOneMetaRef}>
                  <h3 className="mb-[0.3rem] font-serif text-[clamp(1.4rem,2vw,2.4rem)] tracking-[-0.01em] text-white max-md:text-[clamp(1.2rem,3vw,1.8rem)] max-[480px]:text-[clamp(1rem,4vw,1.4rem)]">Jatindranath Mondal</h3>
                  <p className="mb-[0.8rem] font-sans text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-white max-md:text-[0.6rem] max-md:tracking-[0.2em] max-[480px]:text-[0.55rem] max-[480px]:tracking-[0.15em]">Co-Founder & Director</p>
                  <p className="max-w-[38ch] text-[0.8rem] leading-[1.6] text-white/90 max-md:max-w-[35ch] max-md:text-[0.75rem] max-[480px]:max-w-[30ch] max-[480px]:text-[0.7rem] max-[480px]:leading-[1.5] max-[480px]:line-clamp-3">Leads strategic growth and project execution.</p>
                </div>
              </article>
            </div>
            <div className="pointer-events-auto absolute bottom-0 right-0 h-1/2 w-full bg-black [clip-path:inset(0_0_100%_0)] lg:h-full lg:w-1/2" ref={rightPanelRef}>
              <article className="group relative flex h-full w-full flex-col items-center justify-start px-6 pb-[4vh] pt-[8vh] text-center max-lg:justify-center max-lg:pb-[2vh] max-lg:pt-[5vh]">
                <div className="mb-8 max-md:mb-6 max-[480px]:mb-4">
                  <img className="aspect-[1/1.25] w-[clamp(180px,15vw,320px)] rounded-[4px] border border-[rgba(196,155,102,0.2)] object-cover object-top shadow-[0_30px_60px_rgba(0,0,0,0.5)] transition-transform duration-500 ease-expo will-change-transform group-hover:-translate-y-2 group-hover:scale-[1.02] group-hover:contrast-[1.1] max-md:w-[clamp(140px,20vw,240px)] max-[480px]:w-[clamp(120px,35vw,180px)]" src={team2} alt="Debayan Pandit" />
                </div>
                <div className="flex w-full flex-col items-center" ref={founderTwoMetaRef}>
                  <h3 className="mb-[0.3rem] font-serif text-[clamp(1.4rem,2vw,2.4rem)] tracking-[-0.01em] text-white max-md:text-[clamp(1.2rem,3vw,1.8rem)] max-[480px]:text-[clamp(1rem,4vw,1.4rem)]">Debayan Pandit</h3>
                  <p className="mb-[0.8rem] font-sans text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-white max-md:text-[0.6rem] max-md:tracking-[0.2em] max-[480px]:text-[0.55rem] max-[480px]:tracking-[0.15em]">Co-Founder & Director</p>
                  <p className="max-w-[38ch] text-[0.8rem] leading-[1.6] text-white/90 max-md:max-w-[35ch] max-md:text-[0.75rem] max-[480px]:max-w-[30ch] max-[480px]:text-[0.7rem] max-[480px]:leading-[1.5] max-[480px]:line-clamp-3">Drives vision and customer experience.</p>
                </div>
              </article>
            </div>
          </section>
        </div>

        {/* PHASE 2: SEQUENTIAL REVEAL SECTIONS (Pinned via thirdSectionRef) */}
        <section className="relative z-20 -mt-[100vh] h-screen w-full" ref={thirdSectionRef} data-nav-theme="dark">

          {/* residences: Sub-section 1 */}
          <div className="absolute inset-0 bg-black [clip-path:inset(100%_0%_0%_0%)]" ref={thirdPanelRef}>
            <div className="relative h-full w-full">
              <img className="absolute inset-0 h-full w-full object-cover opacity-40" src={thirdSectionImage} alt="" />
              <div className="relative z-[2] flex h-full flex-col items-end justify-center pl-[10%] pr-[15%] text-right max-lg:pl-[8%] max-lg:pr-[10%] max-md:items-center max-md:pl-[5%] max-md:pr-[8%] max-md:text-center max-[480px]:px-[5%]" ref={thirdContentRef}>
                <h2 className="mb-[1.8rem] max-w-[15ch] font-serif text-[clamp(2.2rem,4.2vw,4.4rem)] leading-none text-white max-md:max-w-[20ch] max-md:text-[clamp(1.8rem,5vw,3rem)] max-md:leading-[1.1] max-[480px]:max-w-[25ch] max-[480px]:text-[clamp(1.5rem,6vw,2.2rem)]">Premium urban residences reached with elevated comfort.</h2>
              </div>
            </div>
          </div>

          {/* works: Sub-section 2 */}
          <div className="absolute inset-0 z-[26] bg-black [clip-path:inset(100%_0%_0%_0%)]" ref={fifthPanelRef}>
            <div className="relative h-full w-full">
              <div className="absolute inset-0 h-full w-full">
                {projects.map((proj, i) => (
                  <React.Fragment key={i}>
                    <img
                      src={proj.img}
                      className="absolute inset-0 h-full w-full object-cover brightness-[0.4] contrast-[1.1] saturate-[0.8] [clip-path:inset(0)] [&:not(:first-child)]:[clip-path:inset(100%_0%_0%_0%)]"
                      ref={el => fifthImagesRef.current[i] = el}
                      alt={proj.title}
                    />
                    <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center" ref={el => fifthTextsRef.current[i] = el}>
                      <h3 className="mb-3 font-serif text-[clamp(3rem,7vw,9rem)] tracking-[-0.02em] text-white [text-shadow:0_4px_30px_rgba(0,0,0,0.3)]">{proj.title}</h3>
                      <p className="max-w-[45ch] font-sans text-[clamp(0.9rem,2vw,1.2rem)] leading-[1.6] text-white/80">{proj.sub}</p>
                    </div>
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>

          {/* wave innovations: Sub-section 4 */}
          <section
            className="absolute inset-0 z-[27] overflow-hidden bg-white [clip-path:inset(100%_0%_0%_0%)] max-md:!hidden"
            ref={sixthPanelRef}
            data-nav-theme="light"
          >
            <div className="absolute left-1/2 top-[10%] z-[5] w-full -translate-x-1/2 px-[5%] text-center max-md:top-[8%] max-md:px-[4%] max-[480px]:top-[6%] max-[480px]:px-[3%]">
              {/* Headings swap based on activeWaveIndex from mousemove logic */}
              <p className="mb-6 animate-[titleSwapFade_0.8s_cubic-bezier(0.23,1,0.32,1)_both] font-sans text-[0.75rem] font-semibold uppercase tracking-[0.4em] text-[#163a35] opacity-80 max-md:mb-4 max-md:text-[0.65rem] max-md:tracking-[0.3em] max-[480px]:mb-3 max-[480px]:text-[0.6rem] max-[480px]:tracking-[0.25em]">{activeWaveIndex !== null ? waveItems[activeWaveIndex].sub : "ALL SHADES OF BEAUTY"}</p>
              <h2 className="animate-[titleSwapFade_0.9s_cubic-bezier(0.23,1,0.32,1)_both] whitespace-pre-line font-serif text-[clamp(2.5rem,5vw,4.5rem)] font-normal leading-[1.1] text-[#2b2b2b] max-md:text-[clamp(1.8rem,6vw,3rem)] max-[480px]:text-[clamp(1.5rem,7vw,2.2rem)]">{activeWaveIndex !== null ? waveItems[activeWaveIndex].title : "25 floors of unique\narchitecture"}</h2>
            </div>
            <div className="flex h-screen w-full items-end overflow-hidden bg-white pb-[5vh]">
              <div className="flex w-full items-end justify-between" ref={trackRef}>
                {waveItems.map((item, i) => (
                  <div
                    key={i}
                    className="about-wave-item group relative h-[40vh] w-[calc(100%/7)] shrink-0 cursor-pointer overflow-hidden transition-all duration-500 ease-expo after:pointer-events-none after:absolute after:inset-0 after:bg-[linear-gradient(to_top,rgba(0,0,0,0.6)_0%,transparent_60%)] after:opacity-0 after:transition-opacity after:duration-500 hover:after:opacity-100"
                  >
                    <img src={item.img} alt={item.title} className="h-full w-full object-cover brightness-[0.7] contrast-[1.1] grayscale-[0.2] transition-all duration-500 ease-expo group-hover:scale-105 group-hover:brightness-100 group-hover:contrast-100 group-hover:grayscale-0" />
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* footer: Final Reveal Sub-section */}
          <div
            className="absolute inset-0 z-[60] bg-[#0c0c0c] [clip-path:inset(100%_0%_0%_0%)] max-md:!inset-auto max-md:!bottom-0 max-md:!left-0 max-md:!right-0 max-md:!h-auto max-md:!bg-transparent"
            ref={footerPanelRef}
          >
            <div className="absolute bottom-0 w-full max-md:relative max-md:bg-[#0c0c0c] max-md:pt-8">
              <Footer onContactClick={() => setContactOpen(true)} disableScrollTrigger={true} />
            </div>
          </div>
        </section>

      </main>

      <ContactSidebar isOpen={contactOpen} onClose={() => setContactOpen(false)} />
    </>
  );
};

export default AboutPage;
