import React from 'react';
import Contact from '../components/Contact';
import SEO from '../components/SEO';

const ContactPage = () => {
  return (
    <>
      <SEO
        title="Contact Edulectual K12 Online School"
        description="Contact Edulectual K12 Online School for admissions, program information, trial classes and support."
        path="/contact"
      />
      <div className="pt-16 bg-white">
        <Contact />
      </div>
    </>
  );
};

export default ContactPage;
