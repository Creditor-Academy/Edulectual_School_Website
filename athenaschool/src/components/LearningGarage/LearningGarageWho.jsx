import React from 'react';
import { UsersRound, GraduationCap, School, ScrollText } from 'lucide-react';

const LearningGarageWho = () => {
  const icons = [UsersRound, GraduationCap, School, ScrollText];
  const whoCanJoin = [
    {
      title: "Learners aged 5–18",
      description: "K-12 learners from Edulectual K12 Online School and beyond."
    },
    {
      title: "Edulectual K12 Online School Learners",
      description: "Special benefits for Edulectual K12 Online School Learners."
    },
    {
      title: "Learners from other schools",
      description: "Everyone is welcome to join our garages."
    },
    {
      title: "Edulectual K12 Online School Alumni",
      description: "Our Alumni are welcome to join."
    }
  ];

  return (
    <section className="bg-white px-5 py-20 lg:px-10">
      <div className="mx-auto max-w-[1200px]">
        <div className="text-center mb-12">
          <span className="mb-3 inline-block text-xs font-extrabold uppercase tracking-[0.15em] text-blue-600">Who it is for</span>
          <h2 className="text-3xl font-extrabold text-slate-900 lg:text-4xl">
            Who Can Join?
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {whoCanJoin.map((item, index) => {
            const Icon = icons[index];
            return (
            <div key={index} className="rounded-[1.75rem] border border-slate-100 bg-[#f5f8fc] p-7 text-center transition duration-300 hover:-translate-y-1 hover:shadow-xl">
              <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-blue-700 shadow-sm"><Icon size={28} strokeWidth={1.8} aria-hidden="true" /></div>
              <h3 className="mb-3 text-lg font-extrabold text-slate-900">{item.title}</h3>
              <p className="text-sm leading-6 text-slate-600">{item.description}</p>
            </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default LearningGarageWho;
