import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './CardShiftSection.css';

import card1 from '../../assets/images/card-1.png';
import card2 from '../../assets/images/card-2.png';
import card3 from '../../assets/images/card-3.png';

gsap.registerPlugin(ScrollTrigger);

const CardShiftSection = () => {
  const sectionRef = useRef(null);
  const cardLeftRef = useRef(null);
  const cardMiddleRef = useRef(null);
  const cardRightRef = useRef(null);
  const textContainerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const chars = textContainerRef.current.querySelectorAll('.char');
      
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=250%', // Increased scroll distance to make motion slower
          scrub: 1.5,    // Higher scrub value for smoother, more deliberate movement
          pin: true,
          anticipatePin: 1,
        },
      });

      // ─── Initial State ───
      // Text characters spread out horizontally
      tl.set(chars, { 
        x: (i) => (i - 4) * 100, // Spread characters
        opacity: 0,
        scale: 1.2
      });

      // Cards hidden above/below
      tl.set(cardMiddleRef.current, { y: '-100%', opacity: 0 });
      tl.set([cardLeftRef.current, cardRightRef.current], { y: '100%', opacity: 0 });

      // ─── Phase 1: Horizontal Text Assembly ───
      tl.to(chars, {
        x: 0,
        opacity: 1,
        scale: 1,
        duration: 2,
        stagger: {
          each: 0.1,
          from: 'center'
        },
        ease: 'power3.out'
      });

      // ─── Phase 2: Cards Align and STAY ───
      const alignLabel = 'align';
      tl.add(alignLabel, '-=0.5');

      tl.to(cardMiddleRef.current, {
        y: '0%',
        opacity: 1,
        duration: 2,
        ease: 'expo.out'
      }, alignLabel);

      tl.to([cardLeftRef.current, cardRightRef.current], {
        y: '0%',
        opacity: 1,
        duration: 2,
        ease: 'expo.out',
        stagger: 0.1
      }, alignLabel);

      // Dead duration at end to ensure user sees the final state before passing
      tl.to({}, { duration: 1 });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const brandName = "KOVANTRA";

  return (
    <section className="card-shift card-shift--light" ref={sectionRef} data-nav-theme="light">
      {/* Horizontal Animated Text */}
      <div className="card-shift__bg-container" ref={textContainerRef}>
        {brandName.split('').map((char, i) => (
          <span key={i} className="char">{char}</span>
        ))}
      </div>

      <div className="card-shift__wrapper">
        <div className="card-shift__container">
          <div className="card-shift__card card-shift__card--left" ref={cardLeftRef}>
            <div className="card-shift__image-wrapper">
              <img src={card1} alt="Card 1" />
            </div>
          </div>
          
          <div className="card-shift__card card-shift__card--middle" ref={cardMiddleRef}>
            <div className="card-shift__image-wrapper">
              <img src={card2} alt="Card 2" />
            </div>
          </div>
          
          <div className="card-shift__card card-shift__card--right" ref={cardRightRef}>
            <div className="card-shift__image-wrapper">
              <img src={card3} alt="Card 3" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CardShiftSection;
