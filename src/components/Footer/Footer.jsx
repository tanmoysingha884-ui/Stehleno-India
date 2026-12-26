/**
 * Footer Component: the global bottom section.
 *
 * Styling is Tailwind utilities (there is no Footer.css). GSAP reveals the
 * `.footer__animate` blocks on scroll; that class is kept as a bare marker.
 * `disableScrollTrigger` skips the reveal for pages that show the footer inside
 * a pinned timeline (About).
 */
import { useEffect, useRef } from 'react';
import { NavLink } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import RollingText from '../RollingText';

gsap.registerPlugin(ScrollTrigger);

const SOCIALS = [
  {
    name: 'Instagram',
    href: 'https://instagram.com',
    hover:
      'hover:bg-[radial-gradient(circle_at_30%_107%,#fdf497_0%,#fdf497_5%,#fd5949_45%,#d6249f_60%,#285AEB_90%)]',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
    ),
  },
  {
    name: 'LinkedIn',
    href: 'https://linkedin.com',
    hover: 'hover:bg-[#0A66C2]',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
    ),
  },
  {
    name: 'Facebook',
    href: 'https://facebook.com',
    hover: 'hover:bg-[#1877F2]',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M22.675 0H1.325C.593 0 0 .593 0 1.325v21.351C0 23.407.593 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.323-.593 1.323-1.325V1.325C24 .593 23.407 0 22.675 0z"/></svg>
    ),
  },
  {
    name: 'X',
    href: 'https://x.com',
    hover: 'hover:bg-black',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"/></svg>
    ),
  },
];

const NAV = [
  { to: '/', label: 'Home' },
  { to: '/project', label: 'Projects' },
  { to: '/service', label: 'Services' },
  { to: '/about', label: 'About' },
];

const LABEL_CLASS =
  'mb-2 block font-logo text-[0.9rem] font-semibold uppercase tracking-[0.3em] text-[#f5f1f1] max-[480px]:text-[0.82rem] max-[480px]:tracking-[0.2em]';

