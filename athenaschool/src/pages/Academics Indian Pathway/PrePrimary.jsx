import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../../Academics.css";
import {
  Baby,
  BookOpen,
  Calculator,
  Palette,
  Music,
  Heart,
  Users,
  Sparkles,
  Clock,
  CheckCircle,
  ArrowRight,
  Lightbulb,
  GraduationCap,
  MessageCircle,
  Shapes,
  Star,
  Globe,
  Play,
  Monitor,
  ChevronDown,
  Languages,
  Home,
  School,
  Pencil,
} from "lucide-react";

const PrePrimary = () => {
  const [openFAQ, setOpenFAQ] = useState(0);

  const stages = [
    {
      title: "Nursery",
      subtitle: "Early Exploration & Discovery",
      icon: Baby,
      description:
        "Listening, speaking, recognising colours, shapes and sounds, simple counting and lots of rhymes and movement.",
      activities: [
        "Listening and speaking",
        "Colours, shapes and sounds",
        "Simple counting",
        "Rhymes and movement",
      ],
    },
    {
      title: "LKG",
      subtitle: "Building Early Skills",
      icon: BookOpen,
      description:
        "Letter sounds and early writing, numbers to 20, simple patterns, and stories about family, home and nature.",
      activities: [
        "Letter sounds and early writing",
        "Numbers up to 20",
        "Simple patterns",
        "Stories about family, home and nature",
      ],
    },
    {
      title: "UKG",
      subtitle: "Preparing for Grade 1",
      icon: GraduationCap,
      description:
        "Blending sounds to read simple words, writing short words, numbers to 100, early addition and subtraction, and confident speaking in front of the class.",
      activities: [
        "Blending sounds to read simple words",
        "Writing short words",
        "Numbers up to 100",
        "Early addition and subtraction",
        "Confident speaking",
      ],
    },
  ];

  const learningFeatures = [
    {
      icon: Heart,
      title: "Play-Based Learning",
      description:
        "Children explore new ideas through play, songs, stories and hands-on activities.",
    },
    {
      icon: Music,
      title: "Songs & Stories",
      description:
        "Rhymes, picture stories and music help develop listening, language and imagination.",
    },
    {
      icon: Shapes,
      title: "Hands-on Activities",
      description:
        "Everyday household materials help children practise, explore and learn away from the screen.",
    },
    {
      icon: Star,
      title: "Grade 1 Readiness",
      description:
        "Children gradually develop the foundational skills and confidence needed for Grade 1.",
    },
  ];

  const infoCards = [
    {
      icon: Languages,
      title: "Languages",
      description: (
        <>
          English is the main language of teaching.{" "}
          <span className="text-blue-700 font-medium">
            [PLACEHOLDER: confirm whether Hindi or a regional language is
            offered in Pre-Primary.]
          </span>
        </>
      ),
    },
    {
      icon: Home,
      title: "Play-Based Learning at Home",
      description: (
        <>
          Teachers plan hands-on activities using everyday household items, so
          learning carries on away from the screen. Parents receive a short
          weekly note with ideas to practise.{" "}
          <span className="text-blue-700 font-medium">
            [PLACEHOLDER: confirm whether an activity kit is posted to
            families.]
          </span>
        </>
      ),
    },
    {
      icon: GraduationCap,
      title: "Moving to Grade 1",
      description:
        "After UKG, children move into our Indian curriculum Primary programme. Families who later prefer the British pathway can move to British Primary at the start of Grade 1.",
    },
    {
      icon: Clock,
      title: "A Day in Pre-Primary",
      description:
        "A typical pre-primary day has a few short live sessions separated by breaks. A session might open with a rhyme, move to a picture story, then a counting or sorting game and a short drawing or craft activity. Teachers keep children moving and talking, and they end with something simple for families to try together.",
    },
  ];

  const engagementFeatures = [
    {
      icon: Clock,
      title: "Short & Varied Sessions",
      description: "Short sessions with lots of variety.",
    },
    {
      icon: Music,
      title: "Songs, Puppets & Props",
      description: "Songs, puppets and props on camera.",
    },
    {
      icon: Baby,
      title: "Movement Breaks",
      description: "Movement breaks every few minutes.",
    },
    {
      icon: Heart,
      title: "Personal Encouragement",
      description:
        "Calling children by name and praising effort.",
    },
  ];

  const parentSupport = [
    {
      icon: Users,
      title: "Stay Close in the First Weeks",
      description:
        "Sit with your child in the first weeks to help them settle into the online classroom and become comfortable with the routine.",
    },
    {
      icon: Palette,
      title: "Prepare Learning Materials",
      description:
        "Keep a small set of materials ready, such as crayons, paper and a few toys or household objects for counting.",
    },
    {
      icon: MessageCircle,
      title: "Continue Learning at Home",
      description:
        "Chat about the day's story or song afterwards to help your child practise and remember what they have learned.",
    },
    {
      icon: Monitor,
      title: "Join the Welcome Session",
      description:
        "Pre-primary families can join a short welcome session before the first day to set up the learning platform together.",
    },
  ];

  const faqs = [
    {
      question: "What is the difference between LKG and UKG?",
      answer:
        "LKG is the first year of kindergarten (around age 4) and UKG the second (around age 5), just before Grade 1.",
    },
    {
      question: "How long are pre-primary sessions?",
      answer: (
        <>
          <span className="text-blue-700 font-medium">
            [PLACEHOLDER: session length.]
          </span>{" "}
          They are kept short, with breaks.
        </>
      ),
    },
  ];

  const dayActivities = [
    {
      title: "Rhyme & Welcome",
      description:
        "A cheerful rhyme or song helps children settle in and get ready to participate.",
    },
    {
      title: "Picture Story",
      description:
        "A picture story develops listening, language, imagination and communication.",
    },
    {
      title: "Counting or Sorting Game",
      description:
        "Children practise numbers, patterns, sorting and comparing through simple interactive games.",
    },
    {
      title: "Drawing or Craft",
      description:
        "A short creative activity gives children an opportunity to express their ideas.",
    },
    {
      title: "Breaks & Movement",
      description:
        "Short sessions are separated by breaks and movement to help children stay refreshed.",
    },
    {
      title: "Family Activity",
      description:
        "Teachers finish with something simple for families to try together at home.",
    },
  ];

  const handleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  return (
    <main className="min-h-screen overflow-hidden bg-white text-gray-800">
      {/* Announcement Bar */}
      <div className="bg-blue-950 px-4 py-3 text-center text-sm font-semibold text-white">
        Admissions for 2027-28 are open. Founding families save 25% when they
        enrol by 31 March 2027.
        <Link
          to="/fees"
          className="ml-2 inline-flex items-center gap-1 font-bold text-yellow-300 hover:text-white"
        >
          See fees and offers <ArrowRight size={15} />
        </Link>
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-indigo-950 text-white">
        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-blue-400/10 blur-3xl" />
        <div className="absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-indigo-400/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-10 flex flex-wrap items-center gap-2 text-sm text-blue-200"
          >
            <Link to="/" className="transition hover:text-white">
              Home
            </Link>
            <span>›</span>
            <Link to="/programmes" className="transition hover:text-white">
              Programmes
            </Link>
            <span>›</span>
            <span className="font-semibold text-white">
              Pre-Primary (Nursery, LKG, UKG)
            </span>
          </nav>

          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-blue-100">
                <Sparkles size={17} />
                Pre-Primary (Nursery, LKG, UKG)
              </span>

              <h1 className="mb-6 text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
                Online Pre-Primary Classes:
                <span className="mt-2 block text-blue-300">
                  Nursery, LKG and UKG
                </span>
              </h1>

              <p className="mb-9 max-w-2xl text-lg leading-relaxed text-blue-100 md:text-xl">
                Pre-Primary at Edulectual K12 is the Indian curriculum start to
                school: Nursery, LKG (Lower Kindergarten) and UKG (Upper
                Kindergarten). Children learn through play, songs, stories and
                activities, in short live online sessions designed for little
                attention spans. It prepares them for Grade 1 on our Indian
                curriculum pathway, which leads to NIOS exams in the senior
                years.
              </p>

              <div className="flex flex-col gap-4 sm:flex-row">
                <Link
                  to="/apply-now#free-trial"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-7 py-4 font-bold text-blue-950 shadow-lg transition hover:-translate-y-1 hover:bg-blue-50"
                >
                  Book a free 2-week trial
                  <ArrowRight size={19} />
                </Link>

                <Link
                  to="/apply-now#apply"
                  className="inline-flex items-center justify-center rounded-xl border border-white/40 bg-white/10 px-7 py-4 font-bold text-white transition hover:bg-white/20"
                >
                  Apply for 2027-28
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm text-blue-100">
                  <Monitor size={16} />
                  Live online classes
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm text-blue-100">
                  <Star size={16} />
                  Admissions open 2027-28
                </span>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-xl">
              <div className="absolute inset-4 rotate-3 rounded-[2.5rem] bg-blue-300/20" />

              <div className="relative overflow-hidden rounded-[2rem] border-8 border-white/10 bg-blue-100 shadow-2xl">
                <img
                  src="/images/alphabet.jpg"
                  alt="Child pointing at an alphabet poster at home"
                  className="h-[340px] w-full object-cover sm:h-[430px]"
                />
              </div>

              <div className="absolute -left-4 top-10 flex items-center gap-3 rounded-2xl bg-white p-4 text-gray-900 shadow-xl sm:-left-8">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-pink-100 text-pink-600">
                  <span className="h-3 w-3 animate-pulse rounded-full bg-pink-500" />
                </span>
                <span className="text-sm font-bold">
                  Live online classes
                  <small className="block font-medium text-gray-500">
                    Nursery to Grade 12
                  </small>
                </span>
              </div>

              <div className="absolute -bottom-5 right-3 flex items-center gap-3 rounded-2xl bg-white p-4 text-gray-900 shadow-xl sm:right-0">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-yellow-100 text-yellow-600">
                  <Star size={24} />
                </span>
                <span className="text-sm font-bold">
                  Admissions open
                  <small className="block font-medium text-gray-500">
                    2027-28
                  </small>
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="h-12 rounded-t-[50%] bg-white" />
      </section>

      {/* Introduction */}
      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <span className="text-sm font-bold uppercase tracking-widest text-blue-600">
              Little Learners, Big Beginnings
            </span>

            <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
              A Playful Start to School
            </h2>

            <p className="mt-6 text-lg leading-relaxed text-gray-600">
              Pre-Primary at Edulectual K12 is the Indian curriculum starting
              point for young learners. It includes Nursery, LKG (Lower
              Kindergarten) and UKG (Upper Kindergarten).
            </p>

            <p className="mt-4 leading-relaxed text-gray-600">
              Through songs, stories, play and hands-on activities, children
              begin developing language, literacy, numeracy, creativity and
              social skills. Our short live online classes are designed around
              little attention spans and help prepare children for Grade 1.
            </p>

            <Link
              to="/primary"
              className="mt-7 inline-flex items-center gap-2 font-bold text-blue-700 transition hover:gap-3"
            >
              Explore Indian Primary
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="rounded-[2rem] bg-gradient-to-br from-blue-100 to-indigo-100 p-6 sm:p-9">
            <div className="grid grid-cols-2 gap-4 sm:gap-6">
              {learningFeatures.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={index}
                    className="rounded-2xl bg-white p-5 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg sm:p-6"
                  >
                    <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-700">
                      <Icon size={27} />
                    </div>
                    <h3 className="font-bold text-gray-900">{item.title}</h3>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* The Three Years */}
      <section className="bg-sky-50 py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <span className="text-sm font-bold uppercase tracking-widest text-blue-600">
              Learning Progression
            </span>

            <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
              The Three Years
            </h2>

            <p className="mx-auto mt-4 max-w-3xl text-lg leading-relaxed text-gray-600">
              Each year builds on the previous one, helping children develop
              confidence, independence and foundational academic skills.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {stages.map((stage, index) => {
              const Icon = stage.icon;

              return (
                <article
                  key={stage.title}
                  className="group rounded-3xl border border-blue-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl md:p-8"
                >
                  <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600 text-white transition group-hover:rotate-6 group-hover:bg-indigo-700">
                    <Icon size={30} />
                  </div>

                  <span className="text-sm font-bold uppercase tracking-wider text-blue-600">
                    Year {index + 1}
                  </span>

                  <h3 className="mt-2 text-2xl font-bold text-gray-900">
                    {stage.title}
                  </h3>

                  <p className="mt-2 font-semibold text-blue-700">
                    {stage.subtitle}
                  </p>

                  <p className="mt-4 leading-relaxed text-gray-600">
                    {stage.description}
                  </p>

                  <div className="mt-6 space-y-3 border-t border-gray-100 pt-5">
                    {stage.activities.map((activity, activityIndex) => (
                      <div
                        key={activityIndex}
                        className="flex items-start gap-3"
                      >
                        <CheckCircle
                          size={18}
                          className="mt-0.5 shrink-0 text-blue-600"
                        />
                        <span className="text-sm leading-relaxed text-gray-600">
                          {activity}
                        </span>
                      </div>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Programme Information Cards */}
      <section className="bg-emerald-50 py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <span className="text-sm font-bold uppercase tracking-widest text-blue-600">
              Learning & Development
            </span>
            <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
              Growing Through Everyday Learning
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {infoCards.map((card, index) => {
              const Icon = card.icon;

              return (
                <article
                  key={card.title}
                  className="rounded-3xl border border-white bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg md:p-8"
                >
                  <div
                    className={`mb-5 flex h-14 w-14 items-center justify-center rounded-2xl text-white ${
                      index === 0
                        ? "bg-blue-600"
                        : index === 1
                          ? "bg-pink-500"
                          : index === 2
                            ? "bg-emerald-600"
                            : "bg-indigo-600"
                    }`}
                  >
                    <Icon size={27} />
                  </div>

                  <h3 className="mb-3 text-xl font-bold text-gray-900">
                    {card.title}
                  </h3>

                  <p className="leading-relaxed text-gray-600">
                    {card.description}
                  </p>

                  {index === 2 && (
                    <div className="mt-5 flex flex-wrap gap-3">
                      <Link
                        to="/primary"
                        className="inline-flex items-center gap-1 text-sm font-bold text-blue-700 hover:text-blue-900"
                      >
                        Indian Primary <ArrowRight size={15} />
                      </Link>
                      <Link
                        to="/british-primary"
                        className="inline-flex items-center gap-1 text-sm font-bold text-blue-700 hover:text-blue-900"
                      >
                        British Primary <ArrowRight size={15} />
                      </Link>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* How We Keep Little Ones Engaged */}
      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <span className="text-sm font-bold uppercase tracking-widest text-blue-600">
              Interactive Online Learning
            </span>

            <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
              How We Keep Little Ones Engaged Online
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {engagementFeatures.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <article
                  key={feature.title}
                  className="rounded-3xl border border-blue-100 bg-blue-50 p-7 transition hover:-translate-y-2 hover:shadow-lg"
                >
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-blue-700 shadow-sm">
                    <Icon size={28} />
                  </div>

                  <h3 className="mb-3 text-lg font-bold text-gray-900">
                    {feature.title}
                  </h3>

                  <p className="leading-relaxed text-gray-600">
                    {feature.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* A Day in Pre-Primary */}
      <section className="bg-indigo-50 py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <span className="text-sm font-bold uppercase tracking-widest text-blue-600">
              Daily Learning Routine
            </span>

            <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
              A Day in Pre-Primary
            </h2>

            <p className="mx-auto mt-4 max-w-3xl text-lg leading-relaxed text-gray-600">
              A typical pre-primary day includes a few short live sessions
              separated by breaks, combining stories, songs, games and creative
              activities.
            </p>
          </div>

          <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-2">
            {dayActivities.map((item, index) => (
              <article
                key={item.title}
                className="flex gap-4 rounded-2xl border border-blue-100 bg-white p-6 shadow-sm"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-600 font-bold text-white shadow-md">
                  {index + 1}
                </div>

                <div>
                  <h3 className="mb-2 text-lg font-bold text-gray-900">
                    {item.title}
                  </h3>
                  <p className="leading-relaxed text-gray-600">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How Parents Can Help */}
      <section className="bg-amber-50 py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <span className="text-sm font-bold uppercase tracking-widest text-blue-600">
              Parent Partnership
            </span>

            <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
              How Parents Can Help
            </h2>

            <p className="mt-4 text-lg leading-relaxed text-gray-600">
              Your involvement helps your child feel comfortable, supported and
              confident in their online learning environment.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {parentSupport.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className="rounded-3xl border border-amber-100 bg-white p-7 shadow-sm transition hover:shadow-lg"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                    <Icon size={24} />
                  </div>

                  <h3 className="mb-3 text-xl font-bold text-gray-900">
                    {item.title}
                  </h3>

                  <p className="leading-relaxed text-gray-600">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Moving to Grade 1 */}
      <section className="bg-gradient-to-br from-blue-950 to-indigo-950 py-16 text-white md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <span className="text-sm font-bold uppercase tracking-widest text-blue-300">
              The Next Step
            </span>

            <h2 className="mt-3 text-3xl font-bold md:text-4xl">
              Moving to Grade 1
            </h2>

            <p className="mx-auto mt-4 max-w-3xl text-lg leading-relaxed text-blue-100">
              After UKG, children move into our Indian curriculum Primary
              programme. Families who later prefer the British pathway can
              choose British Primary at the start of Grade 1.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-2">
            <article className="rounded-3xl border border-white/20 bg-white/10 p-8 backdrop-blur-sm">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/20 text-blue-200">
                <BookOpen size={29} />
              </div>

              <h3 className="mb-4 text-2xl font-bold">
                Indian Curriculum Primary
              </h3>

              <p className="leading-relaxed text-blue-100">
                Children move into our Indian curriculum Primary programme
                after UKG and continue their academic journey towards the NIOS
                examination pathway in the senior years.
              </p>

              <Link
                to="/primary"
                className="mt-6 inline-flex items-center gap-2 font-bold text-white hover:text-blue-200"
              >
                Explore Indian Primary <ArrowRight size={18} />
              </Link>
            </article>

            <article className="rounded-3xl border border-white/20 bg-white/10 p-8 backdrop-blur-sm">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/20 text-emerald-200">
                <Globe size={29} />
              </div>

              <h3 className="mb-4 text-2xl font-bold">British Primary</h3>

              <p className="leading-relaxed text-blue-100">
                Families who later prefer the British pathway can move their
                children to British Primary at the start of Grade 1.
              </p>

              <Link
                to="/british-primary"
                className="mt-6 inline-flex items-center gap-2 font-bold text-white hover:text-blue-200"
              >
                Explore British Primary <ArrowRight size={18} />
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <span className="text-sm font-bold uppercase tracking-widest text-blue-600">
              Frequently Asked Questions
            </span>

            <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
              Parents' Questions
            </h2>

            <p className="mt-5 leading-relaxed text-gray-600">
              Still deciding which programme is right for your child? Explore
              the other stages and programme options.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              {[
                { label: "Early Years programme", to: "/early-years" },
                { label: "Indian curriculum Primary", to: "/primary" },
                { label: "British Primary", to: "/british-primary" },
                { label: "Online school fees", to: "/fees" },
              ].map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  className="rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700 transition hover:bg-blue-600 hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={faq.question}
                className="overflow-hidden rounded-2xl border border-gray-200 transition hover:border-blue-200"
              >
                <button
                  type="button"
                  onClick={() => handleFAQ(index)}
                  aria-expanded={openFAQ === index}
                  className="flex w-full items-center justify-between gap-4 bg-white p-6 text-left transition hover:bg-blue-50"
                >
                  <span className="font-bold text-gray-900">
                    {faq.question}
                  </span>

                  <ChevronDown
                    size={21}
                    className={`shrink-0 text-blue-600 transition-transform ${
                      openFAQ === index ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {openFAQ === index && (
                  <div className="border-t border-blue-100 bg-blue-50 px-6 py-5">
                    <p className="leading-relaxed text-gray-600">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final Admissions CTA */}
      <section className="bg-white px-4 py-16 sm:px-6 md:py-20 lg:px-8">
        <div className="relative mx-auto grid max-w-7xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-blue-950 via-blue-900 to-indigo-950 shadow-2xl lg:grid-cols-5">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-blue-400/10 blur-3xl" />

          <div className="relative z-10 px-7 py-12 sm:px-10 lg:col-span-3 lg:px-14 lg:py-16">
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-blue-200">
              <Sparkles size={17} />
              Admissions Open
            </span>

            <h2 className="mb-6 text-3xl font-bold text-white md:text-4xl">
              Admissions for 2027-28 are open
            </h2>

            <p className="mb-5 text-lg leading-relaxed text-blue-100">
              Try a free 2-week trial class with our teachers, then apply when
              you are ready. The{" "}
              <strong className="text-white">₹999 / USD 12</strong> registration
              fee is waived during our launch.
            </p>

            <p className="mb-8 text-base leading-relaxed text-blue-100">
              Annual fees from{" "}
              <strong className="text-white">₹71,000</strong> (India) /{" "}
              <strong className="text-white">USD 2,200</strong> (international
              families).
              <Link
                to="/fees"
                className="ml-2 inline-flex items-center gap-1 font-bold text-yellow-300 hover:text-white"
              >
                See full fees <ArrowRight size={16} />
              </Link>
            </p>

            <div className="flex flex-col gap-4 sm:flex-row">
              <Link
                to="/apply-now#free-trial"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-7 py-4 font-bold text-blue-950 shadow-lg transition hover:-translate-y-1 hover:bg-blue-50"
              >
                Book a free 2-week trial
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/apply-now#apply"
                className="inline-flex items-center justify-center rounded-xl border border-white/40 bg-white/10 px-7 py-4 font-bold text-white transition hover:bg-white/20"
              >
                Apply for 2027-28
              </Link>
            </div>
          </div>

          <div className="relative min-h-[280px] lg:col-span-2 lg:min-h-full">
            <img
              src="/images/boy-wave.jpg"
              alt="Boy waving to his online class"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-blue-950/30 to-transparent lg:bg-gradient-to-l lg:from-transparent lg:to-blue-950/20" />
          </div>
        </div>
      </section>

      {/* Mobile Sticky CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-50 flex gap-3 border-t border-gray-200 bg-white/95 p-3 shadow-2xl backdrop-blur md:hidden">
        <Link
          to="/apply-now#apply"
          className="flex-1 rounded-xl border border-blue-700 px-3 py-3 text-center text-sm font-bold text-blue-700"
        >
          Apply 2027-28
        </Link>

        <Link
          to="/apply-now#free-trial"
          className="flex-1 rounded-xl bg-blue-700 px-3 py-3 text-center text-sm font-bold text-white"
        >
          Free 2-week trial
        </Link>
      </div>
    </main>
  );
};

export default PrePrimary;