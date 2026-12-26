/**
 * Component: ContactSection
 *
 * Contact page body: image hero, black scrolling marquee, split form + info card
 * with a spinning "get in touch" badge. Styling is Tailwind utilities (there is
 * no ContactSection.css). GSAP reveal selectors kept as bare markers:
 * contact-header, contact-left, contact-info-card, hire-us-spin.
 */
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import RollingText from '../RollingText';
import headerBg from '../../assets/images/hero-bg.png';

gsap.registerPlugin(ScrollTrigger);

const INPUT_CLASS =
  'w-full rounded border-[1.5px] border-black bg-[#f9f9f9] px-6 py-[1.2rem] font-sans text-base text-[#1a1a1a] transition-all duration-300 [transform:translateZ(0)] focus:outline focus:outline-1 focus:outline-black max-md:px-[1.2rem] max-md:py-4 max-md:text-[0.95rem] max-[480px]:px-4 max-[480px]:py-[0.85rem] max-[480px]:text-[0.9rem]';

const MARQUEE_ITEMS = [
  'Pre-Engineered Buildings',
  'Structural Excellence',
  'Industrial Hubs',
  'Modern Residences',
  'Steel Framework',
];

const SOCIAL_PATHS = [
  <path key="fb" d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />,
  null, // X (filled, separate below)
  <><rect key="li-r" x="2" y="9" width="4" height="12" /><circle key="li-c" cx="4" cy="4" r="2" /><path key="li-p" d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /></>,
  <><rect key="ig-r" x="2" y="2" width="20" height="20" rx="5" ry="5" /><path key="ig-p" d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line key="ig-l" x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></>,
  <><path key="yt-p" d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z" /><polygon key="yt-poly" points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" /></>,
];

