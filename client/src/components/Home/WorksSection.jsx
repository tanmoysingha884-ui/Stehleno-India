import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './WorksSection.css';

import project1 from '../../assets/images/project-1.png';
import project2 from '../../assets/images/project-2.png';
import project3 from '../../assets/images/project-3.png';
import project4 from '../../assets/images/project-4.png';
import project5 from '../../assets/images/project-5.png';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  { id: 1, name: 'Meridian Residence', category: 'Residential', image: project1 },
  { id: 2, name: 'Apex Tower', category: 'Commercial', image: project2 },
  { id: 3, name: 'Serene Vista', category: 'Interior', image: project3 },
  { id: 4, name: 'Nova Cultural Center', category: 'Cultural', image: project4 },
  { id: 5, name: 'Horizon Pavilion', category: 'Landscape', image: project5 },
];

const WorksSection = () => {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);
  const counterRef = useRef(null);

  useEffect(() => {
    const cards = cardsRef.current.filter(Boolean);
    const totalCards = cards.length;

    const viewportH = window.innerHeight;
    const cardH = Math.max(420, Math.min(viewportH * 0.65, 640));
    
    const PEEK_Y = [
      -Math.round(cardH * 0.07),
      -Math.round(cardH * 0.13),
      -Math.round(cardH * 0.18),
    ];

    const ctx = gsap.context(() => {
      gsap.set(cards, { yPercent: 130, y: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: `+=${totalCards * 850 + 400}`,
          pin: true,
          scrub: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            if (!counterRef.current) return;
            const idx = Math.min(
              Math.floor(self.progress * totalCards),
              totalCards - 1
            );
            counterRef.current.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(totalCards).padStart(2, '0')}`;
          },
        },
      });

      for (let i = 0; i < totalCards; i++) {
        const atTime = i === 0 ? 0 : '>0.5';

        tl.to(
          cards[i],
          { yPercent: 0, y: 0, duration: 1.2, ease: 'power3.inOut' },
          atTime
        );

        for (let j = 0; j < i; j++) {
          const depth = i - j - 1;
          if (depth < PEEK_Y.length) {
            tl.to(
              cards[j],
              { y: PEEK_Y[depth], duration: 1.2, ease: 'power3.inOut' },
              '<'
            );
          } else {
            tl.to(
              cards[j],
              { y: PEEK_Y[PEEK_Y.length - 1] - 20, opacity: 0, duration: 0.8, ease: 'power2.in' },
              '<'
            );
          }
        }

        tl.to({}, { duration: 0.7 });
      }

      // Final hold
      tl.to({}, { duration: 0.5 });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="works" ref={sectionRef} id="works" data-nav-theme="light">
      <div className="works__bg-text" aria-hidden="true">
        <span>WORKS</span>
      </div>

      <div className="works__stage">
        {projects.map((project, i) => (
          <div
            className="works__card"
            key={project.id}
            ref={(el) => (cardsRef.current[i] = el)}
            style={{ zIndex: i + 1 }}
            data-nav-theme="dark"
          >

            
            <div className="works__card-image-wrapper">
              <img
                src={project.image}
                alt={project.name}
                className="works__card-image"
              />
            </div>
            
            <div className="works__card-label">
              <span className="works__card-name">{project.name}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="works__counter" ref={counterRef}>
        01 / 05
      </div>
    </section>
  );
};

export default WorksSection;
