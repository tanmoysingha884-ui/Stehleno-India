
import React from 'react';
import './ContactSidebar.css';

const ContactSidebar = ({ isOpen, onClose }) => {
  const [step, setStep] = React.useState('choice'); // 'choice' or 'form'
  const [formData, setFormData] = React.useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChoice = () => {
    setStep('form');
  };

  const resetSidebar = () => {
    setStep('choice');
    onClose();
  };

  return (
    <>
      <div 
        className={`contact-sidebar__overlay ${isOpen ? 'open' : ''}`} 
        onClick={resetSidebar} 
      />
      <aside className={`contact-sidebar ${isOpen ? 'open' : ''}`}>
        <button className="contact-sidebar__close" onClick={resetSidebar} aria-label="Close">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>

        <div className="contact-sidebar__scroll">
          <div className="contact-sidebar__content">
            <div className="contact-sidebar__header">
              <h2 className="contact-sidebar__title">
                Let's make something <span style={{color: '#888'}}>unapologetically awesome</span> together
              </h2>
              <p className="contact-sidebar__subtitle">Ready to transform your vision into reality?</p>
            </div>

            {step === 'choice' ? (
              <div className="contact-sidebar__step">
                <div className="contact-sidebar__question">What brings you to Kovantra?</div>
                <div className="contact-sidebar__options">
                  <button className="contact-sidebar__option" onClick={handleChoice}>
                    I want to start a new project
                  </button>
                  <button className="contact-sidebar__option" onClick={handleChoice}>
                    I'm looking for a collaboration
                  </button>
                </div>
              </div>
            ) : (
              <div className="contact-sidebar__step">
                <button className="contact-sidebar__back" onClick={() => setStep('choice')}>
                  ← Go back
                </button>
                <form className="contact-sidebar__form" onSubmit={(e) => e.preventDefault()}>
                  <div className="contact-sidebar__input-group">
                    <label>Full Name</label>
                    <input type="text" placeholder="John Doe" />
                  </div>
                  <div className="contact-sidebar__input-group">
                    <label>Email Address</label>
                    <input type="email" placeholder="john@example.com" />
                  </div>
                  <div className="contact-sidebar__input-group">
                    <label>Message</label>
                    <textarea rows="4" placeholder="Tell us about your project..."></textarea>
                  </div>
                  <button type="submit" className="contact-sidebar__submit">
                    Send Inquiry
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>

        <div className="contact-sidebar__honors">Architecture / Design</div>
      </aside>
    </>
  );
};

export default ContactSidebar;
