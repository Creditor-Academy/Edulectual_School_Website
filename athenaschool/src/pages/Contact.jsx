import React from 'react';
import Contact from '../components/Contact';
import SEO from '../components/SEO';

const ContactPage = () => {
  return (
    <>
      <SEO
        title="Contact Athena AI School"
        description="Contact Athena AI School for admissions, program information, trial classes and support."
        path="/contact"
      />
      <div className="pt-16 bg-white">
        <Contact />
      </div>
    </>
  );
};

export default ContactPage;
