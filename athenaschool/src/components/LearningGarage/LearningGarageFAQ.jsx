import React, { useState } from 'react';

const LearningGarageFAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    "Do I need prior experience?",
    "Is the first session really free?",
    "How many sessions can my child attend in a day?",
    "How do certifications work?",
    "Are passes refundable or transferable?",
    "Do Edulectual K12 Online School students and alumni get benefits?"
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-[#f5f8fc] px-5 py-20 lg:px-10">
      <div className="mx-auto max-w-[1200px]">
        <div className="text-center mb-12">
          <span className="mb-3 inline-block text-xs font-extrabold uppercase tracking-[0.15em] text-blue-600">Answers</span>
          <h2 className="text-3xl font-extrabold text-slate-900 lg:text-4xl">
            FAQs
          </h2>
        </div>

        <div className="max-w-3xl mx-auto">
          {faqs.map((faq, index) => (
            <div key={index} className="mb-4">
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full rounded-2xl border border-slate-100 bg-white p-6 text-left transition hover:border-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold text-gray-800">{faq}</h3>
                  <svg
                    className={`w-5 h-5 text-gray-500 transform transition-transform ${
                      openIndex === index ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </button>
              
              {openIndex === index && (
                <div className="bg-blue-50 border border-blue-200 rounded-b-lg p-6 mt-1">
                  <p className="text-gray-700">
                    Please contact the Learning Garage team for current information about this.
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LearningGarageFAQ;
