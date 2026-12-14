import React from "react";
import { Link } from "react-router-dom";
import {
  Baby,
  BookOpen,
  ClipboardCheck,
  Globe2,
  GraduationCap,
  Languages as LanguagesIcon,
  Laptop,
  MessageCircle,
  RefreshCw,
  Tv,
} from "lucide-react";
import AdmissionsCTA from "../../components/AdmissionsCTA";

const Languages = () => {
  const languageStages = [
    {
      title: "Early Years and Primary",
      description:
        "English plus a second language, building vocabulary, listening skills and confidence through age-appropriate activities.",
      color: "bg-[#FFF0F5]",
      iconBg: "bg-pink-100",
      icon: Baby,

    },
    {
      title: "Middle School / Lower Secondary",
      description:
        "A second language as part of the timetable, with an optional third depending on the available choices and programme.",
      color: "bg-[#EEF4FF]",
      iconBg: "bg-blue-100",
      icon: BookOpen,

    },
    {
      title: "Grades 9–12",
      description:
        "Languages can be studied as International GCSE or NIOS subjects, depending on the student's chosen pathway and subject availability.",
      color: "bg-[#F3EEFF]",
      iconBg: "bg-purple-100",
      icon: GraduationCap,

    },
  ];

  const languageFeatures = [
    {
      title: "Choosing a Language",
      icon: Globe2,
      description:
        "Think about where your family lives and where your child may study later. Families in the Gulf often choose Arabic, families planning to return to India may choose Hindi or a regional language, and others pick a widely used foreign language. Our teachers can advise families.",

      color: "bg-[#FFF1E8]",
    },
    {
      title: "How We Teach Languages Online",
      icon: Laptop,
      description:
        "Small live online classes focus on speaking and listening, backed by reading and writing practice. Children use songs and games in the early years, and conversation, grammar and exam practice later.",

      color: "bg-[#E8F5FF]",
    },
    {
      title: "Changing Language",
      icon: RefreshCw,
      description:
        "Students can usually change their language choice at the start of a school year, subject to availability and programme requirements. Families can contact our academic team for guidance.",
      color: "bg-[#F3EFFF]",
    },
    {
      title: "Languages and Exams",
      icon: ClipboardCheck,
      description:
        "On the British pathway, a language can be taken as an International GCSE subject in Grades 9–10. On the Indian pathway, NIOS offers language subjects at Secondary and Senior Secondary level. Subject availability depends on the pathway.",
      color: "bg-[#E9FFF5]",
    },
    {
      title: "Supporting a Language at Home",
      icon: MessageCircle,
      description:
        "Children improve fastest when they hear and use a language outside lessons. Simple habits help, such as watching a short programme, reading a picture book together or talking to grandparents in a home language.",
      color: "bg-[#FFF9E8]",
    },
  ];

  const homeActivities = [
    {
      title: "Watch Together",
      description:
        "Watch a short programme or video in the language your child is learning.",
      icon: Tv,
      color: "bg-blue-50",
    },
    {
      title: "Read Together",
      description:
        "Read picture books, stories or simple reading materials to build vocabulary and comprehension.",
      icon: BookOpen,
      color: "bg-purple-50",
    },
    {
      title: "Speak Together",
      description:
        "Encourage conversations with family members, including grandparents, using a home or heritage language.",
      icon: MessageCircle,
      color: "bg-pink-50",
    },
  ];

  const exploreLinks = [
    {
      title: "Indian Curriculum Primary",
      href: "/primary",
    },
    {
      title: "British Lower Secondary",
      href: "/british-lower-secondary",
    },
    {
      title: "NIOS Senior School",
      href: "/senior-school",
    },
    {
      title: "International GCSE",
      href: "/british-upper-secondary",
    },
  ];

  return (
    <div className="min-h-screen bg-white font-['Nunito',sans-serif] text-[#24304D]">

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#F0F7FF] via-white to-[#FFF5E9] px-4 pb-20 pt-24 md:pb-28">
        <div className="absolute -left-20 top-20 h-72 w-72 rounded-full bg-blue-200/30 blur-3xl" />
        <div className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-pink-200/30 blur-3xl" />

        <div className="container relative mx-auto max-w-7xl">
          {/* Breadcrumb */}
          <nav className="mb-10 text-sm text-gray-500">
            <Link to="/" className="hover:text-blue-700">
              Home
            </Link>{" "}
            &gt; Pathways &amp; Curriculum &gt;{" "}
            <span className="font-semibold text-[#14215B]">Languages</span>
          </nav>

          <div className="grid items-center gap-12 lg:grid-cols-2">
            {/* Hero Content */}
            <div>
              <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#FFE5EF] px-4 py-2 text-sm font-bold text-[#9D315B]">
              Languages
              </span>

              <h1 className="mb-6 font-['Fredoka',sans-serif] text-4xl font-bold leading-tight text-[#14215B] md:text-5xl lg:text-6xl">
                Online Language Classes for Kids at Athena AI School
              </h1>

              <p className="text-lg leading-relaxed text-gray-600">
                English is the main language of teaching at Athena AI School
                Online School on both pathways. Learning another language as
                well helps children think flexibly, connect with their heritage
                and open doors for study and work later. This page explains our
                language options and how to choose.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  to="/apply-now#free-trial"
                  className="inline-flex items-center justify-center rounded-full bg-[#2563EB] px-7 py-3.5 font-bold text-white shadow-lg transition free-trial-cta trial-cta-no-hover"
                >
                  Book a free 2-week trial →
                </Link>

                <Link
                  to="/apply-now#apply"
                  className="inline-flex items-center justify-center rounded-full border-2 border-[#14215B] bg-white px-7 py-3.5 font-bold text-[#14215B] transition hover:-translate-y-1 hover:bg-[#14215B] hover:text-white apply-2027-28-cta apply-2027-28-cta-blue"
                >
                  Apply for 2027-28
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <div className="rounded-2xl border border-blue-100 bg-white px-4 py-3 shadow-sm">
                  <span className="block font-bold text-[#14215B]">
                    <span className="inline-flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-emerald-500" />Live online classes</span>
                  </span>
                  <span className="text-sm text-gray-500">
                    Nursery to Grade 12
                  </span>
                </div>

                <div className="rounded-2xl border border-orange-100 bg-white px-4 py-3 shadow-sm">
                  <span className="block font-bold text-[#14215B]">
                    <span className="inline-flex items-center gap-2"><GraduationCap size={16} aria-hidden="true" />Admissions open</span>
                  </span>
                  <span className="text-sm text-gray-500">2027-28</span>
                </div>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative mx-auto w-full max-w-xl">
              <div className="absolute inset-0 rotate-6 rounded-[2.5rem] bg-gradient-to-br from-blue-200 to-purple-200" />

              <div className="relative overflow-hidden rounded-[2.5rem] border-8 border-white shadow-2xl">
                <img
                  src="/assets/images/early-letters.jpg"
                  alt="Young child holding a letter card in an online class"
                  className="h-[350px] w-full object-cover md:h-[480px]"
                />
              </div>

              <div className="absolute -bottom-6 -left-6 rounded-2xl bg-white p-4 shadow-xl md:-left-10">
                <Globe2 size={26} className="text-blue-600" aria-hidden="true" />
                <p className="mt-1 font-bold text-[#14215B]">
                  Learn languages
                </p>
                <p className="text-sm text-gray-500">Explore the world</p>
              </div>

              <div className="absolute -right-4 -top-6 rounded-2xl bg-[#FFE7B3] p-4 shadow-lg md:-right-6">
                <p className="inline-flex items-center gap-2 font-bold text-[#14215B]"><GraduationCap size={18} aria-hidden="true" />2027-28</p>
                <p className="text-sm text-gray-700">Admissions open</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Languages We Offer */}
      <section className="bg-[#E9FFF5] px-4 py-16 md:py-20">
        <div className="container mx-auto max-w-6xl">
          <div className="rounded-3xl border border-green-100 bg-white p-8 shadow-sm md:p-10">
            <div className="flex flex-col gap-6 md:flex-row md:items-start">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#14215B] text-white">
                <LanguagesIcon size={30} strokeWidth={1.8} aria-hidden="true" />
              </div>

              <div>
                <h2 className="mb-4 font-['Fredoka',sans-serif] text-3xl font-bold text-[#14215B]">
                  Languages We Offer
                </h2>

                <p className="text-lg leading-relaxed text-gray-600">
                  We offer a range of language options to help students develop
                  communication skills, cultural awareness and confidence.
                </p>

                <p className="mt-4 rounded-xl bg-yellow-50 p-4 text-sm italic text-gray-600">
                  [PLACEHOLDER: Farah to confirm the list, e.g. Hindi, a
                  regional Indian language, Arabic, French, Spanish, German.]
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Language Choices by Stage */}
      <section className="px-4 py-16 md:py-24">
        <div className="container mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col items-center text-center">
            <span className="mb-3 inline-block rounded-full bg-blue-100 px-4 py-2 text-sm font-bold text-blue-700">
              Language learning journey
            </span>

           <h2 className="font-['Fredoka',sans-serif] text-center text-3xl font-bold text-[#14215B] md:text-4xl">
  How Language Choices Work by Stage
