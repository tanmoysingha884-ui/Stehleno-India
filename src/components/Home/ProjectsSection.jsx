import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import './ProjectsSection.css';

import project1 from '../../assets/images/project-1.png';
import project2 from '../../assets/images/project-2.png';
import project3 from '../../assets/images/project-3.png';
import project4 from '../../assets/images/project-4.png';
import project5 from '../../assets/images/project-5.png';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: 1,
    name: 'Meridian PEB Facility',
    category: 'Industrial',
    type: 'Exterior',
    image: project1,
    width: '52vw',
  },
  {
    id: 2,
    name: 'Apex Industrial Shed',
    category: 'Industrial',
    type: 'Interior',
    image: project2,
    width: '42vw',
  },
  {
    id: 3,
    name: 'Serene LGSF Villa',
    category: 'Residential',
    type: 'Exterior',
    image: project3,
    width: '38vw',
  },
  {
    id: 4,
    name: 'Nova Steel Hub',
    category: 'Commercial',
    type: 'Interior',
    image: project4,
    width: '45vw',
  },
  {
    id: 5,
    name: 'Horizon Warehouse',
    category: 'Industrial',
    type: 'Exterior',
    image: project5,
    width: '43vw',
  },
];

const ProjectCard = ({ project }) => {
  return (
    <div 
      className="featured__horizontal-card" 
      style={{ width: project.width }}
      data-nav-theme="dark"
    >
      <div className="featured__card-inner">
        <div className="featured__card-tags">
          <span>Exterior</span>
          <span>Interior</span>
        </div>

        <div className="featured__card-image-container">
          <img src={project.image} alt={project.name} />
        </div>

        <div className="featured__card-label">
          {project.name}
        </div>

        <div className="featured__card-cta">
          <span>View Project</span>
        </div>
      </div>
    </div>
  );
};

const ProjectsSection = () => {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const track = trackRef.current;
      const section = sectionRef.current;

      const mm = gsap.matchMedia();

      mm.add("(min-width: 769px)", () => {
        gsap.to(track, {
          x: () => -(track.scrollWidth - window.innerWidth),
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: () => `+=${track.scrollWidth - window.innerWidth}`,
            scrub: 1.2,
            pin: true,
            invalidateOnRefresh: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="featured-horizontal" ref={sectionRef} data-nav-theme="light">
      <div className="featured__wrapper">
        <div className="featured__track" ref={trackRef}>
          <div className="featured__sidebar">
            <h2 className="featured__main-heading">
              Upcoming <br />Projects
            </h2>
          </div>

          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}

          <div className="featured__view-all-slide">
            <a href="#" className="featured__view-link">
              <span>View All</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
