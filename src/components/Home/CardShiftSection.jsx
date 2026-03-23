import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './CardShiftSection.css';

import card1 from '../../assets/images/card-1.png';
import card2 from '../../assets/images/card-2-new.png';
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
          end: '+=700%',
          scrub: 2,    
          pin: true,
          anticipatePin: 1,
        },
      });


      tl.set(chars, { 
        x: (i) => (i - 7) * 60, 
        opacity: 0,
        scale: 1.2
      });

    
      tl.set(cardMiddleRef.current, { y: '-100%', opacity: 0 });
      tl.set([cardLeftRef.current, cardRightRef.current], { y: '100%', opacity: 0 });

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

      const alignLabel = 'align';
      tl.add(alignLabel, '-=0.5');

      tl.to(cardMiddleRef.current, {
        y: '0%',
        opacity: 1,
        duration: 4,
        ease: 'power3.out',
      }, alignLabel);

      tl.to([cardLeftRef.current, cardRightRef.current], {
        y: '0%',
        opacity: 1,
        duration: 4,
        ease: 'power3.out',
        stagger: 0.3 
      }, alignLabel);
      
      tl.to(textContainerRef.current, {
        opacity: 0,
        duration: 4,
        ease: 'power2.inOut'
      }, alignLabel);

      tl.to({}, { duration: 1 });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const brandName = "STEHLENO INDIA";

  return (
    <section className="card-shift card-shift--light" ref={sectionRef} data-nav-theme="light">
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
