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

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans">



      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#eef3ff] via-[#f8f1ff] to-[#fff2e8] pt-10 pb-24 md:pt-14 lg:pb-28">

        {/* Decorative circles */}
        <div className="absolute -top-24 -right-28 h-[380px] w-[380px] rounded-full bg-[#ffe9c8] opacity-90" />
        <div className="absolute -bottom-16 -left-20 h-64 w-64 rounded-full bg-[#ccefe9] opacity-80" />

        <div className="relative z-10 mx-auto max-w-[1200px] px-5 lg:px-10">

          {/* Breadcrumb */}
          <nav className="mb-8 text-sm text-slate-500">
            <Link to="/" className="hover:text-blue-950">
              Home
            </Link>
            <span className="mx-2">›</span>
            <Link to="/about" className="hover:text-blue-950">
              About
            </Link>
            <span className="mx-2">›</span>
            <span className="font-bold text-blue-950">
              Why Choose Us
            </span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">

            {/* Hero content */}
            <div>

              <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-sm font-extrabold text-teal-700 shadow-sm">
                <Star size={16} />
                Why Choose Us
              </span>

              <h1 className="mb-6 text-4xl font-extrabold leading-tight tracking-tight text-[#172554] sm:text-5xl lg:text-[48px]">
                Why Choose{" "}
                <span className="text-blue-950">
                  Athena AI School?
                </span>
              </h1>

              <p className="max-w-xl text-base leading-[1.85] text-slate-600 md:text-lg">
                There are many ways to learn online. Here is what is specific
                to Athena AI School, so you can compare us fairly
                with other options.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">

                <Link
                  to="/admissions#free-trial"
                  className="inline-flex items-center gap-2 rounded-full bg-[#ffc928] px-5 py-3 text-sm font-extrabold text-[#172554] shadow-[0_4px_0_#d9a500] transition free-trial-cta trial-cta-no-hover"
                >
                  Book a free 2-week trial
                  <ArrowRight size={18} />
                </Link>

                <Link
                  to="/admissions#apply"
                  className="inline-flex items-center justify-center rounded-full border-[1.5px] border-blue-600 bg-white px-5 py-3 text-sm font-extrabold text-blue-700 transition hover:bg-blue-50 apply-2027-28-cta apply-2027-28-cta-blue"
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
            <div className="relative mx-auto mt-5 w-full max-w-[460px] lg:ml-auto lg:mt-0">

              <div className="relative mx-auto aspect-square w-full max-w-[400px]">
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#0878a8] via-[#236fa5] to-[#91c84c] p-[10px] shadow-lg">
                  <div className="h-full w-full rounded-full bg-white p-[6px]">
                    <div className="h-full w-full overflow-hidden rounded-full">
                      <img
                        src="/assets/images/hero.jpg"
                        alt="Girl with headphones learning on a laptop in a colourful room"
                        className="home-hero-image h-full w-full object-cover"
                      />
                    </div>
                  </div>
                </div>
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

            <h2 className="text-3xl md:text-4xl font-bold leading-tight">
              Education That Goes Beyond the Screen
            </h2>

            <p className="text-slate-600 leading-relaxed">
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
              className="inline-flex items-center gap-3 bg-blue-950 px-8 py-4 font-bold text-white transition-all hover:bg-blue-800"
              style={{ color: "#ffffff" }}
            >
              Experience a Trial Class
              <ArrowRight size={18} />
            </Link>

          </div>

          {/* Decorative Grid */}
          <div className="grid grid-cols-2 gap-4">

            <div className="aspect-square bg-blue-950 p-6 md:p-8 rounded-3xl flex flex-col justify-end text-white">
              <GraduationCap size={36} className="mb-4 text-yellow-300" />
              <h4 className="text-sm font-bold uppercase tracking-wider text-white" style={{ color: "#ffffff" }}>
                Recognised Education
              </h4>
            </div>

            <div className="aspect-square bg-yellow-100 p-6 md:p-8 rounded-3xl flex flex-col justify-end text-slate-950">
              <Globe size={36} className="mb-4 text-blue-950" />
              <h4 className="text-sm font-bold uppercase tracking-wider text-blue-950" style={{ color: "#172554" }}>
                Global Learning
              </h4>
            </div>

            <div className="aspect-square bg-slate-950 p-6 md:p-8 rounded-3xl flex flex-col justify-end text-white">
              <Users size={36} className="mb-4 text-pink-300" />
              <h4 className="text-sm font-bold uppercase tracking-wider text-white" style={{ color: "#ffffff" }}>
                Live Teachers
              </h4>
            </div>

            <div className="aspect-square bg-blue-700 p-6 md:p-8 rounded-3xl flex flex-col justify-end text-white">
              <Laptop size={36} className="mb-4 text-yellow-300" />
              <h4 className="font-bold uppercase text-sm tracking-wider">
                Smart Technology
              </h4>
            </div>

          </div>

        </div>

      </section>

      {/* ================= FEATURES SECTION ================= */}
      <section className="bg-[#f5f8fc] py-20 md:py-24">

        <div className="mx-auto max-w-[1200px] px-5 lg:px-10">

          <div className="text-center mb-16">

            <span className="text-sm font-black uppercase tracking-[0.2em] text-blue-950 mb-3 block">
              Our Difference
            </span>

            <h2 className="text-3xl md:text-5xl font-bold text-slate-950">
              What Makes Athena Different?
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-center leading-relaxed text-slate-500">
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
                  className="group rounded-[1.75rem] border border-slate-100 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl lg:p-8"
                >

                  <div className="flex justify-between items-center mb-7">

                    <div className="bg-blue-50 text-blue-950 p-4 rounded-2xl group-hover:bg-blue-950 group-hover:text-white transition-all">
                      <Icon size={28} />
                    </div>

                    <span className="text-4xl font-black text-blue-100 group-hover:text-blue-200 transition-colors">
                      {feature.number}
                    </span>

                  </div>

                  <h3 className="mb-3 text-xl font-bold leading-snug text-slate-950">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-base leading-7 text-slate-600">
                    {feature.description}
                  </p>

                </div>
              );
            })}

          </div>

        </div>

      </section>

      {/* ================= TRANSPARENCY SECTION ================= */}
      <section className="py-20 md:py-24">

        <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-5 md:grid-cols-2 md:gap-16 lg:px-10">

          <div>

            <span className="text-sm font-black uppercase tracking-[0.2em] text-blue-950">
              Transparency Matters
            </span>

            <h2 className="text-3xl md:text-4xl font-bold mt-5 mb-8">
              What We Will Not Claim
            </h2>

            <p className="mb-6 text-base leading-7 text-slate-600">
              We do not publish learner numbers, rankings or awards that
              we cannot back up with evidence. As our first cohorts
              complete their year, we will share real outcomes.
            </p>

            <p className="text-base leading-7 text-slate-600">
              Until then, the best evidence is a lesson, so we invite
              every family to try one.
            </p>

            <Link
              to="/admissions#free-trial"
              className="inline-flex items-center gap-3 bg-blue-950 text-white px-8 py-4 rounded-full font-bold mt-8 hover:bg-blue-800 transition-all"
              style={{ color: "#ffffff" }}
            >
              Experience Our Classes
              <ArrowRight size={18} />
            </Link>

          </div>

          <div className="relative overflow-hidden rounded-[2rem] bg-blue-950 p-8 text-white md:p-12 lg:p-14">

            <div className="absolute -top-10 -right-5 text-[12rem] font-black text-white/5 leading-none">
              "
            </div>

            <div className="relative z-10">

              <span className="text-yellow-300 text-sm font-bold uppercase tracking-[0.2em]">
                Our Promise
              </span>

              <h3 className="mt-6 mb-6 text-2xl font-bold leading-relaxed text-white md:text-3xl">
                The best evidence of an online school is the learning
                experience itself.
              </h3>

              <p className="text-base leading-7 text-white" style={{ color: "#ffffff" }}>
                We believe families deserve the opportunity to experience
                our teaching, interact with our teachers and understand
                how our school works before making a commitment.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* ================= COMPARE SECTION ================= */}
      <section className="bg-[#f5f8fc] py-20 md:py-24">

        <div className="mx-auto max-w-[1200px] px-5 lg:px-10">

          <div className="max-w-3xl mx-auto text-center">

            <span className="text-sm font-black uppercase tracking-[0.2em] text-blue-950">
              Make an Informed Decision
            </span>

            <h2 className="text-3xl md:text-4xl font-bold text-slate-950 mt-5 mb-8">
              Compare for Yourself
            </h2>

            <p className="mb-6 text-base leading-7 text-slate-600">
              Use the points on this page as a checklist when comparing
              online schools, and ask each school the same questions.
            </p>

            <p className="text-base leading-7 text-slate-600">
              Look at the curriculum, teaching methods, fees, flexibility,
              technology and student support. We encourage families to
              compare their options and choose the school that best
              supports their child's learning.
            </p>

          </div>

        </div>

      </section>

      {/* ================= EXPLORE MORE ================= */}
      <section className="bg-white py-16">

        <div className="mx-auto max-w-[1200px] px-5 lg:px-10">

          <h2 className="text-2xl md:text-3xl font-bold mb-8">
            Explore More
          </h2>

          <div className="flex flex-wrap gap-4">

            {exploreLinks.map((item, index) => (
              <Link
                key={index}
                to={item.link}
                className="rounded-full border border-slate-200 bg-white px-6 py-4 text-base font-bold text-blue-950 shadow-sm transition-all hover:bg-blue-950 hover:text-white"
              >
                {item.title}
                <ArrowRight size={16} className="inline ml-2" />
              </Link>
            ))}

          </div>

        </div>

      </section>
      <AdmissionsCTA />


    </div>
  );
};

export default WhatSetsUsApart;
