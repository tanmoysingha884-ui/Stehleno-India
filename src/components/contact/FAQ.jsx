/**
 * Component: FAQ
 *
 * Accordion of common customer questions. Styling is Tailwind utilities
 * (there is no FAQ.css). No animation library — the answer expands via a
 * max-height / opacity transition toggled by `activeIndex`.
 */
import React, { useState } from 'react';

const faqs = [
  {
    question: 'What is your typical project timeline?',
    answer:
      'Timelines vary based on scope, but our PEB (Pre-Engineered Building) solutions typically reduce construction time by 30-50% compared to conventional methods. A standard project can range from 8 to 16 weeks from design to delivery.',
  },
  {
    question: 'Do you provide end-to-end architectural planning?',
    answer:
      'Yes, we offer comprehensive services including conceptual design, structural engineering, architectural planning, and final execution. Our team ensures that every stage aligns with your vision and high-end standards.',
  },
  {
    question: 'Which industries do you primarily serve?',
    answer:
      'We have extensive expertise in Industrial (warehouses/factories), Retail & Hospitality (luxury showrooms/cafes), Healthcare (sterile environments), and high-end Residential developments.',
  },
  {
    question: 'How do you ensure structural durability?',
    answer:
      'We use high-grade steel and advanced fabrication techniques. Every structure meets or exceeds international safety protocols and undergoes rigorous quality checks throughout the implementation flow.',
  },
  {
    question: 'Can you handle projects across different locations?',
    answer:
      'Absolutely. While headquartered in Kolkata, our operational reach extends throughout India, delivering consistent quality and engineering excellence in diverse geographical settings.',
  },
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section
      data-nav-theme="light"
      className="border-t border-black/10 bg-white px-5 py-[150px] text-[#1a1a1a] max-lg:py-[120px] max-md:py-20 max-[480px]:px-4 max-[480px]:py-[60px] max-[375px]:px-3 max-[375px]:py-[50px]"
    >
      <div className="mx-auto grid max-w-[1200px] grid-cols-[0.8fr_1.2fr] gap-20 max-lg:grid-cols-1 max-lg:gap-[50px] max-md:gap-10 max-[480px]:gap-[30px] max-[375px]:gap-[25px]">
        <div className="sticky top-[150px] h-fit max-lg:relative max-lg:top-0">
          <h2 className="mt-0 font-logo text-[clamp(2.5rem,5vw,4.5rem)] font-semibold leading-[1.1] max-md:text-[clamp(2rem,6vw,3rem)] max-[480px]:text-[clamp(1.8rem,7vw,2.5rem)] max-[375px]:text-[clamp(1.6rem,8vw,2.2rem)]">
            Frequently Asked <br />Questions.
          </h2>
        </div>

        <div className="flex flex-col">
          {faqs.map((faq, index) => {
            const isActive = activeIndex === index;
            return (
              <div
                key={index}
                onClick={() => toggleFAQ(index)}
                className="cursor-pointer border-b border-black/[0.08] py-[30px] transition-all duration-300 first:pt-0 max-md:py-6 max-[480px]:py-5 max-[375px]:py-[18px]"
              >
                <div className="flex items-center justify-between gap-5">
                  <h3
                    className={`text-[1.35rem] font-semibold transition-colors duration-300 max-md:text-[1.15rem] max-[480px]:text-base max-[480px]:leading-[1.4] max-[375px]:text-[0.95rem] ${
                      isActive ? 'text-black' : 'text-[#1a1a1a]'
                    }`}
                  >
                    {faq.question}
                  </h3>
                  <span className="font-logo text-[1.5rem] text-[#1a1a1a] transition-transform duration-300 max-[480px]:text-[1.3rem]">
                    {isActive ? '−' : '+'}
                  </span>
                </div>
                <div
                  className={`overflow-hidden transition-all duration-[400ms] ease-[cubic-bezier(0.4,0,0.2,1)] ${
                    isActive
                      ? 'mt-5 max-h-[200px] opacity-100 max-md:mt-4 max-md:max-h-[250px] max-[480px]:mt-3 max-[480px]:max-h-[300px]'
                      : 'max-h-0 opacity-0'
                  }`}
                >
                  <p className="max-w-[90%] text-[1.05rem] leading-[1.7] text-[#666] max-md:max-w-[95%] max-md:text-[0.95rem] max-md:leading-[1.6] max-[480px]:max-w-full max-[480px]:text-[0.9rem] max-[480px]:leading-[1.5] max-[375px]:text-[0.85rem]">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
