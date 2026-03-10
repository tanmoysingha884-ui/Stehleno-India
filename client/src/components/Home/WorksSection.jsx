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

  useEffect(() => {
    const cards = cardsRef.current.filter(Boolean);
    const totalCards = cards.length;

    const ctx = gsap.context(() => {
      // Calculate where each card needs to go in the row
      // The row is at the bottom of the viewport
      const getRowPosition = (index) => {
        const cardWidth = 240;
        const gap = 20;
        const totalRowWidth = totalCards * cardWidth + (totalCards - 1) * gap;
        const startX = (window.innerWidth - totalRowWidth) / 2;
        const targetX = startX + index * (cardWidth + gap);
        
        // Stack center position
        const stackCenterX = window.innerWidth / 2;
        const stackCenterY = window.innerHeight * 0.35;
        
        // Row position (bottom of viewport)
        const rowY = window.innerHeight * 0.72;
        
        return {
          x: targetX - stackCenterX + cardWidth / 2,
          y: rowY - stackCenterY,
        };
      };

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: `+=${totalCards * 500 + 400}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
        },
      });

      // Animate each card from stack to its row position
      cards.forEach((card, i) => {
        const pos = getRowPosition(i);

        tl.to(
          card,
          {
            x: pos.x,
            y: pos.y,
            rotation: 0,
            scale: 0.55,
            duration: 1,
            ease: 'power2.inOut',
          },
          i * 0.7
        );
      });

      // Small pause at the end to show the full row
      tl.to({}, { duration: 0.5 });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="works" ref={sectionRef} id="works">
      {/* Background text — WORKS */}
      <div className="works__bg-text" aria-hidden="true">
        <span>WORKS</span>
      </div>

      {/* Card stack — starts centered, cards move to row on scroll */}
      <div className="works__stack">
        {projects.map((project, i) => (
          <div
            className="works__card"
            key={project.id}
            ref={(el) => (cardsRef.current[i] = el)}
            style={{
              zIndex: projects.length - i,
              transform: `translateY(${i * -6}px) rotate(${(i - 2) * 2}deg)`,
            }}
          >
            <div className="works__card-image-wrapper">
              <img
                src={project.image}
                alt={project.name}
                className="works__card-image"
              />
            </div>
            <div className="works__card-info">
              <span className="works__card-category">{project.category}</span>
              <h3 className="works__card-name">{project.name}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* Scroll hint */}
      <div className="works__scroll-hint">
        <span>Scroll to explore</span>
        <div className="works__scroll-line" />
      </div>
    </section>
  );
};

export default WorksSection;
