import React from 'react';
import { Mail, MessageCircle } from 'lucide-react';

const LearningGarageCTA = () => (
  <section className="bg-white px-5 py-20 lg:px-10">
    <div className="mx-auto max-w-[1200px] rounded-[2rem] border border-white/20 bg-gradient-to-r from-[#1755e8] via-[#0879a8] to-[#078375] px-6 py-10 text-white shadow-xl sm:px-10 lg:px-14">
      <div className="mx-auto max-w-3xl text-center">
        <span className="text-xs font-extrabold uppercase tracking-[0.15em] text-yellow-300">Talk to our team</span>
        <h2 className="mt-3 text-3xl font-extrabold !text-white lg:text-4xl">Questions about Learning Garage?</h2>
        <p className="mt-4 leading-7 text-white/90">Contact us for help with workshop choices, bookings or your visit.</p>
      </div>

      <div className="mx-auto mt-8 grid max-w-3xl gap-4 sm:grid-cols-2">
        <a href="mailto:info@k12onlineschool.com" className="flex items-center gap-4 rounded-2xl border border-white/70 bg-white p-5 text-[#14215B] shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700"><Mail size={22} aria-hidden="true" /></span>
          <span><span className="block font-extrabold">Email us</span><span className="mt-1 block break-all text-sm text-slate-600">info@k12onlineschool.com</span></span>
        </a>
        <a href="tel:+919663213636" className="flex items-center gap-4 rounded-2xl border border-white/70 bg-white p-5 text-[#14215B] shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700"><MessageCircle size={22} aria-hidden="true" /></span>
          <span><span className="block font-extrabold">Call or WhatsApp</span><span className="mt-1 block text-sm text-slate-600">+91 96632 13636</span></span>
        </a>
      </div>
    </div>
  </section>
);

export default LearningGarageCTA;
