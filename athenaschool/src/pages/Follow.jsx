import React, { Suspense, lazy, startTransition } from 'react';
import { useProgressiveLoading } from '../hooks/useProgressiveLoading';
import FollowHero from '../components/FollowHero';

// Prefetch heavy components on idle to improve perceived performance
const prefetchComponents = () => {
  if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
    window.requestIdleCallback(() => {
      startTransition(() => {
        import('../components/FlowwEnrollmentUI');
        import('../components/FlowwDifferent');
        import('../components/FlowwLearningStack');
        import('../components/FlowwTemplate');
      });
    });
  }
};

// Lazy load all sections except hero
const FlowwEnrollmentUI = lazy(() =>
  import('../components/FlowwEnrollmentUI')
);
const FlowwDifferent = lazy(() =>
  import('../components/FlowwDifferent')
);
const FlowwLearningStack = lazy(() =>
  import('../components/FlowwLearningStack')
);
const FlowwTemplate = lazy(() =>
  import('../components/FlowwTemplate')
);

// Loading placeholder
const SectionPlaceholder = ({ height = 'h-64' }) => (
  <div
    className={`flex items-center justify-center ${height} bg-gray-100 animate-pulse`}
  >
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
  </div>
);

// FLOWW Process Section
const FlowwProcess = () => {
  const steps = [
    {
      number: '1',
      title: 'Find the starting point',
      description:
        'A short diagnostic check shows what your child already knows and where the gaps are.',
      color: '#1660D9',
    },
    {
      number: '2',
      title: 'Learn in small steps',
      description:
        'Each skill is taught clearly, practised until it is secure and then built on. Children move on when they are ready, not just when the calendar says so.',
      color: '#0D7F7A',
    },
    {
      number: '3',
      title: 'Practise little and often',
      description:
        'Short, regular practice tasks keep skills fresh. Teachers adjust the practice based on what each child gets right and wrong.',
      color: '#F5B400',
    },
    {
      number: '4',
      title: 'Check and celebrate',
      description:
        'Regular checks show progress, and parents receive simple updates.',
      color: '#E8590C',
    },
  ];

  return (
    <section className="py-20 bg-sky-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block text-blue-600 font-bold mb-3">
            OUR LEARNING APPROACH
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900">
            How FLOWW works
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step) => (
            <div
              key={step.number}
              className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100"
              style={{ borderTop: `5px solid ${step.color}` }}
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center text-white text-2xl font-bold mb-5"
                style={{ backgroundColor: step.color }}
              >
                {step.number}
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {step.title}
              </h3>

              <p className="text-gray-600 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// English and Maths Section
const FlowwSubjects = () => {
  return (
    <section className="py-20 bg-emerald-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* English */}
          <div className="bg-white rounded-3xl p-8 md:p-10 shadow-sm hover:shadow-xl transition-all duration-300">
            <div className="w-16 h-16 rounded-2xl bg-blue-600 flex items-center justify-center text-white mb-6">
              <svg
                width="30"
                height="30"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="2" y="5" width="14" height="12" rx="2" />
                <path d="M16 10l6-3v10l-6-3" />
              </svg>
            </div>

            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              English mastery
            </h3>

            <p className="text-gray-600 leading-relaxed">
              Phonics and reading fluency, vocabulary, comprehension, grammar
              and writing, with lots of reading aloud and discussion.
            </p>
          </div>

          {/* Maths */}
          <div className="bg-white rounded-3xl p-8 md:p-10 shadow-sm hover:shadow-xl transition-all duration-300">
            <div className="w-16 h-16 rounded-2xl bg-teal-600 flex items-center justify-center text-white mb-6">
              <svg
                width="30"
                height="30"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
              </svg>
            </div>

            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Maths mastery
            </h3>

            <p className="text-gray-600 leading-relaxed">
              Number sense, calculation, fractions, problem solving and
              reasoning, using visual models before abstract methods.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

// Who FLOWW Is For
const FlowwAudience = () => {
  const audiences = [
    'Children who find English or maths hard and need to rebuild confidence.',
    'Curious, quick learners who want more challenge.',
    'Children returning from a break in schooling or changing curriculum.',
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <span className="text-blue-600 font-bold uppercase tracking-wide">
            personalised learning
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mt-3">
            Who FLOWW is for
          </h2>
        </div>

        <div className="max-w-4xl mx-auto space-y-5">
          {audiences.map((item, index) => (
            <div
              key={index}
              className="flex items-start gap-4 p-6 rounded-2xl bg-gray-50 border border-gray-100 hover:bg-blue-50 transition-colors"
            >
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-green-100 text-green-600 flex items-center justify-center font-bold">
                ✓
              </div>

              <span className="text-lg text-gray-700 leading-relaxed">
                {item}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// FLOWW and School Integration
const FlowwIntegration = () => {
  return (
    <section className="py-20 bg-yellow-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* School Integration */}
          <div className="bg-white rounded-3xl p-8 md:p-10 shadow-sm hover:shadow-xl transition-all duration-300">
            <div className="w-16 h-16 rounded-2xl bg-orange-500 flex items-center justify-center text-white mb-6">
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 2l3 6.5 7 .8-5.2 4.8 1.4 7L12 17.6 5.8 21l1.4-7L2 9.3l7-.8z" />
              </svg>
            </div>

            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              How FLOWW fits with school
            </h3>

            <p className="text-gray-600 leading-relaxed">
              For Athena AI School learners, FLOWW can run alongside regular
              lessons as targeted support or extension, coordinated with the
              class teacher so that practice matches what is being taught. For
              children from other schools, FLOWW can be taken on its own as a
              focused English and maths programme.
            </p>

            <p className="text-sm text-orange-600 mt-4 font-semibold">
              [PLACEHOLDER: confirm availability and fees.]
            </p>
          </div>

          {/* Parent Updates */}
          <div className="bg-white rounded-3xl p-8 md:p-10 shadow-sm hover:shadow-xl transition-all duration-300">
            <div className="w-16 h-16 rounded-2xl bg-teal-600 flex items-center justify-center text-white mb-6">
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 12l-8 8-9-9V3h8z" />
                <circle cx="7.5" cy="7.5" r="1.5" />
              </svg>
            </div>

            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              What parents see
            </h3>

            <p className="text-gray-600 leading-relaxed">
              Parents receive short progress updates showing which skills have
              been secured, which are in progress and what comes next, with
              simple ideas to practise at home.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

// Explore More
const FlowwExplore = () => {
  const links = [
    { label: 'Indian curriculum Primary', href: '/primary' },
    { label: 'British Primary', href: '/british-primary' },
    { label: 'Special education support', href: '/special-education' },
    { label: 'Fees', href: '/fees' },
  ];

  return (
    <section className="py-12 bg-orange-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">
          Explore more
        </h2>

        <div className="flex flex-wrap gap-3">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="inline-flex items-center px-5 py-3 bg-white border border-orange-200 rounded-full text-gray-700 font-semibold hover:bg-orange-100 hover:border-orange-300 transition-all"
            >
              {link.label}
              <span className="ml-2">→</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

// Admissions CTA Section
const FlowwAdmissionsCTA = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-900 text-white p-8 md:p-14">
          {/* Decorative circles */}
          <div className="absolute -top-20 -right-20 w-72 h-72 bg-white/10 rounded-full blur-2xl"></div>
          <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-yellow-400/20 rounded-full blur-2xl"></div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <span className="inline-block bg-white/10 border border-white/20 px-4 py-2 rounded-full text-sm font-bold mb-5">
                Admissions 2027–28
              </span>

              <h2 className="text-3xl md:text-5xl font-bold mb-6">
                Admissions for 2027-28 are open
              </h2>

              <p className="text-lg text-blue-100 leading-relaxed mb-5">
                Try a free 2-week trial class with our teachers, then apply
                when you are ready. The{' '}
                <span className="font-bold text-yellow-300">₹999</span> /{' '}
                <span className="font-bold text-yellow-300">USD 12</span>{' '}
                registration fee is waived during our launch.
              </p>

              <p className="text-blue-100 mb-8">
                Annual fees from{' '}
                <span className="font-bold text-yellow-300">₹71,000</span>{' '}
                (India) /{' '}
                <span className="font-bold text-yellow-300">USD 2,200</span>{' '}
                (international families).
              </p>

              <div className="flex flex-wrap gap-4">
                <a
                  href="/apply-now#free-trial"
                  className="inline-flex items-center justify-center px-7 py-4 bg-yellow-400 text-gray-900 font-bold rounded-full transition-all free-trial-cta free-trial-cta-blue trial-cta-no-hover"
                >
                  Book a free 2-week trial <span className="ml-2">→</span>
                </a>

                <a
                  href="/apply-now#apply"
                  className="inline-flex items-center justify-center px-7 py-4 border-2 border-white text-white font-bold rounded-full hover:bg-white hover:text-blue-900 transition-all apply-2027-28-cta"
                >
                  Apply for 2027-28
                </a>

                <a
                  href="/fees"
                  className="inline-flex items-center justify-center px-5 py-3 text-white underline underline-offset-4 font-semibold"
                >
                  See full fees
                </a>
              </div>
            </div>

            <div className="relative">
              <img
                src="/assets/images/toddler-parent.jpg"
                alt="Mother and toddler waving at a laptop"
                loading="lazy"
                className="w-full h-[350px] md:h-[450px] object-cover rounded-3xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Main FLOWW Page
export default function Follow() {
  const { visibleSections, registerSection } = useProgressiveLoading();

  React.useEffect(() => {
    prefetchComponents();
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div ref={registerSection('hero')}>
        <FollowHero />
      </div>

      {/* Enrollment UI */}
      <div ref={registerSection('enrollment')}>
        {visibleSections.has('enrollment') ? (
          <Suspense fallback={<SectionPlaceholder />}>
            <FlowwEnrollmentUI />
          </Suspense>
        ) : (
          <SectionPlaceholder height="h-96" />
        )}
      </div>

      {/* FLOWW Process */}
      <FlowwProcess />

      {/* FLOWW Different */}
      <div ref={registerSection('different')}>
        {visibleSections.has('different') ? (
          <Suspense fallback={<SectionPlaceholder />}>
            <FlowwDifferent />
          </Suspense>
        ) : (
          <SectionPlaceholder height="h-96" />
        )}
      </div>

      {/* English and Maths Mastery */}
      <FlowwSubjects />

      {/* FLOWW Audience */}
      <FlowwAudience />

      {/* FLOWW Learning Stack */}
      <div ref={registerSection('learning')}>
        {visibleSections.has('learning') ? (
          <Suspense fallback={<SectionPlaceholder />}>
            <FlowwLearningStack />
          </Suspense>
        ) : (
          <SectionPlaceholder height="h-96" />
        )}
      </div>

      {/* FLOWW Integration */}
      <FlowwIntegration />

      {/* FLOWW Template */}
      <div ref={registerSection('template')}>
        {visibleSections.has('template') ? (
          <Suspense fallback={<SectionPlaceholder />}>
            <FlowwTemplate />
          </Suspense>
        ) : (
          <SectionPlaceholder height="h-96" />
        )}
      </div>

      {/* Explore More */}
      <FlowwExplore />

      {/* Admissions CTA */}
      <FlowwAdmissionsCTA />
    </div>
  );
}