import { useState, useCallback, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from '../components/Home/Navbar';
import HeroSection from '../components/Home/HeroSection';
import DesignSpacesSection from '../components/Home/DesignSpacesSection';
import ProjectsSection from '../components/Home/ProjectsSection';
import ClientsSection from '../components/Home/ClientsSection';
import Footer from '../components/Home/Footer';
import SmoothScroll from '../components/Home/SmoothScroll';

gsap.registerPlugin(ScrollTrigger);

const Homepage = () => {
  const [introComplete, setIntroComplete] = useState(false);
  const heroRef = useRef(null);
  const projectsRef = useRef(null);
  const clientsRef = useRef(null);
  const footerRef = useRef(null);

  const handleIntroComplete = useCallback(() => {
    setIntroComplete(true);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // ─── HERO: slows down as you scroll away ───
      gsap.to(heroRef.current, {
        yPercent: 25,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6,
        },
      });

      // ─── PROJECTS: rises up smoothly ───
      gsap.fromTo(
        projectsRef.current,
        { yPercent: 10 },
        {
          yPercent: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: projectsRef.current,
            start: 'top bottom',
            end: 'top 20%',
            scrub: 0.6,
          },
        }
      );

      // ─── CLIENTS: rises up smoothly ───
      gsap.fromTo(
        clientsRef.current,
        { yPercent: 10 },
        {
          yPercent: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: clientsRef.current,
            start: 'top bottom',
            end: 'top 20%',
            scrub: 0.6,
          },
        }
      );

      // ─── FOOTER: rises up smoothly ───
      gsap.fromTo(
        footerRef.current,
        { yPercent: 8 },
        {
          yPercent: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top bottom',
            end: 'top 25%',
            scrub: 0.6,
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <SmoothScroll>
      <Navbar introComplete={introComplete} />
      <main>
        <div ref={heroRef} className="parallax-section parallax-section--hero">
          <HeroSection onIntroComplete={handleIntroComplete} />
        </div>
        {/* No parallax wrapper — DesignSpacesSection handles its own
            ScrollTrigger pin. A parent with will-change:transform or
            overflow:hidden breaks position:fixed pinning. */}
        <DesignSpacesSection />
        <div ref={projectsRef} className="parallax-section parallax-section--projects">
          <ProjectsSection />
        </div>
        <div ref={clientsRef} className="parallax-section parallax-section--clients">
          <ClientsSection />
        </div>
      </main>
      <div ref={footerRef} className="parallax-section parallax-section--footer">
        <Footer />
      </div>
    </SmoothScroll>
  );
};

export default Homepage;