</h2>

<p className="mx-auto mt-4 w-full text-center text-lg leading-relaxed text-gray-600 md:whitespace-nowrap">
  Language learning grows alongside your child's academic journey, from the first words to advanced academic study.
</p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {languageStages.map((stage, index) => {
              const Icon = stage.icon;
              return (
              <div
                key={stage.title}
                className={`${stage.color} group rounded-3xl border border-white p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-xl`}
              >
                <div
                  className={`mb-6 flex h-16 w-16 items-center justify-center rounded-2xl ${stage.iconBg} text-[#14215B]`}
                >
                  <Icon size={30} strokeWidth={1.8} aria-hidden="true" />
                </div>

                <span className="mb-3 inline-block text-sm font-bold text-gray-500">
                  STAGE {index + 1}
                </span>

                <h3 className="mb-4 font-['Fredoka',sans-serif] text-2xl font-bold text-[#14215B]">
                  {stage.title}
                </h3>

                <p className="leading-relaxed text-gray-600">
                  {stage.description}
                </p>
              </div>
              );
            })}
          </div>
        </div>
      </section>

     {/* Language Features */}
<section className="bg-[#FFF8E6] px-4 py-16 md:py-24">
  <div className="container mx-auto max-w-7xl">

    {/* Section Heading */}
    <div className="mb-12 text-center">
      <h2 className="font-['Fredoka',sans-serif] text-3xl font-bold text-[#14215B] md:text-4xl">
        Languages Beyond the Classroom
      </h2>

      <p className="mx-auto mt-4 w-full  text-lg leading-relaxed text-gray-600">
        We help students develop language confidence through meaningful
        learning, communication and everyday practice.
      </p>
    </div>

    {/* Feature Cards */}
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {languageFeatures.map((feature) => {
        const Icon = feature.icon;

        return (
          <div
            key={feature.title}
            className={`${feature.color} flex flex-col items-center rounded-3xl border border-white p-8 text-center shadow-sm transition hover:shadow-lg`}
          >
            {/* Centered Icon */}
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#14215B] shadow-sm">
              <Icon size={26} strokeWidth={1.8} aria-hidden="true" />
            </div>

            {/* Centered Heading */}
            <h3 className="mb-4 w-full text-center font-['Fredoka',sans-serif] text-2xl font-bold text-[#14215B]">
              {feature.title}
            </h3>

            {/* Centered Description */}
            <p className="w-full text-center leading-relaxed text-gray-600">
              {feature.description}
            </p>
          </div>
        );
      })}
    </div>

  </div>
