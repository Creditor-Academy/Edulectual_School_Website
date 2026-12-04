import React from 'react';
import { Mail, MessageCircle } from 'lucide-react';

const LearningGarageCTA = () => (
  <section className="bg-white px-5 py-20 lg:px-10">
    <div className="mx-auto max-w-[1200px] rounded-[2rem] bg-[#14215B] px-6 py-10 text-white sm:px-10 lg:px-14">
      <div className="mx-auto max-w-3xl text-center">
        <span className="text-xs font-extrabold uppercase tracking-[0.15em] text-blue-200">Talk to our team</span>
        <h2 className="mt-3 text-3xl font-extrabold lg:text-4xl">Questions about Learning Garage?</h2>
        <p className="mt-4 leading-7 text-blue-100">Contact us for help with workshop choices, bookings or your visit.</p>
      </div>

      <div className="mx-auto mt-8 grid max-w-3xl gap-4 sm:grid-cols-2">
        <a href="mailto:info@k12onlineschool.com" className="flex items-center gap-4 rounded-2xl bg-white/10 p-5 transition hover:bg-white/15">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-blue-700"><Mail size={22} /></span>
          <span><span className="block font-extrabold">Email us</span><span className="mt-1 block break-all text-sm text-blue-100">info@k12onlineschool.com</span></span>
        </a>
        <a href="tel:+919663213636" className="flex items-center gap-4 rounded-2xl bg-white/10 p-5 transition hover:bg-white/15">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-blue-700"><MessageCircle size={22} /></span>
          <span><span className="block font-extrabold">Call or WhatsApp</span><span className="mt-1 block text-sm text-blue-100">+91 96632 13636</span></span>
        </a>
      </div>
    </div>
  </section>
);

export default LearningGarageCTA;
