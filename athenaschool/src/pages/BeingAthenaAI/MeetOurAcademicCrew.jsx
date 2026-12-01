import React from "react";
import { Link } from "react-router-dom";
import {
  Star,
  CheckCircle2,
  GraduationCap,
  BookOpen,
  Users,
  Monitor,
  MessageCircle,
  ShieldCheck,
  Mail,
  ArrowRight,
  Sparkles,
  Award,
  ClipboardCheck,
} from "lucide-react";

import AcademicHeroBg from "../../assets/optimized/academic-crew.webp";

/* =========================================================
   TEACHER PAGE DATA
========================================================= */

const recruitmentCriteria = [
  "Recognised teaching qualifications and degrees in their subject.",
  "Experience of the curriculum they teach, Pearson Edexcel or Indian/NIOS.",
  "A live demonstration lesson as part of selection.",
  "Background and reference checks [PLACEHOLDER: confirm checks carried out].",
];

const teacherCards = [
  {
    title: "Training and support",
    description:
      "New teachers complete onboarding on our learning platform and online teaching methods. Throughout the year, teachers take part in training on assessment, inclusion and exam preparation, and their lessons are observed and discussed.",
    note: "[PLACEHOLDER: confirm training and observation arrangements.]",
    icon: GraduationCap,
    color: "bg-[#FF6B81]",
    light: "bg-[#FFF0F2]",
  },
  {
    title: "Teaching online well",
    description:
      "Good online teaching keeps every child active, checks understanding often and makes feedback personal. Our teachers use short segments, questioning, breakout groups and quick quizzes to do exactly that.",
    icon: Monitor,
    color: "bg-[#55A7E8]",
    light: "bg-[#EAF5FF]",
  },
  {
    title: "Join the team",
    description:
      "Interested in teaching with us? Send your CV to our team.",
    icon: Users,
    color: "bg-[#38BFA7]",
    light: "bg-[#E8FAF5]",
    email: "farah@lmsathena.com",
  },
  {
    title: "Teachers for each pathway",
    description:
      "Our British pathway teachers specialise in the Pearson Edexcel curriculum and exams, while our Indian pathway teachers know the Indian curriculum and NIOS requirements well. In the senior years, students are taught by subject specialists who understand exactly what the exams expect.",
    icon: BookOpen,
    color: "bg-[#8B7CF6]",
    light: "bg-[#F0EEFF]",
  },
  {
    title: "How teachers get to know your child",
    description:
      "Teachers use early check-ins, short diagnostic tasks and regular conversation to understand each child's strengths and needs. They share what they learn with parents and adjust their teaching accordingly.",
    icon: MessageCircle,
    color: "bg-[#F59E55]",
    light: "bg-[#FFF2E8]",
  },
  {
    title: "Meet a teacher before you join",
    description:
      "During the free 2-week trial class, your child is taught by our teachers, and you can ask questions afterwards.",
    icon: ShieldCheck,
    color: "bg-[#1685C5]",
    light: "bg-[#EAF5FF]",
  },
];

const exploreLinks = [
  {
    label: "Our leadership team",
    href: "/our-leaders",
  },
  {
    label: "How online school works",
    href: "/how-it-works",
  },
  {
    label: "Our learning culture",
    href: "/learning-culture",
  },
  {
    label: "Book a trial class",
    href: "/apply-now#free-trial",
  },
];

/* =========================================================
   ANNOUNCEMENT BAR
========================================================= */

const AnnouncementBar = () => (
  <div className="flex flex-col items-center justify-center gap-1 bg-[#14215B] px-4 py-3 text-center text-sm font-semibold text-white sm:flex-row sm:gap-2">
    <span>
      Admissions for 2027-28 are open. Founding families save 25% when they
      enrol by 31 March 2027.
    </span>

    <Link
      to="/fees"
      className="inline-flex items-center gap-1 font-extrabold text-[#FFD166] transition hover:text-white"
    >
      See fees and offers <ArrowRight size={15} />
    </Link>
  </div>
);

/* =========================================================
   TEACHER HERO
========================================================= */

