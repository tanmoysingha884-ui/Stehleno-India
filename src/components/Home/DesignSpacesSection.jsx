import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './DesignSpacesSection.css';
import project2 from '../../assets/images/stehleno-bg.png';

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

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=400%',
          pin: true,
          scrub: 1.2,
          anticipatePin: 1,
        },
      });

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

      tl.call(() => positionOverlay());
      tl.to({}, { duration: 1 });

      tl.to(overlay, {
        opacity: 1,
        duration: 0.1,
      });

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
      });

      tl.to(overlay, {
        width: 'calc(100vw - 10rem)',
        height: 'calc(100vh - 10rem)',
        top: '50%',
        left: '50%',
        xPercent: -50,
        yPercent: -50,
        borderRadius: '40px',
        duration: 2,
        ease: 'power3.inOut',
      }, '+=0.2');

      tl.to([line1, line2, line3], {
        opacity: 0,
        duration: 1.5,
        ease: 'power2.inOut'
      }, '<');

      tl.to({}, { duration: 1 });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="design-spaces" ref={sectionRef} id="design-spaces" data-nav-theme="light">
      <div className="design-spaces__text">
        <span className="design-spaces__line" ref={line1Ref}>
          WE SPECIALIZE
        </span>
        <span className="design-spaces__line design-spaces__line--with-image" ref={line2Ref}>
          IN PEB
          <span className="design-spaces__image-card" ref={imageCardRef} data-nav-theme="dark">
            <img src={project2} alt="Modern Architecture" />
          </span>
        </span>
        <span className="design-spaces__line" ref={line3Ref}>
          CONSTRUCTION
        </span>
      </div>

      <div className="design-spaces__overlay" ref={overlayRef} data-nav-theme="dark">
        <img src={project2} alt="Modern Architecture" />
      </div>
    </section>
  );
};

export default DesignSpacesSection;
