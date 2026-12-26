/**
 * @file Contact.jsx
 * @author Dishi & Yash
 */
import React, { useState } from 'react';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';
import ContactSection from '../components/contact/ContactSection';
import FAQ from '../components/contact/FAQ';
import ContactSidebar from '../components/ContactSidebar/ContactSidebar';

/**
 * Contact Page Component: Final point of interaction.
 * Logic Hierarchy:
 * 1. Form implementation: Managed inside ContactSection.
 * 2. FAQ logic: Managed inside FAQ section.
 * 3. Exterior widgets: Includes a dark-themed Google Maps embed.
 */
const Contact = () => {
  // Local state for the contact sidebar visibility
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <>
      {/* 
        Standard Nav with onContactClick callback for consistency 
        across the site's 'Contact' links. 
      */}
      <Navbar introComplete={true} onContactClick={() => setContactOpen(true)} />
      
      {/* Visual sections centered around user outreach */}
      <ContactSection />
      <FAQ />

      {/* 
        Interactive Location Map 
        Logic: Uses iframe embed with a grayscale/dark container mask (CSS-based)
      */}
      <div className="h-[450px] w-full overflow-hidden bg-[#1a1a1a] [filter:grayscale(0.2)_invert(92%)_contrast(83%)] [transform:translateZ(0)] max-md:h-[350px] max-[480px]:h-[300px] max-[375px]:h-[250px] [&>iframe]:h-full [&>iframe]:w-full [&>iframe]:border-0">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3683.5723001272518!2d88.42404441099194!3d22.595094432059586!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a02750674b055e7%3A0x6a4bd172bc136bd6!2sStehleno%20India%20Pvt.%20Ltd.!5e0!3m2!1sen!2sin!4v1774968947037!5m2!1sen!2sin" 
          allowFullScreen="" 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
          title="XYZ Location"
        ></iframe>
      </div>

      <Footer onContactClick={() => setContactOpen(true)} />
      
      {/* 
        Hidden global Sidebar can still be triggered here, though often 
        redundant on this specific page, consistency is key for the Navbar links.
      */}
      <ContactSidebar isOpen={contactOpen} onClose={() => setContactOpen(false)} />
    </>
  );
};

export default Contact;
