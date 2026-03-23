import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import './Navbar.css';
import logo from '../../assets/images/stehleno-logo.png';

const Navbar = ({ introComplete, onContactClick, hidden }) => {
  const navRef = useRef(null);
  const logoRef = useRef(null);
  const linksRef = useRef([]);
  const ctaRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [overLight, setOverLight] = useState(false);

  useEffect(() => {
    const getThemeUnderNavbar = () => {
      const navEl = navRef.current;
      const navRect = navEl?.getBoundingClientRect();

      const probeX = window.innerWidth / 2;
      const probeY = navRect
        ? Math.min(window.innerHeight - 1, Math.max(0, navRect.bottom + 1))
        : 40;

      const elements = typeof document.elementsFromPoint === 'function'
        ? document.elementsFromPoint(probeX, probeY)
        : [document.elementFromPoint(probeX, probeY)].filter(Boolean);

      for (const el of elements) {
        if (!el) continue;
        if (navEl && navEl.contains(el)) continue;
        const themed = el.closest?.('[data-nav-theme]');
        if (themed) return themed.getAttribute('data-nav-theme');
      }

      return null;
    };

    const handleScroll = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 50);
      setPastHero(scrollY > window.innerHeight * 0.8);

      const theme = getThemeUnderNavbar();
      setOverLight(theme === 'light');
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!introComplete) return;

    const ctx = gsap.context(() => {
      gsap.to(logoRef.current, {
        opacity: 1,
        duration: 0.3,
        ease: 'power2.out',
      });

      gsap.to(linksRef.current.filter(Boolean), {
        opacity: 1,
        y: 0,
        duration: 0.5,
        stagger: 0.06,
        ease: 'power3.out',
        delay: 0.05,
      });

      gsap.to(ctaRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: 'power3.out',
        delay: 0.2,
      });
    }, navRef);

    return () => ctx.revert();
  }, [introComplete]);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Projects', href: '#projects' },
    { label: 'Services', href: '#services' },
    { label: 'About ', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`navbar ${scrolled ? 'scrolled' : ''} ${introComplete ? 'visible' : ''} ${pastHero ? 'past-hero' : ''} ${overLight ? 'navbar--dark' : ''} ${hidden ? 'navbar--hidden' : ''}`}
      ref={navRef}
      id="main-navbar"
    >
      <div className="navbar__inner">
        <a href="/" className="navbar__logo" ref={logoRef} id="navbar-logo">
          <img src={logo} alt="Stehleno India" className="navbar__logo-img" />
        </a>

        <div className="navbar__right-group">
          <div className={`navbar__links`}>
            {navLinks.map((link, i) => {
              const isContact = link.label === 'Contact';
              return (
                <a
                  key={link.label}
                  href={link.href}
                  className="navbar__link"
                  ref={(el) => (linksRef.current[i] = el)}
                  id={`nav-link-${link.label.toLowerCase().replace(/\s/g, '-')}`}
                  onClick={(e) => {
                    if (isContact) {
                      e.preventDefault();
                      onContactClick();
                    }
                  }}
                >
                  <span className="navbar__link-text">{link.label}</span>
                </a>
              );
            })}
          </div>

          <button
            onClick={(e) => {
              e.preventDefault();
              onContactClick();
            }}
            className="navbar__cta"
            ref={ctaRef}
            id="nav-cta-enquire"
          >
            Get in touch
          </button>
        </div>

        <button
          className={`navbar__hamburger ${menuOpen ? 'active' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          id="navbar-hamburger"
        >
          <span />
          <span />
        </button>
      </div>

      <div className={`navbar__mobile-menu ${menuOpen ? 'open' : ''}`} id="mobile-menu">
        {navLinks.map((link) => {
          const isContact = link.label === 'Contact';
          return (
            <a
              key={link.label}
              href={link.href}
              className="navbar__mobile-link"
              onClick={(e) => {
                setMenuOpen(false);
                if (isContact) {
                  e.preventDefault();
                  onContactClick();
                }
              }}
            >
              {link.label}
            </a>
          );
        })}
        <button 
          className="navbar__mobile-cta" 
          onClick={(e) => {
            e.preventDefault();
            setMenuOpen(false);
            onContactClick();
          }}
        >
          Get in touch
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
