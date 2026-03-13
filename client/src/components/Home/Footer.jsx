import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Footer.css';

gsap.registerPlugin(ScrollTrigger);

const Footer = ({ onContactClick }) => {
  const footerRef = useRef(null);
  const contentRef = useRef(null);
  const watermarkRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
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
    <footer className="footer" ref={footerRef} id="contact" data-nav-theme="dark">
      <div className="footer__content" ref={contentRef}>
        <div className="footer__inner">
          <div className="footer__grid">
            <div className="footer__column footer__column--contact footer__animate">
              <span className="footer__label">Contact</span>
              <a href="mailto:hello@kovantra.com" className="footer__email-link">
                Hello@kovantra.com
              </a>
              <div className="footer__details">
                <p>+91 0000 000 000</p>
                <p>123 Design St, Mumbai, India</p>
              </div>
              <div className="footer__socials">
                {[
                  { 
                    name: 'Instagram', 
                    path: "iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAACXBIWXMAAAsTAAALEwEAmpwYAAAB8UlEQVR4nO2Vv0scURSFv3mv2Z2dVRZRE9YIKmSllVhaCBaWptBCSBvBf9BC/0MLOwsL7fRPsBAEGws7S0XRRm0SRVRE/T6fFyMug67rm5kZ7I8D982decO99547gKAgKAgKgoKgICgcW8TIdl2S7G7YfUhWJTsgeR+E7Ldks2QXfU99uifZsWSTfR4I2e/7vEn+V95iU33n6vM62UvJ3gXhDshGg0C9vK36XitI9l7yof8b7B/JnpTva9X9u67pZMm6O7K7ku2vsh8vWbdUnyv133dfP5NclWyxD1skm66yf8k6v78FybI9F0+PJDf9E6jW6H83SjZf6mOn6P1GvV9N/O3mF4L238hWy0C8539vVp/9T7mE0O193NfyInh3f3/3oOfyWjS333u/M738S68D8K7/6LmuJ54F4F3/0UvOveSivI6S3ZbsqGT9E7B3W7YhWR/r/zX95W6RzT3n8pS8G7/7M9VnrE8H76+R9Zp87v8C+3vynX3K6D6H4N353UeSz6U+Rj8D8K7z6T7S+vAn8G/9u/Vz2WfvzL+8R8OofN/jP9QnSdf13E8D786PnvG47+W76vN96mP2NQf2fE++p89eB++6v/tc8iFv6AWDX8Ff8F8IgoKgICgcVf4COoW3WIn7+Y4AAAAASUVORK5CYII=", // Note: I'll use real SVG path strings
                    icon: (color) => (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                      </svg>
                    )
                  },
                  { 
                    name: 'LinkedIn', 
                    icon: (color) => (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                        <rect x="2" y="9" width="4" height="12"></rect>
                        <circle cx="4" cy="4" r="2"></circle>
                      </svg>
                    )
                  },
                  { 
                    name: 'Twitter', 
                    icon: (color) => (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
                      </svg>
                    )
                  }
                ].map((social) => (
                  <a key={social.name} href={`https://${social.name.toLowerCase()}.com`} className="footer__social-icon" aria-label={social.name}>
                    {social.icon('currentColor')}
                  </a>
                ))}
              </div>
            </div>

            <div className="footer__column footer__column--nav footer__animate">
              <span className="footer__label">Navigation</span>
              <div className="footer__nav-list">
                <a href="#home">Home</a>
                <a href="#design">Design</a>
                <a href="#projects">Project</a>
                <button 
                  onClick={(e) => {
                    e.preventDefault();
                    onContactClick();
                  }}
                  className="footer__nav-btn"
                >
                  Contact
                </button>
              </div>
            </div>

            <div className="footer__column footer__column--cta footer__animate">
              <span className="footer__label">Ready to build?</span>
              <button 
                onClick={(e) => {
                  e.preventDefault();
                  onContactClick();
                }} 
                className="footer__cta-btn"
              >
                Start a Project
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M7 17L17 7M17 7H7M17 7V17" />
                </svg>
              </button>
            </div>
          </div>

          <div className="footer__brand-center footer__animate">
            <h2 className="footer__brand-text">Kovantra</h2>
          </div>
        </div>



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
