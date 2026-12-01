import React from "react";
import {
  Play,
  Download,
  MessageSquare,
  Lightbulb,
  Users,
  Clock,
  Star,
  Heart,
  BookOpen,
  Handshake,
  ArrowRight,
  CheckCircle,
  GraduationCap,
} from "lucide-react";

import LearnerHeroBg from "../../assets/optimized/learner-works.webp";

const LearnerWork = () => {
  const sidebarCategories = [
    "Refer and Earn",
    "Meet Our Academic Crew",
    "Parents Speak",
    "Press",
    "Awards",
    "Our Learner Council",
    "Learner Work",
    "Learning Culture",
  ];

  const values = [
    {
      title: "Curiosity",
      description:
        'Questions are welcome. Teachers leave time for "why" and "what if", and children are encouraged to follow their interests in projects.',
      icon: Lightbulb,
      color: "bg-[#FFF1D6]",
      iconColor: "text-[#D99100]",
    },
    {
      title: "Respect",
      description:
        "Cameras on where possible, one speaker at a time and kind, specific feedback. Online manners are taught explicitly from the first day.",
      icon: Heart,
      color: "bg-[#E8F2FF]",
      iconColor: "text-[#2563EB]",
    },
    {
      title: "Effort Over Speed",
      description:
        "We praise good thinking and persistence, not just quick answers. Mistakes are part of learning and are discussed openly.",
      icon: Clock,
      color: "bg-[#E8F8EF]",
      iconColor: "text-[#15945A]",
    },
    {
      title: "Working Together",
      description:
        "Breakout groups, shared documents and presentations help children learn with and from each other, even across countries.",
      icon: Users,
      color: "bg-[#F4EBFF]",
      iconColor: "text-[#8845C7]",
    },
  ];

  const routines = [
    "A short welcome and check-in at the start of the day.",
    "Clear learning goals for each session.",
    "Regular movement and screen breaks.",
    "A quick reflection at the end of lessons.",
  ];

  const cultureFeatures = [
    {
      title: "Beyond Lessons",
      description:
        "Learners lead a student council, produce a student podcast and run clubs. These give children a voice and help them form friendships beyond their class.",
      icon: MessageSquare,
      color: "bg-[#EAF3FF]",
    },
    {
      title: "Parents as Partners",
      description:
        "We share what children are learning and how to support it at home, so school and home pull in the same direction.",
      icon: Handshake,
      color: "bg-[#FFF1E7]",
    },
    {
      title: "How Culture Is Built Online",
      description:
        "Teachers set expectations together with each class at the start of the year and revisit them each term. Positive behaviour is recognised publicly, and any problems are dealt with privately and calmly, with parents involved where needed.",
      icon: Star,
      color: "bg-[#F1ECFF]",
    },
    {
      title: "See It for Yourself",
      description:
        "The best way to understand our culture is to join a lesson. Book a free 2-week trial class and watch how teachers and students work together.",
      icon: GraduationCap,
      color: "bg-[#E8F8EF]",
    },
  ];

  const learners = [
    {
      name: "Aarav Saini",
      grade: "Grade 1B",
      img: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&q=80&w=400",
      description:
        "He is always enthusiastic and has many laurels under his belt already. He was selected in nationals in Primary Section for Worli Art Competition, and won second position in skipping race on sports day.",
    },
    {
      name: "Chebrolu Nuthana Adithi",
      grade: "Grade 1",
      img: "https://images.unsplash.com/photo-1491013516836-7db643ee125a?auto=format&fit=crop&q=80&w=400",
      description:
        "Nuthana has her YouTube channel where she showcases her talents. She started young and is now in Grade 1.",
    },
    {
      name: "Dhuruvan K",
      grade: "Grade 5A",
      img: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=400",
      description:
        "He is training in Kalaripayattu and Silambam, a few lesser known Indian Martial Arts forms. He is also learning Bharatanatyam.",
    },
  ];

  const spotlight = [
    {
      title: "It is never too early to take up responsibility",
      img: "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&q=80&w=500",
    },
    {
      title: "Actions Speak Louder Than Words",
      img: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&q=80&w=500",
    },
    {
      title: "Starting the Weekend with Love We Get from Our Students",
      img: "https://images.unsplash.com/photo-1491152348392-4c612300b000?auto=format&fit=crop&q=80&w=500",
    },
  ];

  const exploreLinks = [
    { title: "Habits of Mind", href: "/habits-of-mind" },
    { title: "Our Learner Council", href: "/learning-culture" },
    { title: "Student-led Podcast", href: "/learning-culture" },
    { title: "Values and Ethos", href: "/values-and-ethos" },
  ];

  return (
    <div className="min-h-screen bg-[#FDFDFD] font-['Nunito',sans-serif] text-[#333]">
      {/* Announcement Bar */}
      <div className="bg-[#14215B] px-4 py-3 text-center text-sm font-bold text-white">
        Admissions for 2027-28 are open. Founding families save 25% when they
        enrol by 31 March 2027.
        <a
          href="/fees"
          className="ml-2 inline-block text-[#FFD166] hover:underline"
        >
          See fees and offers →
        </a>
      </div>

      {/* Hero Banner */}
      <section className="relative mt-14 flex min-h-[420px] w-full items-center justify-center overflow-hidden md:min-h-[500px]">
        <img
          src="/assets/images/robotics-group.jpg"
          onError={(e) => {
            e.currentTarget.src = LearnerHeroBg;
          }}
          className="absolute inset-0 h-full w-full object-cover"
          alt="Children working together on creative and robotics projects"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#101A45]/90 via-[#101A45]/65 to-[#101A45]/40" />

        <div className="relative z-10 mx-auto max-w-5xl px-5 py-16 text-center">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-2 text-sm font-bold text-white backdrop-blur">
            <Star size={16} className="text-[#FFD166]" />
            Learning Culture
          </span>

          <h1 className="font-['Fredoka',sans-serif] text-4xl font-bold tracking-tight text-white md:text-6xl">
            Our Online School Learning Culture
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-white/90 md:text-lg">
            Culture is what happens in a school when nobody is making a speech
            about it. At Edulectual K12 Online School, it is the way teachers
            greet children at the start of a session, how classmates respond to
            a wrong answer and how families are treated when they ask for help.
            This page describes the culture we work to build in every online
            class.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="/apply-now#free-trial"
              className="inline-flex items-center gap-2 rounded-full bg-[#2563EB] px-7 py-3.5 font-bold text-white shadow-lg transition free-trial-cta trial-cta-no-hover"
            >
              Book a free 2-week trial <ArrowRight size={18} />
            </a>

            <a
              href="/apply-now#apply"
              className="rounded-full border-2 border-white bg-white/10 px-7 py-3.5 font-bold text-white backdrop-blur transition hover:-translate-y-1 hover:bg-white hover:text-[#14215B] apply-2027-28-cta"
            >
              Apply for 2027-28
            </a>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <div className="rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-left text-white backdrop-blur">
              <p className="font-bold">🟢 Live Online Classes</p>
              <p className="text-sm text-white/75">Nursery to Grade 12</p>
            </div>

            <div className="rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-left text-white backdrop-blur">
              <p className="font-bold">⭐ Admissions Open</p>
              <p className="text-sm text-white/75">Academic Year 2027-28</p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Container */}
      <div className="container relative z-20 mx-auto -mt-10 max-w-7xl px-4">
        <div className="overflow-hidden rounded-t-[35px] border-x border-t border-gray-100 bg-white shadow-2xl md:rounded-t-[45px]">
          <div className="flex flex-col lg:flex-row">
            {/* Sidebar */}
            <aside className="w-full border-b border-gray-100 bg-[#F4F7F9] p-6 lg:w-72 lg:shrink-0 lg:border-b-0 lg:border-r lg:p-8">
              <h3 className="mb-5 text-xs font-extrabold uppercase tracking-[2px] text-gray-400">
                Explore Edulectual
              </h3>

              <ul className="space-y-1">
                {sidebarCategories.map((item) => (
                  <li key={item}>
                    <a
                      href={
                        item === "Learning Culture"
                          ? "/learning-culture"
                          : item === "Learner Work"
                            ? "/learner-work"
                            : "#"
                      }
                      className={`block rounded-lg p-3 text-sm font-bold transition-colors ${
                        item === "Learning Culture"
                          ? "bg-[#004A99] text-white shadow-md"
                          : "text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>

              <div className="mt-10 space-y-3">
                <p className="mb-4 text-center text-[11px] italic leading-relaxed text-gray-500">
                  "A day in the life of a British Curriculum online school
                  student"
                </p>

                <a
                  href="/contact"
                  className="flex w-full items-center justify-center gap-2 rounded-md bg-[#FFB400] py-4 text-xs font-bold uppercase tracking-widest text-white shadow-sm transition-colors hover:bg-[#e5a200]"
                >
                  <MessageSquare size={15} />
                  Enquire Now
                </a>

                <a
                  href="/resources-downloads"
                  className="flex w-full items-center justify-center gap-2 rounded-md bg-[#FFB400] py-4 text-xs font-bold uppercase tracking-widest text-white shadow-sm transition-colors hover:bg-[#e5a200]"
                >
                  <Download size={15} />
                  Download Prospectus
                </a>
              </div>
            </aside>

            {/* Learning Culture Content */}
            <main className="min-w-0 flex-1 p-6 md:p-10">
              {/* Breadcrumb */}
              <nav className="mb-8 flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-gray-400">
                <a href="/" className="transition hover:text-[#004A99]">
                  Home
                </a>
                <span className="text-gray-300">&gt;</span>
                <span>Online Learning</span>
                <span className="text-gray-300">&gt;</span>
                <span className="text-[#074D8D]">Learning Culture</span>
              </nav>

              {/* Intro */}
              <div className="mb-12">
                <span className="mb-3 inline-block rounded-full bg-[#EAF3FF] px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-[#07549A]">
                  How we learn together
                </span>

                <h2 className="mb-5 font-['Fredoka',sans-serif] text-3xl font-bold text-[#003366] md:text-4xl">
                  Four Things We Value in Class
                </h2>

                <p className="max-w-3xl text-base leading-relaxed text-gray-600">
                  A positive learning culture helps children feel confident,
                  included and ready to participate. These four values guide
                  the way teachers and students interact in our online
                  classrooms.
                </p>
              </div>

              {/* Four Values */}
              <div className="mb-16 grid gap-5 sm:grid-cols-2">
                {values.map((value) => {
                  const Icon = value.icon;

                  return (
                    <article
                      key={value.title}
                      className="group rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                    >
                      <div
                        className={`mb-5 flex h-14 w-14 items-center justify-center rounded-2xl ${value.color}`}
                      >
                        <Icon size={27} className={value.iconColor} />
                      </div>

                      <h3 className="mb-3 font-['Fredoka',sans-serif] text-xl font-bold text-[#003366]">
                        {value.title}
                      </h3>

                      <p className="text-sm leading-relaxed text-gray-600">
                        {value.description}
                      </p>
                    </article>
                  );
                })}
              </div>

              {/* Routines */}
              <section className="mb-16 rounded-3xl bg-gradient-to-br from-[#EAF5FF] to-[#F4F8FF] p-7 md:p-9">
                <div className="mb-7">
                  <span className="mb-3 inline-block text-sm font-extrabold uppercase tracking-wider text-[#2563EB]">
                    Everyday classroom habits
                  </span>

                  <h2 className="font-['Fredoka',sans-serif] text-3xl font-bold text-[#003366]">
                    Routines That Make It Work
                  </h2>

                  <p className="mt-3 max-w-2xl leading-relaxed text-gray-600">
                    Clear and consistent routines help students know what to
                    expect, participate confidently and make the most of each
                    online learning session.
                  </p>
                </div>

                <ul className="space-y-4">
                  {routines.map((routine) => (
                    <li
                      key={routine}
                      className="flex items-start gap-4 rounded-xl border border-blue-100 bg-white p-4 shadow-sm"
                    >
                      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-700">
                        <CheckCircle size={17} />
                      </span>

                      <span className="text-sm font-semibold leading-relaxed text-gray-700 md:text-base">
                        {routine}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Culture Features */}
              <section className="mb-14">
                <div className="mb-8">
                  <span className="mb-3 inline-block text-sm font-extrabold uppercase tracking-wider text-[#15945A]">
                    A connected school community
                  </span>

                  <h2 className="font-['Fredoka',sans-serif] text-3xl font-bold text-[#003366]">
                    Building a Culture Beyond the Classroom
                  </h2>

                  <p className="mt-3 max-w-3xl leading-relaxed text-gray-600">
                    School culture develops through everyday interactions,
                    shared activities and strong relationships between
                    students, teachers and families.
                  </p>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  {cultureFeatures.map((feature) => {
                    const Icon = feature.icon;

                    return (
                      <article
                        key={feature.title}
                        className={`${feature.color} rounded-2xl border border-white p-6 transition hover:-translate-y-1 hover:shadow-lg`}
                      >
                        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#07549A] shadow-sm">
                          <Icon size={24} />
                        </div>

                        <h3 className="mb-3 font-['Fredoka',sans-serif] text-xl font-bold text-[#003366]">
                          {feature.title}
                        </h3>

                        <p className="text-sm leading-relaxed text-gray-600">
                          {feature.description}
                        </p>
                      </article>
                    );
                  })}
                </div>
              </section>

              {/* Trial CTA */}
              <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#003366] to-[#1267B1] p-7 text-white md:p-9">
                <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-white/10 blur-2xl" />

                <div className="relative z-10">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white/15">
                    <GraduationCap size={27} />
                  </div>

                  <h2 className="font-['Fredoka',sans-serif] text-2xl font-bold md:text-3xl">
                    Experience Our Learning Culture
                  </h2>

                  <p className="mt-4 max-w-2xl leading-relaxed text-blue-100">
                    The best way to understand our culture is to join a lesson.
                    Book a free 2-week trial class and watch how teachers and
                    students work together.
                  </p>

                  <a
                    href="/apply-now#free-trial"
                    className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#FFB400] px-7 py-3.5 font-bold text-[#14215B] shadow-lg transition free-trial-cta free-trial-cta-blue trial-cta-no-hover"
                  >
                    Book a free 2-week trial <ArrowRight size={18} />
                  </a>
                </div>
              </section>
            </main>
          </div>

          {/* Explore More */}
          <section className="border-t border-gray-100 bg-[#FFF2E9] p-7 md:p-10">
            <h2 className="mb-6 font-['Fredoka',sans-serif] text-2xl font-bold text-[#003366]">
              Explore More
            </h2>

            <div className="flex flex-wrap gap-3">
              {exploreLinks.map((link) => (
                <a
                  key={link.title}
                  href={link.href}
                  className="rounded-full border border-orange-200 bg-white px-5 py-3 text-sm font-bold text-[#003366] transition hover:border-[#004A99] hover:bg-blue-50"
                >
                  {link.title} →
                </a>
              ))}
            </div>
          </section>

          {/* Learner Work Stories */}
          <section className="border-t border-gray-100 bg-[#F9FBFC] p-7 md:p-10">
            <div className="mb-8 border-l-4 border-[#FFB400] pl-4">
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#D99100]">
                Student achievements
              </span>

              <h2 className="mt-2 font-['Fredoka',sans-serif] text-2xl font-bold text-[#003366] md:text-3xl">
                Celebrating Our Learners
              </h2>

              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-gray-600">
                Every learner has their own interests, strengths and
                achievements. We celebrate the different ways our students
                explore their talents and grow.
              </p>
            </div>

            <div className="space-y-10">
              {learners.map((learner) => (
                <article
                  key={learner.name}
                  className="flex flex-col items-start gap-6 border-b border-gray-100 pb-10 last:border-0 last:pb-0 md:flex-row md:gap-8"
                >
                  <div className="h-56 w-full shrink-0 overflow-hidden rounded-2xl border border-gray-100 shadow-md sm:w-48">
                    <img
                      src={learner.img}
                      className="h-full w-full object-cover transition duration-500 hover:scale-105"
                      alt={learner.name}
                      loading="lazy"
                    />
                  </div>

                  <div className="flex-1">
                    <h3 className="font-['Fredoka',sans-serif] text-xl font-bold text-[#003366]">
                      {learner.name}
                    </h3>

                    <p className="mb-4 mt-1 text-sm font-bold text-[#D99100]">
                      {learner.grade}
                    </p>

                    <p className="max-w-2xl text-sm leading-relaxed text-gray-600">
                      {learner.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Learner Spotlight */}
          <section className="border-t border-gray-100 bg-white p-7 md:p-10">
            <div className="mb-8 border-l-4 border-[#FFB400] pl-4">
              <h2 className="font-['Fredoka',sans-serif] text-2xl font-bold text-[#003366]">
                #k12onlineschool Spotlight
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                Moments that celebrate our students and school community.
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-3">
              {spotlight.map((item) => (
                <article key={item.title} className="group cursor-pointer">
                  <div className="relative aspect-video overflow-hidden rounded-xl border-t-4 border-[#FFB400] bg-gray-200 shadow-lg">
                    <img
                      src={item.img}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover opacity-90 transition duration-500 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-600 shadow-xl transition group-hover:scale-110">
                        <Play
                          className="fill-white text-white"
                          size={20}
                        />
                      </div>
                    </div>

                    <div className="absolute left-0 top-0 bg-[#FFB400] px-3 py-1 text-[9px] font-black uppercase tracking-wider text-white">
                      #k12onlineschool
                    </div>
                  </div>

                  <p className="mt-4 text-sm font-bold leading-snug text-gray-700 transition-colors group-hover:text-[#004A99]">
                    {item.title}
                  </p>
                </article>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* Admissions CTA Band */}
      <section className="px-4 py-16 md:py-20">
        <div className="container mx-auto max-w-7xl">
          <div className="relative overflow-hidden rounded-[35px] bg-gradient-to-r from-[#14215B] to-[#2563EB] p-8 text-white shadow-xl md:p-12">
            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

            <div className="relative z-10 grid items-center gap-10 lg:grid-cols-2">
              <div>
                <span className="mb-4 inline-block rounded-full bg-white/15 px-4 py-2 text-sm font-bold text-blue-100">
                  Admissions 2027-28
                </span>

                <h2 className="font-['Fredoka',sans-serif] text-3xl font-bold md:text-4xl">
                  Admissions for 2027-28 Are Open
                </h2>

                <p className="mt-5 leading-relaxed text-blue-100">
                  Try a free 2-week trial class with our teachers, then apply
                  when you are ready. The{" "}
                  <strong className="text-white">₹999 / USD 12</strong>{" "}
                  registration fee is waived during our launch.
                </p>

                <p className="mt-4 text-blue-100">
                  Annual fees from{" "}
                  <strong className="text-white">₹71,000</strong> (India) /{" "}
                  <strong className="text-white">USD 2,200</strong>{" "}
                  (international families).
                  <a
                    href="/fees"
                    className="ml-2 font-bold text-[#FFD166] underline underline-offset-4"
                  >
                    See full fees →
                  </a>
                </p>

                <div className="mt-8 flex flex-wrap gap-4">
                  <a
                    href="/apply-now#free-trial"
                    className="rounded-full bg-[#FFB400] px-7 py-3.5 font-bold text-[#14215B] transition free-trial-cta free-trial-cta-blue trial-cta-no-hover"
                  >
                    Book a free 2-week trial →
                  </a>

                  <a
                    href="/apply-now#apply"
                    className="rounded-full border-2 border-white/50 px-7 py-3.5 font-bold text-white transition hover:bg-white hover:text-[#14215B] apply-2027-28-cta"
                  >
                    Apply for 2027-28
                  </a>
                </div>
              </div>

              <div className="relative">
                <img
                  src="/assets/images/toddler-parent.jpg"
                  alt="Mother and toddler waving at a laptop"
                  loading="lazy"
                  className="h-[300px] w-full rounded-3xl border-4 border-white/20 object-cover shadow-xl md:h-[370px]"
                />

                <div className="absolute -bottom-5 -left-4 rounded-2xl bg-white px-5 py-4 text-[#14215B] shadow-xl">
                  <p className="font-bold">✨ Free 2-week trial</p>
                  <p className="text-sm text-gray-500">
                    Learn with our teachers
                  </p>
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
                {[
                  ["Early Years", "/early-years"],
                  ["British Primary", "/british-primary"],
                  ["Indian Primary", "/primary"],
                  ["Middle School", "/middle"],
                  ["IGCSE", "/british-upper-secondary"],
                  ["A Levels", "/british-advanced-levels"],
                  ["NIOS Senior School", "/senior-school"],
                ].map(([label, href]) => (
                  <li key={label}>
                    <a href={href} className="transition hover:text-white">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Admissions */}
            <div>
              <h4 className="mb-4 font-bold text-[#FFD166]">Admissions</h4>
              <ul className="space-y-2 text-sm text-blue-100">
                {[
                  ["Fees 2027-28", "/fees"],
                  ["How to apply", "/apply-now"],
                  ["Class timings", "/batch-timings"],
                  ["Refer a family", "/refer-a-parent"],
                  ["FAQs", "/faq"],
                ].map(([label, href]) => (
                  <li key={label}>
                    <a href={href} className="transition hover:text-white">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* School */}
            <div>
              <h4 className="mb-4 font-bold text-[#FFD166]">School</h4>
              <ul className="space-y-2 text-sm text-blue-100">
                {[
                  ["About us", "/about"],
                  ["Our leaders", "/our-leaders"],
                  ["Our values", "/values-and-ethos"],
                  ["How it works", "/how-it-works"],
                  ["Special education", "/special-education"],
                  ["Contact", "/contact"],
                ].map(([label, href]) => (
                  <li key={label}>
                    <a href={href} className="transition hover:text-white">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="mb-4 font-bold text-[#FFD166]">Contact</h4>

              <ul className="space-y-3 text-sm text-blue-100">
                <li>Phone (India): +91 98117 73207</li>
                <li>Phone (USA): +1 (425) 400-9246</li>
                <li>
                  Email:{" "}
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

              {/* Social Links */}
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
                    <Play size={17} />
                  </a>

                  <a
                    href="https://www.linkedin.com/company/edulectual-k12/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Edulectual K12 on LinkedIn"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-sm font-bold transition hover:bg-blue-500"
                  >
                    in
                  </a>

                  <span
                    title="Instagram link coming soon"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 opacity-50"
                  >
                    ◎
                  </span>

                  <span
                    title="Facebook link coming soon"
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
              © 2026 Edulectual K12 Online School. All rights reserved. ·
              Privacy [PLACEHOLDER: link] · Terms [PLACEHOLDER: link] · Refunds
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
        <a
          href="/apply-now#apply"
          className="flex-1 rounded-full border-2 border-[#14215B] px-4 py-3 text-center text-sm font-bold text-[#14215B] apply-2027-28-cta apply-2027-28-cta-blue"
        >
          Apply 2027-28
        </a>

        <a
          href="/apply-now#free-trial"
          className="flex-1 rounded-full bg-blue-600 px-4 py-3 text-center text-sm font-bold text-white free-trial-cta trial-cta-no-hover"
        >
          Free 2-week trial
        </a>
      </div>
    </div>
  );
};

export default LearnerWork;