import { useState, useCallback, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from '../components/Home/Navbar';
import HeroSection from '../components/Home/HeroSection';
import DesignSpacesSection from '../components/Home/DesignSpacesSection';
import ProjectsSection from '../components/Home/ProjectsSection';
import WorksSection from '../components/Home/WorksSection';
import ClientsSection from '../components/Home/ClientsSection';
import Footer from '../components/Home/Footer';
import SmoothScroll from '../components/Home/SmoothScroll';
import CardShiftSection from '../components/Home/CardShiftSection';
import ContactSidebar from '../components/Home/ContactSidebar';

gsap.registerPlugin(ScrollTrigger);

const Homepage = () => {
  const [introComplete, setIntroComplete] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [footerReached, setFooterReached] = useState(false);
  const heroRef = useRef(null);
  const projectsRef = useRef(null);
  const clientsRef = useRef(null);
  const footerRef = useRef(null);

  const handleIntroComplete = useCallback(() => {
    setIntroComplete(true);
  }, []);

  useEffect(() => {
    // Force scroll to top on reload to ensure intro is seen
    window.history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    // Refresh ScrollTrigger when intro completes to ensure sections are correctly measured
    if (introComplete) {
      ScrollTrigger.refresh();
    }
  }, [introComplete]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // ─── HERO: very subtle reveal ───
      gsap.to(heroRef.current, {
        opacity: 0.8,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
      // ─── FOOTER REACH: hide navbar ───
      ScrollTrigger.create({
        trigger: footerRef.current,
        start: 'top 10%',
        onEnter: () => setFooterReached(true),
        onLeaveBack: () => setFooterReached(false),
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <SmoothScroll isStopped={!introComplete}>
      <Navbar 
        introComplete={introComplete} 
        onContactClick={() => setContactOpen(true)} 
        hidden={footerReached}
      />
      <main className="content-wrapper">
        {/* Dark Hero Section */}
        <section ref={heroRef} id="home" className="parallax-section parallax-section--hero">
          <HeroSection onIntroComplete={handleIntroComplete} />
        </section>
        
        {/* Continuous White Content Block */}
        <div className="white-content-block">
          <section className="parallax-section parallax-section--card-shift">
            <CardShiftSection />
          </section>


          <section id="design" className="parallax-section parallax-section--design">
            <DesignSpacesSection />
          </section>
          
          <section ref={projectsRef} id="projects" className="parallax-section parallax-section--projects">
            <ProjectsSection />
          </section>
          
          <section className="parallax-section parallax-section--works">
            <WorksSection />
          </section>

          <section ref={clientsRef} className="parallax-section parallax-section--clients">
            <ClientsSection />
          </section>
        </div>
      </main>
      <div ref={footerRef} className="parallax-section--footer">
        <Footer onContactClick={() => setContactOpen(true)} />
      </div>

      <ContactSidebar isOpen={contactOpen} onClose={() => setContactOpen(false)} />
    </SmoothScroll>
  );
};

export default Homepage;
