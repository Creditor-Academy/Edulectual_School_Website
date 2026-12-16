import React from "react";
import { Link } from "react-router-dom";
import AdmissionsCTA from "../../components/AdmissionsCTA";
import {
  Monitor,
  Globe,
  Star,
  Clock,
  Tag,
  Users,
  Lightbulb,
  ShieldCheck,
  ArrowRight,
  GraduationCap,
  Laptop,
  BookOpen,
  Heart,
  CheckCircle,
  Sparkles,
  MessageSquare,
} from "lucide-react";

const WhatSetsUsApart = () => {
  const features = [
    {
      number: "01",
      title: "Two recognised pathways in one school",
      description:
        "Choose the Pearson Edexcel British pathway, leading to International GCSE and International A Level, or the Indian curriculum pathway with NIOS examinations. You can stay with one school from Nursery to Grade 12.",
      icon: GraduationCap,
    },
    {
      number: "02",
      title: "The same curriculum in every country",
      description:
        "Whether you live in India, the UAE, Qatar, Oman, Kuwait, Bahrain, the UK, Australia, the US or Canada, your child follows the same curriculum. If your family relocates, school continues as before.",
      icon: Globe,
    },
    {
      number: "03",
      title: "Live teaching, not just videos",
      description:
        "Our classes are taught live by teachers, with discussion, group work and feedback. Recorded material supports learning but does not replace the teacher.",
      icon: Star,
    },
    {
      number: "04",
      title: "Timetables for your time zone",
      description:
        "Class batches are arranged by region, so lessons fit your family's day.",
      icon: Clock,
    },
    {
      number: "05",
      title: "Clear, published fees",
      description:
        "Our 2027-28 fee ranges and every discount, including founding-family, early-bird, sibling, referral and scholarship offers, are listed openly, with a 35% cap on combined discounts.",
      icon: Tag,
    },
    {
      number: "06",
      title: "Try before you commit",
      description:
        "Every family can book a free 2-week trial or demo class, and the ₹999 / USD 12 registration fee is waived during launch.",
      icon: Sparkles,
    },
    {
      number: "07",
      title: "Built on a learning-technology company",
      description:
        "Our platform is built with Athena LMS, so timetables, assignments, feedback and parent reports sit in one place.",
      icon: Laptop,
    },
    {
      number: "08",
      title: "What we will not claim",
      description:
        "We do not publish learner numbers, rankings or awards that we cannot back up with evidence. As our first cohorts complete their year, we will share real outcomes. Until then, the best evidence is a lesson, so we invite every family to try one.",
      icon: ShieldCheck,
    },
    {
      number: "09",
      title: "Compare for yourself",
      description:
        "Use the points on this page as a checklist when comparing online schools, and ask each school the same questions.",
      icon: MessageSquare,
    },
  ];

  const exploreLinks = [
    {
      title: "Compare the two pathways",
      link: "/pathway",
    },
    {
      title: "Fees and discounts",
      link: "/fees",
    },
    {
      title: "Class timings by region",
      link: "/batch-timings",
    },
    {
      title: "Our learning platform",
      link: "/features",
    },
    {
      title: "Book a free trial",
      link: "/admissions#free-trial",
    },
  ];

  const handleTrialClick = () => {
    window.location.href = "/admissions#free-trial";
  };

  const handleApplyClick = () => {
    window.location.href = "/admissions#apply";
  };

  return (
    <main className="g-home overflow-hidden bg-white text-slate-800">



      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#eef3ff] via-[#f8f1ff] to-[#fff2e8] pt-10 md:pt-14 pb-20 lg:pb-24">

        {/* Decorative circles */}
        <div className="absolute -top-24 -right-28 w-[380px] h-[380px] rounded-full bg-[#ffe9c8]/80 blur-2xl" />
        <div className="absolute -bottom-16 -left-20 w-64 h-64 rounded-full bg-[#ccefe9]/80 blur-2xl" />

        <div className="max-w-[1200px] mx-auto px-5 lg:px-10 relative z-10">

          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="text-sm text-slate-500 mb-8">
            <Link to="/" className="hover:text-blue-700 transition-colors">
              Home
            </Link>
            <span className="mx-2">›</span>
            <Link to="/about" className="hover:text-blue-700 transition-colors">
              About
            </Link>
            <span className="mx-2">›</span>
            <span aria-current="page" className="font-bold text-[#172554]">
              Why Choose Us
            </span>
          </nav>

          <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">

            {/* Hero content */}
            <div>

              <span className="inline-flex items-center gap-2 bg-white/90 text-teal-700 px-4 py-2 rounded-full text-xs font-extrabold uppercase tracking-wider mb-6 shadow-sm">
                <Star size={16} />
                Why Choose Us
              </span>

              <h1 className="text-[#172554] text-4xl sm:text-5xl lg:text-[48px] leading-[1.15] font-extrabold tracking-tight mb-6">
                Why Choose{" "}
                <span className="text-blue-700">
                  Athena AI School?
                </span>
              </h1>

              <p className="text-[15px] md:text-base text-slate-600 leading-[1.85] max-w-xl">
                There are many ways to learn online. Here is what is specific
                to Athena AI School, so you can compare us fairly
                with other options.
              </p>

              <div className="flex flex-wrap gap-4 mt-9">

                <Link
                  to="/admissions#free-trial"
                  className="inline-flex items-center gap-2 bg-[#ffc928] text-[#172554] px-6 py-3.5 rounded-full font-extrabold text-sm shadow-[0_4px_0_#d9a500] transition free-trial-cta free-trial-cta-blue trial-cta-no-hover"
                >
                  Book a free 2-week trial
                  <ArrowRight size={18} />
                </Link>

                <Link
                  to="/admissions#apply"
                  className="inline-flex items-center justify-center px-6 py-3.5 rounded-full border-[1.5px] border-blue-600 bg-white text-blue-700 font-extrabold text-sm hover:bg-blue-50 transition apply-2027-28-cta apply-2027-28-cta-blue"
                >
                  Apply for 2027-28
                </Link>

              </div>

              {/* Hero highlights */}
              <div className="flex flex-wrap gap-6 mt-10">

                <div className="flex items-center gap-3">
                  <div className="bg-green-100 p-3 rounded-xl">
                    <CheckCircle className="text-green-700" size={22} />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">
                      Admissions Open
                    </p>
                    <p className="text-sm text-slate-500">
                      2027-28
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="bg-pink-100 p-3 rounded-xl">
                    <Monitor className="text-pink-700" size={22} />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">
                      Live Online Classes
                    </p>
                    <p className="text-sm text-slate-500">
                      Nursery to Grade 12
                    </p>
                  </div>
                </div>

              </div>

            </div>

            {/* Hero image */}
            <div className="relative max-w-lg mx-auto w-full">

              <div className="absolute inset-0 bg-gradient-to-br from-[#0878a8] via-[#236fa5] to-[#91c84c] rounded-[2.5rem] rotate-3 opacity-90" />

              <div className="relative rounded-[2.5rem] overflow-hidden border-[8px] border-white shadow-2xl">

                <img
                  src="/assets/images/boy-wave.jpg"
                  alt="Boy waving to his online class"
                  className="w-full h-[360px] md:h-[470px] object-cover"
                />

              </div>

              {/* Floating card */}
              <div className="absolute -bottom-6 -left-4 md:-left-10 bg-white rounded-2xl p-5 shadow-xl flex items-center gap-4">

                <div className="bg-pink-100 p-4 rounded-xl">
                  <Monitor size={26} className="text-pink-600" />
                </div>

                <div>
                  <p className="font-bold text-slate-950">
                    Live Online Classes
                  </p>
                  <p className="text-sm text-slate-500">
                    Nursery to Grade 12
                  </p>
                </div>

              </div>

              {/* Second floating card */}
              <div className="absolute -top-5 -right-3 md:-right-6 bg-white rounded-2xl p-4 shadow-xl">

                <div className="flex items-center gap-3">

                  <div className="bg-yellow-100 p-3 rounded-xl">
                    <Star className="text-yellow-600" size={22} />
                  </div>

                  <div>
                    <p className="font-bold text-slate-950">
                      Admissions Open
                    </p>
                    <p className="text-sm text-slate-500">
                      2027-28
                    </p>
                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>
      </section>

      {/* ================= INTRO SECTION ================= */}
      <section className="container mx-auto px-6 py-16 md:py-24">

        <div className="grid md:grid-cols-2 gap-12 items-center">

          <div className="space-y-6">

            <span className="text-sm font-black uppercase tracking-[0.2em] text-blue-950">
              A Different Approach to Online Education
            </span>

            <h2 className="font-bold leading-tight">
              Education That Goes Beyond the Screen
            </h2>

            <p className="text-slate-600 ">
              At Athena AI School, we combine recognised
              curricula, live teaching, flexible regional timetables and
              technology to create a learning experience designed around
              children and families.
            </p>

            <p className="text-slate-600 leading-relaxed">
              We believe online schooling should offer more than recorded
              lessons. It should provide structure, teachers, support,
              transparent information and a genuine school experience.
            </p>

            <Link
              to="/admissions#free-trial"
              className="inline-flex items-center gap-2 bg-[#ffc928] text-[#172554] px-6 py-3.5 rounded-full font-extrabold text-sm shadow-[0_4px_0_#d9a500] transition-all free-trial-cta free-trial-cta-blue trial-cta-no-hover"
            >
              Experience a Trial Class
              <ArrowRight size={18} />
            </Link>

          </div>

          {/* Decorative Grid */}
          <div className="grid grid-cols-2 gap-4">

            <div className="aspect-square bg-[#e8efff] p-6 md:p-8 rounded-3xl flex flex-col justify-end text-[#172554]">
              <GraduationCap size={36} className="mb-4 text-amber-500" />
              <h4 className="font-bold uppercase text-sm tracking-wider">
                Recognised Education
              </h4>
            </div>

            <div className="aspect-square bg-[#fff2d6] p-6 md:p-8 rounded-3xl flex flex-col justify-end text-[#172554]">
              <Globe size={36} className="mb-4 text-blue-950" />
              <h4 className="font-bold uppercase text-sm tracking-wider">
                Global Learning
              </h4>
            </div>

            <div className="aspect-square bg-[#e2f5ef] p-6 md:p-8 rounded-3xl flex flex-col justify-end text-[#172554]">
              <Users size={36} className="mb-4 text-rose-500" />
              <h4 className="font-bold uppercase text-sm tracking-wider">
                Live Teachers
              </h4>
            </div>

            <div className="aspect-square bg-[#fce9ee] p-6 md:p-8 rounded-3xl flex flex-col justify-end text-[#172554]">
              <Laptop size={36} className="mb-4 text-amber-500" />
              <h4 className="font-bold uppercase text-sm tracking-wider">
                Smart Technology
              </h4>
            </div>

          </div>

        </div>

      </section>

      {/* ================= FEATURES SECTION ================= */}
      <section className="py-20 lg:py-28 bg-[#f5f8fc]">

        <div className="container mx-auto px-6">

          <div className="text-center mb-16">

            <span className="text-sm font-black uppercase tracking-[0.2em] text-blue-950 mb-3 block">
              Our Difference
            </span>

            <h2 className="text-[#172554] text-3xl lg:text-4xl font-extrabold">
              What Makes Athena Different?
            </h2>

            <p className="text-slate-500  leading-relaxed">
              Nine reasons families can make an informed choice about
              their child's online education.
            </p>

          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">

            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.number}
                  className={`rounded-3xl p-8 md:p-9 group border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${["bg-[#eef3ff] border-[#dce7ff]", "bg-[#fff7e7] border-[#f7e8bf]", "bg-[#eaf7f2] border-[#d4eee3]", "bg-[#fff0f2] border-[#f7dce2]"][(Number(feature.number) - 1) % 4]}`}
                >

                  <div className="flex justify-between items-center mb-7">

                    <div className="bg-white/90 text-blue-700 p-4 rounded-2xl shadow-sm group-hover:bg-[#172554] group-hover:text-white transition-all">
                      <Icon size={28} />
                    </div>

                    <span className="text-4xl font-black text-[#9bb5e8] group-hover:text-blue-400 transition-colors">
                      {feature.number}
                    </span>

                  </div>

                  <h3 className="text-xl font-bold text-slate-950 mb-4 leading-snug">
                    {feature.title}
                  </h3>

                  <p className="text-slate-600 text-sm leading-relaxed">
                    {feature.description}
                  </p>

                </div>
              );
            })}

          </div>

        </div>

      </section>

      {/* ================= TRANSPARENCY SECTION ================= */}
      <section className="container mx-auto px-6 py-20 md:py-24">

        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">

          <div>

            <span className="text-sm font-black uppercase tracking-[0.2em] align-center text-blue-950">
              Transparency Matters
            </span>

            <h2 className="text-3xl md:text-4xl font-bold mt-5 mb-8">
              What We Will Not Claim
            </h2>

            <p className="text-slate-600 leading-relaxed mb-6">
              We do not publish learner numbers, rankings or awards that
              we cannot back up with evidence. As our first cohorts
              complete their year, we will share real outcomes.
            </p>

            <p className="text-slate-600 leading-relaxed">
              Until then, the best evidence is a lesson, so we invite
              every family to try one.
            </p>

            <Link
              to="/admissions#free-trial"
              className="inline-flex items-center gap-2 bg-[#ffc928] text-[#172554] px-6 py-3.5 rounded-full font-extrabold text-sm mt-8 shadow-[0_4px_0_#d9a500] transition-all free-trial-cta free-trial-cta-blue trial-cta-no-hover"
            >
              Experience Our Classes
              <ArrowRight size={18} />
            </Link>

          </div>

          <div className="bg-gradient-to-br from-[#e8efff] via-[#f2edff] to-[#e2f5ef] rounded-[2rem] p-10 md:p-14 text-[#172554] relative overflow-hidden border border-blue-100">

            <div className="absolute -top-10 -right-5 text-[12rem] font-black text-white/5 leading-none">
              "
            </div>

            <div className="relative z-10">

              <span className="text-amber-500 text-sm font-bold uppercase tracking-[0.2em]">
                Our Promise
              </span>

              <h3 className="text-2xl md:text-3xl font-bold mt-6 mb-6 leading-relaxed">
                The best evidence of an online school is the learning
                experience itself.
              </h3>

              <p className="text-slate-600 leading-relaxed">
                We believe families deserve the opportunity to experience
                our teaching, interact with our teachers and understand
                how our school works before making a commitment.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* ================= COMPARE SECTION ================= */}
      <section className="py-20 lg:py-24 bg-gradient-to-br from-[#eef3ff] via-[#f8f1ff] to-[#fff2e8]">

        <div className="container mx-auto px-6">

          <div className="max-w-3xl mx-auto text-center">

            <span className="text-sm font-black uppercase tracking-[0.2em] text-blue-950">
              Make an Informed Decision
            </span>

            <h2 className="text-[#172554] text-3xl lg:text-4xl font-extrabold mt-5 mb-8">
              Compare for Yourself
            </h2>

            <p className="text-slate-600 leading-relaxed mb-6">
              Use the points on this page as a checklist when comparing
              online schools, and ask each school the same questions.
            </p>

            <p className="text-slate-600 leading-relaxed">
              Look at the curriculum, teaching methods, fees, flexibility,
              technology and student support. We encourage families to
              compare their options and choose the school that best
              supports their child's learning.
            </p>

          </div>

        </div>

      </section>

      {/* ================= EXPLORE MORE ================= */}
      <section className="py-16 bg-[#f5f8fc]">

        <div className="container mx-auto px-6">

          <h2 className="text-2xl md:text-3xl font-bold mb-8">
            Explore More
          </h2>

          <div className="flex flex-wrap gap-4">

            {exploreLinks.map((item, index) => (
              <Link
                key={index}
                to={item.link}
                className="bg-white border border-blue-100 text-[#172554] px-6 py-4 rounded-full font-bold hover:bg-[#172554] hover:text-white transition-all shadow-sm"
              >
                {item.title}
                <ArrowRight size={16} className="inline ml-2" />
              </Link>
            ))}

          </div>

        </div>

      </section>

      {/* ================= ADMISSIONS CTA ================= */}
      <div className="py-8">
        <AdmissionsCTA />
      </div>

      {/* ================= MOBILE CTA ================= */}
      <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-white border-t border-slate-200 p-3 flex gap-3 shadow-2xl">

        <Link
          to="/admissions#apply"
          className="flex-1 text-center bg-white border-2 border-blue-600 text-blue-700 rounded-full py-3 font-extrabold text-sm apply-2027-28-cta apply-2027-28-cta-blue"
        >
          Apply 2027-28
        </Link>

        <Link
          to="/admissions#free-trial"
          className="flex-1 text-center bg-[#ffc928] text-[#172554] rounded-full py-3 font-extrabold text-sm free-trial-cta free-trial-cta-blue trial-cta-no-hover"
        >
          Free 2-week trial
        </Link>

      </div>

    </main>
  );
};

export default WhatSetsUsApart;