const Footer = ({ onContactClick, disableScrollTrigger = false }) => {
  const footerRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    if (disableScrollTrigger) {
      gsap.set(contentRef.current, { y: 0 });
      gsap.set(contentRef.current.querySelectorAll('.footer__animate'), { y: 0, opacity: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        { y: 80 },
        {
          y: 0,
          ease: 'none',
          scrollTrigger: { trigger: footerRef.current, start: 'top bottom', end: 'top 30%', scrub: 1.5 },
        },
      );

      const items = contentRef.current.querySelectorAll('.footer__animate');
      gsap.fromTo(
        items,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: footerRef.current, start: 'top 80%' },
        },
      );
    }, footerRef);

    return () => ctx.revert();
  }, [disableScrollTrigger]);

  return (
    <footer
      ref={footerRef}
      id="contact"
      data-nav-theme="dark"
      className="relative overflow-hidden bg-[#0a0a0a]"
    >
      <div ref={contentRef} className="will-change-transform">
        <div className="mx-auto max-w-[1820px] px-[clamp(1.5rem,4vw,5.5rem)] pb-[clamp(2rem,4vh,4rem)] pt-5 max-[1200px]:px-10 max-[1200px]:pb-12 max-[680px]:px-6 max-[680px]:py-12 max-[360px]:px-4 max-[360px]:py-10">
          <div className="mb-[clamp(5rem,10vh,8rem)] grid grid-cols-[1.8fr_1fr_1fr] items-start gap-[clamp(2rem,4vw,5rem)] max-[1200px]:gap-x-8 max-[1200px]:gap-y-12 max-[900px]:grid-cols-2 max-[900px]:gap-x-8 max-[900px]:gap-y-16 max-[680px]:grid-cols-1 max-[680px]:gap-14">

            {/* COLUMN 1: Contact */}
            <div className="flex w-full min-w-0 flex-col gap-6 justify-self-start">
              <div className="footer__animate">
                <span className={LABEL_CLASS}>Contact</span>
                <a
                  href="mailto:info@stehlenoindia.com"
                  className="max-w-full font-logo text-[clamp(1.4rem,3vw,3rem)] font-medium leading-none tracking-[-0.02em] text-white [overflow-wrap:anywhere] transition-opacity duration-300 hover:opacity-70 max-[480px]:text-[1.6rem]"
                >
                  info@stehlenoindia.com
                </a>
                <div className="mt-6 [&>p]:mb-[0.8rem] [&>p]:font-sans [&>p]:text-base [&>p]:font-light [&>p]:leading-[1.6] [&>p]:text-white max-[360px]:[&>p]:text-[0.88rem]">
                  <p> +91 90882 67577</p>
                  <p> 033 4803 6545</p>
                  <p>CO : AH-76, Saltlake, Sector II, Bidhannagar, Kolkata- 700091</p>
                </div>
              </div>

              <div className="footer__animate mt-8 flex flex-wrap gap-[clamp(1rem,2.5vw,2rem)] max-[680px]:mt-6 max-[680px]:gap-4">
                {SOCIALS.map((s) => (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.name}
                    className={`flex h-[42px] w-[42px] items-center justify-center rounded-full bg-white text-[#0a0a0a] transition-all duration-[400ms] ease-expo hover:-translate-y-1 hover:scale-110 hover:text-white max-[480px]:h-[38px] max-[480px]:w-[38px] ${s.hover}`}
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* COLUMN 2: Navigation */}
            <div className="flex w-full min-w-0 flex-col items-start gap-6 text-left">
              <div className="footer__animate">
                <span className={LABEL_CLASS}>Navigation</span>
                <div className="flex w-full flex-col items-start gap-[0.8rem]">
                  {NAV.map((n) => (
                    <NavLink
                      key={n.to}
                      to={n.to}
                      className={({ isActive }) =>
                        `font-logo text-[0.95rem] font-light tracking-[0.05em] text-[#eeeaea] no-underline transition-all duration-300 hover:translate-x-[5px] hover:text-white ${
                          isActive ? 'border-b-2 border-[#555] pb-0.5 font-medium !text-white' : ''
                        }`
                      }
                    >
                      {n.label}
                    </NavLink>
                  ))}
                  <button
                    onClick={onContactClick}
                    className="cursor-pointer border-0 bg-transparent p-0 text-left font-logo text-[0.95rem] font-light tracking-[0.05em] text-[#eeeaea] outline-none transition-all duration-300 hover:translate-x-[5px] hover:text-white"
                  >
                    Contact
                  </button>
                </div>
              </div>
            </div>

            {/* COLUMN 3: CTA */}
            <div className="flex w-full min-w-0 flex-col items-start gap-[0.8rem] text-left max-[900px]:col-span-full max-[900px]:border-t max-[900px]:border-white/[0.05] max-[900px]:pt-8 max-[680px]:pt-6">
              <div className="footer__animate">
                <span className={LABEL_CLASS}>Ready to build?</span>
                <button
                  onClick={onContactClick}
                  className="group inline-flex w-fit items-center gap-4 border-0 bg-white px-[0.9rem] py-[0.7rem] font-logo text-base font-medium uppercase tracking-[0.05em] text-[#0a0a0a] transition-all duration-[400ms] ease-expo hover:-translate-y-[3px] hover:shadow-[0_10px_30px_rgba(255,255,255,0.1)]"
                >
                  <RollingText>Start a Project</RollingText>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <path d="M7 17L17 7M17 7H7M17 7V17" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          <div className="footer__animate mt-32 text-center max-[900px]:mt-24 max-[480px]:mt-16">
            <h2 className="whitespace-nowrap font-logo text-[clamp(2.5rem,5.5vw,10rem)] font-extrabold uppercase leading-none tracking-[0.05em] text-white max-[480px]:whitespace-normal max-[480px]:text-[clamp(2.5rem,12vw,4.5rem)] max-[480px]:leading-[1.1]">
              STEHLENO INDIA
            </h2>
          </div>
        </div>

        <div className="mx-auto max-w-[1820px] border-t border-white/10 px-[clamp(1.5rem,4vw,5.5rem)] py-8 max-[680px]:px-6 max-[680px]:py-6 max-[480px]:px-[1.2rem] max-[360px]:px-4 max-[360px]:py-5">
          <div className="flex flex-row flex-wrap items-center justify-between gap-8 text-left max-[680px]:flex-col max-[680px]:items-center max-[680px]:justify-center max-[680px]:gap-4 max-[680px]:text-center">
            <span className="font-sans text-[0.95rem] font-light tracking-[0.02em] text-white/60 max-[480px]:text-[0.85rem] max-[360px]:text-[0.8rem]">
              © 2026 STEHLENO INDIA. All rights reserved.
            </span>
            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              className="font-sans text-[0.95rem] font-light tracking-[0.02em] text-white/60 no-underline transition-colors duration-300 hover:text-white max-[480px]:text-[0.85rem] max-[360px]:text-[0.8rem]"
            >
              Privacy Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
