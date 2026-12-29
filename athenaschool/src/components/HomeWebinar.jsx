import React, { useState } from "react";
import { ArrowRight, CalendarDays, CheckCircle2, Clock, Video } from "lucide-react";
import { JANUARY_WEBINAR, isWebinarOver } from "../data/januaryWebinar";
import WebinarModal from "./WebinarModal";
import "./HomeWebinar.css";

const HomeWebinar = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  if (isWebinarOver()) return null;

  const { title, titleRest, dateLabel, topics, times } = JANUARY_WEBINAR;

  return (
    <section
      id="webinar"
      aria-labelledby="webinar-title"
      className="webinar-section bg-white py-16 lg:py-20"
    >
      <div className="max-w-[1200px] mx-auto px-5 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">

          {/* PHOTO */}
          <div className="relative">
            <img
              src="/assets/images/parent-help.jpg"
              alt="A parent sitting beside a child who is writing homework at a table"
              width="1000"
              height="666"
              loading="lazy"
              className="w-full h-auto rounded-[2rem] object-cover shadow-md"
            />
            <span className="absolute top-4 left-4 bg-[#ffc928] text-[#172554] px-5 py-2 rounded-full font-extrabold text-sm shadow-sm">
              Free
            </span>
          </div>

          {/* CONTENT */}
          <div className="webinar-copy text-left">
            <span className="inline-block bg-[#dff5f0] text-teal-700 text-[11px] font-extrabold uppercase tracking-[0.12em] px-4 py-2 rounded-full">
              Free webinar for parents
            </span>

            <h2
              id="webinar-title"
              className="text-[#172554] font-extrabold"
            >
              {title}
              <span className="block text-xl lg:text-2xl text-blue-700 font-bold mt-2">
                {titleRest}
              </span>
            </h2>

            <ul className="webinar-meta text-sm font-bold text-slate-700">
              <li className="inline-flex items-center gap-2">
                <CalendarDays size={17} className="text-teal-600 shrink-0" aria-hidden="true" />
                <span>{dateLabel}</span>
              </li>
              <li className="inline-flex items-center gap-2">
                <Clock size={17} className="text-teal-600 shrink-0" aria-hidden="true" />
                <span>One hour</span>
              </li>
              <li className="inline-flex items-center gap-2">
                <Video size={17} className="text-teal-600 shrink-0" aria-hidden="true" />
                <span>Live online</span>
              </li>
            </ul>

            <ul className="webinar-topics">
              {topics.map(({ heading, text }) => (
                <li key={heading} className="flex items-start gap-3 text-sm text-slate-600 leading-relaxed">
                  <CheckCircle2
                    size={19}
                    className="text-teal-600 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="block text-[#172554] font-extrabold">{heading}</strong>
                    {text}
                  </span>
                </li>
              ))}
            </ul>

            <div className="webinar-cta-row">
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="webinar-cta-btn inline-flex cursor-pointer items-center gap-2 px-7 py-3.5 rounded-full font-extrabold text-sm"
              >
                Save my free seat
                <ArrowRight size={15} aria-hidden="true" />
              </button>
              <span className="text-xs font-semibold text-slate-500">
                Free · Joining link sent by email
              </span>
            </div>
          </div>
        </div>

        {/* TIMES */}
        <div className="mt-12 rounded-[2rem] border border-slate-200 bg-[#f5f8ff] p-6 lg:p-8">
          <h3 className="webinar-times-title text-[#172554] font-extrabold">
            Your local start time
          </h3>
          <dl className="webinar-times-grid">
            {times.map(({ cities, time }) => (
              <div
                key={cities}
                className="flex items-center justify-between gap-4 bg-white rounded-2xl px-5 py-3 text-sm border border-slate-100 w-full sm:w-[calc(50%-0.375rem)] lg:w-[calc(33.333%-0.5rem)]"
              >
                <dt className="text-slate-600">{cities}</dt>
                <dd className="m-0 font-extrabold text-[#172554] whitespace-nowrap">{time}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {isModalOpen && (
        <WebinarModal isOpen onClose={() => setIsModalOpen(false)} />
      )}
    </section>
  );
};

export default HomeWebinar;
