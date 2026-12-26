import { useEffect, useRef, cloneElement } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ICON_CLASS =
  'h-[clamp(72px,9vw,110px)] w-[clamp(72px,9vw,110px)] text-[#444] transition-colors duration-300 group-hover:text-[#0a0a0a]';

const clientsRow1 = [
  { name: 'Tata Steel', id: 'godrej' },
  { name: 'JSW Steel', id: 'dlf' },
  { name: 'Jindal Steel', id: 'lodha' },
  { name: 'L&T Construction', id: 'shapoorji' },
  { name: 'Reliance Ind.', id: 'lnt' },
];

const clientsRow2 = [
  { name: 'Adani Group', id: 'prestige' },
  { name: 'NHAI', id: 'sobha' },
  { name: 'Indian Railways', id: 'mahindra' },
  { name: 'Airports Authority', id: 'oberoi' },
  { name: 'Amazon Logistics', id: 'brigade' },
];

const BrandIcon = ({ id }) => {
  const icons = {
    godrej: (
      <svg viewBox="0 0 60 60" fill="none" className="clients__icon">
        <path d="M10 30C10 18 18 10 30 10C42 10 50 18 50 30" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M30 10V50" stroke="currentColor" strokeWidth="2.5" />
        <path d="M18 22H42" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <rect x="22" y="30" width="16" height="20" rx="2" stroke="currentColor" strokeWidth="2" />
        <path d="M30 38V42" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    dlf: (
      <svg viewBox="0 0 60 60" fill="none" className="clients__icon">
        <rect x="8" y="18" width="14" height="32" stroke="currentColor" strokeWidth="2.5" />
        <rect x="23" y="10" width="14" height="40" stroke="currentColor" strokeWidth="2.5" />
        <rect x="38" y="24" width="14" height="26" stroke="currentColor" strokeWidth="2.5" />
        <path d="M8 50H52" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    ),
    lodha: (
      <svg viewBox="0 0 60 60" fill="none" className="clients__icon">
        <path d="M10 50L30 10L50 50" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M18 36H42" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M22 44H38" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <circle cx="30" cy="24" r="3" fill="currentColor" />
      </svg>
    ),
    shapoorji: (
      <svg viewBox="0 0 60 60" fill="none" className="clients__icon">
        <path d="M15 50V20L30 10L45 20V50" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
        <rect x="23" y="28" width="14" height="22" stroke="currentColor" strokeWidth="2" />
        <path d="M30 28V50" stroke="currentColor" strokeWidth="1.5" />
        <path d="M23 38H37" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="30" cy="18" r="2.5" stroke="currentColor" strokeWidth="2" />
      </svg>
    ),
    lnt: (
      <svg viewBox="0 0 60 60" fill="none" className="clients__icon">
        <rect x="12" y="22" width="36" height="28" stroke="currentColor" strokeWidth="2.5" />
        <path d="M12 22L30 10L48 22" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
        <rect x="20" y="34" width="8" height="16" stroke="currentColor" strokeWidth="2" />
        <rect x="32" y="30" width="8" height="8" stroke="currentColor" strokeWidth="2" />
        <rect x="32" y="42" width="8" height="8" stroke="currentColor" strokeWidth="2" />
      </svg>
    ),
    prestige: (
      <svg viewBox="0 0 60 60" fill="none" className="clients__icon">
        <circle cx="30" cy="30" r="18" stroke="currentColor" strokeWidth="2.5" />
        <path d="M30 12V48" stroke="currentColor" strokeWidth="2" />
        <path d="M12 30H48" stroke="currentColor" strokeWidth="2" />
        <path d="M18 18L42 42" stroke="currentColor" strokeWidth="1.5" />
        <path d="M42 18L18 42" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
    sobha: (
      <svg viewBox="0 0 60 60" fill="none" className="clients__icon">
        <path d="M10 50H50" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <rect x="14" y="26" width="10" height="24" stroke="currentColor" strokeWidth="2" />
        <rect x="25" y="14" width="10" height="36" stroke="currentColor" strokeWidth="2.5" />
        <rect x="36" y="32" width="10" height="18" stroke="currentColor" strokeWidth="2" />
        <path d="M30 8V14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    ),
    mahindra: (
      <svg viewBox="0 0 60 60" fill="none" className="clients__icon">
        <path d="M10 48L22 20L30 34L38 16L50 48" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M10 48H50" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="30" cy="12" r="3" stroke="currentColor" strokeWidth="2" />
      </svg>
    ),
    oberoi: (
      <svg viewBox="0 0 60 60" fill="none" className="clients__icon">
        <path d="M15 50V18C15 14 22 10 30 10C38 10 45 14 45 18V50" stroke="currentColor" strokeWidth="2.5" />
        <path d="M15 50H45" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M22 50V30" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M30 50V24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M38 50V30" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    brigade: (
      <svg viewBox="0 0 60 60" fill="none" className="clients__icon">
        <path d="M8 50H52" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M14 50V28L30 18L46 28V50" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
        <rect x="24" y="34" width="12" height="16" rx="6" stroke="currentColor" strokeWidth="2" />
        <path d="M20 28H40" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  };
  return icons[id] ? cloneElement(icons[id], { className: ICON_CLASS }) : null;
};

const MarqueeRow = ({ clients, direction = 'left', speed = 30 }) => {
  const doubled = [...clients, ...clients];

  return (
    <div className="group w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <div
        style={{ '--marquee-speed': `${speed}s` }}
        className={`flex w-max items-center gap-[clamp(3rem,6vw,6rem)] will-change-transform group-hover:[animation-play-state:paused] ${
          direction === 'right'
            ? 'animate-[marquee-right_var(--marquee-speed,35s)_linear_infinite]'
            : 'animate-[marquee-left_var(--marquee-speed,35s)_linear_infinite]'
        }`}
      >
        {doubled.map((client, i) => (
          <div
            key={`${client.id}-${i}`}
            className="group flex flex-shrink-0 cursor-default flex-col items-center gap-4 px-8 py-4 opacity-65 transition-[transform,opacity] duration-300 ease-expo hover:scale-110 hover:opacity-100 max-md:px-4 max-md:py-3"
          >
            <BrandIcon id={client.id} />
            <span className="font-logo text-[0.75rem] font-semibold uppercase tracking-[0.15em] text-[#888] transition-colors duration-300 group-hover:text-[#0a0a0a]">
              {client.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

const ClientsSection = () => {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headingRef.current,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="clients-section"
      data-nav-theme="light"
      className="relative flex min-h-screen w-full flex-col justify-center overflow-hidden bg-white py-[clamp(8rem,15vh,12rem)] max-md:py-12"
    >
      <MarqueeRow clients={clientsRow1} speed={15} />

      <div ref={headingRef} className="py-[clamp(1.2rem,2.5vh,2rem)] text-center max-md:py-8">
        <h2 className="font-logo text-[clamp(3.5rem,9vw,8rem)] font-extrabold uppercase leading-none tracking-[0.08em] text-[#0a0a0a]">
          Clients
        </h2>
      </div>

      <MarqueeRow clients={clientsRow2} direction="right" speed={12} />
    </section>
  );
};

export default ClientsSection;
