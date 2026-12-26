/**
 * Component: ContactSidebar
 *
 * Slide-out lead-capture panel available from any page. Multi-step
 * (choice -> form). Styling is Tailwind utilities (there is no ContactSidebar.css).
 */
import React from 'react';
import RollingText from '../RollingText';

const INPUT_CLASS =
  'rounded border border-white/10 bg-white/[0.03] p-4 font-sans text-[0.95rem] text-white outline-none transition-colors duration-300 focus:border-white/30 max-[400px]:p-[0.8rem] max-[400px]:text-[0.88rem]';

const ContactSidebar = ({ isOpen, onClose }) => {
  const [step, setStep] = React.useState('choice');

  // Lock background scroll while the sidebar is open.
  React.useEffect(() => {
    if (!isOpen) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = original;
    };
  }, [isOpen]);

  const handleChoice = () => setStep('form');

  const resetSidebar = () => {
    setStep('choice');
    onClose();
  };

  return (
    <>
      <div
        onClick={resetSidebar}
        className={`fixed inset-0 z-[1999] bg-black/70 backdrop-blur-[5px] transition-opacity duration-500 ${
          isOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />
      <aside
        className={`fixed right-0 top-0 z-[2000] flex h-full h-[100dvh] w-full max-w-[550px] flex-col bg-[#0a0a0a] px-10 py-12 text-white shadow-[-20px_0_60px_rgba(0,0,0,0.5)] transition-transform duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)] max-[600px]:max-w-full max-[600px]:px-5 max-[600px]:py-[2.4rem] max-[400px]:px-[0.9rem] max-[400px]:py-8 [@media(max-height:720px)]:pb-[1.4rem] [@media(max-height:720px)]:pt-[1.8rem] ${
          isOpen ? 'visible translate-x-0' : 'invisible pointer-events-none translate-x-full'
        }`}
      >
        <button
          onClick={resetSidebar}
          aria-label="Close"
          className="absolute right-8 top-8 z-10 flex h-9 w-9 items-center justify-center rounded-full border-0 bg-white text-black transition-transform duration-300 hover:rotate-90 max-[600px]:right-4 max-[600px]:top-4"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>

        <div className="-mr-4 flex-1 overflow-y-auto pr-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="w-full">
            <div className="mb-10 mt-6 w-full max-[600px]:mb-6 max-[600px]:mt-3 [@media(max-height:720px)]:mb-5">
              <h2 className="mb-4 font-logo text-[clamp(2rem,5vw,2.8rem)] font-light leading-[1.1] max-[400px]:text-[clamp(1.5rem,8vw,2rem)]">
                Let&apos;s make something <span className="text-[#888]">unapologetically awesome</span> together
              </h2>
              <p className="ml-1 font-sans text-[0.9rem] text-[#dedbdb] max-[400px]:text-[0.82rem]">
                Ready to transform your vision into reality?
              </p>
            </div>

            {step === 'choice' ? (
              <div className="w-full">
                <div className="mb-6 ml-1 font-sans text-[1.05rem] font-medium text-[#eee]">
                  What brings you to Stehleno India?
                </div>
                <div className="ml-[5px] flex w-full flex-col items-start gap-[0.8rem]">
                  <button
                    onClick={handleChoice}
                    className="w-full cursor-pointer rounded-md border border-white/10 bg-transparent px-6 py-5 text-left font-sans text-base text-white transition-all duration-300 hover:border-white/30 hover:bg-white/5 max-[600px]:p-4 max-[600px]:text-[0.92rem] max-[400px]:p-[0.85rem] max-[400px]:text-[0.86rem]"
                  >
                    I want to start a new project
                  </button>
                  <button
                    onClick={handleChoice}
                    className="w-full cursor-pointer rounded-md border border-white/10 bg-transparent px-6 py-5 text-left font-sans text-base text-white transition-all duration-300 hover:border-white/30 hover:bg-white/5 max-[600px]:p-4 max-[600px]:text-[0.92rem] max-[400px]:p-[0.85rem] max-[400px]:text-[0.86rem]"
                  >
                    I&apos;m looking for a collaboration
                  </button>
                </div>
              </div>
            ) : (
              <div className="w-full">
                <button
                  onClick={() => setStep('choice')}
                  className="mb-8 cursor-pointer border-0 bg-transparent p-0 font-sans text-[0.9rem] text-[#888] transition-colors duration-300 hover:text-white"
                >
                  ← Go back
                </button>
                <form onSubmit={(e) => e.preventDefault()} className="flex w-full flex-col gap-6 [@media(max-height:720px)]:gap-4">
                  <div className="flex flex-col gap-[0.6rem]">
                    <label className="font-sans text-[0.8rem] uppercase tracking-[0.1em] text-[#666]">Full Name</label>
                    <input type="text" placeholder="John Doe" className={INPUT_CLASS} />
                  </div>
                  <div className="flex flex-col gap-[0.6rem]">
                    <label className="font-sans text-[0.8rem] uppercase tracking-[0.1em] text-[#666]">Email Address</label>
                    <input type="email" placeholder="john@example.com" className={INPUT_CLASS} />
                  </div>
                  <div className="flex flex-col gap-[0.6rem]">
                    <label className="font-sans text-[0.8rem] uppercase tracking-[0.1em] text-[#666]">Message</label>
                    <textarea rows="4" placeholder="Tell us about your project..." className={INPUT_CLASS}></textarea>
                  </div>
                  <button
                    type="submit"
                    className="group mt-4 flex cursor-pointer items-center justify-center rounded border-0 bg-white p-[1.1rem] font-sans text-base font-medium text-black transition-opacity duration-300 hover:opacity-90 max-[400px]:p-[0.9rem] max-[400px]:text-[0.9rem]"
                  >
                    <RollingText>Send Inquiry</RollingText>
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </aside>
    </>
  );
};

export default ContactSidebar;
