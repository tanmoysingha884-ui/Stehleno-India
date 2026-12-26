import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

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
    <section
      ref={sectionRef}
      id="works"
      data-nav-theme="light"
      className="relative flex h-screen w-full flex-col items-center justify-start overflow-hidden bg-white pt-[8vh] max-md:h-auto max-md:min-h-screen max-md:overflow-y-visible max-md:pt-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-1/4 z-0 w-full -translate-y-1/2 select-none text-center"
      >
        <span className="whitespace-nowrap font-logo text-[clamp(4rem,12vw,15rem)] font-bold uppercase leading-[0.8] tracking-[0.05em] text-black max-md:text-[clamp(3rem,12vw,5rem)]">
          PROJECTS
        </span>
      </div>

      <div className="pointer-events-none absolute inset-0 z-[1] flex items-center justify-center max-md:relative max-md:h-auto max-md:flex-col max-md:gap-8 max-md:py-8">
        {projects.map((project, i) => (
          <div
            key={project.id}
            ref={(el) => (cardsRef.current[i] = el)}
            style={{ zIndex: i + 1 }}
            data-nav-theme="dark"
            className="group absolute flex h-[45vh] w-[22vw] flex-col overflow-hidden rounded pointer-events-auto border border-black/5 bg-white shadow-[0_20px_50px_rgba(0,0,0,0.05)] will-change-transform max-md:relative max-md:h-[60vh] max-md:w-[90vw] max-md:!translate-x-0 max-md:!translate-y-0 max-md:!opacity-100"
          >
            <div className="absolute left-0 top-0 z-[1] h-full w-full overflow-hidden">
              <img
                src={project.image}
                alt={project.name}
                className="block h-full w-full object-cover transition-transform duration-[1200ms] ease-expo group-hover:scale-105"
              />
            </div>

            <div className="absolute bottom-0 left-0 z-[3] flex items-center bg-white py-4 pl-6 pr-10">
              <span className="whitespace-nowrap font-sans text-[0.9rem] font-medium capitalize tracking-[0.03em] text-[#7a7a7a]">
                {project.name}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WorksSection;
