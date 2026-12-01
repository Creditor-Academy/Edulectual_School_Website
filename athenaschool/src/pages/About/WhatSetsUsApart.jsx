import React from "react";
import { Link } from "react-router-dom";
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
    <div className="min-h-screen bg-white text-slate-900 font-sans">

      {/* ================= ANNOUNCEMENT ================= */}
      <div className="bg-blue-950 text-white text-center px-4 py-3 text-sm">
        <p>
          Admissions for 2027-28 are open. Founding families save 25% when
          they enrol by 31 March 2027.
          <Link
            to="/fees"
            className="ml-2 font-bold text-yellow-300 hover:text-white underline underline-offset-4"
          >
            See fees and offers →
          </Link>
        </p>
      </div>

      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-cyan-50 py-16 md:py-24">

        {/* Decorative circles */}
        <div className="absolute -top-24 -left-20 w-72 h-72 rounded-full bg-blue-100/60 blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-yellow-100/40 blur-3xl" />

        <div className="container mx-auto px-6 relative z-10">

          {/* Breadcrumb */}
          <nav className="text-sm text-slate-500 mb-10">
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

          <div className="grid lg:grid-cols-2 gap-14 items-center">

            {/* Hero content */}
            <div>

              <span className="inline-flex items-center gap-2 bg-yellow-100 text-blue-950 px-4 py-2 rounded-full text-sm font-bold mb-6">
                <Star size={16} />
                Why Choose Us
              </span>

              <h1 className="text-4xl md:text-6xl font-black leading-tight text-slate-950 mb-6">
                Why Choose{" "}
                <span className="text-blue-950">
                  Edulectual K12 Online School?
                </span>
              </h1>

              <p className="text-lg md:text-xl text-slate-600 leading-relaxed max-w-xl">
                There are many ways to learn online. Here is what is specific
                to Edulectual K12 Online School, so you can compare us fairly
                with other options.
              </p>

              <div className="flex flex-wrap gap-4 mt-9">

                <Link
                  to="/admissions#free-trial"
                  className="inline-flex items-center gap-3 bg-blue-950 text-white px-7 py-4 rounded-full font-bold transition-all shadow-lg shadow-blue-950/20 free-trial-cta trial-cta-no-hover"
                >
                  Book a free 2-week trial
                  <ArrowRight size={18} />
                </Link>

                <Link
                  to="/admissions#apply"
                  className="inline-flex items-center bg-white border-2 border-blue-950 text-blue-950 px-7 py-4 rounded-full font-bold hover:bg-blue-950 hover:text-white transition-all apply-2027-28-cta apply-2027-28-cta-blue"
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

              <div className="absolute inset-0 bg-yellow-200 rounded-[3rem] rotate-6" />

              <div className="relative rounded-[3rem] overflow-hidden border-8 border-white shadow-2xl">

                <img
                  src="/assets/images/boy-wave.jpg"
                  alt="Boy waving to his online class"
                  className="w-full h-[400px] md:h-[500px] object-cover"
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

            <h2 className="text-3xl md:text-4xl font-bold leading-tight">
              Education That Goes Beyond the Screen
            </h2>

            <p className="text-slate-600 leading-relaxed">
              At Edulectual K12 Online School, we combine recognised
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
              className="inline-flex items-center gap-3 bg-blue-950 text-white px-8 py-4 rounded-full font-bold hover:bg-blue-800 transition-all"
            >
              Experience a Trial Class
              <ArrowRight size={18} />
            </Link>

          </div>

          {/* Decorative Grid */}
          <div className="grid grid-cols-2 gap-4">

            <div className="aspect-square bg-blue-950 p-6 md:p-8 rounded-3xl flex flex-col justify-end text-white">
              <GraduationCap size={36} className="mb-4 text-yellow-300" />
              <h4 className="font-bold uppercase text-sm tracking-wider">
                Recognised Education
              </h4>
            </div>

            <div className="aspect-square bg-yellow-100 p-6 md:p-8 rounded-3xl flex flex-col justify-end text-slate-950">
              <Globe size={36} className="mb-4 text-blue-950" />
              <h4 className="font-bold uppercase text-sm tracking-wider">
                Global Learning
              </h4>
            </div>

            <div className="aspect-square bg-slate-950 p-6 md:p-8 rounded-3xl flex flex-col justify-end text-white">
              <Users size={36} className="mb-4 text-pink-300" />
              <h4 className="font-bold uppercase text-sm tracking-wider">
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
      <section className="bg-slate-50 py-20 md:py-24">

        <div className="container mx-auto px-6">

          <div className="text-center mb-16">

            <span className="text-sm font-black uppercase tracking-[0.2em] text-blue-950 mb-3 block">
              Our Difference
            </span>

            <h2 className="text-3xl md:text-5xl font-bold text-slate-950">
              What Makes Edulectual Different?
            </h2>

            <p className="text-slate-500 max-w-2xl mx-auto mt-5 leading-relaxed">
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
                  className="bg-white rounded-3xl p-8 md:p-9 group border border-slate-100 hover:border-blue-200 hover:shadow-xl transition-all duration-300"
                >

                  <div className="flex justify-between items-center mb-7">

                    <div className="bg-blue-50 text-blue-950 p-4 rounded-2xl group-hover:bg-blue-950 group-hover:text-white transition-all">
                      <Icon size={28} />
                    </div>

                    <span className="text-4xl font-black text-blue-100 group-hover:text-blue-200 transition-colors">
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

            <span className="text-sm font-black uppercase tracking-[0.2em] text-blue-950">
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
              className="inline-flex items-center gap-3 bg-blue-950 text-white px-8 py-4 rounded-full font-bold mt-8 hover:bg-blue-800 transition-all"
            >
              Experience Our Classes
              <ArrowRight size={18} />
            </Link>

          </div>

          <div className="bg-blue-950 rounded-[2rem] p-10 md:p-14 text-white relative overflow-hidden">

            <div className="absolute -top-10 -right-5 text-[12rem] font-black text-white/5 leading-none">
              "
            </div>

            <div className="relative z-10">

              <span className="text-yellow-300 text-sm font-bold uppercase tracking-[0.2em]">
                Our Promise
              </span>

              <h3 className="text-2xl md:text-3xl font-bold mt-6 mb-6 leading-relaxed">
                The best evidence of an online school is the learning
                experience itself.
              </h3>

              <p className="text-blue-100 leading-relaxed">
                We believe families deserve the opportunity to experience
                our teaching, interact with our teachers and understand
                how our school works before making a commitment.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* ================= COMPARE SECTION ================= */}
      <section className="bg-blue-50 py-20 md:py-24">

        <div className="container mx-auto px-6">

          <div className="max-w-3xl mx-auto text-center">

            <span className="text-sm font-black uppercase tracking-[0.2em] text-blue-950">
              Make an Informed Decision
            </span>

            <h2 className="text-3xl md:text-4xl font-bold text-slate-950 mt-5 mb-8">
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
      <section className="bg-orange-50 py-16">

        <div className="container mx-auto px-6">

          <h2 className="text-2xl md:text-3xl font-bold mb-8">
            Explore More
          </h2>

          <div className="flex flex-wrap gap-4">

            {exploreLinks.map((item, index) => (
              <Link
                key={index}
                to={item.link}
                className="bg-white border border-orange-100 text-blue-950 px-6 py-4 rounded-full font-bold hover:bg-blue-950 hover:text-white transition-all shadow-sm"
              >
                {item.title}
                <ArrowRight size={16} className="inline ml-2" />
              </Link>
            ))}

          </div>

        </div>

      </section>

      {/* ================= ADMISSIONS CTA ================= */}
      <section className="container mx-auto px-6 py-20">

        <div className="relative overflow-hidden bg-blue-950 rounded-[2.5rem]">

          <div className="absolute -top-20 -left-20 w-72 h-72 bg-blue-800 rounded-full blur-3xl opacity-40" />
          <div className="absolute bottom-0 right-0 w-72 h-72 bg-yellow-400 rounded-full blur-3xl opacity-20" />

          <div className="relative z-10 grid lg:grid-cols-2 items-center">

            <div className="p-8 md:p-12 lg:p-16 text-white">

              <span className="inline-block text-yellow-300 text-sm font-bold uppercase tracking-[0.2em] mb-5">
                Admissions Open
              </span>

              <h2 className="text-3xl md:text-5xl font-black leading-tight mb-8">
                Admissions for 2027-28 Are Open
              </h2>

              <p className="text-blue-100 leading-relaxed mb-6">
                Try a free 2-week trial class with our teachers, then
                apply when you are ready. The ₹999 / USD 12 registration
                fee is waived during our launch.
              </p>

              <p className="text-blue-100 leading-relaxed mb-8">
                Annual fees from{" "}
                <span className="text-yellow-300 font-bold">
                  ₹71,000
                </span>{" "}
                (India) /{" "}
                <span className="text-yellow-300 font-bold">
                  USD 2,200
                </span>{" "}
                (international families).
              </p>

              <Link
                to="/fees"
                className="text-yellow-300 font-bold underline underline-offset-4 hover:text-white"
              >
                See full fees →
              </Link>

              <div className="flex flex-wrap gap-4 mt-10">

                <Link
                  to="/admissions#free-trial"
                  className="inline-flex items-center gap-3 bg-white text-blue-950 px-7 py-4 rounded-full font-bold transition-all free-trial-cta free-trial-cta-blue trial-cta-no-hover"
                >
                  Book a free 2-week trial
                  <ArrowRight size={18} />
                </Link>

                <Link
                  to="/admissions#apply"
                  className="inline-flex items-center bg-transparent border-2 border-white text-white px-7 py-4 rounded-full font-bold hover:bg-white hover:text-blue-950 transition-all apply-2027-28-cta"
                >
                  Apply for 2027-28
                </Link>

              </div>

            </div>

            <div className="h-full min-h-[300px] lg:min-h-[500px]">

              <img
                src="/assets/images/family-india.jpg"
                alt="Family learning together at home"
                loading="lazy"
                className="w-full h-full object-cover"
              />

            </div>

          </div>

        </div>

      </section>

      {/* ================= FOOTER ================= */}
      <footer className="bg-slate-950 text-white pt-16 pb-8">

        <div className="container mx-auto px-6">

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10">

            {/* Brand */}
            <div>

              <h3 className="text-2xl font-black mb-4">
                Edulectual K12
              </h3>

              <p className="text-slate-400 text-sm leading-relaxed">
                Edulectual K12 Online School is a fully online school
                for Nursery to Grade 12, teaching the Pearson Edexcel
                British pathway and the Indian curriculum with NIOS exams
                to families in India, the Gulf, the UK, North America
                and Australia.
              </p>

            </div>

            {/* Programs */}
            <div>

              <h4 className="font-bold text-lg mb-5">
                Programmes
              </h4>

              <ul className="space-y-3 text-sm text-slate-400">

                <li>
                  <Link to="/early-years" className="hover:text-white">
                    Early Years
                  </Link>
                </li>

                <li>
                  <Link to="/british-primary" className="hover:text-white">
                    British Primary
                  </Link>
                </li>

                <li>
                  <Link to="/primary" className="hover:text-white">
                    Indian Primary
                  </Link>
                </li>

                <li>
                  <Link to="/middle" className="hover:text-white">
                    Middle School
                  </Link>
                </li>

                <li>
                  <Link to="/british-upper-secondary" className="hover:text-white">
                    IGCSE
                  </Link>
                </li>

                <li>
                  <Link to="/british-advanced-levels" className="hover:text-white">
                    A Levels
                  </Link>
                </li>

                <li>
                  <Link to="/senior-school" className="hover:text-white">
                    NIOS Senior School
                  </Link>
                </li>

              </ul>

            </div>

            {/* Admissions */}
            <div>

              <h4 className="font-bold text-lg mb-5">
                Admissions
              </h4>

              <ul className="space-y-3 text-sm text-slate-400">

                <li>
                  <Link to="/fees" className="hover:text-white">
                    Fees 2027-28
                  </Link>
                </li>

                <li>
                  <Link to="/admissions#apply" className="hover:text-white">
                    How to apply
                  </Link>
                </li>

                <li>
                  <Link to="/batch-timings" className="hover:text-white">
                    Class timings
                  </Link>
                </li>

                <li>
                  <Link to="/refer-a-parent" className="hover:text-white">
                    Refer a family
                  </Link>
                </li>

                <li>
                  <Link to="/faq" className="hover:text-white">
                    FAQs
                  </Link>
                </li>

              </ul>

            </div>

            {/* School */}
            <div>

              <h4 className="font-bold text-lg mb-5">
                School
              </h4>

              <ul className="space-y-3 text-sm text-slate-400">

                <li>
                  <Link to="/about" className="hover:text-white">
                    About us
                  </Link>
                </li>

                <li>
                  <Link to="/our-leaders" className="hover:text-white">
                    Our leaders
                  </Link>
                </li>

                <li>
                  <Link to="/values-and-ethos" className="hover:text-white">
                    Our values
                  </Link>
                </li>

                <li>
                  <Link to="/how-it-works" className="hover:text-white">
                    How it works
                  </Link>
                </li>

                <li>
                  <Link to="/special-education" className="hover:text-white">
                    Special education
                  </Link>
                </li>

                <li>
                  <Link to="/contact" className="hover:text-white">
                    Contact
                  </Link>
                </li>

              </ul>

            </div>

            {/* Contact */}
            <div>

              <h4 className="font-bold text-lg mb-5">
                Contact
              </h4>

              <ul className="space-y-3 text-sm text-slate-400">

                <li>
                  Phone (India): +91 98117 73207
                </li>

                <li>
                  Phone (USA): +1 (425) 400-9246
                </li>

                <li>
                  <a
                    href="mailto:farah@lmsathena.com"
                    className="hover:text-white"
                  >
                    farah@lmsathena.com
                  </a>
                </li>

                <li>
                  <a
                    href="https://wa.me/919811773207"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white"
                  >
                    WhatsApp: +91 98117 73207
                  </a>
                </li>

                <li>
                  India office: GF-20, Omaxe Square, Jasola District Centre, New Delhi – 110025
                </li>

                <li>
                  USA office: 600 1st Ave, Seattle, WA 98104
                </li>

              </ul>

              <p className="text-xs text-slate-500 mt-5 leading-relaxed">
                Edulectual K12 is a fully online school. Our offices
                handle administration only.
              </p>

            </div>

          </div>

          {/* Social links */}
          <div className="mt-12 border-t border-slate-800 pt-8">

            <h4 className="font-bold mb-4">
              Follow Us
            </h4>

            <div className="flex gap-4 flex-wrap">

              <a
                href="https://www.youtube.com/@edulectualk12"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-full border border-slate-700 text-sm hover:bg-red-600 transition-all"
              >
                YouTube
              </a>

              <a
                href="https://www.linkedin.com/company/edulectual-k12/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-full border border-slate-700 text-sm hover:bg-blue-600 transition-all"
              >
                LinkedIn
              </a>

              <span
                title="Instagram link coming soon [PLACEHOLDER: Instagram URL]"
                className="px-5 py-3 rounded-full border border-slate-800 text-sm text-slate-500 cursor-not-allowed"
              >
                Instagram
              </span>

              <span
                title="X link coming soon [PLACEHOLDER: X URL]"
                className="px-5 py-3 rounded-full border border-slate-800 text-sm text-slate-500 cursor-not-allowed"
              >
                X
              </span>

              <span
                title="Facebook link coming soon [PLACEHOLDER: Facebook URL]"
                className="px-5 py-3 rounded-full border border-slate-800 text-sm text-slate-500 cursor-not-allowed"
              >
                Facebook
              </span>

            </div>

          </div>

          {/* Bottom footer */}
          <div className="border-t border-slate-800 mt-10 pt-8 flex flex-col gap-5 text-xs text-slate-500">

            <p>
              © 2026 Edulectual K12 Online School. All rights reserved.
              {" "}· Privacy [PLACEHOLDER: link]
              {" "}· Terms [PLACEHOLDER: link]
              {" "}· Refunds [PLACEHOLDER: link]
              {" "}· Safeguarding [PLACEHOLDER: link]
            </p>

            <p>
              Pearson Edexcel and NIOS qualifications are awarded by
              those organisations.
              {" "}[PLACEHOLDER: registered legal entity name]
            </p>

          </div>

        </div>

      </footer>

      {/* ================= MOBILE CTA ================= */}
      <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-white border-t border-slate-200 p-3 flex gap-3 shadow-2xl">

        <Link
          to="/admissions#apply"
          className="flex-1 text-center bg-white border-2 border-blue-950 text-blue-950 rounded-full py-3 font-bold text-sm apply-2027-28-cta apply-2027-28-cta-blue"
        >
          Apply 2027-28
        </Link>

        <Link
          to="/admissions#free-trial"
          className="flex-1 text-center bg-blue-950 text-white rounded-full py-3 font-bold text-sm free-trial-cta trial-cta-no-hover"
        >
          Free 2-week trial
        </Link>

      </div>

    </div>
  );
};

export default WhatSetsUsApart;