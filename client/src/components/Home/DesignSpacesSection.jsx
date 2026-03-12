import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './DesignSpacesSection.css';
import heroBg from '../../assets/images/hero-bg.png';

gsap.registerPlugin(ScrollTrigger);

const DesignSpacesSection = () => {
  const sectionRef = useRef(null);
  const videoCardRef = useRef(null);
  const videoRef = useRef(null);
  const line1Ref = useRef(null);
  const line2Ref = useRef(null);
  const line3Ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const section = sectionRef.current;
      const card = videoCardRef.current;

      // Pin the section for scroll-driven animation
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=120%',
          pin: true,
          scrub: 1,
        },
      });

      // Frame 1 -> 2 -> 3 Sequence
      // 1. Text lines slide horizontally while video grows
      tl.to(line1Ref.current, { x: '-15vw', opacity: 0.2, duration: 1 }, 0);
      tl.to(line2Ref.current, { x: '15vw', opacity: 0.2, duration: 1 }, 0);
      tl.to(line3Ref.current, { x: '-10vw', opacity: 0.2, duration: 1 }, 0);

      tl.to(card, {
        width: '60vw',
        height: '70vh',
        top: '50%',
        left: '50%',
        right: 'auto',
        xPercent: -50,
        yPercent: -50,
        borderRadius: '24px',
        duration: 1,
        ease: 'power2.inOut',
      }, 0);

      // 2. Video overlaps everything and goes full screen
      tl.to(card, {
        width: '100vw',
        height: '100vh',
        top: 0,
        left: 0,
        xPercent: 0,
        yPercent: 0,
        borderRadius: '0px',
        duration: 1,
        ease: 'power4.inOut',
      }, '+=0.2');

      tl.to([line1Ref.current, line2Ref.current, line3Ref.current], {
        opacity: 0,
        duration: 0.5,
      }, '<');
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="design-spaces" ref={sectionRef} id="design-spaces">
      {/* Large stacked text */}
      <div className="design-spaces__text">
        <span className="design-spaces__line" ref={line1Ref}>
          WE DESIGN
        </span>
        <span className="design-spaces__line" ref={line2Ref}>
          SPACES
        </span>
        <span className="design-spaces__line" ref={line3Ref}>
          PEOPLE LOVE
        </span>
      </div>

      {/* Video card — starts small, expands to fullscreen on scroll */}
      <div className="design-spaces__video-card" ref={videoCardRef}>
        <video
          ref={videoRef}
          className="design-spaces__video"
          src="https://assets.mixkit.co/videos/preview/mixkit-modern-apartment-architecture-31514-large.mp4"
          autoPlay
          muted
          loop
          playsInline
        />
        <button className="design-spaces__pause-btn" aria-label="Pause video">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
            <rect x="6" y="4" width="4" height="16" rx="1" />
            <rect x="14" y="4" width="4" height="16" rx="1" />
          </svg>
        </button>
      </div>
    </section>
  );
};

export default DesignSpacesSection;