const ContactSection = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.contact-header h1', {
        y: 30, opacity: 0, duration: 0.8, ease: 'power2.out',
        scrollTrigger: { trigger: '.contact-header', start: 'top 80%', once: true },
      });
      gsap.from('.contact-left > *', {
        y: 20, opacity: 0, duration: 0.6, stagger: 0.08, ease: 'power2.out',
        scrollTrigger: { trigger: '.contact-left', start: 'top 75%', once: true },
      });
      gsap.from('.contact-info-card', {
        x: 30, opacity: 0, duration: 0.8, ease: 'power2.out',
        scrollTrigger: { trigger: '.contact-info-card', start: 'top 85%', once: true },
      });
      gsap.from('.hire-us-spin', {
        scale: 0.7, opacity: 0, duration: 0.6, ease: 'back.out(1.3)',
        scrollTrigger: { trigger: '.hire-us-spin', start: 'top 90%', once: true },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionRef} data-nav-theme="light" className="bg-white [transform:translateZ(0)] backface-hidden will-change-transform">
      <div
        className="contact-header relative bg-cover bg-[center_30%] bg-no-repeat px-8 pb-32 pt-[clamp(10rem,22vh,16rem)] text-center text-[#121212] before:absolute before:inset-0 before:z-[1] before:bg-white/40 before:content-[''] max-lg:pb-24 max-lg:pt-[clamp(8rem,18vh,12rem)] max-md:bg-[center_40%] max-md:px-6 max-md:pb-20 max-md:pt-[clamp(6rem,15vh,10rem)] max-[480px]:px-4 max-[480px]:pb-16 max-[480px]:pt-[clamp(5rem,12vh,8rem)]"
        style={{ backgroundImage: `url(${headerBg})` }}
      >
        <h1 className="relative z-[2] mb-0 font-logo text-[clamp(3rem,15vw,7rem)] font-semibold tracking-[-0.02em] [text-shadow:0_4px_10px_rgba(255,255,255,0.5)] max-md:text-[clamp(2.5rem,12vw,5rem)] max-[480px]:text-[clamp(2rem,14vw,3.5rem)]">
          Contact Us
        </h1>
      </div>

      <div className="bg-white font-sans">
        <div className="flex items-center overflow-hidden whitespace-nowrap border-y border-white/10 bg-[#0c0c0c] py-6 [contain:layout_style_paint] max-md:py-[1.2rem] max-[480px]:py-4">
          <div className="flex animate-[scrollMarquee_20s_linear_infinite] items-center gap-8 [transform:translateZ(0)] will-change-transform max-md:gap-6 max-[480px]:gap-4">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((text, i) => (
              <React.Fragment key={i}>
                <span className="font-logo text-[1.6rem] font-medium tracking-[0.05em] text-white max-md:text-[1.3rem] max-[480px]:text-[1.1rem]">{text}</span>
                <span className="text-[2rem] leading-none text-white max-md:text-[1.6rem] max-[480px]:text-[1.3rem]">✳</span>
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="mx-auto flex max-w-[1400px] justify-between gap-16 px-[5%] py-24 max-lg:gap-12 max-lg:px-[4%] max-lg:py-20 max-md:flex-col max-md:gap-8 max-md:px-[3%] max-md:py-16 max-[480px]:gap-6 max-[480px]:py-12">
          <div className="contact-left max-w-[55%] flex-1 max-lg:max-w-[60%] max-md:max-w-full">
            <h2 className="mb-12 max-w-full font-logo text-[clamp(1.8rem,8vw,3.5rem)] font-semibold leading-[1.1] text-[#121212] max-md:mb-8 max-md:text-[clamp(1.6rem,7vw,2.5rem)] max-[480px]:mb-6 max-[480px]:text-[clamp(1.4rem,8vw,2rem)]">
              Ready to build your engineered space?
            </h2>

            <form onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-6 max-md:gap-[1.2rem] max-[480px]:gap-4">
              <div className="flex gap-6 max-md:flex-col max-md:gap-[1.2rem] max-[480px]:gap-4">
                <input type="text" required placeholder="First Name *" className={`flex-1 ${INPUT_CLASS}`} />
                <input type="text" required placeholder="Last Name *" className={`flex-1 ${INPUT_CLASS}`} />
              </div>
              <div className="flex gap-6 max-md:flex-col max-md:gap-[1.2rem] max-[480px]:gap-4">
                <input type="email" required placeholder="Email *" className={`flex-1 ${INPUT_CLASS}`} />
                <input type="tel" required placeholder="Phone Number *" className={`flex-1 ${INPUT_CLASS}`} />
              </div>
              <input type="text" required placeholder="Subject *" className={INPUT_CLASS} />
              <textarea required placeholder="Message *" className={`min-h-[150px] resize-y max-md:min-h-[130px] ${INPUT_CLASS}`}></textarea>

              <div className="mt-4 flex items-center gap-4">
                <button
                  type="submit"
                  className="group flex items-center justify-center rounded-[2px] border border-[#0c0c0c] bg-[#0c0c0c] px-14 py-[1.2rem] font-sans text-[0.9rem] font-semibold uppercase tracking-[0.1em] text-white transition-all duration-300 [transform:translateZ(0)] hover:-translate-y-0.5 hover:bg-white hover:text-[#0c0c0c] max-md:px-12 max-md:py-[1.1rem] max-md:text-[0.85rem] max-[480px]:w-full max-[480px]:px-10 max-[480px]:py-4 max-[480px]:text-[0.8rem]"
                >
                  <RollingText>Send Message</RollingText>
                </button>
              </div>
            </form>
          </div>

          <div className="relative flex-[0_0_35%] max-lg:flex-[0_0_40%] max-md:w-full max-md:flex-1">
            <div className="hire-us-spin absolute right-0 top-[-6rem] z-10 h-[150px] w-[150px] max-lg:top-[-5rem] max-lg:h-[130px] max-lg:w-[130px] max-md:top-[-4rem] max-md:h-[110px] max-md:w-[110px] max-[480px]:top-[-3.5rem] max-[480px]:h-[90px] max-[480px]:w-[90px]">
              <div className="relative flex h-full w-full items-center justify-center [transform:translateZ(0)] will-change-transform">
                <div className="absolute left-[-15%] top-[10%] z-[1] h-3/5 w-3/5 rounded-full bg-accent-light max-[480px]:left-[-10%] max-[480px]:h-[55%] max-[480px]:w-[55%]" />
                <div className="absolute right-[15%] top-[10%] z-[2] flex h-[70%] w-[70%] items-center justify-center rounded-full bg-[#121212] max-[480px]:right-[10%] max-[480px]:h-[65%] max-[480px]:w-[65%]">
                  <svg className="z-[4] text-accent max-[480px]:h-[18px] max-[480px]:w-[18px]" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="22" y1="2" x2="11" y2="13"></line>
                    <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                  </svg>
                </div>
                <svg className="pointer-events-none absolute right-[15%] top-[10%] z-[3] h-[70%] w-[70%] animate-[spin_10s_linear_infinite] [transform:translateZ(0)] will-change-transform" viewBox="0 0 100 100">
                  <path id="circlePath" d="M 50, 50 m -32, 0 a 32,32 0 1,1 64,0 a 32,32 0 1,1 -64,0" fill="transparent" />
                  <text className="font-semibold [letter-spacing:0.05em]">
                    <textPath href="#circlePath" startOffset="0" fill="#fff" fontSize="10" textLength="200" lengthAdjust="spacing">
                      GET IN TOUCH • GET IN TOUCH •
                    </textPath>
                  </text>
                </svg>
              </div>
            </div>

            <div className="contact-info-card mt-12 flex flex-col justify-start gap-10 rounded border border-[#1a1a1a] bg-white p-12 text-[#1a1a1a] shadow-[20px_20px_0px_#0c0c0c] transition-transform duration-300 [transform:translateZ(0)] max-lg:gap-8 max-lg:p-10 max-lg:shadow-[15px_15px_0px_#0c0c0c] max-md:mt-8 max-md:gap-[1.8rem] max-md:p-8 max-md:shadow-[10px_10px_0px_#0c0c0c] max-[480px]:gap-6 max-[480px]:p-6 max-[480px]:shadow-[8px_8px_0px_#0c0c0c]">
              {[
                { h: 'Address', lines: ['AH-76, Saltlake, Sector II,', 'Bidhannagar, Kolkata - 700091'] },
                { h: 'Contact', lines: ['Mobile : +91 90882 67577', 'Phone : 033 4803 6545', 'Email : info@stehlenoindia.com'] },
                { h: 'Open Time', lines: ['Monday - Friday : 10:00am - 8:00pm'] },
              ].map((block) => (
                <div key={block.h}>
                  <h4 className="mb-2 font-logo text-[1.5rem] font-medium max-md:mb-1.5 max-md:text-[1.3rem] max-[480px]:text-[1.15rem]">{block.h}</h4>
                  {block.lines.map((l, k) => (
                    <p key={k} className="font-sans text-[0.95rem] leading-[1.6] opacity-80 max-md:text-[0.9rem] max-[480px]:text-[0.85rem]">{l}</p>
                  ))}
                </div>
              ))}

              <div>
                <h4 className="mb-2 font-logo text-[1.5rem] font-medium max-md:text-[1.3rem] max-[480px]:text-[1.15rem]">Stay Connected</h4>
                <div className="mt-4 flex gap-4 max-md:mt-[0.8rem] max-md:gap-[0.8rem] max-[480px]:gap-[0.7rem]">
                  {SOCIAL_PATHS.map((paths, i) => (
                    <a key={i} href="#" onClick={(e) => e.preventDefault()} className="flex h-10 w-10 items-center justify-center rounded-full bg-black text-white transition-transform duration-300 [transform:translateZ(0)] hover:-translate-y-[3px] max-md:h-[2.2rem] max-md:w-[2.2rem] max-[480px]:h-8 max-[480px]:w-8">
                      {i === 1 ? (
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" /></svg>
                      ) : (
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{paths}</svg>
                      )}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactSection;
