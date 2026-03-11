import { useEffect, useRef, useState } from 'react';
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
    name: 'Meridian Residence',
    location: 'Brisbane, QLD',
    year: '2024',
    status: 'Completed',
    image: project1,
  },
  {
    id: 2,
    name: 'Apex Tower',
    location: 'Sydney, NSW',
    year: '2024',
    status: 'Under Construction',
    image: project2,
  },
  {
    id: 3,
    name: 'Serene Vista',
    location: 'Melbourne, VIC',
    year: '2023',
    status: 'Completed',
    image: project3,
  },
  {
    id: 4,
    name: 'Nova Cultural Center',
    location: 'Perth, WA',
    year: '2024',
    status: 'Under Construction',
    image: project4,
  },
  {
    id: 5,
    name: 'Horizon Pavilion',
    location: 'Gold Coast, QLD',
    year: '2023',
    status: 'Completed',
    image: project5,
  },
  {
    id: 6,
    name: 'Elara House',
    location: 'Adelaide, SA',
    year: '2025',
    status: 'In Progress',
    image: project1,
  },
];

const ProjectCard = ({ project, index }) => {
  const cardRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardRef.current,
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: cardRef.current,
            start: 'top 90%',
            end: 'top 60%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, cardRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      className="featured__card"
      ref={cardRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      id={`project-card-${project.id}`}
    >
      <a href="#" className="featured__card-link">
        {/* Image */}
        <div className="featured__card-image-wrapper">
          <motion.img
            src={project.image}
            alt={project.name}
            className="featured__card-image"
            animate={{ scale: isHovered ? 1.05 : 1 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>

        {/* Info below image */}
        <div className="featured__card-info">
          <div className="featured__card-left">
            <span className="featured__card-number">
              ({String(index + 1).padStart(2, '0')})
            </span>
            <h3 className="featured__card-name">{project.name}</h3>
          </div>
          <div className="featured__card-right">
            <span className="featured__card-year">{project.year}</span>
            <span className="featured__card-status">{project.status}</span>
            <motion.span
              className="featured__card-arrow"
              animate={{ x: isHovered ? 6 : 0 }}
              transition={{ duration: 0.3 }}
            >
              View project →
            </motion.span>
          </div>
        </div>
      </a>
    </div>
  );
};

const ProjectsSection = () => {
  const sectionRef = useRef(null);
  const headingLine1Ref = useRef(null);
  const headingLine2Ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headingLine1Ref.current,
        { y: 80, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          },
        }
      );

      gsap.fromTo(
        headingLine2Ref.current,
        { y: 80, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          delay: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="featured" ref={sectionRef} id="works">
      {/* Header — big bold stacked heading */}
      <div className="featured__header">
        <div className="featured__heading-wrapper">
          <h2 className="featured__heading">
            <span className="featured__heading-line" ref={headingLine1Ref}>
              FEATURED
            </span>
            <span className="featured__heading-line featured__heading-line--indent-2" ref={headingLine2Ref}>
              WORKS
            </span>
          </h2>
        </div>
      </div>

      {/* Cards grid — 2 per row, tall images */}
      <div className="featured__grid">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>

      <div className="featured__footer">
        <a href="#" className="featured__view-all" id="projects-view-all">
          <span>View All Works</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </a>
      </div>
    </section>
  );
};

export default ProjectsSection;
