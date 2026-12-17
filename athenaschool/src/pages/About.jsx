import React from 'react';
import About from '../components/AboutContent';
import SEO from '../components/SEO';

const AboutPage = () => {
  return (
    <>
      <SEO
        title="About Edulectual K12 Online School | Our Vision and Values"
        description="Discover Edulectual K12 Online School's vision, values and approach to flexible, teacher-led online education for learners from Nursery to Grade 12."
        path="/about"
      />
      <div className="pt-16 bg-white">
        <About />
      </div>
    </>
  );
};

export default AboutPage;