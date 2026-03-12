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
  const timeRef = useRef(null);
  const archTextRef = useRef(null);
  const yearRef = useRef(null);
  const introOverlayRef = useRef(null);
  const [currentTime, setCurrentTime] = useState('');

  // Live clock
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const hours = String(now.getHours()).padStart(2, '0');
      const minutes = String(now.getMinutes()).padStart(2, '0');
      const seconds = String(now.getSeconds()).padStart(2, '0');
      setCurrentTime(`${hours}:${minutes}:${seconds} IST`);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      const moveLabel = 'move';

      // Set image hidden initially
      tl.set(imageContainerRef.current, {
        opacity: 1,
        clipPath: 'inset(50% 50% 50% 50%)',
      });

      // ─── Phase 1: "KOVANTRA" slides UP from below to center ───
      tl.set(introTextRef.current, { opacity: 1, y: '100vh' });
      tl.to(introTextRef.current, {
        y: 0,
        duration: 0.9,
        ease: 'expo.out',
      });

      // Hold at center
      tl.to(introTextRef.current, { duration: 0.4 });

      // ─── Phase 2: Word moves to navbar + image reveals ───
      tl.add(moveLabel);

      // Word flies UP to navbar position & shrinks
      tl.to(introTextRef.current, {
        top: '14px',
        left: '24px',
        transform: 'translate(0, 0)',
        duration: 1.1,
        ease: 'expo.inOut',
      }, moveLabel);

      tl.to(
        introTextRef.current.querySelector('.hero__intro-kovantra'),
        {
          fontSize: '1.1rem',
          letterSpacing: '0.18em',
          duration: 1.1,
          ease: 'expo.inOut',
        },
        moveLabel
      );

      // Black overlay fades — starts with move
      tl.to(
        introOverlayRef.current,
        { opacity: 0, duration: 1, ease: 'power2.inOut' },
        moveLabel
      );

      // Blurred bg fades in
      tl.fromTo(
        bgBlurRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.8, ease: 'power2.out' },
        moveLabel
      );

      // Image expands from center as word moves to navbar
      tl.to(
        imageContainerRef.current,
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.2,
          ease: 'expo.inOut',
        },
        `${moveLabel}+=0.1`
      );

      // Subtle zoom-out during reveal
      tl.fromTo(
        mainImageRef.current,
        { scale: 1.1 },
        { scale: 1, duration: 1.6, ease: 'power3.out' },
        moveLabel
      );

      // Fade out intro text and hand off to real navbar logo
      tl.to(introTextRef.current, {
        opacity: 0,
        duration: 0.2,
        ease: 'power2.out',
        onComplete: () => {
          introTextRef.current.style.display = 'none';
          if (onIntroComplete) onIntroComplete();
        },
      }, `${moveLabel}+=1.0`);

      // Corner elements fade in
      tl.fromTo(
        [timeRef.current, archTextRef.current, yearRef.current].filter(Boolean),
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.08, ease: 'power3.out' },
        `${moveLabel}+=0.7`
      );

      // Parallax on scroll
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
    <section className="hero" ref={heroRef} id="hero-section">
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

      {/* Corner: Top-Left — Time */}
      <div className="hero__corner hero__corner--tl" ref={timeRef}>
        <span className="hero__time">{currentTime}</span>
      </div>

      {/* Corner: Top-Right — ARCHITECTURE vertical */}
      <div className="hero__corner hero__corner--tr" ref={archTextRef}>
        <span className="hero__arch-text">ARCHITECTURE</span>
      </div>

      {/* Corner: Bottom-Right — Year */}
      <div className="hero__corner hero__corner--br" ref={yearRef}>
        <span className="hero__year">2024–2026</span>
      </div>

    </section>
  );
};

export default HeroSection;
