import React from 'react';
import { Link } from 'react-router-dom';
import {
  Brain,
  Lightbulb,
  Target,
  Heart,
  Monitor,
  Clock,
  Star,
  Tag,
  ArrowRight,
  BookOpen,
  Sparkles,
  MessageCircle,
  GraduationCap,
  CheckCircle,
  RefreshCw,
  Compass,
} from 'lucide-react';

const HabitsOfMind = () => {
  const categories = [
    {
      title: 'What sets us apart?',
      link: '/what-sets-us-apart',
    },
    {
      title: 'Values & Ethos',
      link: '/values-and-ethos',
    },
    {
      title: 'Our Leaders',
      link: '/our-leaders',
    },
    {
      title: 'Habits of Mind',
      link: '/habits-of-mind',
    },
  ];

  const habits = [
    {
      title: 'Persisting',
      description: 'Sticking with a challenging problem and trying a different approach when needed.',
    },
    {
      title: 'Managing Impulsivity',
      description: 'Pausing, thinking things through and making considered decisions.',
    },
    {
      title: 'Listening with Understanding and Empathy',
      description: 'Listening carefully, respecting others and understanding different perspectives.',
    },
    {
      title: 'Thinking Flexibly',
      description: 'Exploring different ideas, adapting and seeing things from another angle.',
    },
    {
      title: 'Thinking About Thinking',
      description: 'Reflecting on learning strategies and understanding how we learn.',
    },
    {
      title: 'Striving for Accuracy',
      description: 'Checking work, paying attention to detail and taking pride in quality.',
    },
    {
      title: 'Questioning and Posing Problems',
      description: 'Asking thoughtful questions and identifying meaningful challenges.',
    },
    {
      title: 'Applying Past Knowledge to New Situations',
      description: 'Connecting previous learning to unfamiliar situations and challenges.',
    },
    {
      title: 'Communicating Clearly and Precisely',
      description: 'Expressing ideas clearly, confidently and thoughtfully.',
    },
    {
      title: 'Creating, Imagining and Innovating',
      description: 'Exploring possibilities, thinking creatively and developing new ideas.',
    },
  ];

  const habitIcons = [
    <Target />,
    <Clock />,
    <Heart />,
    <RefreshCw />,
    <Brain />,
    <CheckCircle />,
    <MessageCircle />,
    <Compass />,
    <BookOpen />,
    <Lightbulb />,
  ];

  const infoCards = [
    {
      icon: <Monitor size={26} />,
      title: 'What it looks like online',
      description:
        'Teachers name the habit a task needs, for example "today we are persisting". Children reflect on it at the end of the lesson, and parents get simple prompts to use at home. In discussion, students practise listening, building on others’ ideas and disagreeing respectfully.',
    },
    {
      icon: <Clock size={26} />,
      title: 'Why it matters for online learners',
      description:
        'Learning from home asks more of children’s self-management. Habits such as persisting, managing impulsivity and thinking about thinking help them stay focused and independent.',
    },
    {
      icon: <Star size={26} />,
      title: 'Our approach',
      description:
        'Habits of mind are woven into everyday lessons across both pathways rather than taught as a separate subject.',
    },
    {
      icon: <Tag size={26} />,
      title: 'Habits at home',
      description:
        'Parents can reinforce the same habits with simple questions: "What could you try next?", "How do you know that’s right?" or "What would you do differently?" We share a short list of prompts each term.',
    },
  ];

  const approachItems = [
    {
      title: 'Woven Into Everyday Lessons',
      description:
        'Habits of mind are woven into everyday lessons across both pathways rather than taught as a separate subject.',
    },
    {
      title: 'Reflective Learning',
      description:
        'Children reflect on how they approach challenges, recognise their learning strategies and build confidence in their thinking.',
    },
    {
      title: 'Learning Together',
      description:
        'Teachers and parents reinforce habits through discussions, reflection and everyday learning experiences.',
    },
  ];

  const exploreLinks = [
    { title: 'Our learning culture', link: '/learning-culture' },
    { title: 'Computational thinking', link: '/computational-thinking' },
    { title: 'Our values and ethos', link: '/values-and-ethos' },
    { title: 'How online school works', link: '/how-it-works' },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans overflow-hidden">

      {/* Announcement Bar */}
      <div className="bg-blue-950 text-white text-center px-4 py-3 text-sm font-semibold">
        Admissions for 2027-28 are open. Founding families save 25% when they
        enrol by 31 March 2027.
        <Link
          to="/fees"
          className="ml-2 text-blue-200 underline underline-offset-4 hover:text-white"
        >
          See fees and offers →
        </Link>
      </div>

      <main>

        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-blue-50 via-white to-sky-100 pt-10 md:pt-16 pb-24 overflow-hidden">
          <div className="absolute top-10 right-0 w-72 h-72 bg-blue-200/30 rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-0 w-64 h-64 bg-sky-200/30 rounded-full blur-3xl" />

          <div className="container mx-auto px-6 md:px-12 relative z-10">

            {/* Breadcrumb */}
            <nav className="text-sm text-slate-500 mb-10">
              <Link to="/" className="hover:text-blue-950">
                Home
              </Link>
              <span className="mx-2">›</span>
              <span>Pathways &amp; Curriculum</span>
              <span className="mx-2">›</span>
              <span className="font-bold text-blue-950">
                Habits of Mind
              </span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

              {/* Hero Content */}
              <div className="lg:col-span-7">

                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-sm border border-blue-100 text-blue-950 font-bold text-sm mb-6">
                  <Sparkles size={16} className="text-amber-500" />
                  Habits of Mind
                </div>

                <h1 className="text-4xl md:text-5xl xl:text-6xl font-extrabold text-slate-900 leading-tight tracking-tight mb-8">
                  Habits of Mind:
                  <span className="block text-blue-950">
                    Building Thinking Skills
                  </span>
                  in Every Lesson
                </h1>

                <p className="text-lg md:text-xl text-slate-600 leading-relaxed max-w-3xl">
                  Knowing facts is only part of learning. Children also need good
                  habits for when they do not know the answer yet: keeping going,
                  thinking flexibly, asking good questions and listening to
                  others. Educators Arthur Costa and Bena Kallick described a set
                  of such "habits of mind", and at Edulectual K12 Online School
                  we use the idea to shape how children approach learning.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 mt-8">
                  <Link
                    to="/apply-now#free-trial"
                    className="inline-flex justify-center items-center gap-3 px-8 py-4 rounded-xl bg-blue-950 text-white font-bold shadow-lg shadow-blue-950/20 hover:bg-blue-900 hover:-translate-y-1 transition-all"
                  >
                    Book a free 2-week trial
                    <ArrowRight size={18} />
                  </Link>

                  <Link
                    to="/apply-now#apply"
                    className="inline-flex justify-center items-center px-8 py-4 rounded-xl bg-white text-blue-950 font-bold border border-blue-950/10 shadow-sm hover:bg-blue-50 transition-all"
                  >
                    Apply for 2027-28
                  </Link>
                </div>
              </div>

              {/* Hero Image */}
              <div className="lg:col-span-5 relative">
                <div className="relative max-w-lg mx-auto">
                  <div className="absolute inset-0 rounded-[3rem] bg-blue-200 rotate-6 scale-95" />

                  <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white">
                    <img
                      src="/images/reading.jpg"
                      alt="Parent and child reading a colourful book"
                      className="w-full h-[400px] md:h-[500px] object-cover"
                    />
                  </div>

                  {/* Floating Cards */}
                  <div className="absolute -left-5 top-10 md:-left-10 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3">
                    <div className="bg-pink-100 text-pink-600 p-3 rounded-xl">
                      <Monitor size={22} />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 text-sm">
                        Live online classes
                      </p>
                      <p className="text-xs text-slate-500">
                        Nursery to Grade 12
                      </p>
                    </div>
                  </div>

                  <div className="absolute -right-4 bottom-10 md:-right-8 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3">
                    <div className="bg-amber-100 text-amber-500 p-3 rounded-xl">
                      <Star size={22} />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 text-sm">
                        Admissions open
                      </p>
                      <p className="text-xs text-slate-500">
                        2027-28
                      </p>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Bottom Wave */}
          <div className="absolute bottom-0 left-0 right-0">
            <svg
              viewBox="0 0 1440 80"
              preserveAspectRatio="none"
              className="w-full h-16"
            >
              <path
                d="M0 50 C 240 90, 480 10, 720 40 S 1200 80, 1440 30 V80 H0Z"
                fill="#ffffff"
              />
            </svg>
          </div>
        </section>

        {/* Habits List */}
        <section className="py-20 bg-sky-50">
          <div className="container mx-auto px-6 md:px-12">

            <div className="max-w-3xl mb-12">
              <span className="text-blue-600 font-bold uppercase tracking-widest text-sm">
                Developing thoughtful learners
              </span>

              <h2 className="text-3xl md:text-4xl font-extrabold text-blue-950 mt-3">
                Habits We Focus On
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {habits.map((habit, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 bg-white rounded-2xl p-5 border border-blue-100 shadow-sm hover:shadow-md hover:border-blue-300 transition-all"
                >
                  <div className="shrink-0 w-10 h-10 rounded-xl bg-blue-950 text-blue-200 flex items-center justify-center">
                    <CheckCircle size={20} />
                  </div>

                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-blue-400 block mb-2">
                      Habit {index + 1}
                    </span>
                    <p className="font-bold text-slate-800 leading-relaxed">
                      {habit.title}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* Information Cards */}
        <section className="py-20 bg-emerald-50">
          <div className="container mx-auto px-6 md:px-12">
            <div className="grid md:grid-cols-2 gap-8">

              {infoCards.map((card, index) => (
                <div
                  key={index}
                  className="group bg-white rounded-3xl p-8 md:p-10 border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300"
                >
                  <div
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 text-white ${
                      index === 0
                        ? 'bg-blue-950'
                        : index === 1
                        ? 'bg-sky-500'
                        : index === 2
                        ? 'bg-amber-500'
                        : 'bg-emerald-600'
                    }`}
                  >
                    {card.icon}
                  </div>

                  <h3 className="text-xl md:text-2xl font-extrabold text-blue-950 mb-4">
                    {card.title}
                  </h3>

                  <p className="text-slate-600 leading-relaxed">
                    {card.description}
                  </p>

                  {index === 2 && (
                    <p className="text-sm text-slate-500 mt-4 italic">
                      [PLACEHOLDER: only if Edulectual K12 holds any formal
                      certification, add its name and issuer here; otherwise
                      leave this section without certification claims.]
                    </p>
                  )}
                </div>
              ))}

            </div>
          </div>
        </section>

        {/* Habits Detail Grid */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-6 md:px-12">

            <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
              <div>
                <span className="text-blue-500 font-bold uppercase tracking-widest text-sm">
                  Thinking beyond facts
                </span>

                <h2 className="text-3xl md:text-4xl font-extrabold text-blue-950 mt-3 mb-3">
                  Ten Habits for Lifelong Learning
                </h2>

                <p className="text-slate-500 max-w-2xl leading-relaxed">
                  Building thoughtful, independent and confident learners
                  through habits that support learning inside and outside the
                  classroom.
                </p>
              </div>

              <div className="text-right hidden md:block">
                <span className="text-6xl font-black text-blue-200">
                  10
                </span>
                <p className="text-xs uppercase font-bold text-slate-400 tracking-widest">
                  Key Habits
                </p>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
              {habits.map((habit, index) => (
                <div
                  key={index}
                  className="group bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:bg-blue-950 hover:shadow-xl transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-950 group-hover:bg-white/10 group-hover:text-blue-200 flex items-center justify-center mb-5 transition-all">
                    {React.cloneElement(habitIcons[index], {
                      size: 24,
                    })}
                  </div>

                  <span className="text-xs font-bold text-blue-400 mb-3 block tracking-widest">
                    HABIT {index + 1}
                  </span>

                  <h3 className="font-extrabold text-blue-950 group-hover:text-white leading-snug mb-3 transition-colors">
                    {habit.title}
                  </h3>

                  <p className="text-sm text-slate-500 group-hover:text-blue-100/70 leading-relaxed transition-colors">
                    {habit.description}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* Our Approach */}
        <section className="py-20 bg-slate-950 text-white relative overflow-hidden">
          <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-blue-500/10 blur-3xl" />
          <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-sky-500/10 blur-3xl" />

          <div className="container mx-auto px-6 md:px-12 relative z-10">

            <div className="mb-12">
              <span className="text-blue-300 font-bold uppercase tracking-widest text-sm">
                Our philosophy
              </span>

              <h2 className="text-3xl md:text-4xl font-extrabold mt-3">
                <span className="text-blue-300">#</span> Our Approach
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-10">
              {approachItems.map((item, index) => (
                <div
                  key={index}
                  className="border-l-2 border-blue-300 pl-6"
                >
                  <span className="text-blue-300 text-sm font-bold tracking-widest mb-4 block">
                    0{index + 1}
                  </span>

                  <h3 className="font-extrabold text-xl mb-4 text-white">
                    {item.title}
                  </h3>

                  <p className="text-slate-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* Habits at Home */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-6 md:px-12">

            <div className="max-w-4xl mx-auto">
              <div className="mb-10">
                <span className="text-blue-500 font-bold uppercase tracking-widest text-sm">
                  Family partnership
                </span>

                <h2 className="text-3xl md:text-4xl font-extrabold text-blue-950 mt-3">
                  Habits at Home
                </h2>
              </div>

              <div className="bg-slate-50 rounded-3xl p-8 md:p-12 border border-slate-200 hover:border-blue-300 transition-all">
                <div className="w-14 h-14 bg-blue-950 text-blue-200 rounded-2xl flex items-center justify-center mb-6">
                  <Heart size={26} />
                </div>

                <p className="text-lg text-slate-600 leading-relaxed">
                  Parents can reinforce the same habits with simple questions:
                  "What could you try next?", "How do you know that’s right?"
                  or "What would you do differently?" We share a short list of
                  prompts each term to help families support thoughtful learning
                  at home.
                </p>
              </div>
            </div>

          </div>
        </section>

        {/* Explore More */}
        <section className="py-16 bg-orange-50">
          <div className="container mx-auto px-6 md:px-12">
            <h2 className="text-2xl md:text-3xl font-extrabold text-blue-950 mb-8">
              Explore More
            </h2>

            <div className="flex flex-wrap gap-4">
              {exploreLinks.map((item, index) => (
                <Link
                  key={index}
                  to={item.link}
                  className="px-6 py-3 rounded-full bg-white border border-orange-100 text-blue-950 font-bold hover:bg-blue-950 hover:text-white hover:border-blue-950 transition-all"
                >
                  {item.title}
                  <ArrowRight size={15} className="inline ml-2" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Admissions CTA */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-6 md:px-12">

            <div className="relative overflow-hidden rounded-[2.5rem] bg-blue-950 text-white shadow-2xl">
              <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-blue-400/10 blur-3xl" />

              <div className="grid lg:grid-cols-12 items-center relative z-10">

                {/* CTA Content */}
                <div className="lg:col-span-7 p-8 md:p-12 lg:p-16">
                  <span className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-blue-200 text-sm font-bold mb-6">
                    <GraduationCap size={18} />
                    Admissions Open
                  </span>

                  <h2 className="text-3xl md:text-4xl font-extrabold mb-6">
                    Admissions for 2027-28 are open
                  </h2>

                  <p className="text-lg text-blue-100 leading-relaxed mb-5">
                    Try a free 2-week trial class with our teachers, then
                    apply when you are ready. The{' '}
                    <span className="font-bold text-white">₹999</span> /{' '}
                    <span className="font-bold text-white">USD 12</span>{' '}
                    registration fee is waived during our launch.
                  </p>

                  <p className="text-blue-100 mb-8">
                    Annual fees from{' '}
                    <span className="font-extrabold text-white">
                      ₹71,000
                    </span>{' '}
                    (India) /{' '}
                    <span className="font-extrabold text-white">
                      USD 2,200
                    </span>{' '}
                    (international families).
                    <Link
                      to="/fees"
                      className="inline-block ml-2 text-blue-200 font-bold underline underline-offset-4 hover:text-white"
                    >
                      See full fees →
                    </Link>
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <Link
                      to="/apply-now#free-trial"
                      className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-white text-blue-950 rounded-xl font-bold hover:bg-blue-100 transition-all"
                    >
                      Book a free 2-week trial
                      <ArrowRight size={18} />
                    </Link>

                    <Link
                      to="/apply-now#apply"
                      className="inline-flex items-center justify-center px-8 py-4 border border-white/30 text-white rounded-xl font-bold hover:bg-white/10 transition-all"
                    >
                      Apply for 2027-28
                    </Link>
                  </div>
                </div>

                {/* CTA Image */}
                <div className="lg:col-span-5 h-full min-h-[300px] lg:min-h-[500px]">
                  <img
                    src="/images/family-gulf.jpg"
                    alt="Father and son looking at a laptop together at home"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>

              </div>
            </div>

          </div>
        </section>

      </main>
    </div>
  );
};

export default HabitsOfMind;