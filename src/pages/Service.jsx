/**
 * @file Service.jsx
 * @description Comprehensive catalog of engineering and modular architecture services.
 * @author Yash Raj
 */
import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';

import ContactSidebar from '../components/ContactSidebar/ContactSidebar';

import ServiceHero from '../components/Services-component/ServiceHero';
import ServiceGrid from '../components/Services-component/ServiceGrid';
import ServiceDetails from '../components/Services-component/ServiceDetails';
import ProcessBenefits from '../components/Services-component/ProcessBenefits';
import Industries from '../components/Services-component/Industries';
import WhyChooseUs from '../components/Services-component/WhyChooseUs';

/**
 * Services Main Page Component
 * Displays the full list of capabilities, industry focus, and benefits.
 * 
 * Logic Hierarchy:
 * 1. Filtering/Selection: Updates 'activeService' state to toggle detailed content.
 * 2. Navigation: Smooth scrolls to specific details when a card is clicked.
 */
const Service = () => {
  // Global sidebar state
  const [contactOpen, setContactOpen] = useState(false);
  // Detailed service state: Used to render specific text/images in ServiceDetails component
  const [activeService, setActiveService] = useState(null);



  /**
   * SELECTION HANDLER
   * Trigger: Clicked from ServiceGrid
   * Effect: Updates the displayed service. The scroll happens in the effect
   * below, after ServiceDetails has actually rendered the target element.
   */
  const handleServiceClick = (service) => {
    setActiveService(service);
  };

  useEffect(() => {
    if (!activeService) return;
    const element = document.getElementById('service-details');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }, [activeService]);

  return (
    <>
      {/* Shared Nav Component */}
      <Navbar introComplete={true} onContactClick={() => setContactOpen(true)} />
      
      <main className="service-page-wrapper">
        {/* Core Sections: Each manages its own internal animation/styles */}
        <ServiceHero />
        <ServiceGrid onServiceClick={handleServiceClick} />
        <ServiceDetails activeService={activeService} />
        <ProcessBenefits />
        <Industries />
        <WhyChooseUs />
      </main>

      {/* Shared Footer Component */}
      <Footer onContactClick={() => setContactOpen(true)} />
      
      {/* Hidden UI: Sidebar */}
      <ContactSidebar isOpen={contactOpen} onClose={() => setContactOpen(false)} />
    </>
  );
};

export default Service;