const TeacherHero = () => (
  <section className="relative overflow-hidden bg-gradient-to-br from-[#F0F8FF] via-white to-[#FFF5E8] px-4 pb-24 pt-16 sm:px-6 lg:px-8 lg:pt-20">
    <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#BDE8FF]/50 blur-3xl" />
    <div className="pointer-events-none absolute -right-20 bottom-10 h-72 w-72 rounded-full bg-[#FFE3B5]/50 blur-3xl" />

    <div className="relative mx-auto max-w-7xl">
      <nav
        aria-label="Breadcrumb"
        className="mb-10 flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400"
      >
        <Link to="/" className="transition hover:text-[#1685C5]">
          Home
        </Link>
        <span>›</span>
        <Link to="/about" className="transition hover:text-[#1685C5]">
          About
        </Link>
        <span>›</span>
        <span className="text-[#1685C5]">Our Teachers</span>
      </nav>

      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-sm font-extrabold text-[#1685C5] shadow-sm">
            <Star size={16} className="fill-[#FFD166] text-[#FFD166]" />
            Our Teachers
          </span>

          <h1 className="font-['Fredoka'] text-4xl font-bold leading-tight text-[#14215B] sm:text-5xl lg:text-6xl">
            Meet Our Online School Teachers
          </h1>

          <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
            Teachers make a school. At Edulectual K12 Online School, every
            class is taught live by a teacher who knows the curriculum and
            knows how to teach well online. This page introduces our teaching
            team and explains how we recruit, train and support them.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/apply-now#free-trial"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1685C5] px-7 py-4 font-extrabold text-white shadow-lg transition free-trial-cta free-trial-cta-blue trial-cta-no-hover"
            >
              Book a free 2-week trial
              <ArrowRight size={18} />
            </Link>

            <Link
              to="/apply-now#apply"
              className="inline-flex items-center justify-center rounded-full border-2 border-[#14215B] bg-white px-7 py-4 font-extrabold text-[#14215B] transition hover:bg-[#14215B] hover:text-white apply-2027-28-cta apply-2027-28-cta-blue"
            >
              Apply for 2027-28
            </Link>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-xl">
          <div className="absolute -right-5 -top-5 h-28 w-28 rounded-full border-[16px] border-[#FFD166]/60" />
          <div className="absolute -bottom-5 -left-5 h-28 w-28 rounded-full bg-[#BDE8FF]/70" />

          <div className="relative z-10 overflow-hidden rounded-[36px] border-8 border-white shadow-2xl">
            <img
              src="/assets/images/teacher-online.jpg"
              alt="Teacher presenting an online class to camera"
              className="h-[320px] w-full object-cover sm:h-[420px]"
            />
          </div>

          <div className="absolute -left-3 top-10 z-20 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-xl sm:-left-8">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFE4E9]">
              <span className="h-3 w-3 animate-pulse rounded-full bg-[#FF6B81]" />
            </span>
            <span className="text-sm font-extrabold text-[#14215B]">
              Live online classes
              <small className="block font-semibold text-slate-500">
                Nursery to Grade 12
              </small>
            </span>
          </div>

          <div className="absolute -bottom-6 right-2 z-20 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-xl sm:right-0">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF4D6] text-xl text-[#E7A900]">
              ★
            </span>
            <span className="text-sm font-extrabold text-[#14215B]">
              Admissions open
              <small className="block font-semibold text-slate-500">
                2027-28
              </small>
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
);

/* =========================================================
   OUR TEACHERS CALLOUT
========================================================= */

const OurTeachersSection = () => (
  <section className="bg-[#EAF9F3] px-4 py-16 sm:px-6 lg:px-8">
    <div className="mx-auto flex max-w-7xl flex-col items-start gap-6 rounded-[28px] border border-white bg-white p-7 shadow-sm sm:flex-row sm:items-center sm:p-10">
      <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#38BFA7] text-white shadow-md">
        <Sparkles size={30} />
      </div>

      <div className="flex-1">
        <h2 className="font-['Fredoka'] text-3xl font-bold text-[#14215B]">
          Our teachers
        </h2>

        <p className="mt-3 leading-7 text-slate-600">
          Our teaching team brings together subject expertise, qualifications
          and experience to support students throughout their learning journey.
        </p>

        <p className="mt-4 rounded-xl bg-[#FFF8E5] px-4 py-3 text-sm font-semibold leading-6 text-[#9A6B19]">
          [PLACEHOLDER: for each teacher – real name, photo with consent,
          subjects and grades, pathway, qualifications, years of teaching
          experience and a 40–80 word bio. No stock photos.]
        </p>
      </div>
    </div>
  </section>
);

/* =========================================================
   TEACHER PROFILE PLACEHOLDERS
========================================================= */

