/**
 * @file Project.jsx
 * @author Yash Raj
 */
import React, { useState } from 'react';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';
import ContactSidebar from '../components/ContactSidebar/ContactSidebar';
import ProjectComponent from '../components/Project/Project';

/**
 * Project Page Component: The main portfolio gallery.
 * Logic Hierarchy:
 * 1. Layout management: Uses a shared ProjectComponent for rendering the gallery.
 * 2. Interaction: Handles the global contact sidebar triggering.
 */
const ProjectPage = () => {
  // Local state for the contact sidebar visibility
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <>
      {/* 
        The Navbar is set to introComplete: true to skip the entrance intro 
        as it's often more pleasant for secondary internal pages.
      */}
      <Navbar 
        introComplete={true} 
        onContactClick={() => setContactOpen(true)} 
      />
      
      <main>
        {/*
          ProjectComponent: Centralizes the masonry/grid logic and GSAP filters 
          to keep the page wrapper clean and maintainable.
        */}
        <ProjectComponent />
      </main>

      <Footer onContactClick={() => setContactOpen(true)} />
      <ContactSidebar isOpen={contactOpen} onClose={() => setContactOpen(false)} />
    </>
  );
};

export default ProjectPage;

