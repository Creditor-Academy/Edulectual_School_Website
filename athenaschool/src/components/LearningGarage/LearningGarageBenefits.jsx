import React from 'react';
import { Footprints, Gauge, Clock3, Wrench, UsersRound, Laptop } from 'lucide-react';

const LearningGarageBenefits = () => {
  const benefits = [
    {
      title: "Learning by doing builds confidence",
      description: "Children can touch, build, and experiment.",
      icon: Footprints
    },
    {
      title: "Children learn at their own pace",
      description: "No pressure to \"keep up\". Every learner's journey is unique.",
      icon: Gauge
    },
    {
      title: "Short programmes avoid pressure",
      description: "Flexible commitments that fit into busy schedules.",
      icon: Clock3
    },
    {
      title: "Skills go beyond textbooks",
      description: "Real-world skills in technology and problem-solving.",
      icon: Wrench
    },
    {
      title: "Projects build teamwork & communication",
      description: "Collaborating with peers on exciting challenges.",
      icon: UsersRound
    },
    {
      title: "Parents can wait or work",
      description: "Free Wi-Fi + comfortable workspaces available for parents.",
      icon: Laptop
    }
  ];

  return (
    <section className="bg-[#f5f8fc] px-5 py-20 lg:px-10">
      <div className="mx-auto max-w-[1200px]">
        <div className="text-center mb-12">
          <span className="mb-3 inline-block text-xs font-extrabold uppercase tracking-[0.15em] text-blue-600">Why it works</span>
          <h2 className="text-3xl font-extrabold text-slate-900 lg:text-4xl">
            Why Learning Garage Matters
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
            <div key={index} className="flex items-start gap-4 rounded-[1.5rem] border border-slate-100 bg-white p-6 shadow-sm">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-2xl"><Icon size={24} strokeWidth={1.8} aria-hidden="true" /></div>
              <div>
                <h3 className="mb-2 text-lg font-extrabold text-slate-900">{benefit.title}</h3>
                <p className="text-sm leading-6 text-slate-600">{benefit.description}</p>
              </div>
            </div>
            );
          })}
        </div>

        <div className="mt-12 grid md:grid-cols-2 gap-8">
          <div className="bg-green-50 border border-green-200 rounded-lg p-6">
            <h3 className="text-xl font-bold text-green-800 mb-3">In-person: All sessions are conducted in person and require physical attendance.</h3>
          </div>
          
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h3 className="text-xl font-bold text-blue-800 mb-3">Inclusive & Safe Zone:</h3>
            <p className="text-gray-700">A thoughtfully designed, safe and inclusive space with ramp and lift access, strong security.</p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default LearningGarageBenefits;
