import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import heroBg from '../../assets/images/hero-4k.png';

gsap.registerPlugin(ScrollTrigger);

const HeroSection = ({ onIntroComplete }) => {
  const heroRef = useRef(null);
  const bgBlurRef = useRef(null);
  const mainImageRef = useRef(null);
  const imageContainerRef = useRef(null);
  const introTextRef = useRef(null);
  const introOverlayRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      const moveLabel = 'move';

      const getNavbarLogoRect = () => {
        const el = document.getElementById('navbar-logo');
        return el ? el.getBoundingClientRect() : null;
      };

      const getIntroExitTarget = () => {
        const rect = getNavbarLogoRect();
        if (!rect) {
          return { top: 72, left: 24 };
        }

        return {
          top: rect.bottom + 12,
          left: rect.left,
        };
      };

      const DIAGONAL_START = 'polygon(50% 48%, 52% 50%, 50% 52%, 48% 50%)';
      const FULL_REVEAL = 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)';

      tl.set(imageContainerRef.current, {
        opacity: 1,
        clipPath: DIAGONAL_START,
      });

      tl.set(introTextRef.current, { 
        opacity: 1, 
        y: '100vh',
        top: '50%',
        left: '50%',
        xPercent: -50,
        yPercent: -50,
        color: '#ffffff' 
      });
      tl.to(introTextRef.current, {
        y: 0,
        duration: 1.2,
        ease: 'expo.out',
      });

      tl.to(introTextRef.current, { duration: 0.6 });

      tl.add(moveLabel);

      tl.to(introTextRef.current, {
        top: () => getIntroExitTarget().top,
        left: () => getIntroExitTarget().left,
        xPercent: 0,
        yPercent: 0,
        duration: 1.4,
        ease: 'expo.inOut',
      }, moveLabel);

      tl.to(
        introTextRef.current.querySelector('.hero__intro-kovantra'),
        {
          fontSize: '1.1rem',
          letterSpacing: '0.18em',
          fontWeight: 300,
          duration: 1.4,
          ease: 'expo.inOut',
        },
        moveLabel
      );

      tl.to(
        introTextRef.current,
        {
          opacity: 0,
          duration: 0.35,
          ease: 'power2.out',
          onComplete: () => {
            introTextRef.current.style.display = 'none';
          },
        },
        'move+=1.0'
      );

      const revealLabel = 'reveal';
      tl.add(revealLabel, '-=0.2'); 

      tl.to(
        introOverlayRef.current,
        { opacity: 0, duration: 1.4, ease: 'power2.inOut' },
        revealLabel
      );

      tl.fromTo(
        bgBlurRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 1.2, ease: 'power2.out' },
        revealLabel
      );

      tl.to(
        imageContainerRef.current,
        {
          clipPath: FULL_REVEAL,
          duration: 1.8,
          ease: 'expo.inOut',
        },
        revealLabel
      );

  
      tl.call(() => {
        if (onIntroComplete) onIntroComplete();
      }, null, 'move+=0.85');

      gsap.to(mainImageRef.current, {
        y: '-8%',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1.5,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, [onIntroComplete]);

  return (
    // `hero` class is kept: index.css excludes .hero from the forced-white section rule.
    <section
      ref={heroRef}
      id="hero-section"
      data-nav-theme="dark"
      className="hero relative flex h-screen min-h-[600px] w-full items-center justify-center overflow-hidden bg-[#0a0a0a]"
    >
      <div ref={introOverlayRef} className="pointer-events-none fixed inset-0 z-[99] bg-[#0a0a0a]" />

      <div
        ref={introTextRef}
        id="intro-logo"
        className="pointer-events-none fixed left-1/2 top-1/2 z-[100] whitespace-nowrap opacity-0 will-change-[top,left,transform,opacity]"
      >
        <span className="hero__intro-kovantra inline-block whitespace-nowrap font-logo text-[8rem] font-light tracking-[0.15em] text-white max-md:text-[clamp(2.5rem,12vw,5rem)]">
          STEHLENO INDIA
        </span>
      </div>

      <div ref={bgBlurRef} className="absolute inset-[-60px] z-0 opacity-0">
        <img
          src={heroBg}
          alt=""
          aria-hidden="true"
          className="h-full w-full scale-[1.15] object-cover object-center [filter:blur(25px)_saturate(0.85)_brightness(0.9)]"
        />
      </div>

      <div
        ref={imageContainerRef}
        className="relative z-[1] h-[calc(100vh-140px)] w-[calc(100%-140px)] max-w-[1600px] overflow-hidden rounded-[2px] opacity-0 will-change-[clip-path] [clip-path:polygon(50%_48%,52%_50%,50%_52%,48%_50%)] max-lg:h-[calc(100vh-100px)] max-lg:w-[calc(100%-100px)] max-md:h-[calc(100vh-60px)] max-md:w-[calc(100%-60px)]"
      >
        <img
          ref={mainImageRef}
          src={heroBg}
          alt="Modern architectural masterpiece"
          className="h-full w-full object-cover object-center will-change-transform backface-hidden"
        />
      </div>
    </section>
  );
};

export default HeroSection;
