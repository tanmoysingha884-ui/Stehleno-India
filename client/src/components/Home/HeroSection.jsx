import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './HeroSection.css';
import heroBg from '../../assets/images/hero-bg.png';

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

      const DIAGONAL_START = 'polygon(50% 48%, 52% 50%, 50% 52%, 48% 50%)';
      const FULL_REVEAL = 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)';

      // Set image hidden initially
      tl.set(imageContainerRef.current, {
        opacity: 1,
        clipPath: DIAGONAL_START,
      });

      // ─── Phase 1: "KOVANTRA" slides UP from below to center ───
      tl.set(introTextRef.current, { 
        opacity: 1, 
        y: '100vh',
        top: '50%',
        left: '50%',
        xPercent: -50,
        yPercent: -50,
        color: '#ffffff' // Force white for intro
      });
      tl.to(introTextRef.current, {
        y: 0,
        duration: 1.2,
        ease: 'expo.out',
      });

      // Hold at center for impact
      tl.to(introTextRef.current, { duration: 0.6 });

      // ─── Phase 2: Word flies UP to navbar position (STILL ON BLACK) ───
      tl.add(moveLabel);

      tl.to(introTextRef.current, {
        top: () => {
          const rect = getNavbarLogoRect();
          return rect ? rect.top : 20;
        },
        left: () => {
          const rect = getNavbarLogoRect();
          return rect ? rect.left : 24;
        },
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

      // ─── Phase 3: Reveal World AFTER word is out of the center ───
      const revealLabel = 'reveal';
      tl.add(revealLabel, '-=0.2'); 

      // Black overlay fades to reveal everything behind
      tl.to(
        introOverlayRef.current,
        { opacity: 0, duration: 1.4, ease: 'power2.inOut' },
        revealLabel
      );

      // Blurred bg fades in
      tl.fromTo(
        bgBlurRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 1.2, ease: 'power2.out' },
        revealLabel
      );

      // Image expands from center
      tl.to(
        imageContainerRef.current,
        {
          clipPath: FULL_REVEAL,
          duration: 1.8,
          ease: 'expo.inOut',
        },
        revealLabel
      );

      // ─── Phase 4: Final Cleanup ───
      // Reveal navbar near the end of the overlay fade so it can cross-fade with the intro logo.
      tl.call(() => {
        if (onIntroComplete) onIntroComplete();
      }, null, 'reveal+=0.95');

      // Seamlessly hand off to the real navbar logo (which is now visible under the fading overlay)
      tl.to(introTextRef.current, {
        opacity: 0,
        duration: 0.35,
        ease: 'power2.out',
        onComplete: () => {
          introTextRef.current.style.display = 'none';
        },
      }, 'reveal+=1.05'); 

      // Parallax on scroll using Y transform only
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
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section className="hero" ref={heroRef} id="hero-section" data-nav-theme="dark">
      {/* Black intro overlay — visible on load, fades out after animation */}
      <div className="hero__intro-overlay" ref={introOverlayRef} />

      {/* KOVANTRA — slides up to center, then flies to navbar */}
      <div className="hero__intro-text" ref={introTextRef} id="intro-logo">
        <span className="hero__intro-kovantra">KOVANTRA</span>
      </div>

      {/* Blurred Background */}
      <div className="hero__bg-blur" ref={bgBlurRef}>
        <img src={heroBg} alt="" className="hero__bg-blur-image" aria-hidden="true" />
      </div>

      {/* Main Image — centered with equal margins */}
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
