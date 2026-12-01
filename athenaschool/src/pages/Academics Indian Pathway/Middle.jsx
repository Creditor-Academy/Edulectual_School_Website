import React, { useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Calculator,
  FlaskConical,
  Globe2,
  Languages,
  Laptop,
  Lightbulb,
  Users,
  Clock3,
  ClipboardCheck,
  Headphones,
  GraduationCap,
  CheckCircle2,
  Star,
  CalendarDays,
  ChevronDown,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";
import "../../Academics.css";

const Middle = () => {
  const [openFaq, setOpenFaq] = useState(0);

  const subjects = [
    {
      icon: Calculator,
      title: "Mathematics",
      description:
        "Integers, algebra, geometry, mensuration and data handling.",
      color: "bg-[#EAF0FF]",
      iconColor: "text-[#4056B4]",
    },
    {
      icon: FlaskConical,
      title: "Science",
      description:
        "Physics, chemistry and biology topics with home-friendly experiments.",
      color: "bg-[#E4F8F0]",
      iconColor: "text-[#16866B]",
    },
    {
      icon: Globe2,
      title: "Social Science",
      description: "History, geography and civics.",
      color: "bg-[#FFF0E5]",
      iconColor: "text-[#D97736]",
    },
    {
      icon: BookOpen,
      title: "English",
      description: "Literature, grammar and writing.",
      color: "bg-[#F3EAFE]",
      iconColor: "text-[#8653B8]",
    },
    {
      icon: Languages,
      title: "Hindi or another language",
      description: "[PLACEHOLDER: confirm options].",
      color: "bg-[#FDEBF0]",
      iconColor: "text-[#D64D79]",
    },
    {
      icon: Laptop,
      title: "Computers and Coding",
      description: "Build digital confidence through computers and coding basics.",
      color: "bg-[#E8F5FB]",
      iconColor: "text-[#2783A8]",
    },
  ];

  const learningFeatures = [
    {
      icon: Laptop,
      title: "Learning to Learn",
      description:
        "We help students plan their week, keep notes, revise and meet deadlines. These habits matter more each year, and they make the move to senior school smoother.",
      color: "bg-[#EAF0FF]",
    },
    {
      icon: Lightbulb,
      title: "Projects and Activities",
      description:
        "Each term includes projects that connect subjects, for example a science investigation with a written report or a geography map project. Students present their work to the class online.",
      color: "bg-[#FFF0E5]",
    },
    {
      icon: ClipboardCheck,
      title: "Assessment",
      description:
        "Regular class tests, assignments and term exams show progress. Parents get reports and can meet teachers online.",
      note: "[PLACEHOLDER: confirm number of term exams.]",
      color: "bg-[#F3EAFE]",
    },
    {
      icon: Headphones,
      title: "Support When It Is Needed",
      description:
        "Students who need extra help can get it from our learner support and inclusion team, and those who are ready to go further get extension work.",
      color: "bg-[#E4F8F0]",
    },
  ];

  const faqs = [
    {
      question: "Is there a board exam in Grade 8?",
      answer:
        "No. Board exams on our Indian pathway come at Grade 10 (NIOS Secondary) and Grade 12 (NIOS Senior Secondary).",
    },
    {
      question: "Can my child join from a CBSE or ICSE school?",
      answer: (
        <>
          Yes. We use a placement check and plan any catch-up.{" "}
          <span className="text-sm font-semibold text-[#D97736]">
            [PLACEHOLDER: confirm.]
          </span>
        </>
      ),
    },
  ];

  const trialLink = "/apply-now#free-trial";
  const applyLink = "/apply-now#apply";

  return (
    <div className="academics-page min-h-screen overflow-hidden bg-white font-sans text-[#26345F]">
      {/* Announcement */}
      <div className="bg-[#14215B] px-4 py-3 text-center text-sm font-semibold text-white">
        Admissions for 2027–28 are open. Founding families save 25% when they
        enrol by 31 March 2027.{" "}
        <Link
          to="/fees"
          className="ml-1 inline-flex items-center gap-1 font-extrabold text-[#FFE08A] hover:underline"
        >
          See fees and offers <ArrowRight size={14} />
        </Link>
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#F8FBFF] via-[#EAF3FF] to-[#DCE8FF] py-16 md:py-24">
        <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#FFDDE8]/60 blur-3xl" />
        <div className="pointer-events-none absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-[#C7F3E4]/70 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-8">
          {/* Breadcrumb */}
          <nav className="mb-10 flex flex-wrap items-center gap-2 text-sm font-semibold text-[#68769B]">
            <Link to="/" className="hover:text-[#4056B4]">
              Home
            </Link>
            <span>›</span>
            <span>Programmes</span>
            <span>›</span>
            <span className="text-[#26345F]">
              Indian Middle School (Grades 6–8)
            </span>
          </nav>

          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-sm font-extrabold text-[#4056B4] shadow-sm">
                <Star size={16} className="fill-[#F6B93B] text-[#F6B93B]" />
                Indian Middle School (Grades 6–8)
              </span>

              <h1 className="mb-6 text-4xl font-extrabold leading-tight tracking-tight text-[#14215B] md:text-5xl lg:text-6xl">
                Online Middle School in India{" "}
                <span className="text-[#4772C7]">(Grades 6–8)</span>
              </h1>

              <p className="max-w-2xl text-base leading-8 text-[#596887] md:text-lg">
                Middle school is where children start to study subjects in
                depth. On the Edulectual K12 Indian curriculum pathway, Grades
                6, 7 and 8 bring separate science and social science topics,
                more demanding maths and more independent work. The programme
                is taught live online and prepares students for Grades 9–12,
                which lead to NIOS Secondary and Senior Secondary exams.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  to={trialLink}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#4056B4] px-7 py-4 font-bold text-white shadow-lg shadow-blue-200 transition free-trial-cta trial-cta-no-hover"
                >
                  Book a free 2-week trial <ArrowRight size={18} />
                </Link>

                <Link
                  to={applyLink}
                  className="inline-flex items-center justify-center rounded-full border-2 border-[#4056B4] bg-white px-7 py-4 font-bold text-[#4056B4] transition hover:-translate-y-1 hover:bg-[#EEF2FF]"
                >
                  Apply for 2027–28
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap gap-5 text-sm font-bold text-[#596887]">
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-[#16866B]" />
                  Live online teaching
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-[#16866B]" />
                  Grades 6, 7 and 8
                </span>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative mx-auto w-full max-w-xl">
              <div className="absolute inset-5 rotate-6 rounded-[3rem] bg-[#F7C9D8]" />
              <div className="absolute -left-5 top-10 h-24 w-24 rounded-full border-[12px] border-[#F6D77B]/70" />

              <div className="relative overflow-hidden rounded-[2.5rem] border-8 border-white bg-[#DCEBFF] shadow-2xl">
                <img
                  src="/assets/images/boy-tablet.jpg"
                  alt="Boy learning on a laptop and tablet"
                  className="h-[360px] w-full object-cover md:h-[440px]"
                />
              </div>

              <div className="absolute -left-4 top-12 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-xl md:-left-10">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFE4E9]">
                  <span className="h-3 w-3 rounded-full bg-[#E94B72]" />
                </span>
                <span className="text-sm font-extrabold text-[#26345F]">
                  Live online classes
                  <small className="block font-semibold text-[#8290AA]">
                    Nursery to Grade 12
                  </small>
                </span>
              </div>

              <div className="absolute -bottom-5 right-3 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-xl md:-right-8">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF4D6] text-xl text-[#D99A18]">
                  ★
                </span>
                <span className="text-sm font-extrabold text-[#26345F]">
                  Admissions open
                  <small className="block font-semibold text-[#8290AA]">
                    2027–28
                  </small>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Academic Navigation */}
      <section className="border-b border-[#E8ECF5] bg-white py-5">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-3 px-5 md:px-8">
          {[
            ["Learning Culture", "/academics/learning-culture"],
            ["Primary", "/academics/primary"],
            ["Pre Primary", "/academics/pre-primary"],
            ["Middle", "/academics/middle"],
            ["Senior School", "/academics/senior-school"],
            ["Our Partners", "/academics/our-partners"],
            ["Music & Arts Partner", "/academics/music-arts-partner"],
          ].map(([label, path]) => (
            <Link
              key={label}
              to={path}
              className={`rounded-full px-4 py-2 text-sm font-bold transition ${
                label === "Middle"
                  ? "bg-[#4056B4] text-white shadow-md"
                  : "bg-[#F3F6FC] text-[#596887] hover:bg-[#E7EDFF] hover:text-[#4056B4]"
              }`}
            >
              {label}
            </Link>
          ))}
        </div>
      </section>

      {/* Subjects */}
      <section className="bg-[#F3F8FF] py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="mb-3 inline-block rounded-full bg-white px-4 py-2 text-xs font-extrabold uppercase tracking-widest text-[#4772C7]">
              What students learn
            </span>
            <h2 className="text-3xl font-extrabold text-[#14215B] md:text-4xl">
              Subjects
            </h2>
            <p className="mt-4 leading-7 text-[#68769B]">
              A broad range of subjects helps students build knowledge,
              confidence and the foundations for senior school.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {subjects.map((subject) => {
              const Icon = subject.icon;
              return (
                <article
                  key={subject.title}
                  className="rounded-3xl border border-white bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                >
                  <div
                    className={`mb-5 flex h-14 w-14 items-center justify-center rounded-2xl ${subject.color} ${subject.iconColor}`}
                  >
                    <Icon size={27} strokeWidth={2.2} />
                  </div>
                  <h3 className="mb-3 text-xl font-extrabold text-[#26345F]">
                    {subject.title}
                  </h3>
                  <p className="leading-7 text-[#68769B]">
                    {subject.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Learning Features */}
      <section className="bg-[#EAF9F3] py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="mb-3 inline-block rounded-full bg-white px-4 py-2 text-xs font-extrabold uppercase tracking-widest text-[#16866B]">
              Beyond the textbooks
            </span>
            <h2 className="text-3xl font-extrabold text-[#14215B] md:text-4xl">
              Learning that builds independence
            </h2>
            <p className="mt-4 leading-7 text-[#68769B]">
              Middle school is an important time to develop study habits,
              curiosity and confidence.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {learningFeatures.map((feature) => {
              const Icon = feature.icon;
              return (
                <article
                  key={feature.title}
                  className="rounded-3xl bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg md:p-9"
                >
                  <div
                    className={`mb-5 flex h-14 w-14 items-center justify-center rounded-2xl ${feature.color} text-[#4056B4]`}
                  >
                    <Icon size={27} />
                  </div>
                  <h3 className="mb-3 text-xl font-extrabold text-[#26345F]">
                    {feature.title}
                  </h3>
                  <p className="leading-7 text-[#68769B]">
                    {feature.description}
                  </p>
                  {feature.note && (
                    <p className="mt-4 text-sm font-bold text-[#D97736]">
                      {feature.note}
                    </p>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Fees */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-5xl px-5 md:px-8">
          <div className="mb-10 text-center">
            <span className="mb-3 inline-block rounded-full bg-[#FFF4D6] px-4 py-2 text-xs font-extrabold uppercase tracking-widest text-[#A66C12]">
              2027–28 academic year
            </span>
            <h2 className="text-3xl font-extrabold text-[#14215B] md:text-4xl">
              Fees
            </h2>
          </div>

          <div className="rounded-[2rem] border border-[#E6EAF4] bg-gradient-to-br from-[#F8FBFF] to-[#EEF4FF] p-7 shadow-sm md:p-10">
            <div className="mb-6 flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FCE8D9] text-2xl font-extrabold text-[#C2410C]">
                ₹
              </span>
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#DDF4EB] text-2xl font-extrabold text-[#0B6F6B]">
                $
              </span>
            </div>

            <p className="text-lg leading-8 text-[#596887]">
              2027–28 tuition for Grades 6–8 on the Indian pathway is{" "}
              <strong className="text-2xl font-extrabold text-[#14215B]">
                ₹83,000
              </strong>{" "}
              a year in India and{" "}
              <strong className="text-2xl font-extrabold text-[#14215B]">
                USD 3,000
              </strong>{" "}
              a year for international families in the UK, US, Canada and
              Australia (Gulf families: AED 7,500–9,500).
            </p>

            <Link
              to="/fees"
              className="mt-6 inline-flex items-center gap-2 font-extrabold text-[#4056B4] hover:underline"
            >
              See all fees <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Typical Day and Senior School */}
      <section className="bg-[#FFF9E9] py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid gap-7 md:grid-cols-2">
            <article className="rounded-3xl bg-white p-8 shadow-sm md:p-10">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFF0D0] text-[#C58B21]">
                <Clock3 size={28} />
              </div>
              <h2 className="mb-4 text-2xl font-extrabold text-[#14215B]">
                A Typical Day
              </h2>
              <p className="leading-8 text-[#68769B]">
                A middle school day combines live lessons in core subjects, a
                short break between sessions, independent tasks that build on
                the lesson and, a few times a week, project or activity time.
                Students track their own deadlines on the learning platform,
                and parents can see what is due.
              </p>
              <p className="mt-4 text-sm font-bold text-[#D97736]">
                [PLACEHOLDER: confirm daily hours.]
              </p>
            </article>

            <article className="rounded-3xl bg-white p-8 shadow-sm md:p-10">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E8EDFF] text-[#4056B4]">
                <GraduationCap size={28} />
              </div>
              <h2 className="mb-4 text-2xl font-extrabold text-[#14215B]">
                Preparing for Senior School
              </h2>
              <p className="leading-8 text-[#68769B]">
                By the end of Grade 8, students should be ready for the depth
                of Grades 9–12. On the Indian pathway, that means preparing
                for NIOS Secondary in Grade 10. Teachers discuss subject
                choices with families in Grade 8 so the move feels smooth.
              </p>
              <Link
                to="/academics/senior-school"
                className="mt-6 inline-flex items-center gap-2 font-extrabold text-[#4056B4] hover:underline"
              >
                Explore Senior School <ArrowRight size={18} />
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-2">
          <div>
            <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#F3EAFE] px-4 py-2 text-xs font-extrabold uppercase tracking-widest text-[#8653B8]">
              <Sparkles size={15} />
              FAQ
            </span>
            <h2 className="text-3xl font-extrabold text-[#14215B] md:text-4xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-5 leading-7 text-[#68769B]">
              Still deciding? Explore more about our programmes and support.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              {[
                ["NIOS Senior School (Grades 9–12)", "/academics/senior-school"],
                ["Indian Curriculum Primary", "/academics/primary"],
                [
                  "British Lower Secondary",
                  "/academics/british-lower-secondary",
                ],
                ["Special Education Support", "/special-education"],
                ["Online School Fees", "/fees"],
              ].map(([label, path]) => (
                <Link
                  key={label}
                  to={path}
                  className="rounded-full border border-[#E4E9F4] bg-[#F8FAFF] px-4 py-2 text-sm font-bold text-[#596887] transition hover:border-[#4056B4] hover:text-[#4056B4]"
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={faq.question}
                className="overflow-hidden rounded-2xl border border-[#E6EAF4] bg-[#FAFBFF]"
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenFaq(openFaq === index ? -1 : index)
                  }
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-extrabold text-[#26345F]"
                  aria-expanded={openFaq === index}
                >
                  {faq.question}
                  <ChevronDown
                    size={20}
                    className={`shrink-0 transition-transform ${
                      openFaq === index ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {openFaq === index && (
                  <div className="border-t border-[#E6EAF4] px-6 py-5 leading-7 text-[#68769B]">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Admissions CTA */}
      <section className="bg-white px-5 pb-20 md:px-8">
        <div className="relative mx-auto grid max-w-7xl overflow-hidden rounded-[2.5rem] bg-[#14215B] shadow-2xl md:grid-cols-2">
          <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-[#526BCB]/40 blur-3xl" />

          <div className="relative z-10 px-7 py-12 md:px-12 md:py-16">
            <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-bold text-[#FFE08A]">
              <CalendarDays size={16} />
              Admissions open
            </span>

            <h2 className="mb-5 text-3xl font-extrabold leading-tight text-white md:text-4xl">
              Admissions for 2027–28 are open
            </h2>

            <p className="leading-8 text-blue-100">
              Try a free 2-week trial class with our teachers, then apply when
              you are ready. The{" "}
              <strong className="text-white">₹999 / USD 12</strong>{" "}
              registration fee is waived during our launch.
            </p>

            <p className="mt-5 leading-8 text-blue-100">
              Annual fees from{" "}
              <strong className="text-xl font-extrabold text-white">
                ₹71,000
              </strong>{" "}
              (India) /{" "}
              <strong className="text-xl font-extrabold text-white">
                USD 2,200
              </strong>{" "}
              (international families).{" "}
              <Link
                to="/fees"
                className="font-extrabold text-[#FFE08A] hover:underline"
              >
                See full fees →
              </Link>
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to={trialLink}
                className="inline-flex items-center gap-2 rounded-full bg-[#F6C85F] px-6 py-4 font-extrabold text-[#14215B] transition free-trial-cta free-trial-cta-blue trial-cta-no-hover"
              >
                Book a free 2-week trial <ArrowRight size={18} />
              </Link>

              <Link
                to={applyLink}
                className="inline-flex items-center justify-center rounded-full border-2 border-white/50 px-6 py-4 font-extrabold text-white transition hover:bg-white hover:text-[#14215B]"
              >
                Apply for 2027–28
              </Link>
            </div>
          </div>

          <div className="relative min-h-[280px] md:min-h-full">
            <img
              src="/assets/images/girls-wave.jpg"
              alt="Two girls waving to their class on a laptop"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#14215B]/30 to-transparent" />
          </div>
        </div>
      </section>

      {/* Social Highlights */}
      <section className="bg-[#F3F8FF] py-16">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 sm:grid-cols-2 md:px-8 lg:grid-cols-3">
          <div className="rounded-3xl bg-[#E5EEFF] p-8">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#4056B4]">
              <BookOpen size={25} />
            </div>
            <h3 className="mb-3 text-xl font-extrabold text-[#26345F]">
              Learn Beyond the Classroom
            </h3>
            <p className="leading-7 text-[#68769B]">
              Explore concepts through practical activities and meaningful
              learning experiences.
            </p>
          </div>

          <div className="rounded-3xl bg-[#E3F7EC] p-8">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#16866B]">
              <Lightbulb size={25} />
            </div>
            <h3 className="mb-3 text-xl font-extrabold text-[#26345F]">
              Discover and Create
            </h3>
            <p className="leading-7 text-[#68769B]">
              Encourage curiosity, creativity and collaborative learning
              through projects.
            </p>
          </div>

          <div className="rounded-3xl bg-[#F0E8FF] p-8">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#8653B8]">
              <Users size={25} />
            </div>
            <h3 className="mb-3 text-xl font-extrabold text-[#26345F]">
              Growing Independent Learners
            </h3>
            <p className="leading-7 text-[#68769B]">
              Develop confidence, responsibility and essential academic skills
              for senior school.
            </p>
          </div>
        </div>
      </section>

      {/* Mobile Sticky CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-40 flex gap-3 border-t border-[#E6EAF4] bg-white/95 p-3 shadow-[0_-5px_20px_rgba(20,33,91,0.08)] backdrop-blur md:hidden">
        <Link
          to={applyLink}
          className="flex-1 rounded-full border-2 border-[#4056B4] px-3 py-3 text-center text-sm font-extrabold text-[#4056B4]"
        >
          Apply 2027–28
        </Link>
        <Link
          to={trialLink}
          className="flex-1 rounded-full bg-[#4056B4] px-3 py-3 text-center text-sm font-extrabold text-white free-trial-cta trial-cta-no-hover"
        >
          Free 2-week trial
        </Link>
      </div>
    </div>
  );
};

export default Middle;