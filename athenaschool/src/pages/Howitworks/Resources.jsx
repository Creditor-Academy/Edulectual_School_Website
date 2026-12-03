import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronDown,
  ChevronUp,
  HelpCircle,
  BookOpen,
  Users,
  ArrowRight,
  MessageCircle,
  Mail,
  Shield,
  Heart,
  Wifi,
  FileText,
  GraduationCap,
  Headphones,
  Settings,
  Globe,
  Lightbulb,
  Laptop,
  CheckCircle,
  Calendar,
  Star,
  Clock,
  Phone,
  Monitor,
  Sparkles,
  AlertCircle,
  LifeBuoy,
} from 'lucide-react';

function Resources() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const content = {
    hero: {
      title: 'Help and Support for Online School Families',
      description:
        "This page is the starting point for current Athena AI School families who need help. It covers your child's learning, the platform and everyday life as an online school family. Prospective parents will find most answers on our FAQ page.",
    },

    quickActions: [
      {
        title: 'Academic Support',
        description:
          'Get help with subjects, learning difficulties, practice and additional academic support.',
        icon: BookOpen,
        color: 'bg-blue-600',
        link: '/contact',
      },
      {
        title: 'Technical Help',
        description:
          'Troubleshoot login, audio, video, browser and internet connection issues.',
        icon: Laptop,
        color: 'bg-sky-500',
        link: '/contact',
      },
      {
        title: 'Parent Resources',
        description:
          'Explore practical guides for routines, study spaces and supporting learning at home.',
        icon: Users,
        color: 'bg-indigo-600',
        link: '/resources-downloads',
      },
    ],

    technicalHelp: [
      {
        question: 'Cannot log in',
        answer:
          'Use "Forgot password" or contact learner support.',
        icon: Settings,
      },
      {
        question: 'No sound or video',
        answer:
          'Check browser permissions and try another browser or headset.',
        icon: Headphones,
      },
      {
        question: 'Slow connection',
        answer:
          'Close other apps and switch to a wired connection or a hotspot.',
        icon: Wifi,
      },
      {
        question: 'Still stuck?',
        answer:
          'Contact support with a screenshot. Email farah@lmsathena.com. [PLACEHOLDER: support phone and hours.]',
        icon: MessageCircle,
      },
    ],

    parentGuides: [
      {
        question: 'Setting up a home study space',
        answer:
          'Create a quiet, comfortable and well-lit study area with a desk, chair and the devices your child needs for online lessons.',
      },
      {
        question: 'Building a daily routine for online school',
        answer:
          'Use a consistent timetable for live lessons, independent work, breaks, reading and activities to help children build healthy learning habits.',
      },
      {
        question: 'Supporting young children with logins and breaks',
        answer:
          'Younger learners may need an adult nearby to help them log in, navigate the platform, organise materials and take regular breaks.',
      },
      {
        question: 'Preparing for exams at home',
        answer:
          'Plan revision in manageable sessions, organise notes and resources, practise past papers and maintain a calm, distraction-free study space.',
      },
    ],

    policies: [
      {
        title: 'Privacy Policy',
        description: 'How personal information is collected and handled.',
      },
      {
        title: 'Safeguarding Policy',
        description: 'Our approach to protecting learners.',
      },
      {
        title: 'Fee and Refund Policy',
        description: 'Information about fees, payments and refunds.',
      },
      {
        title: 'Code of Conduct',
        description: 'Expectations for learners, parents and school staff.',
      },
    ],
  };

  const infoCards = [
    {
      title: 'Policies',
      description: (
        <>
          [PLACEHOLDER: links to the privacy policy, safeguarding policy, fee
          and refund policy, and code of conduct.]
        </>
      ),
      icon: Star,
      color: 'bg-rose-500',
    },
    {
      title: 'Contact support',
      description: (
        <>
          Email{' '}
          <a
            href="mailto:farah@lmsathena.com"
            className="font-bold text-blue-700 hover:underline"
          >
            farah@lmsathena.com
          </a>{' '}
          or call our India or USA team. See the contact page for full details.
        </>
      ),
      icon: LifeBuoy,
      color: 'bg-blue-600',
    },
    {
      title: 'Feedback and complaints',
      description: (
        <>
          If something is not working, tell us. Start with the class teacher.
          If the issue is not resolved, contact the pathway head or school
          leadership through the contact page. We acknowledge every concern
          and explain what we will do.{' '}
          <span className="font-semibold text-rose-600">
            [PLACEHOLDER: link to the complaints policy.]
          </span>
        </>
      ),
      icon: MessageCircle,
      color: 'bg-indigo-600',
    },
    {
      title: 'For prospective families',
      description:
        'If you are still deciding, our FAQ, fees and admissions pages answer most questions, and you can book a free 2-week trial class.',
      icon: GraduationCap,
      color: 'bg-amber-500',
    },
    {
      title: 'Help in your time zone',
      description: (
        <>
          Support hours are arranged to cover our main regions.{' '}
          <span className="font-semibold text-rose-600">
            [PLACEHOLDER: confirm support hours by region.]
          </span>
        </>
      ),
      icon: Globe,
      color: 'bg-sky-500',
    },
  ];

  const exploreLinks = [
    { label: 'Frequently asked questions', to: '/faq' },
    { label: 'Downloads and documents', to: '/resources-downloads' },
    { label: 'Device requirements', to: '/essential-requirements' },
    { label: 'Special education support', to: '/special-education' },
    { label: 'Contact us', to: '/contact' },
  ];

  return (
    <div className="help-support-page min-h-screen overflow-hidden bg-white font-sans text-blue-950">
      {/* ANNOUNCEMENT */}
      <div className="bg-blue-950 px-4 py-3 text-center text-sm font-semibold text-white">
        Admissions for 2027-28 are open. Founding families save 25% when they
        enrol by 31 March 2027.{' '}
        <Link
          to="/fees"
          className="ml-1 inline-flex items-center font-bold text-amber-300 hover:text-white"
        >
          See fees and offers <ArrowRight className="ml-1 h-4 w-4" />
        </Link>
      </div>

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-sky-50 via-white to-rose-50 py-16 md:py-24">
        <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-sky-200/40 blur-3xl" />
        <div className="pointer-events-none absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-amber-200/30 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 md:px-8">
          {/* BREADCRUMB */}
          <nav
            aria-label="Breadcrumb"
            className="mb-10 flex flex-wrap items-center gap-2 text-sm text-gray-500"
          >
            <Link to="/" className="transition hover:text-blue-600">
              Home
            </Link>
            <span>›</span>
            <span>Help &amp; Contact</span>
            <span>›</span>
            <span className="font-bold text-blue-700">
              Help and Support
            </span>
          </nav>

          <div className="grid items-center gap-14 lg:grid-cols-2">
            <div>
              <span className="mb-6 inline-flex items-center gap-2 rounded-full bg-rose-100 px-5 py-2 text-sm font-bold text-rose-700">
                <HelpCircle className="h-4 w-4" />
                Help and Support
              </span>

              <h1 className="mb-7 text-4xl font-bold leading-tight text-blue-950 md:text-6xl">
                Help and Support for{' '}
                <span className="text-sky-600">Online School Families</span>
              </h1>

              <p className="max-w-2xl text-lg leading-relaxed text-gray-600 md:text-xl">
                {content.hero.description}
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-7 py-4 font-bold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-1 hover:bg-blue-700"
                >
                  Contact support <ArrowRight className="h-5 w-5" />
                </Link>

                <Link
                  to="/apply-now#free-trial"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-blue-600 bg-white px-7 py-4 font-bold text-blue-700 transition free-trial-cta free-trial-cta-blue trial-cta-no-hover"
                >
                  Book a free 2-week trial
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-blue-800 shadow-sm">
                  <span className="h-2.5 w-2.5 rounded-full bg-green-500" />
                  Live online classes
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-blue-800 shadow-sm">
                  <Star className="h-4 w-4 text-amber-500" />
                  Nursery to Grade 12
                </span>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-xl">
              <div className="absolute -inset-5 rounded-[3rem] bg-gradient-to-br from-sky-200 to-rose-200 opacity-60 blur-2xl" />

              <div className="relative rounded-[2.5rem] border-8 border-white bg-white p-2 shadow-2xl">
                <img
                  src="/assets/images/parent-help-2.jpg"
                  alt="Father helping his daughter with schoolwork"
                  className="h-[340px] w-full rounded-[2rem] object-cover md:h-[440px]"
                />
              </div>

              <div className="absolute -left-5 top-10 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-xl md:-left-10">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-rose-100">
                  <span className="h-3 w-3 rounded-full bg-rose-500" />
                </span>
                <span className="text-sm font-bold text-blue-950">
                  Live online classes
                  <small className="mt-1 block font-medium text-gray-500">
                    Nursery to Grade 12
                  </small>
                </span>
              </div>

              <div className="absolute -bottom-5 -right-3 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-xl md:-right-8">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-xl text-amber-600">
                  ★
                </span>
                <span className="text-sm font-bold text-blue-950">
                  Admissions open
                  <small className="mt-1 block font-medium text-gray-500">
                    2027-28
                  </small>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK ACTIONS */}
      <section className="bg-white px-5 py-20 md:px-8 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 text-center">
            <span className="mb-4 block text-sm font-extrabold uppercase tracking-widest text-sky-600">
              Quick Access
            </span>
            <h2 className="mb-4 text-3xl font-bold text-blue-950 md:text-5xl">
              How Can We Help?
            </h2>
            <div className="mx-auto h-1.5 w-20 rounded-full bg-amber-400" />
          </div>

          <div className="grid gap-7 md:grid-cols-3">
            {content.quickActions.map((action, index) => {
              const IconComponent = action.icon;

              return (
                <Link
                  key={index}
                  to={action.link}
                  className="group relative rounded-3xl border border-gray-100 bg-white p-8 shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
                >
                  <div className="absolute inset-0 translate-x-2 translate-y-2 rounded-3xl border-2 border-sky-100 transition group-hover:translate-x-1 group-hover:translate-y-1" />

                  <div className="relative">
                    <div
                      className={`${action.color} mb-6 flex h-16 w-16 items-center justify-center rounded-2xl shadow-lg transition group-hover:scale-110`}
                    >
                      <IconComponent className="h-8 w-8 text-white" />
                    </div>

                    <h3 className="mb-3 text-2xl font-bold text-blue-950">
                      {action.title}
                    </h3>

                    <p className="mb-6 leading-relaxed text-gray-600">
                      {action.description}
                    </p>

                    <span className="inline-flex items-center font-bold text-sky-600 transition group-hover:text-blue-950">
                      Get Help
                      <ArrowRight className="ml-2 h-4 w-4 transition group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ACADEMIC SUPPORT */}
      <section className="bg-gradient-to-br from-emerald-50 via-teal-50 to-white px-5 py-16 md:px-8 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="rounded-[2rem] border border-emerald-100 bg-white/80 p-8 shadow-sm md:p-12">
            <div className="grid items-center gap-8 md:grid-cols-[auto_1fr]">
              <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-emerald-500 shadow-lg shadow-emerald-500/20">
                <Lightbulb className="h-10 w-10 text-white" />
              </div>

              <div>
                <span className="mb-3 block text-sm font-extrabold uppercase tracking-widest text-emerald-600">
                  Learning Assistance
                </span>
                <h2 className="mb-4 text-3xl font-bold text-blue-950 md:text-4xl">
                  Academic Support
                </h2>
                <p className="max-w-4xl text-lg leading-relaxed text-gray-600">
                  If your child is finding a subject hard, start with the class
                  teacher. They can suggest practice, arrange a check-in or
                  refer your child to learner support. For additional needs,
                  our inclusion team can help.
                </p>
                <Link
                  to="/contact"
                  className="mt-6 inline-flex items-center font-bold text-blue-700 hover:text-sky-600"
                >
                  Contact the school <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TECHNICAL HELP */}
      <section className="bg-white px-5 py-20 md:px-8 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 text-center">
            <span className="mb-4 block text-sm font-extrabold uppercase tracking-widest text-sky-600">
              Troubleshooting
            </span>
            <h2 className="mb-4 text-3xl font-bold text-blue-950 md:text-5xl">
              Technical Help
            </h2>
            <div className="mx-auto mb-7 h-1.5 w-20 rounded-full bg-amber-400" />
            <p className="mx-auto max-w-3xl text-lg text-gray-600">
              Having trouble with the platform? Find quick solutions to common
              technical problems below.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {content.technicalHelp.map((item, index) => {
              const IconComponent = item.icon;
              const accordionId = `tech-${index}`;

              return (
                <div
                  key={accordionId}
                  className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:shadow-lg"
                >
                  <button
                    type="button"
                    aria-expanded={openIndex === accordionId}
                    onClick={() => toggleAccordion(accordionId)}
                    className="flex w-full items-center justify-between gap-4 p-6 text-left transition hover:bg-sky-50"
                  >
                    <span className="flex items-center gap-4">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-sky-100">
                        <IconComponent className="h-6 w-6 text-sky-700" />
                      </span>
                      <span className="text-lg font-bold text-blue-950">
                        {item.question}
                      </span>
                    </span>

                    {openIndex === accordionId ? (
                      <ChevronUp className="h-5 w-5 shrink-0 text-sky-600" />
                    ) : (
                      <ChevronDown className="h-5 w-5 shrink-0 text-gray-500" />
                    )}
                  </button>

                  {openIndex === accordionId && (
                    <div className="px-6 pb-6 text-gray-600">
                      <div className="border-l-2 border-sky-300 pl-4 leading-relaxed">
                        {item.answer}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-8 rounded-2xl border border-sky-100 bg-sky-50 p-6">
            <p className="text-center leading-relaxed text-blue-900">
              Need further assistance? Email{' '}
              <a
                href="mailto:farah@lmsathena.com"
                className="font-bold text-blue-700 hover:underline"
              >
                farah@lmsathena.com
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      {/* PARENT GUIDES */}
      <section className="bg-gradient-to-br from-orange-50 via-rose-50 to-white px-5 py-20 md:px-8 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 text-center">
            <span className="mb-4 block text-sm font-extrabold uppercase tracking-widest text-rose-600">
              Family Resources
            </span>
            <h2 className="mb-4 text-3xl font-bold text-blue-950 md:text-5xl">
              Guides for Parents
            </h2>
            <div className="mx-auto mb-7 h-1.5 w-20 rounded-full bg-amber-400" />
            <p className="mx-auto max-w-3xl text-lg text-gray-600">
              Practical guidance to help your family make online learning
              comfortable, organised and effective.
            </p>
          </div>

          <div className="overflow-hidden rounded-3xl border border-white bg-white shadow-xl">
            {content.parentGuides.map((guide, index) => {
              const accordionId = `guide-${index}`;

              return (
                <div
                  key={accordionId}
                  className="border-b border-gray-100 last:border-0"
                >
                  <button
                    type="button"
                    aria-expanded={openIndex === accordionId}
                    onClick={() => toggleAccordion(accordionId)}
                    className="flex w-full items-center justify-between gap-4 p-6 text-left transition hover:bg-rose-50 md:p-8"
                  >
                    <span className="flex items-center gap-4">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-rose-100">
                        <FileText className="h-6 w-6 text-rose-600" />
                      </span>
                      <span className="font-bold text-blue-950 md:text-lg">
                        {guide.question}
                      </span>
                    </span>

                    {openIndex === accordionId ? (
                      <ChevronUp className="h-5 w-5 shrink-0 text-rose-600" />
                    ) : (
                      <ChevronDown className="h-5 w-5 shrink-0 text-gray-500" />
                    )}
                  </button>

                  {openIndex === accordionId && (
                    <div className="px-6 pb-7 text-gray-600 md:px-8">
                      <div className="ml-4 border-l-2 border-rose-200 pl-6 leading-relaxed md:ml-16">
                        {guide.answer}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <p className="mt-8 text-center text-sm font-semibold text-rose-600">
            [PLACEHOLDER: link each guide once written – these can be blog posts.]
          </p>
        </div>
      </section>

      {/* INFORMATION CARDS */}
      <section className="bg-gradient-to-br from-amber-50 via-yellow-50 to-white px-5 py-20 md:px-8 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <span className="mb-4 block text-sm font-extrabold uppercase tracking-widest text-amber-600">
              School Information
            </span>
            <h2 className="text-3xl font-bold text-blue-950 md:text-5xl">
              More Ways We Can Help
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {infoCards.map((card, index) => {
              const IconComponent = card.icon;

              return (
                <div
                  key={index}
                  className="rounded-3xl border border-white bg-white p-7 shadow-lg transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <div
                    className={`${card.color} mb-5 flex h-14 w-14 items-center justify-center rounded-2xl shadow-md`}
                  >
                    <IconComponent className="h-7 w-7 text-white" />
                  </div>

                  <h3 className="mb-3 text-xl font-bold text-blue-950">
                    {card.title}
                  </h3>

                  <div className="leading-relaxed text-gray-600">
                    {card.description}
                  </div>

                  {card.title === 'Contact support' && (
                    <Link
                      to="/contact"
                      className="mt-5 inline-flex items-center font-bold text-blue-700 hover:text-sky-600"
                    >
                      Contact page <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  )}

                  {card.title === 'For prospective families' && (
                    <div className="mt-5 flex flex-wrap gap-3">
                      <Link
                        to="/faq"
                        className="rounded-full bg-blue-600 px-4 py-2 text-sm font-bold text-white transition hover:bg-blue-700"
                      >
                        FAQs
                      </Link>
                      <Link
                        to="/fees"
                        className="rounded-full bg-sky-100 px-4 py-2 text-sm font-bold text-blue-800 transition hover:bg-sky-200"
                      >
                        View fees
                      </Link>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* POLICIES */}
      <section className="bg-white px-5 py-16 md:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 text-center">
            <span className="mb-3 block text-sm font-extrabold uppercase tracking-widest text-sky-600">
              School Information
            </span>
            <h2 className="text-3xl font-bold text-blue-950 md:text-4xl">
              Important School Policies
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-gray-600">
              Find the policies that help families understand our practices,
              responsibilities and expectations.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {content.policies.map((policy, index) => (
              <div
                key={index}
                className="rounded-2xl border border-sky-100 bg-sky-50/60 p-6 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-sky-100">
                  <Shield className="h-6 w-6 text-sky-700" />
                </div>
                <h3 className="mb-2 font-bold text-blue-950">
                  {policy.title}
                </h3>
                <p className="text-sm leading-relaxed text-gray-600">
                  {policy.description}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-7 rounded-2xl border border-rose-100 bg-rose-50 p-5 text-center text-sm font-semibold text-rose-700">
            [PLACEHOLDER: links to the privacy policy, safeguarding policy, fee
            and refund policy, and code of conduct.]
          </p>
        </div>
      </section>

      {/* CONTACT SUPPORT */}
      <section className="help-support-contact relative overflow-hidden bg-blue-950 px-5 py-20 text-white md:px-8 md:py-24">
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-sky-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <div className="mb-14 text-center">
            <span className="mb-4 block text-sm font-extrabold uppercase tracking-widest text-sky-300">
              Get in Touch
            </span>
            <h2 className="help-support-contact-title mb-4 text-3xl font-bold md:text-5xl">
              Contact Support
            </h2>
            <div className="mx-auto mb-7 h-1.5 w-20 rounded-full bg-amber-400" />
            <p className="help-support-intro mx-auto max-w-3xl text-lg leading-relaxed text-yellow-300">
              Need help with your child's learning or the platform? Reach out
              to our support team.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-2">
            <div className="help-support-card rounded-3xl border border-white/15 bg-white/10 p-8 backdrop-blur-sm transition hover:bg-white/15">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-sky-500">
                <Mail className="h-8 w-8 text-white" />
              </div>
              <h3 className="mb-4 text-2xl font-bold">Email Support</h3>
              <p className="mb-6 leading-relaxed text-sky-100">
                Email{' '}
                <a
                  href="mailto:farah@lmsathena.com"
                  className="font-bold text-white underline decoration-sky-300 underline-offset-4"
                >
                  farah@lmsathena.com
                </a>{' '}
                or call our India or USA team. See the contact page for full
                details. <span className="font-semibold">[PLACEHOLDER: support phone and hours.]</span>
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center rounded-full bg-white px-6 py-3 font-bold text-blue-950 transition hover:bg-sky-100"
              >
                Contact Us <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>

            <div className="help-support-card rounded-3xl border border-white/15 bg-white/10 p-8 backdrop-blur-sm transition hover:bg-white/15">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-rose-500">
                <MessageCircle className="h-8 w-8 text-white" />
              </div>
              <h3 className="mb-4 text-2xl font-bold">
                Feedback and Complaints
              </h3>
              <p className="mb-6 leading-relaxed text-sky-100">
                If something is not working, tell us. Start with the class
                teacher. If the issue is not resolved, contact the pathway head
                or school leadership through the contact page. We acknowledge
                every concern and explain what we will do.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center rounded-full bg-white px-6 py-3 font-bold text-blue-950 transition hover:bg-sky-100"
              >
                Contact School Leadership
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
              <p className="mt-5 text-sm text-sky-100">
                [PLACEHOLDER: link to the complaints policy.]
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* EXPLORE MORE */}
      <section className="bg-gradient-to-br from-orange-50 to-rose-50 px-5 py-16 md:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-7 text-3xl font-bold text-blue-950">
            Explore more
          </h2>

          <div className="flex flex-wrap gap-3">
            {exploreLinks.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="inline-flex items-center gap-2 rounded-full border border-orange-100 bg-white px-5 py-3 font-bold text-blue-800 shadow-sm transition hover:-translate-y-1 hover:border-sky-200 hover:bg-sky-50"
              >
                {item.label}
                <ArrowRight className="h-4 w-4" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ADMISSIONS CTA */}
      <section className="px-5 py-16 md:px-8 md:py-20">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-700 p-8 shadow-2xl md:p-14">
          <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-white/10 blur-2xl" />

          <div className="relative grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <div className="mb-7 flex items-center gap-3">
                <GraduationCap className="h-12 w-12 text-white" />
                <Heart className="h-8 w-8 text-rose-200" />
              </div>

              <h2 className="mb-6 text-3xl font-bold leading-tight text-white md:text-5xl">
                Admissions for 2027-28 are open
              </h2>

              <p className="mb-5 max-w-2xl text-lg leading-relaxed text-sky-100">
                Try a free 2-week trial class with our teachers, then apply
                when you are ready. The{' '}
                <span className="font-extrabold text-black">₹999</span> /{' '}
                <span className="font-extrabold text-black">USD 12</span>{' '}
                registration fee is waived during our launch.
              </p>

              <p className="mb-8 text-base font-semibold text-white">
                Annual fees from ₹71,000 (India) / USD 2,200 (international
                families).{' '}
                <Link
                  to="/fees"
                  className="inline-flex items-center font-extrabold text-amber-200 underline underline-offset-4 hover:text-white"
                >
                  See full fees <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </p>

              <div className="flex flex-col gap-4 sm:flex-row">
                <Link
                  to="/apply-now#free-trial"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 font-bold text-blue-700 shadow-lg transition free-trial-cta free-trial-cta-blue trial-cta-no-hover"
                >
                  Book a free 2-week trial
                  <ArrowRight className="h-5 w-5" />
                </Link>

                <Link
                  to="/apply-now#apply"
                  className="help-support-apply-link inline-flex items-center justify-center rounded-full border-2 border-white px-7 py-4 font-bold text-white transition hover:bg-white hover:text-blue-700 apply-2027-28-cta"
                >
                  Apply for 2027-28
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-3 rounded-[2rem] bg-white/20 blur-xl" />
              <img
                src="/assets/images/family-india.jpg"
                alt="Family at home with a laptop and drawing activities"
                loading="lazy"
                className="relative h-72 w-full rounded-[2rem] border-4 border-white/30 object-cover shadow-2xl md:h-96"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Resources;