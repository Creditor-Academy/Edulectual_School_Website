import React from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  Calculator,
  Globe,
  Languages,
  Monitor,
  Palette,
  Music,
  Heart,
  GraduationCap,
  Users,
  Clock,
  CheckCircle,
  ArrowRight,
  Star,
  Lightbulb,
  MessageCircle,
  Laptop,
  ClipboardCheck,
  Sparkles,
} from 'lucide-react';
import '../../Academics.css';

const Primary = () => {
  const subjects = [
    {
      icon: <BookOpen size={26} />,
      title: 'English',
      description: 'Reading, comprehension, grammar and writing.',
      color: 'blue',
    },
    {
      icon: <Calculator size={26} />,
      title: 'Mathematics',
      description:
        'Number, operations, fractions, measurement, geometry and data, with plenty of mental maths.',
      color: 'purple',
    },
    {
      icon: <Globe size={26} />,
      title: 'Environmental Studies (EVS)',
      description:
        'Family, food, water, plants, animals and our surroundings, leading into science and social studies.',
      color: 'green',
    },
    {
      icon: <Languages size={26} />,
      title: 'Hindi or a second language',
      description: '[PLACEHOLDER: confirm language options].',
      color: 'orange',
    },
    {
      icon: <Monitor size={26} />,
      title: 'Computers',
      description: 'Developing digital awareness and basic computer skills.',
      color: 'pink',
    },
    {
      icon: <Palette size={26} />,
      title: 'Art, Music and Wellbeing',
      description:
        'Creative activities, music and wellbeing to support all-round development.',
      color: 'yellow',
    },
  ];

  const learningStages = [
    {
      icon: <BookOpen size={28} />,
      title: 'Grades 1–2: Building the Basics',
      description:
        'Children develop reading fluency and confidence with numbers. Lessons are short and active, while a parent or carer helps with logins and keeps learning materials organised.',
      points: [
        'Build strong reading and writing foundations.',
        'Develop number recognition and calculation skills.',
        'Practise through guided activities and regular exercises.',
      ],
      color: 'blue',
    },
    {
      icon: <Lightbulb size={28} />,
      title: 'Grades 3–5: Growing Independence',
      description:
        'Children read longer texts, write paragraphs, solve multi-step problems and begin small projects. They gradually learn to plan their own work, preparing them for middle school.',
      points: [
        'Read and understand longer texts.',
        'Write paragraphs and communicate ideas clearly.',
        'Solve multi-step problems and complete small projects.',
      ],
      color: 'green',
    },
    {
      icon: <ClipboardCheck size={28} />,
      title: 'How Children Are Assessed',
      description:
        'Teachers check progress through class activities, worksheets and short tests, and share regular reports with parents. There are no board examinations in primary school.',
      points: [
        'Classroom activities and participation.',
        'Worksheets and short tests.',
        'Regular progress updates for parents.',
      ],
      color: 'purple',
    },
  ];

  const supportCards = [
    {
      icon: <Clock size={28} />,
      title: 'A Typical Day',
      description:
        'A primary school day includes a few live lessons in core subjects, separated by short breaks, followed by practice tasks and reading. Younger children have shorter sessions with more movement, while older children have longer lessons and more independent work.',
      extra: '[PLACEHOLDER: confirm daily hours.]',
      color: 'blue',
    },
    {
      icon: <Heart size={28} />,
      title: 'How Parents Can Help at Home',
      description:
        'Make reading part of every day, keep a regular routine, check the learning platform for tasks and talk with your child about what they learned. Teachers share simple ideas each term.',
      color: 'pink',
    },
    {
      icon: <GraduationCap size={28} />,
      title: 'Moving on to Middle School',
      description:
        'After Grade 5, children move into our Indian curriculum Middle School programme for Grades 6–8 without changing school. Teachers share notes on each child’s progress so the new teachers know where to start.',
      color: 'green',
    },
  ];

  const faqs = [
    {
      question:
        'Which curriculum does the Indian primary programme follow?',
      answer: (
        <>
          An Indian curriculum that leads to NIOS examinations in the senior
          years.
          <br />
          <strong>Textbooks or framework:</strong>{' '}
          [PLACEHOLDER: confirm the textbooks or framework used, e.g. NCERT.]
        </>
      ),
    },
    {
      question: 'Can NRI families join?',
      answer:
        'Yes. Families in the UAE, Qatar, Oman, Kuwait, Bahrain, the UK, Australia, the US and Canada can all join.',
    },
  ];

  return (
    <div className="academics-page">
      {/* Admissions Announcement */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-700 px-4 py-3 text-center text-sm font-semibold text-white">
        Admissions for 2027-28 are open. Founding families save 25% when they
        enrol by 31 March 2027.
        <Link
          to="/fees"
          className="ml-2 inline-flex items-center gap-1 font-bold underline underline-offset-4"
        >
          See fees and offers <ArrowRight size={14} />
        </Link>
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-sky-100 to-blue-200 py-16 md:py-24">
        <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-yellow-200/40 blur-3xl" />
        <div className="pointer-events-none absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-blue-300/40 blur-3xl" />

        <div className="academics-content relative z-10 mx-auto max-w-7xl px-5">
          {/* Breadcrumb */}
          <nav
            className="academics-breadcrumb mb-10 text-sm text-slate-600"
            aria-label="Breadcrumb"
          >
            <Link to="/" className="transition hover:text-blue-700">
              Home
            </Link>
            <span className="mx-2">›</span>
            <Link to="/programmes" className="transition hover:text-blue-700">
              Programmes
            </Link>
            <span className="mx-2">›</span>
            <span className="font-semibold text-blue-900">
              Indian Primary (Grades 1–5)
            </span>
          </nav>

          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-sm font-bold text-blue-800 shadow-sm">
                <Star size={16} className="fill-yellow-400 text-yellow-500" />
                Indian Primary (Grades 1–5)
              </span>

              <h1 className="mb-6 text-4xl font-extrabold leading-tight text-blue-950 md:text-5xl lg:text-6xl">
                Online Primary School in India (Grades 1–5)
              </h1>

              <p className="max-w-2xl text-lg leading-relaxed text-slate-700">
                Our Indian curriculum Primary programme covers Grades 1 to 5.
                It suits families in India and in the Gulf, UK, North America
                and Australia who want their children to learn the Indian way,
                with strong basics, regular practice and room to be curious,
                without a daily school run. It is part of our Indian pathway,
                which leads to NIOS examinations in the senior years.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  to="/apply-now#free-trial"
                  className="btn-primary inline-flex items-center gap-2 free-trial-cta trial-cta-no-hover"
                >
                  Book a free 2-week trial <ArrowRight size={18} />
                </Link>
                <Link
                  to="/apply-now#apply"
                  className="btn-secondary inline-flex items-center gap-2 apply-2027-28-cta"
                >
                  Apply for 2027-28
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap gap-5 text-sm font-semibold text-blue-900">
                <span className="flex items-center gap-2">
                  <CheckCircle size={17} /> Live online learning
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle size={17} /> Grades 1–5
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle size={17} /> Indian pathway
                </span>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-xl">
              <div className="absolute inset-5 rotate-3 rounded-[2.5rem] bg-yellow-300/70" />
              <div className="relative overflow-hidden rounded-[2.5rem] border-8 border-white bg-white shadow-2xl">
                <img
                  src="/assets/images/stage-primary.jpg"
                  alt="Primary student watching a lesson on a laptop"
                  className="h-[320px] w-full object-cover md:h-[430px]"
                />
              </div>

              <div className="absolute -left-4 top-10 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-xl md:-left-10">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-pink-100 text-pink-600">
                  <Laptop size={23} />
                </span>
                <span className="text-sm font-extrabold text-blue-950">
                  Live online classes
                  <small className="block font-semibold text-slate-500">
                    Nursery to Grade 12
                  </small>
                </span>
              </div>

              <div className="absolute -bottom-5 right-2 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-xl md:right-0">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-yellow-100 text-yellow-600">
                  <Star size={23} className="fill-yellow-400" />
                </span>
                <span className="text-sm font-extrabold text-blue-950">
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

      {/* Academic Navigation */}
      <div className="academics-content mx-auto max-w-7xl px-5">
        <div className="academics-nav flex flex-wrap justify-center gap-3 py-8">
          <Link to="/academics/learning-culture" className="nav-link">
            Learning Culture
          </Link>
          <Link to="/academics/primary" className="nav-link active">
            Primary
          </Link>
          <Link to="/academics/pre-primary" className="nav-link">
            Pre Primary
          </Link>
          <Link to="/academics/middle" className="nav-link">
            Middle
          </Link>
          <Link to="/academics/senior-school" className="nav-link">
            Senior School
          </Link>
          <Link to="/academics/ncf-india" className="nav-link">
            NCF India
          </Link>
          <Link to="/academics/music-arts-partner" className="nav-link">
            Music & Arts Partner
          </Link>
        </div>
      </div>

      {/* Quote */}
      <section className="bg-white px-5 py-12">
        <div className="mx-auto max-w-4xl rounded-3xl bg-gradient-to-r from-blue-50 to-purple-50 px-6 py-10 text-center shadow-sm md:px-12">
          <Sparkles className="mx-auto mb-4 text-yellow-500" size={30} />
          <p className="text-2xl font-extrabold text-blue-950 md:text-3xl">
            “Strong foundations today, confident learners tomorrow.”
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-4">
            <Link to="/apply-now#free-trial" className="btn-primary free-trial-cta trial-cta-no-hover">
              Book a free 2-week trial
            </Link>
            <Link to="/apply-now#apply" className="btn-secondary apply-2027-28-cta">
              Apply for 2027-28
            </Link>
          </div>
        </div>
      </section>

      {/* Subjects */}
      <section className="bg-sky-50 px-5 py-16 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <span className="mb-3 inline-block rounded-full bg-blue-100 px-4 py-2 text-sm font-bold text-blue-800">
              What children learn
            </span>
            <h2 className="text-3xl font-extrabold text-blue-950 md:text-4xl">
              Subjects
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-slate-600">
              A balanced learning experience that builds strong academic
              foundations while making room for creativity and curiosity.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {subjects.map((subject, index) => (
              <div
                key={subject.title}
                className={`card pastel c${index + 1} rounded-3xl p-7 transition duration-300 hover:-translate-y-2 hover:shadow-xl`}
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-blue-700 shadow-sm">
                  {subject.icon}
                </div>
                <h3 className="mb-3 text-xl font-extrabold text-blue-950">
                  {subject.title}
                </h3>
                <p className="leading-relaxed text-slate-600">
                  {subject.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Stages and Assessment */}
      <section className="bg-emerald-50 px-5 py-16 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <span className="mb-3 inline-block rounded-full bg-emerald-100 px-4 py-2 text-sm font-bold text-emerald-800">
              Learning journey
            </span>
            <h2 className="text-3xl font-extrabold text-blue-950 md:text-4xl">
              Growing through the primary years
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-slate-600">
              Children build essential skills step by step, developing
              confidence and greater independence as they progress.
            </p>
          </div>

          <div className="grid gap-7 lg:grid-cols-3">
            {learningStages.map((stage, index) => (
              <article
                key={stage.title}
                className={`card info c${index} rounded-3xl bg-white p-7 shadow-sm transition hover:-translate-y-2 hover:shadow-xl`}
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-700">
                  {stage.icon}
                </div>
                <h3 className="mb-4 text-xl font-extrabold text-blue-950">
                  {stage.title}
                </h3>
                <p className="mb-5 leading-relaxed text-slate-600">
                  {stage.description}
                </p>
                <ul className="space-y-3">
                  {stage.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-sm leading-relaxed text-slate-600"
                    >
                      <CheckCircle
                        size={17}
                        className="mt-0.5 shrink-0 text-emerald-600"
                      />
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Fees */}
      <section className="bg-white px-5 py-16 md:py-20">
        <div className="mx-auto max-w-5xl">
          <div className="mb-10 text-center">
            <span className="mb-3 inline-block rounded-full bg-orange-100 px-4 py-2 text-sm font-bold text-orange-800">
              2027-28 academic year
            </span>
            <h2 className="text-3xl font-extrabold text-blue-950 md:text-4xl">
              Fees
            </h2>
          </div>

          <div className="rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 to-sky-50 p-7 shadow-sm md:p-10">
            <div className="mb-6 flex flex-wrap items-center justify-center gap-4">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-100 text-2xl font-extrabold text-orange-700">
                ₹
              </span>
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-2xl font-extrabold text-emerald-700">
                $
              </span>
            </div>

            <p className="text-center text-lg leading-relaxed text-slate-700">
              2027-28 tuition for Nursery to Grade 5 on the Indian pathway is{' '}
              <strong className="text-2xl text-blue-950">₹71,000</strong> a year
              in India and{' '}
              <strong className="text-2xl text-blue-950">USD 2,200</strong> a
              year for international families in the UK, US, Canada and
              Australia. Gulf families: AED 4,500–7,500.
            </p>

            <div className="mt-7 text-center">
              <Link
                to="/fees"
                className="inline-flex items-center gap-2 font-extrabold text-blue-700 hover:text-blue-900"
              >
                See all fees and offers <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* School Life and Parent Support */}
      <section className="bg-amber-50 px-5 py-16 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <span className="mb-3 inline-block rounded-full bg-amber-100 px-4 py-2 text-sm font-bold text-amber-800">
              Learning beyond lessons
            </span>
            <h2 className="text-3xl font-extrabold text-blue-950 md:text-4xl">
              Making online learning work at home
            </h2>
          </div>

          <div className="grid gap-7 lg:grid-cols-3">
            {supportCards.map((card, index) => (
              <article
                key={card.title}
                className={`card info c${index} rounded-3xl bg-white p-7 shadow-sm transition hover:-translate-y-2 hover:shadow-xl`}
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
                  {card.icon}
                </div>
                <h3 className="mb-4 text-xl font-extrabold text-blue-950">
                  {card.title}
                </h3>
                <p className="leading-relaxed text-slate-600">
                  {card.description}
                </p>
                {card.extra && (
                  <p className="mt-4 rounded-xl bg-amber-50 p-3 text-sm font-semibold text-amber-800">
                    {card.extra}
                  </p>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="faq-sec bg-white px-5 py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
          <div>
            <span className="mb-3 inline-block rounded-full bg-blue-100 px-4 py-2 text-sm font-bold text-blue-800">
              <MessageCircle className="mr-2 inline" size={16} />
              FAQ
            </span>
            <h2 className="text-3xl font-extrabold text-blue-950 md:text-4xl">
              Frequently asked questions
            </h2>
            <p className="mt-4 leading-relaxed text-slate-600">
              Find out more about our Indian Primary programme, curriculum and
              admissions for families living in India and abroad.
            </p>

            <h3 className="mb-4 mt-8 font-extrabold text-blue-950">
              Still deciding? Explore more:
            </h3>

            <div className="flex flex-wrap gap-3">
              <Link to="/middle" className="rounded-full bg-blue-50 px-4 py-2 text-sm font-bold text-blue-800 transition hover:bg-blue-100">
                Online Middle School (Grades 6–8)
              </Link>
              <Link to="/pre-primary" className="rounded-full bg-blue-50 px-4 py-2 text-sm font-bold text-blue-800 transition hover:bg-blue-100">
                Pre-Primary (Nursery to UKG)
              </Link>
              <Link to="/british-primary" className="rounded-full bg-blue-50 px-4 py-2 text-sm font-bold text-blue-800 transition hover:bg-blue-100">
                British Primary alternative
              </Link>
              <Link to="/languages" className="rounded-full bg-blue-50 px-4 py-2 text-sm font-bold text-blue-800 transition hover:bg-blue-100">
                Language options
              </Link>
              <Link to="/fees" className="rounded-full bg-blue-50 px-4 py-2 text-sm font-bold text-blue-800 transition hover:bg-blue-100">
                Online school fees
              </Link>
            </div>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <details
                key={faq.question}
                open={index === 0}
                className="group rounded-2xl border border-blue-100 bg-blue-50/60 p-6"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-extrabold text-blue-950">
                  {faq.question}
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-blue-700 shadow-sm transition group-open:rotate-45">
                    +
                  </span>
                </summary>
                <div className="mt-4 leading-relaxed text-slate-600">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Admissions CTA */}
      <section className="bg-white px-5 pb-16 pt-8 md:pb-20">
        <div className="mx-auto max-w-7xl">
          <div className="relative grid overflow-hidden rounded-[2rem] bg-gradient-to-br from-blue-950 via-blue-800 to-indigo-800 text-white shadow-2xl lg:grid-cols-2">
            <div className="relative z-10 p-8 md:p-12 lg:p-14">
              <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-bold">
                <Star size={16} className="fill-yellow-400 text-yellow-400" />
                Admissions open
              </span>

              <h2 className="mb-5 text-3xl font-extrabold md:text-4xl">
                Admissions for 2027-28 are open
              </h2>

              <p className="mb-5 leading-relaxed text-blue-100">
                Try a free 2-week trial class with our teachers, then apply
                when you are ready. The{' '}
                <strong className="text-white">₹999 / USD 12</strong>{' '}
                registration fee is waived during our launch.
              </p>

              <p className="mb-8 leading-relaxed text-blue-100">
                Annual fees from{' '}
                <strong className="text-white">₹71,000</strong> (India) /{' '}
                <strong className="text-white">USD 2,200</strong>{' '}
                (international families).
                <Link
                  to="/fees"
                  className="ml-2 font-extrabold text-yellow-300 underline underline-offset-4"
                >
                  See full fees
                </Link>
              </p>

              <div className="flex flex-wrap gap-4">
                <Link
                  to="/apply-now#free-trial"
                  className="btn-primary inline-flex items-center gap-2 free-trial-cta trial-cta-no-hover"
                >
                  Book a free 2-week trial <ArrowRight size={18} />
                </Link>
                <Link
                  to="/apply-now#apply"
                  className="btn-secondary inline-flex items-center gap-2 apply-2027-28-cta"
                >
                  Apply for 2027-28
                </Link>
              </div>
            </div>

            <div className="relative min-h-[280px] lg:min-h-full">
              <img
                src="/assets/images/boy-tablet.jpg"
                alt="Boy joining an online class from home on a laptop"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-blue-900/60 via-blue-900/10 to-transparent lg:bg-gradient-to-l" />
            </div>
          </div>
        </div>
      </section>

      {/* Social Highlights */}
      <section className="bg-sky-50 px-5 py-16">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-3">
          <div className="highlight-card blue rounded-3xl bg-blue-100 p-8">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-white text-blue-700">
              <BookOpen size={25} />
            </div>
            <h3 className="mb-3 text-xl font-extrabold text-blue-950">
              Learning with Curiosity
            </h3>
            <p className="leading-relaxed text-slate-700">
              Building strong foundations through everyday learning
              experiences.
            </p>
          </div>

          <div className="highlight-card green rounded-3xl bg-emerald-100 p-8">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-white text-emerald-700">
              <Palette size={25} />
            </div>
            <h3 className="mb-3 text-xl font-extrabold text-blue-950">
              Learning Beyond Books
            </h3>
            <p className="leading-relaxed text-slate-700">
              Encouraging creativity, exploration and practical learning.
            </p>
          </div>

          <div className="highlight-card purple rounded-3xl bg-purple-100 p-8">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-white text-purple-700">
              <Users size={25} />
            </div>
            <h3 className="mb-3 text-xl font-extrabold text-blue-950">
              Growing Together
            </h3>
            <p className="leading-relaxed text-slate-700">
              Helping children become confident, curious and independent
              learners.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Primary;