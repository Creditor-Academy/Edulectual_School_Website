import React from 'react';

const LearningGarageHow = () => {
  const steps = [
    {
      number: "1",
      title: "Explore",
      description: "Browse modules and age fit."
    },
    {
      number: "2",
      title: "Register",
      description: "Choose your date & slot."
    },
    {
      number: "3",
      title: "Build",
      description: "Hands-on sessions with facilitators."
    },
    {
      number: "4",
      title: "Showcase",
      description: "Projects + badges / certificates."
    }
  ];

  return (
    <section className="bg-[#f5f8fc] px-5 py-20 lg:px-10">
      <div className="mx-auto max-w-[1200px]">
        <div className="text-center mb-12">
          <span className="mb-3 inline-block text-xs font-extrabold uppercase tracking-[0.15em] text-blue-600">Simple steps</span>
          <h2 className="text-3xl font-extrabold text-slate-900 lg:text-4xl">
            How It Works
          </h2>
        </div>

        <div className="mb-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <div key={index} className="rounded-[1.75rem] border border-slate-100 bg-white p-6 text-center shadow-sm">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-xl font-extrabold text-white">
                {step.number}
              </div>
              <h3 className="mb-2 text-lg font-extrabold text-slate-900">{step.title}</h3>
              <p className="text-sm leading-6 text-slate-600">{step.description}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default LearningGarageHow;
