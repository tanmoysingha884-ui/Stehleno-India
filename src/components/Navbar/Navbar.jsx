/**
 * Global Navigation.
 *
 * Styling is Tailwind utilities (there is no Navbar.css). Behaviour:
 *  1. Theme probing — reads `[data-nav-theme]` / bg brightness under the bar and
 *     flips link/CTA colour (`overLight`).
 *  2. GSAP entrance — logo / links / CTA fade in once `introComplete`.
 *  3. Full-screen mobile overlay with scroll-lock.
 *
 * `.navbar` class and `#navbar-logo` id are kept as external hooks (Project page
 * hides the bar on scroll; the homepage intro animates its logo into place).
 */
import { useEffect, useRef, useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import RollingText from '../RollingText';
import logo from '../../assets/images/stehleno-logo.png';

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Projects', href: '/project' },
  { label: 'Services', href: '/service' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

/**
 * `heroless` — pages without a full-height hero (e.g. a project's gallery) want
 * the blurred bar to appear as soon as the page scrolls, not after a viewport.
 */
const Navbar = ({ introComplete, onContactClick, hidden, heroless = false }) => {
  const navRef = useRef(null);
  const logoRef = useRef(null);
  const linksRef = useRef([]);
  const ctaRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [overLight, setOverLight] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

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

        const style = window.getComputedStyle(el);
        const bg = style.backgroundColor;
        if (bg && bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent' && bg !== 'rgb(0, 0, 0)') {
          const rgb = bg.match(/\d+/g);
          if (rgb && rgb.length >= 3) {
            const brightness = (parseInt(rgb[0]) * 299 + parseInt(rgb[1]) * 587 + parseInt(rgb[2]) * 114) / 1000;
            return brightness > 210 ? 'light' : 'dark';
          }
        }
      }
      return null;
    };

    let ticking = false;
    const measure = () => {
      ticking = false;
      setOverLight(getThemeUnderNavbar() === 'light');
      // Transparent while the hero fills the viewport; blurred panel once the
      // page has scrolled roughly a full screen past it. Heroless pages switch
      // to the blurred bar as soon as they leave the very top.
      setScrolled(window.scrollY > (heroless ? 40 : window.innerHeight - 120));
    };
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(measure);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    measure();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [location.pathname, heroless]);

  useEffect(() => {
    if (!introComplete) return;
    const ctx = gsap.context(() => {
      gsap.to(logoRef.current, { opacity: 1, duration: 0.3 });
      gsap.to(linksRef.current.filter(Boolean), {
        opacity: 1, y: 0, duration: 0.5, stagger: 0.06, ease: 'power3.out', delay: 0.05,
      });
      gsap.to(ctaRef.current, { opacity: 1, y: 0, duration: 0.5, delay: 0.2 });
    }, navRef);
    return () => ctx.revert();
  }, [introComplete]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 1024) setMenuOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  useEffect(() => {
    // Fixed elements mis-position under a transformed ancestor — clear any GSAP
    // transform on the bar while the full-screen menu is open.
    if (menuOpen && navRef.current) {
      gsap.set(navRef.current, { yPercent: 0, autoAlpha: 1, clearProps: 'transform' });
    }
  }, [menuOpen]);

  const linkText = overLight ? 'text-[#0a0a0a]' : 'text-white';

  return (
    <nav
      ref={navRef}
      id="main-navbar"
      className={`navbar fixed inset-x-0 top-0 z-[2000] py-3 transition-[opacity,transform,background-color,border-color] duration-[250ms] ease-expo max-lg:py-2 max-[600px]:py-[0.35rem] ${
        introComplete ? 'opacity-100' : 'pointer-events-none opacity-0'
      } ${
        scrolled && !menuOpen
          ? `backdrop-blur-md ${overLight ? 'border-b border-black/5 bg-white/70 shadow-[0_1px_24px_rgba(0,0,0,0.07)]' : 'border-b border-white/10 bg-[#0a0a0a]/60'}`
          : 'border-b border-transparent bg-transparent'
      } ${hidden && !menuOpen ? '!pointer-events-none -translate-y-5 !opacity-0' : ''} ${
        menuOpen ? '!transform-none !opacity-100' : ''
      }`}
    >
      <div className="relative m-0 flex max-w-full items-center justify-between px-[clamp(1.5rem,3vw,2.5rem)] max-lg:px-4 max-[600px]:px-[0.8rem]">
        <Link
          to="/"
          ref={logoRef}
          id="navbar-logo"
          aria-label="Stehleno India — home"
          className="flex h-[46px] items-center justify-self-start opacity-0 max-lg:h-10 max-[600px]:h-[34px]"
        >
          <img src={logo} alt="Stehleno India" className="block h-11 w-auto max-lg:h-9 max-[600px]:h-[30px]" />
        </Link>

        {/* DESKTOP LINKS (centered) */}
        <div className="absolute left-1/2 flex -translate-x-1/2 items-center gap-9 max-lg:hidden">
          {NAV_LINKS.map((link, i) => (
            <NavLink
              key={link.label}
              to={link.href}
              ref={(el) => (linksRef.current[i] = el)}
              className="group relative -translate-y-2 rounded-md px-3 py-[0.4rem] opacity-0 no-underline transition-colors"
            >
              <span className="relative inline-grid h-[1.1rem] overflow-hidden">
                <span className={`col-start-1 row-start-1 block text-[0.9rem] font-bold uppercase tracking-[0.1em] transition-transform duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform group-hover:-translate-y-[120%] ${linkText}`}>
                  {link.label}
                </span>
                <span className={`col-start-1 row-start-1 block translate-y-[120%] text-[0.9rem] font-bold uppercase tracking-[0.1em] transition-transform duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform group-hover:translate-y-0 ${linkText}`}>
                  {link.label}
                </span>
              </span>
            </NavLink>
          ))}
        </div>

        <div className="ml-auto flex items-center gap-8 max-lg:hidden">
          <button
            ref={ctaRef}
            onClick={onContactClick}
            className={`group -translate-y-2 cursor-pointer border px-5 py-[0.55rem] text-[0.9rem] font-medium uppercase tracking-[0.1em] opacity-0 outline-none transition-all duration-[250ms] hover:-translate-y-px hover:!bg-[#222] ${
              overLight ? 'border-[#0a0a0a] bg-[#0a0a0a] text-[#f5f2ed]' : 'border-white/15 bg-[#0a0a0a] text-white'
            }`}
          >
            <RollingText>Get in touch</RollingText>
          </button>
        </div>

        {/* HAMBURGER */}
        <button
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Toggle menu"
          className="z-[1001] hidden flex-col gap-1.5 border-0 bg-transparent p-2 max-lg:flex max-[600px]:gap-[5px] max-[600px]:p-1.5"
        >
          <span className={`block h-[1.5px] w-6 origin-center transition-all duration-[250ms] max-[600px]:w-[22px] ${overLight ? 'bg-[#0c0c0c]' : 'bg-white'} ${menuOpen ? 'translate-x-[2.5px] translate-y-[2.5px] rotate-45' : ''}`} />
          <span className={`block h-[1.5px] w-6 origin-center transition-all duration-[250ms] max-[600px]:w-[22px] ${overLight ? 'bg-[#0c0c0c]' : 'bg-white'} ${menuOpen ? 'translate-x-[2.5px] -translate-y-[2.5px] -rotate-45' : ''}`} />
        </button>
      </div>

      {/* MOBILE OVERLAY */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-[2000] flex min-h-[100dvh] flex-col items-start justify-start gap-6 overflow-y-auto bg-[#0a0a0a] px-[10%] pb-10 pt-[120px] transition-opacity duration-[400ms] ease-expo max-[600px]:justify-center max-[600px]:gap-5 max-[600px]:py-12 ${
          menuOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        {NAV_LINKS.map((link, i) => (
          <NavLink
            key={link.label}
            to={link.href}
            onClick={() => setMenuOpen(false)}
            style={{ transitionDelay: menuOpen ? `${0.1 + i * 0.08}s` : '0s' }}
            className={({ isActive }) =>
              `block font-logo text-[clamp(3rem,12vw,4.5rem)] font-medium normal-case leading-none tracking-[-2px] transition-[opacity,transform,color] duration-[800ms] ease-expo hover:!translate-x-[10px] hover:text-white/50 hover:![transition-delay:0s] max-lg:text-[clamp(2.5rem,10vw,3.5rem)] max-[600px]:text-[clamp(2.2rem,12vw,3rem)] max-[360px]:text-[1.8rem] ${
                menuOpen ? 'translate-y-0 opacity-100' : 'translate-y-[30px] opacity-0'
              } ${isActive ? '!font-bold !text-[#1a1a1a]' : 'text-white'}`
            }
          >
            {link.label}
          </NavLink>
        ))}
        <button
          onClick={() => { setMenuOpen(false); onContactClick(); }}
          style={{ transitionDelay: menuOpen ? '0.5s' : '0s' }}
          className={`mt-8 cursor-pointer rounded-[40px] border-0 bg-white px-12 py-[1.2rem] font-logo text-base font-semibold uppercase tracking-[0.1em] text-black transition-[opacity,transform,background] duration-[800ms] ease-expo hover:!-translate-y-0.5 hover:bg-[#e0e0e0] max-lg:mt-6 max-[600px]:px-8 max-[600px]:py-4 max-[600px]:text-[0.85rem] max-[360px]:text-xs max-[360px]:tracking-[0.1em] ${
            menuOpen ? 'translate-y-0 opacity-100' : 'translate-y-[30px] opacity-0'
          }`}
        >
          Get in touch
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
