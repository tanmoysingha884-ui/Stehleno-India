import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './WorksSection.css';

import project1 from '../../assets/images/project-1.png';
import project2 from '../../assets/images/project-2.png';
import project3 from '../../assets/images/project-3.png';
import project4 from '../../assets/images/project-4.png';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  { id: 1, name: 'Meridian PEB Facility', category: 'Industrial', image: project1 },
  { id: 2, name: 'Apex Industrial Shed', category: 'Commercial', image: project2 },
  { id: 3, name: 'Serene LGSF Villa', category: 'Residential', image: project3 },
  { id: 4, name: 'Nova Steel Hub', category: 'Commercial', image: project4 },
];

const WorksSection = () => {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const cards = cardsRef.current.filter(Boolean);
    const totalCards = cards.length;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 769px)", () => {
        // Initial state: off-screen
        gsap.set(cards, { y: '100vh', x: 0, opacity: 0 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: `+=${totalCards * 1000}`, 
            pin: true,
            scrub: 1.5,
            anticipatePin: 1,
          },
        });

        cards.forEach((card, i) => {
          const yOffset = -10 - ( (totalCards - 1 - i) * 2.5 ); 
          
          tl.to(card, {
            y: `${yOffset}vh`,
            opacity: 1,
            duration: 1,
            ease: 'power3.out'
          }, i * 0.8);
        });

        tl.to({}, { duration: 0.5 }); 

        const cardWidthVW = 22; 
        const gapVW = 2;
        const totalCardSpace = cardWidthVW + gapVW;
        const totalRowWidthVW = (totalCards * totalCardSpace) - gapVW;
        const startX = -totalRowWidthVW / 2 + (cardWidthVW / 2);

        cards.forEach((card, i) => {
          const targetX = `${startX + (i * totalCardSpace)}vw`;
          tl.to(card, {
            x: targetX,
            y: '25vh', 
            scale: 1, 
            duration: 1.2,
            ease: 'back.out(1.2)'
          }, 'spread-start+=' + (i * 0.1));
        }, 'spread-start');

        tl.to({}, { duration: 0.5 });
      });

      mm.add("(max-width: 768px)", () => {
        gsap.set(cards, { y: 0, x: 0, opacity: 1 });
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="works" ref={sectionRef} id="projects" data-nav-theme="light">
      <div className="works__bg-text" aria-hidden="true">
        <span>PROJECTS</span>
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
    </section>
  );
};

export default WorksSection;
