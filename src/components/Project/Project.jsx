/**
 * Component: Project — /project
 *
 * Pinned cinematic hero image row (from the Drive "Hero Project" folder), then an
 * alphabetical grid of projects. Each card links to /project/<slug>. Content is
 * fetched live from Google Drive (see src/lib/driveProjects.js); bundled
 * placeholders show when Drive is unconfigured or unreachable.
 *
 * GSAP selector markers kept: project-header, project-title, hero-cta-container,
 * project-grid-section, project-grid, grid-item, project-grid-cta, cta-content.
 */
import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useDriveProjects } from '../../hooks/useDriveProjects';
import { FALLBACK_CTA_IMAGE } from './projectsFallback';
import RollingText from '../RollingText';

gsap.registerPlugin(ScrollTrigger);

const Project = () => {
  const { projects, heroImages } = useDriveProjects();
  const heroStrip = heroImages.slice(0, 8);
  const ctaBg = projects[0]?.cover || heroImages[0] || FALLBACK_CTA_IMAGE;

  const heroRef = useRef(null);
  const pageRef = useRef(null);
  const heroContentRef = useRef(null);
  const rowItemsRef = useRef([]);
  const gridItemsRef = useRef([]);

  useEffect(() => {
    // A back-navigation can land here mid-scroll; start from a known baseline so
    // the scrubbed hero timeline below measures against y=0.
    window.scrollTo(0, 0);

    const ctx = gsap.context(() => {
      const gridItems = gridItemsRef.current.filter(Boolean);
      const header = heroContentRef.current?.querySelector('.project-header');
      const rowItems = rowItemsRef.current.filter(Boolean);
      const spans = gsap.utils.toArray('.project-title span', heroRef.current);

      // The strip is visible by default (see markup). Only the scrubbed hero
      // timeline below touches its opacity, so a remount can never leave it
      // blank. Give it a gentle entrance with `from` (leaves it fully visible
      // when done) rather than gating visibility on the intro completing.
      gsap.set(rowItems, { autoAlpha: 1 });
      gsap.timeline({ delay: 0.3, defaults: { ease: 'expo.out', duration: 1.2 } })
        .to(spans, { autoAlpha: 1, y: 0, stagger: 0.15 })
        .to('.hero-cta-container', { autoAlpha: 1, y: 0, duration: 1.0 }, '-=1.0')
        .from(rowItems, { y: 40, scale: 0.96, stagger: 0.08, duration: 1.5 }, '-=1.0');

      const isMobile = window.innerWidth < 768;

      const tl = gsap.timeline({
        scrollTrigger: { trigger: heroRef.current, start: 'top top', end: 'bottom top', scrub: 1, invalidateOnRefresh: true },
      });
      if (header) {
        tl.fromTo(header, { opacity: 1, y: 0, immediateRender: false }, { opacity: 0, y: -80, duration: 0.4, ease: 'power1.inOut' }, 0.1);
      }
      if (rowItems.length) {
        tl.fromTo(rowItems,
          { y: 0, scale: 1, opacity: 1, immediateRender: false },
          { y: '25vh', scale: 1.6, opacity: 0, stagger: { amount: 0.2 }, duration: 1, ease: 'power1.inOut' },
          0);
      }

      gridItems.forEach((item) => {
        gsap.fromTo(item,
          { opacity: 0, y: isMobile ? 24 : 48 },
          {
            opacity: 1, y: 0,
            scrollTrigger: { trigger: item, start: isMobile ? 'top 96%' : 'top 92%', end: isMobile ? 'top 86%' : 'top 78%', scrub: 0.4 },
          });
      });

      const ctaSection = document.querySelector('.project-grid-cta');
      const ctaContent = document.querySelector('.cta-content');
      if (ctaSection) {
        gsap.fromTo(ctaSection, { x: '-10%', opacity: 0 },
          { x: '0%', opacity: 1, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: '.project-grid-cta', start: 'top 85%', toggleActions: 'play none none reverse' } });
        if (ctaContent) {
          gsap.fromTo(ctaContent.children, { opacity: 0, y: 40 },
            { opacity: 1, y: 0, stagger: 0.12, ease: 'power3.out', duration: 0.8, scrollTrigger: { trigger: '.project-grid-cta', start: 'top 75%', end: 'top 30%', toggleActions: 'play none none reverse' } });
        }
      }

      // Refresh on the next frame — after layout has settled from the remount —
      // so trigger start/end are measured correctly.
      requestAnimationFrame(() => ScrollTrigger.refresh());
    }, pageRef);

    return () => ctx.revert();
  }, [projects.length, heroImages.length]);

  return (
    <div ref={pageRef} data-nav-theme="light" className="project-page relative min-h-screen w-full overflow-x-hidden bg-white font-sans">
      <section
        ref={heroRef}
        className="project-hero relative flex w-full flex-col overflow-hidden bg-white h-screen max-lg:h-[90vh] max-md:block! max-md:h-auto! max-md:min-h-[40vh]!"
      >
        <div ref={heroContentRef} className="flex w-full flex-1 flex-col">
          <div className="project-header flex flex-1 flex-col items-center justify-center px-3 pt-[15vh] text-center max-lg:px-5 max-lg:pt-[12vh] max-md:min-h-[40vh]! max-md:px-5! max-md:pt-[10vh]! max-md:pb-[4vh]! max-[480px]:min-h-[35vh]! max-[480px]:px-4! max-[480px]:pt-[8vh]! max-[480px]:pb-[3vh]!">
            <h1 className="project-title m-0 mb-2.5 flex flex-col items-center text-center text-[#1a1a1a]">
              <span className="block w-full text-center font-logo text-[clamp(1.6rem,5.5vw,7.5rem)] font-extrabold uppercase leading-[0.85] tracking-[-0.05em] opacity-0 invisible max-lg:text-[clamp(2.5rem,6vw,5rem)] max-md:visible! max-md:text-[clamp(2rem,9vw,3rem)]! max-md:leading-[1.15]! max-md:tracking-[-0.02em]! max-md:opacity-100! max-[480px]:text-[clamp(1.6rem,8vw,2.5rem)]! max-[375px]:text-2xl!">
                FORGING EXTRAORDINARY SPACES
              </span>
            </h1>
            <div className="hero-cta-container mt-10 mb-6 flex translate-y-5 justify-center opacity-0 max-md:hidden!">
              <button
                onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
                className="group relative flex items-center justify-center gap-3 overflow-hidden rounded border-0 bg-[#0c0c0c] px-12 py-4 text-[0.82rem] font-bold uppercase tracking-[0.15em] text-white transition-all duration-[400ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] hover:-translate-y-0.5 hover:bg-[#1a1a1a] hover:shadow-[0_8px_20px_rgba(0,0,0,0.3)] before:absolute before:inset-y-0 before:-left-full before:h-full before:w-full before:bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.2),transparent)] before:transition-[left] before:duration-500 hover:before:left-full max-lg:px-10 max-lg:py-3.5 max-lg:text-xs"
              >
                <RollingText className="relative z-[1]">EXPLORE PROJECTS</RollingText>
              </button>
            </div>
          </div>

          <div className="project-row grid w-full shrink-0 grid-flow-col auto-cols-fr gap-2 px-3 max-md:hidden">
            {heroStrip.map((src, i) => (
              <div
                key={`row-${i}`}
                ref={(el) => (rowItemsRef.current[i] = el)}
                className="relative h-[44vh] min-h-75 overflow-hidden bg-[#e8e6e1] max-lg:h-85 max-lg:min-h-70"
              >
                <img
                  src={src}
                  alt={`Featured project ${i + 1}`}
                  decoding="async"
                  fetchPriority={i < 3 ? 'high' : 'low'}
                  className="absolute inset-0 block h-full w-full object-cover object-center will-change-transform transform-[translateZ(0)] backface-hidden"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="project-grid-section relative bg-white pt-5 pb-0 max-[480px]:pt-4!">
        <div className="project-grid mx-auto grid w-full max-w-full grid-cols-4 gap-1 px-[6vw] max-lg:grid-cols-3 max-lg:px-8 max-md:grid-cols-2 max-md:px-4">
          {projects.map((project, i) => (
            <Link
              key={project.slug}
              to={`/project/${project.slug}`}
              ref={(el) => { if (el) gridItemsRef.current[i] = el; }}
              className="grid-item group relative block aspect-square cursor-default overflow-hidden bg-gray-200"
            >
              <img
                src={project.cover}
                alt={project.name}
                loading="lazy"
                decoding="async"
                className="block h-full w-full object-cover object-center transition-transform duration-[600ms] ease-[cubic-bezier(0.23,1,0.32,1)] will-change-transform transform-[translateZ(0)] backface-hidden group-hover:scale-105"
              />

              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] translate-y-2 bg-[linear-gradient(to_top,rgba(0,0,0,0.8),transparent)] p-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 max-md:p-3">
                <span className="block font-logo text-[0.95rem] font-semibold capitalize leading-tight text-white max-md:text-[0.8rem]">
                  {project.name}
                </span>
                {project.year && (
                  <span className="mt-0.5 block text-[0.7rem] font-medium uppercase tracking-[0.15em] text-white/70">
                    {project.year}
                  </span>
                )}
              </div>
            </Link>
          ))}
        </div>

        <div
          className="project-grid-cta relative mt-[120px] flex h-[80vh] min-h-[500px] w-full flex-col items-center justify-center overflow-hidden bg-cover bg-center text-center text-white opacity-0 will-change-[transform,opacity] transform-[translateZ(0)] backface-hidden max-lg:mt-20 max-lg:h-[70vh] max-lg:min-h-[450px] max-lg:px-5 max-lg:py-[60px] max-md:mt-[60px] max-md:h-[60vh] max-md:min-h-[400px] max-md:px-5 max-md:py-10 max-[480px]:mt-10 max-[480px]:h-[50vh] max-[480px]:min-h-[350px] max-[480px]:px-4 max-[480px]:py-[30px]"
          style={{ backgroundImage: `url(${ctaBg})` }}
        >
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(44,42,39,0.45),rgba(28,26,23,0.85))]" />
          <div className="cta-content relative text-[#f7f4ec]">
            <span className="mb-6 block text-[0.75rem] font-semibold tracking-[0.3em] opacity-85 max-[480px]:mb-4 max-[480px]:text-[0.65rem] max-[480px]:tracking-[0.2em]">
              STAY CONNECTED
            </span>
            <h2 className="mb-5 text-[clamp(2.2rem,5vw,4.2rem)] font-medium tracking-[-0.02em] max-lg:text-[clamp(2rem,5vw,3.5rem)] max-md:mb-4 max-md:text-[clamp(1.8rem,7vw,2.5rem)] max-[480px]:text-[clamp(1.5rem,6vw,2rem)] max-[375px]:text-[1.4rem]">
              HAVE A VISION IN MIND?
            </h2>
            <p className="mx-auto mb-12 max-w-[600px] text-[1.15rem] font-normal leading-[1.6] text-white opacity-85 max-lg:max-w-[500px] max-lg:text-base max-md:mb-8 max-md:text-[0.95rem] max-md:leading-[1.5] max-[480px]:mb-6 max-[480px]:max-w-[90%] max-[480px]:text-[0.85rem] max-[375px]:text-[0.8rem]">
              Let&apos;s craft your next architectural masterpiece with precision engineering and timeless design.
            </p>
            <button
              onClick={() => { window.location.hash = '#contact'; }}
              className="group group/cta inline-flex items-center gap-4 rounded-none bg-white px-12 py-5 text-[0.85rem] font-semibold tracking-[0.1em] text-[#0c0c0c] transition-all duration-[400ms] ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-0.5 hover:bg-[#f7f4ec] hover:px-14 max-lg:px-10 max-lg:py-4 max-lg:text-[0.8rem] max-md:gap-3 max-md:px-8 max-md:py-4 max-md:text-[0.75rem] max-md:hover:px-9 max-[480px]:px-7 max-[480px]:py-3.5 max-[480px]:text-[0.7rem] max-[375px]:px-7 max-[375px]:py-3.5"
            >
              <RollingText>START YOUR PROJECT</RollingText>
              <span className="text-[1.2rem] transition-transform duration-[400ms] group-hover/cta:translate-x-2">→</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Project;