const TeacherProfilesSection = () => (
  <section className="bg-white px-4 py-20 sm:px-6 lg:px-8">
    <div className="mx-auto max-w-7xl">
      <div className="mx-auto mb-12 max-w-2xl text-center">
        <span className="mb-4 inline-block rounded-full bg-[#EAF5FF] px-5 py-2 text-sm font-extrabold text-[#1685C5]">
          The people behind every lesson
        </span>

        <h2 className="font-['Fredoka'] text-3xl font-bold text-[#14215B] sm:text-4xl">
          Meet the teaching team
        </h2>

        <p className="mt-4 leading-7 text-slate-600">
          Get to know the educators who guide our learners across the British
          and Indian pathways.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((teacher) => (
          <article
            key={teacher}
            className="overflow-hidden rounded-[26px] border border-slate-100 bg-[#F8FAFC] shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="flex h-56 items-center justify-center bg-gradient-to-br from-[#EAF5FF] to-[#F0EEFF]">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white text-[#1685C5] shadow-sm">
                <Users size={34} />
              </div>
            </div>

            <div className="p-6">
              <h3 className="font-['Fredoka'] text-xl font-bold text-[#14215B]">
                Teacher Name
              </h3>

              <p className="mt-2 text-sm font-bold text-[#1685C5]">
                Subjects &amp; Grades
              </p>

              <p className="mt-4 text-sm leading-7 text-slate-600">
                Pathway, qualifications, teaching experience and a short
                teacher biography will be added here.
              </p>

              <p className="mt-5 rounded-lg bg-[#FFF8E5] px-3 py-2 text-xs font-semibold text-[#9A6B19]">
                [PLACEHOLDER: add verified teacher details.]
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

/* =========================================================
   HOW WE RECRUIT
========================================================= */

const RecruitmentSection = () => (
  <section className="bg-[#F8FAFC] px-4 py-20 sm:px-6 lg:px-8">
    <div className="mx-auto max-w-7xl">
      <div className="mb-10 max-w-2xl">
        <span className="mb-4 inline-block rounded-full bg-white px-5 py-2 text-sm font-extrabold text-[#1685C5] shadow-sm">
          Our selection process
        </span>

        <h2 className="font-['Fredoka'] text-3xl font-bold text-[#14215B] sm:text-4xl">
          How we recruit
        </h2>

        <p className="mt-4 leading-7 text-slate-600">
          We carefully select teachers who bring subject knowledge, teaching
          expertise and a strong understanding of online education.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {recruitmentCriteria.map((item, index) => (
          <div
            key={item}
            className="flex items-start gap-4 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E8FAF5] text-[#249A7F]">
              <CheckCircle2 size={22} />
            </span>

            <div>
              <span className="mb-1 block text-xs font-extrabold uppercase tracking-widest text-slate-400">
                Requirement 0{index + 1}
              </span>

              <p className="leading-7 text-slate-700">{item}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* =========================================================
   TEACHING INFORMATION CARDS
========================================================= */

const TeacherInformationSection = () => (
  <section className="bg-[#FFF9E8] px-4 py-20 sm:px-6 lg:px-8">
    <div className="mx-auto max-w-7xl">
      <div className="mx-auto mb-12 max-w-2xl text-center">
        <span className="mb-4 inline-block rounded-full bg-white px-5 py-2 text-sm font-extrabold text-[#C18B14] shadow-sm">
          Supporting every learner
        </span>

        <h2 className="font-['Fredoka'] text-3xl font-bold text-[#14215B] sm:text-4xl">
          How our teachers make a difference
        </h2>

        <p className="mt-4 leading-7 text-slate-600">
          Great teaching is about more than delivering a lesson. It is about
          understanding each learner and helping them make progress.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {teacherCards.map((card) => {
          const Icon = card.icon;

          return (
            <article
              key={card.title}
              className={`${card.light} rounded-[26px] border border-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl`}
            >
              <div
                className={`mb-6 flex h-14 w-14 items-center justify-center rounded-2xl ${card.color} text-white shadow-md`}
              >
                <Icon size={27} />
              </div>

              <h3 className="font-['Fredoka'] text-xl font-bold text-[#14215B] sm:text-2xl">
                {card.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
                {card.description}
              </p>

              {card.email && (
                <a
                  href={`mailto:${card.email}`}
                  className="mt-4 inline-flex items-center gap-2 break-all font-extrabold text-[#1685C5] hover:text-[#14215B]"
                >
                  <Mail size={17} />
                  {card.email}
                </a>
              )}

              {card.note && (
                <p className="mt-4 rounded-xl bg-white/80 px-3 py-2 text-xs font-semibold leading-5 text-[#9A6B19]">
                  {card.note}
                </p>
              )}
            </article>
          );
        })}
      </div>
    </div>
  </section>
);

/* =========================================================
   EXPLORE MORE
========================================================= */

const ExploreMoreSection = () => (
  <section className="bg-[#FFF2E8] px-4 py-16 sm:px-6 lg:px-8">
    <div className="mx-auto max-w-7xl">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <span className="mb-3 inline-block text-sm font-extrabold uppercase tracking-widest text-[#E58B4C]">
            Discover more
          </span>

          <h2 className="font-['Fredoka'] text-3xl font-bold text-[#14215B] sm:text-4xl">
            Explore more
          </h2>
        </div>

        <div className="flex flex-wrap gap-3">
          {exploreLinks.map((item) => (
            <Link
              key={item.label}
              to={item.href}
              className="inline-flex items-center gap-2 rounded-full border border-white bg-white px-5 py-3 text-sm font-bold text-[#14215B] shadow-sm transition hover:-translate-y-1 hover:bg-[#14215B] hover:text-white"
            >
              {item.label}
              <ArrowRight size={15} />
            </Link>
          ))}
        </div>
      </div>
    </div>
  </section>
);

/* =========================================================
   ADMISSIONS CTA
========================================================= */

const AdmissionsCTA = () => (
  <section className="bg-white px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
    <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[36px] bg-gradient-to-br from-[#14215B] via-[#174A8B] to-[#1685C5] px-7 py-12 shadow-xl sm:px-12 lg:px-16 lg:py-16">
      <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full border-[35px] border-white/10" />
      <div className="pointer-events-none absolute -bottom-28 left-1/3 h-72 w-72 rounded-full bg-[#FFD166]/10 blur-2xl" />

      <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[1.3fr_0.7fr]">
        <div>
          <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-bold text-[#FFD166]">
            <Award size={16} />
            Admissions 2027-28
          </span>

          <h2 className="font-['Fredoka'] text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            Admissions for 2027-28 are open
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-8 text-blue-100 sm:text-lg">
            Try a free 2-week trial class with our teachers, then apply when
            you are ready. The{" "}
            <span className="font-extrabold text-[#FFD166]">₹999</span> /{" "}
            <span className="font-extrabold text-[#FFD166]">USD 12</span>{" "}
            registration fee is waived during our launch.
          </p>

          <p className="mt-4 text-sm leading-7 text-blue-100 sm:text-base">
            Annual fees from{" "}
            <span className="font-extrabold text-white">₹71,000</span> (India) /
            <span className="font-extrabold text-white"> USD 2,200</span>{" "}
            (international families).
            <Link
              to="/fees"
              className="ml-2 inline-flex items-center gap-1 font-extrabold text-[#FFD166] hover:text-white"
            >
              See full fees <ArrowRight size={15} />
            </Link>
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/apply-now#free-trial"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FFD166] px-7 py-4 font-extrabold text-[#14215B] shadow-lg transition free-trial-cta free-trial-cta-blue trial-cta-no-hover"
            >
              Book a free 2-week trial
              <ArrowRight size={18} />
            </Link>

            <Link
              to="/apply-now#apply"
              className="inline-flex items-center justify-center rounded-full border border-white/50 bg-white/10 px-7 py-4 font-extrabold text-white transition hover:bg-white hover:text-[#14215B] apply-2027-28-cta"
            >
              Apply for 2027-28
            </Link>
          </div>
        </div>

        <div className="relative hidden lg:block">
          <div className="absolute -left-5 -top-5 h-20 w-20 rounded-full bg-[#FFD166]" />

          <img
            src="/assets/images/toddler-parent.jpg"
            alt="Mother and toddler waving at a laptop"
            loading="lazy"
            className="relative z-10 h-[340px] w-full rounded-[30px] object-cover shadow-2xl"
          />

          <div className="absolute -bottom-5 -right-5 z-20 rounded-2xl bg-white px-5 py-4 shadow-xl">
            <p className="font-['Fredoka'] text-xl font-bold text-[#14215B]">
              Learn with confidence
            </p>
            <p className="text-sm font-semibold text-slate-500">
              Live teaching. Personal support.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

/* =========================================================
   MAIN ACADEMIC CREW PAGE
========================================================= */

const AcademicCrewPage = () => {
  return (
    <div className="min-h-screen overflow-hidden bg-white font-['Nunito'] text-[#26324B]">
      <AnnouncementBar />

      <main>
        <TeacherHero />

        <OurTeachersSection />

        <TeacherProfilesSection />

        <RecruitmentSection />

        <TeacherInformationSection />

        <ExploreMoreSection />

        <AdmissionsCTA />
      </main>

      {/* Mobile sticky admissions CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-40 flex gap-2 border-t border-slate-200 bg-white/95 p-3 shadow-[0_-5px_20px_rgba(0,0,0,0.08)] backdrop-blur-md lg:hidden">
        <Link
          to="/apply-now#apply"
          className="flex-1 rounded-full border border-[#14215B] px-3 py-3 text-center text-sm font-extrabold text-[#14215B] apply-2027-28-cta apply-2027-28-cta-blue"
        >
          Apply 2027-28
        </Link>

        <Link
          to="/apply-now#free-trial"
          className="flex-1 rounded-full bg-[#1685C5] px-3 py-3 text-center text-sm font-extrabold text-white shadow-md free-trial-cta free-trial-cta-blue trial-cta-no-hover"
        >
          Free 2-week trial
        </Link>
      </div>

      <div className="h-20 lg:hidden" />
    </div>
  );
};

export default AcademicCrewPage;