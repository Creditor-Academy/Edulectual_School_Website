import React from 'react';
import { Clock3 } from 'lucide-react';

const LearningGarageLocations = () => {
  const locations = [
    {
      name: "Bangalore",
      status: "Open Now",
      address: "110, Grace Towers, 1st Floor,\nOld Madras Road, Halasuru,\nBangalore - 560038,\nKarnataka, India",
      hours: "Open Tue-Sun, 11:00 am to 7:00 pm; Mondays closed",
      buttonText: "Register Now"
    },
    {
      name: "Pune",
      status: "Coming Soon",
      address: "Nyati Empress, Office 106 & 107,\nViman Nagar Rd, Clover Park,\nViman Nagar,\nPune, Maharashtra 411014",
      hours: "Coming Soon",
      buttonText: "Coming Soon"
    },
    {
      name: "Hyderabad",
      status: "Coming Soon",
      address: "Coming Soon",
      hours: "Coming Soon",
      buttonText: "Coming Soon"
    },
    {
      name: "Delhi",
      status: "Coming Soon",
      address: "Coming Soon",
      hours: "Coming Soon",
      buttonText: "Coming Soon"
    }
  ];

  return (
    <section className="bg-white px-5 py-20 lg:px-10">
      <div className="mx-auto max-w-[1200px]">
        <div className="text-center mb-12">
          <span className="mb-3 inline-block text-xs font-extrabold uppercase tracking-[0.15em] text-blue-600">Visit us</span>
          <h2 className="text-3xl font-extrabold text-slate-900 lg:text-4xl">
            Where to Find Our Learning Garages
          </h2>
          <p className="mx-auto mt-4 sm:text-lg">
            Our Learning Garages are vibrant, safe, and purpose-built spaces designed for hands-on learning and collaboration.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {locations.map((location, index) => (
            <div key={index} className="flex h-full min-h-[350px] flex-col items-center rounded-[1.75rem] border border-slate-100 bg-[#f5f8fc] p-6 text-center">
              <div className="mb-5 flex w-full flex-col items-center gap-3">
                <h3 className="text-xl font-extrabold text-slate-900">{location.name}</h3>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  location.status === "Open Now" 
                    ? "bg-green-100 text-green-800" 
                    : "bg-yellow-100 text-yellow-800"
                }`}>
                  {location.status}
                </span>
              </div>
              
              <div className="mb-4">
                <p className="whitespace-pre-line text-center text-sm leading-6 text-slate-600">
                  {location.address}
                </p>
              </div>
              
              <div className="mb-6 flex items-start justify-center gap-2">
                {location.hours !== "Coming Soon" && (
                  <Clock3 size={16} className="mt-1 shrink-0 text-blue-600" aria-hidden="true" />
                )}
                <p className="whitespace-pre-line text-center text-sm leading-6 text-slate-600">
                  {location.hours}
                </p>
              </div>
              
              <button 
                className={`mt-auto w-full rounded-full px-4 py-3 font-extrabold transition-colors ${
                  location.status === "Open Now"
                    ? "bg-blue-600 text-white hover:bg-blue-700"
                    : "bg-gray-300 text-gray-500 cursor-not-allowed"
                }`}
                disabled={location.status !== "Open Now"}
              >
                {location.buttonText}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LearningGarageLocations;
