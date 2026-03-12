import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './DesignSpacesSection.css';
import heroBg from '../../assets/images/hero-bg.png';

gsap.registerPlugin(ScrollTrigger);

const DesignSpacesSection = () => {
  const sectionRef = useRef(null);
  const line1Ref = useRef(null);
  const line2Ref = useRef(null);
  const line3Ref = useRef(null);
  const imageCardRef = useRef(null);
  const overlayRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const section = sectionRef.current;
      const line1 = line1Ref.current;
      const line2 = line2Ref.current;
      const line3 = line3Ref.current;
      const card = imageCardRef.current;
      const overlay = overlayRef.current;

      // Position the overlay exactly on top of the inline card
      const positionOverlay = () => {
        const cardRect = card.getBoundingClientRect();
        const sectionRect = section.getBoundingClientRect();
        gsap.set(overlay, {
          top: cardRect.top - sectionRect.top,
          left: cardRect.left - sectionRect.left,
          width: cardRect.width,
          height: cardRect.height,
        });
      };

      // Master timeline — pinned for 5x viewport scroll
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=500%',
          pin: true,
          scrub: 1.2,
          anticipatePin: 1,
        },
      });

      // ─── PHASE 1: Text aligns from scattered to readable (0 → 2) ───
      tl.fromTo(line1,
        { x: '40%' },
        { x: '0%', duration: 2, ease: 'power2.out' },
        0
      );

      tl.fromTo(line2,
        { x: '-45%' },
        { x: '0%', duration: 2, ease: 'power2.out' },
        0
      );

      tl.fromTo(line3,
        { x: '30%' },
        { x: '0%', duration: 2, ease: 'power2.out' },
        0
      );

      // ─── PHASE 2: Hold aligned text + position overlay on card (2 → 3.5) ───
      tl.call(() => positionOverlay());
      tl.to({}, { duration: 1.5 });

      // ─── PHASE 3: Overlay appears and grows to ~60vw centered (3.5 → 5.5) ───
      // Overlay fades in right on top of the inline card, then grows
      tl.to(overlay, {
        opacity: 1,
        duration: 0.3,
      }, '+=0');

      tl.to(overlay, {
        width: '60vw',
        height: '65vh',
        top: '50%',
        left: '50%',
        xPercent: -50,
        yPercent: -50,
        borderRadius: '20px',
        duration: 2,
        ease: 'power2.inOut',
      }, '<+=0.1');

      // ─── PHASE 4: Overlay goes fullscreen (5.5 → 7.5) ───
      tl.to(overlay, {
        width: '100vw',
        height: '100vh',
        top: '0',
        left: '0',
        xPercent: 0,
        yPercent: 0,
        borderRadius: '0px',
        duration: 2,
        ease: 'power3.inOut',
      }, '+=0.2');

      // ─── PHASE 5: Hold full image (7.5 → 8.5) ───
      tl.to({}, { duration: 1 });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="design-spaces" ref={sectionRef} id="design-spaces">
      {/* Text — starts scattered, aligns on scroll */}
      <div className="design-spaces__text">
        <span className="design-spaces__line" ref={line1Ref}>
          WE DESIGN
        </span>
        <span className="design-spaces__line design-spaces__line--with-image" ref={line2Ref}>
          SPACES
          {/* Inline image card — sits right next to "SPACES" in the text flow */}
          <span className="design-spaces__image-card" ref={imageCardRef}>
            <img src={heroBg} alt="Interior design" />
          </span>
        </span>
        <span className="design-spaces__line" ref={line3Ref}>
          PEOPLE LOVE
        </span>
      </div>

      {/* Overlay — starts invisible on top of inline card, grows to fullscreen */}
      <div className="design-spaces__overlay" ref={overlayRef}>
        <img src={heroBg} alt="Interior design" />
      </div>
    </section>
  );
};

export default DesignSpacesSection;
