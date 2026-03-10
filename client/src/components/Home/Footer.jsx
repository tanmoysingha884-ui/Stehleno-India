import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Footer.css';

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const footerRef = useRef(null);
  const contentRef = useRef(null);
  const watermarkRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax — footer content slides up as you scroll into it
      gsap.fromTo(
        contentRef.current,
        { y: 80 },
        {
          y: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top bottom',
            end: 'top 30%',
            scrub: 1.5,
          },
        }
      );

      // Watermark parallax — moves up slower for depth
      gsap.fromTo(
        watermarkRef.current,
        { y: 100 },
        {
          y: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top bottom',
            end: 'bottom bottom',
            scrub: 2,
          },
        }
      );

      // Fade-in content elements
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
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 80%',
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer className="footer" ref={footerRef} id="contact">
      <div className="footer__content" ref={contentRef}>
        <div className="footer__inner">
          {/* Two-column layout */}
          <div className="footer__grid">
            {/* LEFT — Contact info */}
            <div className="footer__left">
              <div className="footer__animate">
                <a href="mailto:hello@kovantra.com" className="footer__email-link" id="footer-email">
                  Hello@kovantra.com
                </a>
              </div>

              <div className="footer__details footer__animate">
                <a href="tel:+910000000000" className="footer__detail" id="footer-phone">
                  +91 0000 000 000
                </a>
                <span className="footer__detail" id="footer-address">
                  123 Design St, Mumbai, India
                </span>
              </div>

              <div className="footer__socials footer__animate">
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="footer__social-link" id="footer-instagram">
                  Instagram <span className="footer__arrow">↗</span>
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="footer__social-link" id="footer-linkedin">
                  LinkedIn <span className="footer__arrow">↗</span>
                </a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="footer__social-link" id="footer-twitter">
                  Twitter <span className="footer__arrow">↗</span>
                </a>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="footer__social-link" id="footer-facebook">
                  Facebook <span className="footer__arrow">↗</span>
                </a>
              </div>
            </div>

            {/* CENTER — Navigation */}
            <div className="footer__center">
              <div className="footer__nav footer__animate">
                <span className="footer__nav-label">Navigation</span>
                <div className="footer__nav-links">
                  <a href="#home" className="footer__nav-link">Home</a>
                  <a href="#works" className="footer__nav-link">Projects</a>
                  <a href="#about" className="footer__nav-link">About Us</a>
                  <a href="#contact" className="footer__nav-link">Contact</a>
                </div>
              </div>
            </div>

            {/* RIGHT — Tagline + CTA (extreme right) */}
            <div className="footer__right">
              <div className="footer__tagline footer__animate">
                <p>
                  Crafting timeless architectural spaces that inspire, endure,
                  and transform the way people experience the world.
                </p>
              </div>

              <div className="footer__cta-block footer__animate">
                <span className="footer__cta-label">Ready to build?</span>
                <a href="#contact" className="footer__cta-btn" id="footer-cta">
                  Start a Project
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M7 17L17 7M17 7H7M17 7V17" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Large Watermark — centered */}
        <div className="footer__watermark" ref={watermarkRef}>
          <span>Kovantra</span>
        </div>

        {/* Bottom bar */}
        <div className="footer__bottom">
          <div className="footer__bottom-inner">
            <span className="footer__copyright">© 2026 Kovantra. All rights reserved.</span>
            <a href="#" className="footer__bottom-link">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
