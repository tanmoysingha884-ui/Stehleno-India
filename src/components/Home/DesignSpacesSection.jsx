import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import project2 from '../../assets/images/stehleno-bg.png';

gsap.registerPlugin(ScrollTrigger);

const LINE_CLASS =
  'relative block whitespace-nowrap font-logo text-[clamp(4rem,11vw,11rem)] font-extrabold uppercase leading-[0.95] tracking-[0.02em] [transform:translateZ(0)] will-change-[transform,opacity] max-lg:text-[clamp(3rem,9vw,7rem)] max-md:text-[clamp(2.2rem,12vw,4.5rem)]';
const CARD_SIZE =
  'h-[clamp(100px,14vw,230px)] w-[clamp(160px,22vw,360px)] max-lg:h-[120px] max-lg:w-[180px] max-md:h-[70px] max-md:w-[110px]';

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

      tl.fromTo(line1, { x: '40%' }, { x: '0%', duration: 2, ease: 'power2.out' }, 0);
      tl.fromTo(line2, { x: '-45%' }, { x: '0%', duration: 2, ease: 'power2.out' }, 0);
      tl.fromTo(line3, { x: '30%' }, { x: '0%', duration: 2, ease: 'power2.out' }, 0);

      tl.call(() => positionOverlay());
      tl.to({}, { duration: 1 });
      tl.to(overlay, { opacity: 1, duration: 0.1 });

      tl.to(overlay, {
        width: '60vw', height: '65vh', top: '50%', left: '50%',
        xPercent: -50, yPercent: -50, borderRadius: '20px', duration: 2, ease: 'power2.inOut',
      });

      tl.to(overlay, {
        width: 'calc(100vw - 10rem)', height: 'calc(100vh - 10rem)', top: '50%', left: '50%',
        xPercent: -50, yPercent: -50, borderRadius: '40px', duration: 2, ease: 'power3.inOut',
      }, '+=0.2');

      tl.to([line1, line2, line3], { opacity: 0, duration: 1.5, ease: 'power2.inOut' }, '<');
      tl.to({}, { duration: 1 });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="design-spaces"
      data-nav-theme="light"
      className="relative flex h-screen w-full items-center justify-center overflow-hidden bg-white pt-16"
    >
      <div className="relative z-[1] flex w-full max-w-[1600px] flex-col items-start gap-[clamp(0.2rem,0.8vw,1rem)] px-[clamp(1.5rem,4vw,5rem)]">
        <span ref={line1Ref} className={LINE_CLASS}>WE SPECIALIZE</span>
        <span ref={line2Ref} className={`${LINE_CLASS} !inline-flex items-center gap-[clamp(0.5rem,2vw,2rem)]`}>
          IN PEB
          <span
            ref={imageCardRef}
            data-nav-theme="dark"
            className={`relative inline-flex flex-shrink-0 overflow-hidden rounded-[14px] shadow-[0_12px_40px_rgba(0,0,0,0.12)] max-md:rounded-lg ${CARD_SIZE}`}
          >
            <img src={project2} alt="Modern Architecture" className="block h-full w-full object-cover" />
          </span>
        </span>
        <span ref={line3Ref} className={LINE_CLASS}>CONSTRUCTION</span>
      </div>

      <div
        ref={overlayRef}
        data-nav-theme="dark"
        className={`absolute left-[52%] top-[36%] z-10 overflow-hidden rounded-[14px] opacity-0 shadow-[0_20px_60px_rgba(0,0,0,0.2)] will-change-[width,height,top,left,border-radius,opacity] max-lg:left-[48%] max-md:left-[55%] max-md:rounded-lg ${CARD_SIZE}`}
      >
        <img src={project2} alt="Modern Architecture" className="block h-full w-full object-cover" />
      </div>
    </section>
  );
};

export default DesignSpacesSection;