</section>

    {/* Supporting Languages at Home */}
<section className="px-4 py-16 md:py-24">
  <div className="container mx-auto max-w-7xl">

    {/* Section Heading */}
    <div className="mb-12 text-center">
      <span className="mb-3 inline-block rounded-full bg-pink-100 px-4 py-2 text-sm font-bold text-pink-700">
        Learning together
      </span>

      <h2 className="font-['Fredoka',sans-serif] text-3xl font-bold text-[#14215B] md:text-4xl">
        Make Language Learning a Part of Everyday Life
      </h2>

      <p className="mx-auto w-full text-center text-lg leading-relaxed text-gray-600">
        Children improve fastest when they hear and use a language outside
        lessons. Simple family activities can make language learning
        natural, enjoyable and consistent.
      </p>
    </div>

    {/* Activity Cards */}
    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
      {homeActivities.map((activity) => {
        const Icon = activity.icon;

        return (
          <div
            key={activity.title}
            className={`${activity.color} flex flex-col items-center rounded-3xl p-8 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg`}
          >
            {/* Centered Icon */}
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#14215B] shadow-sm">
              <Icon size={28} strokeWidth={1.8} aria-hidden="true" />
            </div>

            {/* Centered Heading */}
            <h3 className="mb-3 w-full text-center font-['Fredoka',sans-serif] text-xl font-bold text-[#14215B]">
              {activity.title}
            </h3>

            {/* Centered Description */}
            <p className="w-full text-center leading-relaxed text-gray-600">
              {activity.description}
            </p>
          </div>
        );
      })}
    </div>

  </div>
</section>

      {/* Explore More */}
      <section className="bg-[#FFEDE5] px-4 py-12">
        <div className="container mx-auto max-w-7xl">
          <h2 className="mb-6 font-['Fredoka',sans-serif] text-3xl font-bold text-[#14215B]">
            Explore More
          </h2>

          <div className="flex flex-wrap gap-3">
            {exploreLinks.map((link) => (
              <Link
                key={link.title}
                to={link.href}
                className="rounded-full border border-orange-200 bg-white px-5 py-3 font-bold text-[#14215B] transition hover:border-blue-500 hover:bg-blue-50"
              >
                {link.title} →
              </Link>
            ))}
          </div>
        </div>
      </section>

      <AdmissionsCTA />

      {/* Mobile Sticky CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-50 flex gap-3 border-t border-gray-200 bg-white/95 p-3 shadow-lg backdrop-blur md:hidden">
        <Link
          to="/apply-now#apply"
          className="flex-1 rounded-full border-2 border-[#14215B] px-4 py-3 text-center text-sm font-bold text-[#14215B] apply-2027-28-cta apply-2027-28-cta-blue"
        >
          Apply 2027-28
        </Link>

        <Link
          to="/apply-now#free-trial"
          className="flex-1 rounded-full bg-blue-600 px-4 py-3 text-center text-sm font-bold text-white free-trial-cta trial-cta-no-hover"
        >
          Free 2-week trial
        </Link>
      </div>
    </div>
  );
};

export default Languages;
