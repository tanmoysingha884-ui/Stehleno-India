import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './HeroSection.css';
import heroBg from '../../assets/images/hero-bg.png';

gsap.registerPlugin(ScrollTrigger);

const HeroSection = ({ onIntroComplete }) => {
  const sectionRef = useRef(null);
  const row1Ref = useRef(null);
  const row2Ref = useRef(null);
  const row3Ref = useRef(null);
  const imgLayerRef = useRef(null);

  // Signal the navbar to show itself immediately
  useEffect(() => {
    const t = setTimeout(() => {
      if (onIntroComplete) onIntroComplete();
    }, 300);
    return () => clearTimeout(t);
  }, [onIntroComplete]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // ── Entry: all 3 rows fly in from alternating horizontal directions ──
      gsap.fromTo(row1Ref.current,
        { x: '-110vw' },
        { x: 0, duration: 1.4, ease: 'expo.out', delay: 0.1 }
      );
      gsap.fromTo(row2Ref.current,
        { x: '110vw' },
        { x: 0, duration: 1.4, ease: 'expo.out', delay: 0.25 }
      );
      gsap.fromTo(row3Ref.current,
        { x: '-110vw' },
        { x: 0, duration: 1.4, ease: 'expo.out', delay: 0.4 }
      );

      // ── Scroll: image expands from thumbnail to full screen ──
      gsap.to(imgLayerRef.current, {
        clipPath: 'inset(0% 0% 0% 0% round 0px)',
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1.5,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="hero-ws" ref={sectionRef}>
      {/* Image layer — starts clipped as a floating thumbnail, expands on scroll */}
      <div className="hero-ws__img-layer" ref={imgLayerRef}>
        <img src={heroBg} alt="Interior design space" />
      </div>

      {/* 3 giant text rows */}
      <div className="hero-ws__body">
        <div className="hero-ws__row" ref={row1Ref}>WE DESIGN</div>
        <div className="hero-ws__row" ref={row2Ref}>SPACES</div>
        <div className="hero-ws__row" ref={row3Ref}>PEOPLE LOVE</div>
      </div>
    </section>
  );
};

export default HeroSection;
