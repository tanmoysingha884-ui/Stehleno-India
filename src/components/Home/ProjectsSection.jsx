import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';

import project1 from '../../assets/images/project-1.png';
import project2 from '../../assets/images/project-2.png';
import project3 from '../../assets/images/project-3.png';
import project4 from '../../assets/images/project-4.png';
import project5 from '../../assets/images/project-5.png';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  { id: 1, name: 'Meridian PEB Facility', image: project1, width: '52vw' },
  { id: 2, name: 'Apex Industrial Shed', image: project2, width: '42vw' },
  { id: 3, name: 'Serene LGSF Villa', image: project3, width: '38vw' },
  { id: 4, name: 'Nova Steel Hub', image: project4, width: '45vw' },
  { id: 5, name: 'Horizon Warehouse', image: project5, width: '43vw' },
];

const ProjectCard = ({ project }) => (
  <div
    className="group relative h-[70vh] flex-shrink-0 transition-transform duration-[600ms] ease-expo max-lg:h-[60vh] max-md:h-[50vh] max-md:!w-full"
    style={{ width: project.width }}
    data-nav-theme="dark"
  >
    <div className="relative h-full w-full overflow-hidden bg-[#eee]">
      <div className="absolute right-6 top-6 z-[5] flex gap-6 bg-white/90 px-4 py-2 backdrop-blur-[5px]">
        <span className="font-logo text-[0.75rem] font-medium uppercase tracking-[0.05em] text-[#666]">Exterior</span>
        <span className="font-logo text-[0.75rem] font-medium uppercase tracking-[0.05em] text-[#666]">Interior</span>
      </div>

      <div className="h-full w-full overflow-hidden">
        <img
          src={project.image}
          alt={project.name}
          className="h-full w-full object-cover transition-transform duration-[800ms] ease-expo group-hover:scale-105"
        />
      </div>

      <div className="absolute bottom-0 left-0 z-[5] bg-white px-6 py-3 font-logo text-[1.1rem] font-normal text-[#0a0a0a]">
        {project.name}
      </div>

      <div className="absolute bottom-6 right-6 z-[5] translate-y-2.5 rounded-[50px] bg-[#0a0a0a] px-6 py-[0.8rem] font-logo text-[0.8rem] font-medium uppercase tracking-[0.05em] text-white opacity-0 transition-all duration-[400ms] ease-expo group-hover:translate-y-0 group-hover:opacity-100">
        View Project
      </div>
    </div>
  </div>
);

const ProjectsSection = () => {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const track = trackRef.current;
      const section = sectionRef.current;
      const mm = gsap.matchMedia();

      mm.add('(min-width: 769px)', () => {
        const scrollDistance = track.scrollWidth - window.innerWidth;
        gsap.to(track, {
          x: () => -scrollDistance,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: () => `+=${scrollDistance * 1.3}`,
            scrub: 1,
            pin: true,
            invalidateOnRefresh: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      data-nav-theme="light"
      className="relative h-screen w-full overflow-hidden bg-white max-md:h-auto max-md:overflow-visible"
    >
      <div className="relative flex h-screen w-max max-md:h-auto max-md:w-full max-md:flex-col">
        <div ref={trackRef} className="flex h-screen flex-nowrap items-center gap-[4vw] pr-[4vw] max-md:h-auto max-md:flex-col max-md:gap-12 max-md:px-6 max-md:pb-16">
          <div className="z-10 flex h-screen w-[50vw] flex-shrink-0 items-center pl-[clamp(1.5rem,6vw,6rem)] max-md:h-auto max-md:w-full max-md:px-6 max-md:py-16">
            <h2 className="font-logo text-[clamp(3.5rem,8vw,8rem)] font-extrabold uppercase leading-[0.95] tracking-[0.05em] text-[#0a0a0a]">
              UPCOMING<br />PROJECTS
            </h2>
          </div>

          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}

          <div className="flex h-screen flex-shrink-0 items-center justify-center pl-[5vw] max-md:h-auto max-md:py-16">
            <Link
              to="/project"
              className="group/vl flex items-center gap-6 font-logo text-[clamp(3rem,7vw,7rem)] font-normal text-[#0a0a0a] no-underline transition-transform duration-[400ms] ease-expo hover:translate-x-5"
            >
              <span>View All</span>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                className="h-[clamp(40px,8vw,80px)] w-[clamp(40px,8vw,80px)] transition-transform duration-[400ms] ease-expo group-hover/vl:translate-x-2.5"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
