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
  const brandRef = useRef(null);
  const watermarkRef = useRef(null);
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

      // Phase 1: "KOVANTRA" appears centered
      tl.set(introTextRef.current, { opacity: 1 });
      tl.fromTo(
        introTextRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 1.2, ease: 'power3.out' }
      );

      // Hold
      tl.to(introTextRef.current, { duration: 0.5 });

      // Phase 2: Text moves to top-left navbar position & shrinks to logo size
      tl.to(introTextRef.current, {
        top: '14px',
        left: '24px',
        transform: 'translate(0, 0)',
        duration: 1.2,
        ease: 'power3.inOut',
      });

      // Simultaneously shrink the inner text
      tl.to(
        introTextRef.current.querySelector('.hero__intro-kovantra'),
        {
          fontSize: '1.1rem',
          letterSpacing: '0.18em',
          duration: 1.2,
          ease: 'power3.inOut',
        },
        '<' // start at same time as position animation
      );

      // Phase 2b: Once landed, quickly fade out intro text and show navbar logo
      tl.to(introTextRef.current, {
        opacity: 0,
        duration: 0.2,
        ease: 'power2.out',
        onComplete: () => {
          // Hide intro permanently, navbar takes over the logo
          introTextRef.current.style.display = 'none';
          if (onIntroComplete) onIntroComplete();
        },
      });

      // Phase 3: Fade out the black overlay & reveal hero content
      tl.to(
        introOverlayRef.current,
        { opacity: 0, duration: 1.2, ease: 'power2.inOut' },
        '-=1.2'
      );

      tl.fromTo(
        bgBlurRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 1, ease: 'power2.out' },
        '-=1'
      );

      tl.fromTo(
        imageContainerRef.current,
        { opacity: 0, scale: 1.04 },
        { opacity: 1, scale: 1, duration: 1.2, ease: 'power3.out' },
        '-=0.8'
      );

      // Corner elements
      tl.fromTo(
        [timeRef.current, archTextRef.current, yearRef.current, brandRef.current],
        { opacity: 0 },
        { opacity: 1, duration: 0.6, stagger: 0.08, ease: 'power2.out' },
        '-=0.6'
      );

      // Watermark
      tl.fromTo(
        watermarkRef.current,
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out' },
        '-=0.5'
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

      gsap.to(watermarkRef.current, {
        y: -40,
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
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

      {/* Intro Logo — starts centered, animates to navbar position */}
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

      {/* Corner: Bottom-Left — Brand */}
      <div className="hero__corner hero__corner--bl" ref={brandRef}>
        <span className="hero__brand">kovantra</span>
      </div>

      {/* Corner: Bottom-Right — Year */}
      <div className="hero__corner hero__corner--br" ref={yearRef}>
        <span className="hero__year">2024–2026</span>
      </div>

      {/* Watermark Text at Bottom */}
      <div className="hero__watermark" ref={watermarkRef} id="hero-watermark">
        <span>KOVANTRA</span>
      </div>
    </section>
  );
};

export default HeroSection;
