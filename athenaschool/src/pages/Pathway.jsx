import React, { useEffect } from 'react';
import PathwayContent from '../components/PathwayContent';
import SEO from '../components/SEO';

function Pathway() {
  useEffect(() => {
    // Preload critical resources for better performance
    if (typeof window !== 'undefined') {
      // Preload above-the-fold images
      const preloadImages = [
        '/src/assets/optimized/alesia-kazantceva-VWcPlbHglYc-unsplash.webp'
      ];

      preloadImages.forEach(src => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.as = 'image';
        link.href = src;
        document.head.appendChild(link);
      });

      // Add DNS prefetch for external resources
      const dnsPrefetch = [
        '//fonts.googleapis.com',
        '//fonts.gstatic.com'
      ];

      dnsPrefetch.forEach(href => {
        const link = document.createElement('link');
        link.rel = 'dns-prefetch';
        link.href = href;
        document.head.appendChild(link);
      });

      // Add critical performance meta tags
      const metaTags = [
        {
          name: 'viewport',
          content: 'width=device-width, initial-scale=1'
        },
        {
          name: 'theme-color',
          content: '#0284c7'
        }
      ];

      metaTags.forEach(tag => {
        const meta = document.createElement('meta');

        if (tag.property) {
          meta.setAttribute('property', tag.property);
          meta.content = tag.content;
        } else {
          meta.name = tag.name;
          meta.content = tag.content;
        }

        if (
          !document.querySelector(
            `meta[${tag.property ? 'property' : 'name'}="${tag.property || tag.name}"]`
          )
        ) {
          document.head.appendChild(meta);
        }
      });
    }
  }, []);

  return (
    <>
      <SEO
        title="British vs Indian Curriculum | Edulectual K12 Online School"
        description="Compare the Pearson Edexcel British and Indian NIOS pathways at Edulectual K12 Online School: curricula, qualifications, exams and 2027-28 admissions."
        path="/pathway"
      />
      <PathwayContent />
    </>
  );
}

export default React.memo(Pathway);