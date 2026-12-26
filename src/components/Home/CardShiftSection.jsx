import { useEffect, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import card1 from '../../assets/images/card-1.png';
import card2 from '../../assets/images/card-2-new.png';
import card3 from '../../assets/images/card-3.png';

gsap.registerPlugin(ScrollTrigger);

const CARD_CLASS =
  'relative h-full max-h-[70vh] flex-1 overflow-hidden bg-black shadow-[0_80px_160px_rgba(0,0,0,0.12)] max-md:h-[22vh] max-md:max-h-[25vh] max-md:w-full max-md:flex-none';
const IMG_CLASS = 'absolute left-0 top-0 block h-full w-full object-cover object-center';

const CardShiftSection = () => {
  const outerRef = useRef(null);
  const sectionRef = useRef(null);
  const cardLeftRef = useRef(null);
  const cardMiddleRef = useRef(null);
  const cardRightRef = useRef(null);
  const textContainerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const chars = textContainerRef.current.querySelectorAll('.char');
      const cards = [cardLeftRef.current, cardMiddleRef.current, cardRightRef.current];

      gsap.set(chars, { x: (i) => (i - 7) * 60, opacity: 0, scale: 1.2 });

      // Start the brand-name assembly as soon as the hero image scrolls into the top ~25% of the viewport.
      // Triggered on outerRef so it stays independent of sectionRef's pin-spacer.
      const textTl = gsap.timeline({
        scrollTrigger: {
          trigger: outerRef.current,
          start: 'top 25%',
          end: '+=40%',
          scrub: 1.5,
        },
      });

      textTl.to(chars, {
        x: 0,
        opacity: 1,
        scale: 1,
        duration: 2,
        stagger: { each: 0.1, from: 'center' },
        ease: 'power3.out',
      });

      const createPinnedCardsTl = () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: '+=350%',
            scrub: 1.5,
            pin: true,
            anticipatePin: 1,
          },
        });

        tl.to({}, { duration: 0.25 });
        tl.add('align');
        tl.to(textContainerRef.current, { opacity: 0, duration: 1.6, ease: 'power2.inOut' }, 'align');
        return tl;
      };

      const mm = gsap.matchMedia();

      // Desktop: center card enters from top, side cards from bottom.
      mm.add('(min-width: 768px)', () => {
        gsap.set(cardMiddleRef.current, { x: 0, y: '-100%', opacity: 0 });
        gsap.set([cardLeftRef.current, cardRightRef.current], { x: 0, y: '100%', opacity: 0 });

        const cardsTl = createPinnedCardsTl();
        cardsTl.to(cardMiddleRef.current, { y: '0%', opacity: 1, duration: 2, ease: 'power3.out' }, 'align');
        cardsTl.to([cardLeftRef.current, cardRightRef.current], {
          y: '0%', opacity: 1, duration: 2, ease: 'power3.out', stagger: 0.25,
        }, 'align');
        cardsTl.to({}, { duration: 1 });
      });

      // Mobile: 1st from left, 2nd from right, 3rd from left.
      mm.add('(max-width: 767px)', () => {
        gsap.set(cardLeftRef.current, { x: '-100vw', y: 0, opacity: 0 });
        gsap.set(cardMiddleRef.current, { x: '100vw', y: 0, opacity: 0 });
        gsap.set(cardRightRef.current, { x: '-100vw', y: 0, opacity: 0 });

        const cardsTl = createPinnedCardsTl();
        cardsTl.to(cards, {
          x: 0, opacity: 1, duration: 2, ease: 'power3.out', stagger: 0.35,
        }, 'align');
        cardsTl.to({}, { duration: 1 });
      });
    }, outerRef);

    return () => ctx.revert();
  }, []);

  // GSAP animates transform/opacity on each `.char` span individually, so `background-clip: text`
  // must live on each leaf span with its slice of the shared full-word gradient.
  useLayoutEffect(() => {
    const container = textContainerRef.current;
    if (!container) return;

    const updateCharGradients = () => {
      const charEls = Array.from(container.querySelectorAll('.char'));
      if (!charEls.length) return;
      const last = charEls[charEls.length - 1];
      const totalWidth = last.offsetLeft + last.offsetWidth;
      if (!totalWidth) return;

      charEls.forEach((el) => {
        el.style.setProperty('--char-bg-size', `${totalWidth}px 100%`);
        el.style.setProperty('--char-bg-pos', `${-el.offsetLeft}px 0`);
      });
    };

    let isActive = true;
    updateCharGradients();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(updateCharGradients) : null;
    ro?.observe(container);
    document.fonts?.ready.then(() => {
      if (isActive) updateCharGradients();
    });

    return () => {
      isActive = false;
      ro?.disconnect();
    };
  }, []);

  const brandName = 'STEHLENO INDIA';

  return (
    <div ref={outerRef} className="relative w-full">
      <section
        ref={sectionRef}
        data-nav-theme="light"
        className="relative flex h-screen w-full items-center justify-center overflow-hidden bg-white"
      >
        <div
          ref={textContainerRef}
          className="pointer-events-none absolute left-1/2 top-1/2 z-[-1] flex -translate-x-1/2 -translate-y-1/2 gap-0"
        >
          {brandName.split('').map((char, i) => (
            <span
              key={i}
              className="char brand-gradient-text inline-block whitespace-pre py-[0.05em] font-logo text-[clamp(2rem,6.5vw,8rem)] font-extrabold uppercase leading-[1.25] [transform:translateZ(0)] max-md:text-[clamp(1rem,6vw,3rem)]"
            >
              {char}
            </span>
          ))}
        </div>

        <div className="relative z-10 flex h-full w-full flex-col items-center justify-center px-[5vw] max-md:px-4">
          <div className="relative flex h-[80vh] w-full items-center justify-center gap-[5vw] max-md:h-auto max-md:max-h-[80vh] max-md:flex-col max-md:gap-6">
            <div ref={cardLeftRef} className={`${CARD_CLASS} z-[4]`}>
              <div className="relative h-full w-full overflow-hidden">
                <img src={card1} alt="Card 1" className={IMG_CLASS} />
              </div>
            </div>
            <div ref={cardMiddleRef} className={`${CARD_CLASS} z-[5]`}>
              <div className="relative h-full w-full overflow-hidden">
                <img src={card2} alt="Card 2" className={IMG_CLASS} />
              </div>
            </div>
            <div ref={cardRightRef} className={`${CARD_CLASS} z-[4]`}>
              <div className="relative h-full w-full overflow-hidden">
                <img src={card3} alt="Card 3" className={IMG_CLASS} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CardShiftSection;
