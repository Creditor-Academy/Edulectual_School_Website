import React from 'react';

const LearningGaragePricing = () => {
  const passes = [
    {
      name: "Starter (6 sessions)",
      validity: "30 days",
      non21kPrice: "₹2,400 + 18% GST",
      k12Price: "₹1,920 + 18% GST",
      status: "Coming Soon"
    },
    {
      name: "Explorer (12 sessions)",
      validity: "Early Bird Offer\nValid till 31st Jan 2026",
      non21kPrice: "₹4,320 + 18% GST",
      k12Price: "₹3,456 + 18% GST",
      status: "FREE",
      popular: true
    },
    {
      name: "Builder (24 sessions)",
      validity: "20% benefit\n90 days",
      non21kPrice: "₹7,680 + 18% GST",
      k12Price: "₹6,144 + 18% GST",
      status: "Coming Soon"
    }
  ];

  return (
    <section className="bg-[#f5f8fc] px-5 py-20 lg:px-10">
      <div className="mx-auto max-w-[1200px]">
        <div className="text-center mb-12">
          <span className="mb-3 inline-block text-xs font-extrabold uppercase tracking-[0.15em] text-blue-600">Plan your visit</span>
          <h2 className="text-3xl font-extrabold text-slate-900 lg:text-4xl">
            Access & Pricing
          </h2>
          <p className="mx-auto mt-4 mb-8 max-w-3xl text-left text-sm leading-7 text-slate-600 sm:text-base">
  How Learning Garage Works: 1 session = 90 minutes. Max 2 sessions per day. Attend any Garage, at any available slot. Certificates earned through outcomes.
</p>
          
          <div className="mx-auto max-w-2xl rounded-[1.5rem] bg-[#fff4d5] p-6 text-[#14215B]">
            <h3 className="mb-2 text-xl font-extrabold">Special offer</h3>
            <p className="font-medium">Register with us now! and get 12 sessions for free until 31st Jan</p>
          </div>
        </div>

        <div className="mb-12">
          <h3 className="mb-6 text-center text-2xl font-extrabold text-slate-900">Per-session pricing (90 mins)</h3>
          <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            <div className="rounded-[1.5rem] border border-slate-100 bg-white p-6">
              <h4 className="text-lg font-bold text-gray-700 mb-2">Learners from other schools</h4>
              <p className="text-2xl font-bold text-blue-900">₹400 + 18% GST</p>
            </div>
            <div className="rounded-[1.5rem] border border-blue-100 bg-blue-50 p-6">
              <h4 className="text-lg font-bold text-blue-900 mb-2">Athena AI School Learners & Alumni</h4>
              <p className="text-2xl font-bold text-blue-900">₹320 + 18% GST</p>
            </div>
          </div>
        </div>

        <div className="mb-8">
          <h3 className="mb-4 text-center text-xl font-extrabold text-slate-900">Day pass</h3>
          <p className="text-center text-gray-600">Learners can also block a Day Pass for 1–2 sessions (subject to availability).</p>
        </div>

        <div className="mb-12">
          <h3 className="mb-6 text-center text-2xl font-extrabold text-slate-900">Learning passes <span className="text-base font-semibold text-slate-500">(coming soon)</span></h3>
          
          <div className="overflow-x-auto">
            <table className="mx-auto w-full max-w-4xl overflow-hidden rounded-2xl bg-white">
              <thead className="bg-blue-900 text-white">
                <tr>
                  <th className="px-6 py-4 text-left">Pass</th>
                  <th className="px-6 py-4 text-left">Validity</th>
                  <th className="px-6 py-4 text-left">Learners from other schools</th>
                  <th className="px-6 py-4 text-left">Athena AI School & Alumni</th>
                </tr>
              </thead>
              <tbody>
                {passes.map((pass, index) => (
                  <tr key={index} className={`border-b ${pass.popular ? 'bg-yellow-50' : ''}`}>
                    <td className="px-6 py-4 font-bold">
                      {pass.name}
                      {pass.popular && <span className="ml-2 text-xs bg-yellow-400 text-yellow-900 px-2 py-1 rounded">Most Popular</span>}
                    </td>
                    <td className="px-6 py-4 whitespace-pre-line text-sm">{pass.validity}</td>
                    <td className="px-6 py-4">
                      {pass.status === "FREE" ? (
                        <span className="text-green-600 font-bold">FREE</span>
                      ) : (
                        <div>
                          <div>{pass.non21kPrice}</div>
                          <div className="text-sm text-gray-500">{pass.status}</div>
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      {pass.status === "FREE" ? (
                        <span className="text-green-600 font-bold">FREE</span>
                      ) : (
                        <div>
                          <div>{pass.k12Price}</div>
                          <div className="text-sm text-gray-500">{pass.status}</div>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-gray-100 rounded-lg p-6 text-center">
          <p className="text-gray-600">Passes are non-refundable and non-transferable. Unused sessions expire after validity.</p>
        </div>
      </div>
    </section>
  );
};

export default LearningGaragePricing;
