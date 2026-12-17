import React from 'react';

const LearningGarageHero = () => (
  <section className="bg-[#f5f8fc] px-5 py-10 sm:px-6 sm:py-12 lg:px-10 lg:py-16">
    <div className="mx-auto grid max-w-[1200px] items-center gap-12 lg:grid-cols-2 lg:gap-16">
      <div className="max-w-xl">
        <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-extrabold uppercase tracking-[0.12em] text-teal-700 shadow-sm">
          <span className="h-2 w-2 rounded-full bg-teal-500" />
          By Edulectual K12 Online School
        </span>

        <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-[#172554] sm:text-5xl lg:text-[3.5rem]">
          Learning Garage
          <span className="mt-2 block text-blue-600">Imagine. Build. Belong.</span>
        </h1>

        <p className="mt-5 text-base leading-7 text-slate-600 sm:text-lg">
          A hands-on, inclusive learning space where learners aged 5?18 explore robotics, electronics, design, AI and IoT. Children build real projects and practical skills in a welcoming community.
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          <a href="#programs" className="inline-flex items-center gap-2 rounded-full bg-[#ffc928] px-6 py-3.5 text-sm font-extrabold text-[#172554] shadow-[0_4px_0_#d9a500] transition hover:-translate-y-0.5">
            Explore programmes <span aria-hidden="true">?</span>
          </a>
          <a href="#contact" className="inline-flex items-center justify-center rounded-full border border-blue-200 bg-white px-6 py-3.5 text-sm font-extrabold text-blue-700 transition hover:bg-blue-50">
            Get in touch
          </a>
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-[460px]">
        <div className="absolute -inset-3 rotate-2 rounded-[2rem] bg-[#cdeee6]" />
        <img
          src="/assets/images/robotics-group.jpg"
          alt="Learners building robotics projects together"
          className="relative h-[250px] w-full rounded-[1.75rem] object-cover shadow-xl sm:h-[320px]"
        />
        <div className="absolute -bottom-5 left-5 rounded-2xl bg-white px-5 py-4 shadow-lg sm:left-8">
          <p className="font-extrabold text-[#172554]">Learn by doing</p>
          <p className="mt-1 text-sm text-slate-500">Explore. Build. Create.</p>
        </div>
      </div>
    </div>
  </section>
);

export default LearningGarageHero;
