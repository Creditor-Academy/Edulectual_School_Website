import React, { useState } from 'react';

const images = [
  { src: '/assets/images/robotics-group.jpg', alt: 'Learners building robotics projects together' },
  { src: '/assets/images/robotics.jpg', alt: 'A learner testing a small robot' },
  { src: '/assets/images/child.webp', alt: 'A child exploring a learning activity with an AI robot' },
  { src: '/assets/images/coding.jpg', alt: 'A learner practising coding at a computer' },
  { src: '/assets/images/art.jpg', alt: 'A learner creating an art project' },
];

const LearningGarageGallery = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const nextSlide = () => setCurrentSlide((index) => (index + 1) % images.length);
  const prevSlide = () => setCurrentSlide((index) => (index - 1 + images.length) % images.length);
  const currentImage = images[currentSlide];

  return (
    <section className="bg-[#f5f8fc] px-5 py-20 lg:px-10">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-12 text-center">
          <span className="mb-3 inline-block text-xs font-extrabold uppercase tracking-[0.15em] text-blue-600">Inside the garage</span>
          <h2 className="text-3xl font-extrabold text-slate-900 lg:text-4xl">Gallery</h2>
          <p className="mx-auto mt-4 max-w-3xl text-base leading-7 text-slate-600 sm:text-lg">
            Take a peek inside our vibrant Learning Garages where imagination comes to life.
          </p>
        </div>

        <div className="relative mx-auto max-w-3xl">
          <div className="overflow-hidden rounded-[1.75rem] border border-slate-100 bg-white shadow-xl">
            <img key={currentImage.src} src={currentImage.src} alt={currentImage.alt} loading="lazy" className="aspect-video w-full object-cover" />
          </div>

          <button type="button" onClick={prevSlide} aria-label="Previous gallery image" className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-3 text-slate-800 shadow-lg transition hover:bg-white">
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button type="button" onClick={nextSlide} aria-label="Next gallery image" className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-3 text-slate-800 shadow-lg transition hover:bg-white">
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          <div className="mt-5 flex justify-center gap-2" aria-label="Choose gallery image">
            {images.map((image, index) => (
              <button key={image.src} type="button" onClick={() => setCurrentSlide(index)} aria-label={'Show image ' + (index + 1) + ': ' + image.alt} aria-current={currentSlide === index ? 'true' : undefined} className={currentSlide === index ? 'h-2.5 w-2.5 rounded-full bg-blue-600' : 'h-2.5 w-2.5 rounded-full bg-slate-300'} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LearningGarageGallery;
