import React from "react";
import { Link } from "react-router-dom";

const Languages = () => {
  const languageStages = [
    {
      title: "Early Years and Primary",
      description:
        "English plus a second language, building vocabulary, listening skills and confidence through age-appropriate activities.",
      color: "bg-[#FFF0F5]",
      iconBg: "bg-pink-100",
      icon: "📚",
    },
    {
      title: "Middle School / Lower Secondary",
      description:
        "A second language as part of the timetable, with an optional third depending on the available choices and programme.",
      color: "bg-[#EEF4FF]",
      iconBg: "bg-blue-100",
      icon: "🌍",
    },
    {
      title: "Grades 9–12",
      description:
        "Languages can be studied as International GCSE or NIOS subjects, depending on the student's chosen pathway and subject availability.",
      color: "bg-[#F3EEFF]",
      iconBg: "bg-purple-100",
      icon: "🎓",
    },
  ];

  const languageFeatures = [
    {
      title: "Choosing a Language",
      description:
        "Think about where your family lives and where your child may study later. Families in the Gulf often choose Arabic, families planning to return to India may choose Hindi or a regional language, and others pick a widely used foreign language. Our teachers can advise families.",
      icon: "🌟",
      color: "bg-[#FFF1E8]",
    },
    {
      title: "How We Teach Languages Online",
      description:
        "Small live online classes focus on speaking and listening, backed by reading and writing practice. Children use songs and games in the early years, and conversation, grammar and exam practice later.",
      icon: "💬",
      color: "bg-[#E8F5FF]",
    },
    {
      title: "Changing Language",
      description:
        "Students can usually change their language choice at the start of a school year, subject to availability and programme requirements. Families can contact our academic team for guidance.",
      icon: "🔄",
      color: "bg-[#F3EFFF]",
    },
    {
      title: "Languages and Exams",
      description:
        "On the British pathway, a language can be taken as an International GCSE subject in Grades 9–10. On the Indian pathway, NIOS offers language subjects at Secondary and Senior Secondary level. Subject availability depends on the pathway.",
      icon: "✏️",
      color: "bg-[#E9FFF5]",
    },
    {
      title: "Supporting a Language at Home",
      description:
        "Children improve fastest when they hear and use a language outside lessons. Simple habits help, such as watching a short programme, reading a picture book together or talking to grandparents in a home language.",
      icon: "🏡",
      color: "bg-[#FFF9E8]",
    },
  ];

  const homeActivities = [
    {
      title: "Watch Together",
      description:
        "Watch a short programme or video in the language your child is learning.",
      icon: "📺",
      color: "bg-blue-50",
    },
    {
      title: "Read Together",
      description:
        "Read picture books, stories or simple reading materials to build vocabulary and comprehension.",
      icon: "📖",
      color: "bg-purple-50",
    },
    {
      title: "Speak Together",
      description:
        "Encourage conversations with family members, including grandparents, using a home or heritage language.",
      icon: "🗣️",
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
      {/* Announcement Banner */}
      <div className="bg-[#14215B] px-4 py-3 text-center text-sm font-bold text-white">
        Admissions for 2027-28 are open. Founding families save 25% when they
        enrol by 31 March 2027.
        <Link
          to="/fees"
          className="ml-2 inline-block text-[#FFD166] hover:underline"
        >
          See fees and offers →
        </Link>
      </div>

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
                ⭐ Languages
              </span>

              <h1 className="mb-6 font-['Fredoka',sans-serif] text-4xl font-bold leading-tight text-[#14215B] md:text-5xl lg:text-6xl">
                Online Language Classes for Kids at Edulectual K12
              </h1>

              <p className="text-lg leading-relaxed text-gray-600">
                English is the main language of teaching at Edulectual K12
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
                    🟢 Live online classes
                  </span>
                  <span className="text-sm text-gray-500">
                    Nursery to Grade 12
                  </span>
                </div>

                <div className="rounded-2xl border border-orange-100 bg-white px-4 py-3 shadow-sm">
                  <span className="block font-bold text-[#14215B]">
                    ⭐ Admissions open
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
                <span className="text-2xl">🌍</span>
                <p className="mt-1 font-bold text-[#14215B]">
                  Learn languages
                </p>
                <p className="text-sm text-gray-500">Explore the world</p>
              </div>

              <div className="absolute -right-4 -top-6 rounded-2xl bg-[#FFE7B3] p-4 shadow-lg md:-right-6">
                <p className="font-bold text-[#14215B]">🎓 2027-28</p>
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
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#14215B] text-3xl">
                💡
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
          <div className="mb-12 text-center">
            <span className="mb-3 inline-block rounded-full bg-blue-100 px-4 py-2 text-sm font-bold text-blue-700">
              Language learning journey
            </span>

            <h2 className="font-['Fredoka',sans-serif] text-3xl font-bold text-[#14215B] md:text-4xl">
              How Language Choices Work by Stage
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
              Language learning grows alongside your child's academic journey,
              from the first words to advanced academic study.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {languageStages.map((stage, index) => (
              <div
                key={stage.title}
                className={`${stage.color} group rounded-3xl border border-white p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-xl`}
              >
                <div
                  className={`mb-6 flex h-16 w-16 items-center justify-center rounded-2xl ${stage.iconBg} text-3xl`}
                >
                  {stage.icon}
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
            ))}
          </div>
        </div>
      </section>

      {/* Language Features */}
      <section className="bg-[#FFF8E6] px-4 py-16 md:py-24">
        <div className="container mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <h2 className="font-['Fredoka',sans-serif] text-3xl font-bold text-[#14215B] md:text-4xl">
              Languages Beyond the Classroom
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
              We help students develop language confidence through meaningful
              learning, communication and everyday practice.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {languageFeatures.map((feature) => (
              <div
                key={feature.title}
                className={`${feature.color} rounded-3xl border border-white p-8 shadow-sm transition hover:shadow-lg`}
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-2xl shadow-sm">
                  {feature.icon}
                </div>

                <h3 className="mb-4 font-['Fredoka',sans-serif] text-2xl font-bold text-[#14215B]">
                  {feature.title}
                </h3>

                <p className="leading-relaxed text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Supporting Languages at Home */}
      <section className="px-4 py-16 md:py-24">
        <div className="container mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <span className="mb-3 inline-block rounded-full bg-pink-100 px-4 py-2 text-sm font-bold text-pink-700">
              Learning together
            </span>

            <h2 className="font-['Fredoka',sans-serif] text-3xl font-bold text-[#14215B] md:text-4xl">
              Make Language Learning a Part of Everyday Life
            </h2>

            <p className="mx-auto mt-4 max-w-3xl text-lg leading-relaxed text-gray-600">
              Children improve fastest when they hear and use a language outside
              lessons. Simple family activities can make language learning
              natural, enjoyable and consistent.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {homeActivities.map((activity) => (
              <div
                key={activity.title}
                className={`${activity.color} rounded-3xl p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg`}
              >
                <div className="mb-5 text-4xl">{activity.icon}</div>

                <h3 className="mb-3 font-['Fredoka',sans-serif] text-xl font-bold text-[#14215B]">
                  {activity.title}
                </h3>

                <p className="leading-relaxed text-gray-600">
                  {activity.description}
                </p>
              </div>
            ))}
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

      {/* Admissions CTA */}
      <section className="px-4 py-16 md:py-24">
        <div className="container mx-auto max-w-7xl">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#14215B] via-[#254DA8] to-[#2563EB] p-8 text-white shadow-2xl md:p-14">
            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
            <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-blue-300/10 blur-3xl" />

            <div className="relative grid items-center gap-10 lg:grid-cols-2">
              <div>
                <span className="mb-4 inline-block rounded-full bg-white/10 px-4 py-2 text-sm font-bold text-blue-100">
                  Admissions open
                </span>

                <h2 className="mb-6 font-['Fredoka',sans-serif] text-3xl font-bold md:text-5xl">
                  Admissions for 2027-28 Are Open
                </h2>

                <p className="mb-5 text-lg leading-relaxed text-blue-100">
                  Try a free 2-week trial class with our teachers, then apply
                  when you are ready. The{" "}
                  <span className="font-bold text-white">₹999 / USD 12</span>{" "}
                  registration fee is waived during our launch.
                </p>

                <p className="mb-8 text-blue-100">
                  Annual fees from{" "}
                  <span className="font-bold text-white">₹71,000</span> (India)
                  / <span className="font-bold text-white">USD 2,200</span>{" "}
                  (international families).
                </p>

                <div className="flex flex-wrap gap-4">
                  <Link
                    to="/apply-now#free-trial"
                    className="rounded-full bg-white px-7 py-3.5 font-bold text-blue-700 shadow-lg transition free-trial-cta free-trial-cta-blue trial-cta-no-hover"
                  >
                    Book a free 2-week trial →
                  </Link>

                  <Link
                    to="/apply-now#apply"
                    className="rounded-full border-2 border-white/50 px-7 py-3.5 font-bold text-white transition hover:-translate-y-1 hover:bg-white/10 apply-2027-28-cta"
                  >
                    Apply for 2027-28
                  </Link>

                  <Link
                    to="/fees"
                    className="rounded-full px-5 py-3.5 font-bold text-yellow-200 underline underline-offset-4 transition hover:text-white"
                  >
                    See full fees →
                  </Link>
                </div>
              </div>

              <div className="relative">
                <img
                  src="/assets/images/girls-wave.jpg"
                  alt="Two girls waving to their class on a laptop"
                  loading="lazy"
                  className="h-[300px] w-full rounded-3xl border-4 border-white/20 object-cover shadow-xl md:h-[400px]"
                />
                <div className="absolute -bottom-5 -right-4 rounded-2xl bg-[#FFD166] px-5 py-4 text-[#14215B] shadow-xl">
                  <p className="font-bold">✨ Free 2-week trial</p>
                  <p className="text-sm">Meet our teachers</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#101A45] px-4 pb-28 pt-16 text-white md:pb-12">
        <div className="container mx-auto max-w-7xl">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
            {/* Brand */}
            <div>
              <div className="mb-5">
                <h3 className="font-['Fredoka',sans-serif] text-2xl font-bold">
                  Edulectual K12
                </h3>
                <p className="text-xs tracking-widest text-blue-200">
                  ONLINE SCHOOL
                </p>
              </div>

              <p className="text-sm leading-relaxed text-blue-100">
                Edulectual K12 Online School is a fully online school for
                Nursery to Grade 12, teaching the Pearson Edexcel British
                pathway and the Indian curriculum with NIOS exams to families
                in India, the Gulf, the UK, North America and Australia.
              </p>
            </div>

            {/* Programmes */}
            <div>
              <h4 className="mb-4 font-bold text-[#FFD166]">Programmes</h4>
              <ul className="space-y-2 text-sm text-blue-100">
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
              <h4 className="mb-4 font-bold text-[#FFD166]">Admissions</h4>
              <ul className="space-y-2 text-sm text-blue-100">
                <li>
                  <Link to="/fees" className="hover:text-white">
                    Fees 2027-28
                  </Link>
                </li>
                <li>
                  <Link to="/apply-now" className="hover:text-white">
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
              <h4 className="mb-4 font-bold text-[#FFD166]">School</h4>
              <ul className="space-y-2 text-sm text-blue-100">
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
              <h4 className="mb-4 font-bold text-[#FFD166]">Contact</h4>
              <ul className="space-y-3 text-sm text-blue-100">
                <li>
                  <strong>India:</strong> +91 98117 73207
                </li>
                <li>
                  <strong>USA:</strong> +1 (425) 400-9246
                </li>
                <li>
                  <a
                    href="mailto:farah@lmsathena.com"
                    className="break-all hover:text-white"
                  >
                    farah@lmsathena.com
                  </a>
                </li>
                <li>
                  WhatsApp:{" "}
                  <a
                    href="https://wa.me/919811773207"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white"
                  >
                    +91 98117 73207
                  </a>
                </li>
              </ul>

              <div className="mt-5 text-sm leading-relaxed text-blue-100">
                <p>
                  <strong>India office:</strong> GF-20, Omaxe Square, Jasola
                  District Centre, New Delhi – 110025
                </p>
                <p className="mt-3">
                  <strong>USA office:</strong> 600 1st Ave, Seattle, WA 98104
                </p>
                <p className="mt-3 text-xs text-blue-200">
                  Edulectual K12 is a fully online school. Our offices handle
                  administration only.
                </p>
              </div>

              {/* Social */}
              <div className="mt-6">
                <h4 className="mb-3 font-bold text-[#FFD166]">Follow Us</h4>
                <div className="flex gap-3">
                  <a
                    href="https://www.youtube.com/@edulectualk12"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Edulectual K12 on YouTube"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition hover:bg-red-500"
                  >
                    ▶
                  </a>

                  <a
                    href="https://www.linkedin.com/company/edulectual-k12/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Edulectual K12 on LinkedIn"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition hover:bg-blue-500"
                  >
                    in
                  </a>

                  <span
                    title="Instagram link coming soon [PLACEHOLDER: Instagram URL]"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 opacity-50"
                  >
                    ◎
                  </span>

                  <span
                    title="Facebook link coming soon [PLACEHOLDER: Facebook URL]"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 opacity-50"
                  >
                    f
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Bottom */}
          <div className="mt-12 border-t border-white/10 pt-6 text-sm text-blue-200">
            <p className="mb-3">
              © 2026 Edulectual K12 Online School. All rights reserved. · Privacy
              [PLACEHOLDER: link] · Terms [PLACEHOLDER: link] · Refunds
              [PLACEHOLDER: link] · Safeguarding [PLACEHOLDER: link]
            </p>

            <p className="text-xs">
              Pearson Edexcel and NIOS qualifications are awarded by those
              organisations. [PLACEHOLDER: registered legal entity name]
            </p>
          </div>
        </div>
      </footer>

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