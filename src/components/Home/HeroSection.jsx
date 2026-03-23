import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './HeroSection.css';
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
  }, []);

  return (
    <section className="hero" ref={heroRef} id="hero-section" data-nav-theme="dark">
      <div className="hero__intro-overlay" ref={introOverlayRef} />

      <div className="hero__intro-text" ref={introTextRef} id="intro-logo">
        <span className="hero__intro-kovantra">STEHLENO INDIA</span>
      </div>

      <div className="hero__bg-blur" ref={bgBlurRef}>
        <img src={heroBg} alt="" className="hero__bg-blur-image" aria-hidden="true" />
      </div>

      <div className="hero__image-container" ref={imageContainerRef}>
        <img
          ref={mainImageRef}
          src={heroBg}
          alt="Modern architectural masterpiece"
          className="hero__main-image"
        />
      </div>
    </section>
  );
};

export default HeroSection;
