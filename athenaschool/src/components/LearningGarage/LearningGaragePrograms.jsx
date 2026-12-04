import React from 'react';

const LearningGaragePrograms = () => {
  const programs = [
    {
      title: "Robotics Garage",
      description: "Build and code robots using LEGO and programmable kits.",
      outcomes: "Logical thinking, teamwork, confidence.",
      icon: "🤖"
    },
    {
      title: "Electronics Garage",
      description: "Learn circuits, sensors, and real electronics through hands-on projects.",
      outcomes: "Analytical thinking, applied science.",
      icon: "⚡"
    },
    {
      title: "Tinkering Garage",
      description: "Create and experiment using everyday materials and tools.",
      outcomes: "Creativity, resilience, learning by trying.",
      icon: "🔧"
    },
    {
      title: "Design Garage",
      description: "Turn ideas into models using design tools and 3D printing.",
      outcomes: "Design thinking, planning, tangible outputs.",
      icon: "🎨"
    },
    {
      title: "AI & IoT Garage",
      description: "Build smart, connected projects using sensors and logic.",
      outcomes: "Systems thinking, future-ready skills.",
      icon: "🧠"
    },
    {
      title: "Capstone Garage",
      description: "Showcase projects, present learning, and earn certificates.",
      outcomes: "Communication, confidence, portfolios.",
      icon: "🏆"
    }
  ];

  return (
    <section className="bg-white px-5 py-20 lg:px-10">
      <div className="mx-auto max-w-[1200px]">
        <div className="text-center mb-12">
          <span className="mb-3 inline-block text-xs font-extrabold uppercase tracking-[0.15em] text-blue-600">Hands-on learning</span>
          <h2 className="text-3xl font-extrabold text-slate-900 lg:text-4xl">
            What We Offer
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-base leading-7 text-slate-600 sm:text-lg">
            Learners choose Garages based on their interests. Each Garage delivers clear skills, real outcomes, and visible progress.
          </p>
        </div>

        <div className="mb-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {programs.map((program, index) => (
            <div key={index} className="rounded-[1.75rem] border border-slate-100 bg-[#f5f8fc] p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-3xl shadow-sm">{program.icon}</div>
              <h3 className="mb-3 text-xl font-extrabold text-slate-900">{program.title}</h3>
              <p className="mb-5 leading-7 text-slate-600">{program.description}</p>
              <div className="border-t border-slate-200 pt-4">
                <h4 className="mb-2 text-sm font-extrabold text-blue-700">What learners gain</h4>
                <p className="text-sm leading-6 text-slate-600">{program.outcomes}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-[1.75rem] bg-[#14215B] px-6 py-8 text-center text-white sm:px-10">
          <p className="text-lg font-bold">Every visit ends with something your child can build, explain, or proudly show you.</p>
        </div>
      </div>
    </section>
  );
};

export default LearningGaragePrograms;
