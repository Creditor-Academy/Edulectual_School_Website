import React from 'react';
import '../../Academics.css';

const MusicArtsPartner = () => {
  const activities = [
    {
      title: 'Music',
      description:
        'Vocals, keyboard, guitar, percussion and Indian classical music.',
      number: '01',
      icon: '♫',
      color: 'bg-pink-100 text-pink-700',
    },
    {
      title: 'Dance',
      description: 'Explore classical and contemporary dance styles.',
      number: '02',
      icon: '✦',
      color: 'bg-yellow-100 text-yellow-700',
    },
    {
      title: 'Visual Arts',
      description: 'Discover drawing, painting and craft through creative projects.',
      number: '03',
      icon: '🎨',
      color: 'bg-purple-100 text-purple-700',
    },
    {
      title: 'Other Activities',
      description:
        'Explore other activities, such as martial arts, through selected partners.',
      number: '04',
      icon: '✧',
      color: 'bg-green-100 text-green-700',
    },
  ];

  const steps = [
    {
      title: 'Choose an Activity',
      description:
        'Browse the partner list and pick an activity and level that interests your child.',
      number: '01',
    },
    {
      title: 'Book Through Us',
      description:
        'We help arrange a trial class and a regular slot that fits the school timetable.',
      number: '02',
    },
    {
      title: 'Track Progress',
      description:
        '[PLACEHOLDER: confirm whether partner progress appears in the parent dashboard and whether fees are paid to the partner or to the school.]',
      number: '03',
    },
  ];

  const benefits = [
    {
      title: 'Why the Arts Belong in School',
      description:
        'Practising an instrument or a dance teaches focus, patience and resilience. Performing builds confidence. For online learners, these classes also offer a welcome change from screen-based study.',
      icon: '✦',
      color: 'bg-pink-100',
    },
    {
      title: 'Choosing an Activity',
      description:
        'Let your child try something before committing. A trial class shows whether they enjoy the activity and the teacher. Think about practice time too: an instrument needs a few short sessions each week, while art and dance can often fit into weekends. Our team can help you plan a timetable that leaves time for rest.',
      icon: '◇',
      color: 'bg-yellow-100',
    },
    {
      title: 'Performing and Sharing',
      description:
        'Learners can share performances and artwork at online showcases and in our Student Spotlight, with parental consent.',
      icon: '♧',
      color: 'bg-green-100',
    },
  ];

  const exploreLinks = [
    { label: 'Features included', href: '/features' },
    { label: 'Our learning culture', href: '/academics/learning-culture' },
    { label: 'Learning Garage workshops', href: '/learning-garage' },
    { label: 'Student Spotlight', href: '/student-spotlight' },
  ];

  return (
    <div className="academics-page min-h-screen bg-[#FDFDFD] text-slate-800">

      {/* ANNOUNCEMENT BAR */}
      <div className="bg-blue-950 px-4 py-3 text-center text-sm font-semibold text-white">
        Admissions for 2027–28 are open. Founding families save 25% when they
        enrol by 31 March 2027.
        <a
          href="/fees"
          className="ml-2 inline-block font-extrabold text-yellow-300 underline underline-offset-4 hover:text-white"
        >
          See fees and offers →
        </a>
      </div>

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-sky-50 via-blue-100 to-indigo-100 px-5 py-16 md:py-24">
        <div className="absolute -left-20 top-10 h-64 w-64 rounded-full bg-pink-200/40 blur-3xl" />
        <div className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-yellow-200/50 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-7xl">
          {/* BREADCRUMB */}
          <div className="mb-10 text-sm font-semibold text-slate-600">
            <a href="/" className="hover:text-blue-800">
              Home
            </a>
            <span className="mx-2">›</span>
            <span>Pathways &amp; Curriculum</span>
            <span className="mx-2">›</span>
            <span className="text-blue-900">Music and Arts</span>
          </div>

          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-5 py-2 text-sm font-extrabold tracking-wide text-blue-800 shadow-sm">
                <span className="text-yellow-500">★</span>
                MUSIC AND ARTS
              </span>

              <h1 className="mb-6 text-4xl font-extrabold leading-tight tracking-tight text-blue-950 md:text-5xl lg:text-6xl">
                Online Music and Art Classes for Kids with Partner Academies
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-slate-700 md:text-lg">
                Creative subjects help children express themselves, build
                discipline and enjoy learning. Alongside the school timetable,
                Edulectual K12 Online School gives learners access to music,
                dance and art classes through partner academies. Families
                choose the activity, and classes are scheduled around the
                school day.
              </p>

              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <a
                  href="/apply-now#free-trial"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-800 px-7 py-4 font-extrabold text-white shadow-lg transition-all duration-300 free-trial-cta trial-cta-no-hover"
                >
                  Book a free 2-week trial <span>→</span>
                </a>

                <a
                  href="/contact#enquiry"
                  className="inline-flex items-center justify-center rounded-xl border border-blue-200 bg-white px-7 py-4 font-extrabold text-blue-950 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-blue-50"
                >
                  Ask about music and arts
                </a>
              </div>
            </div>

            {/* HERO IMAGE */}
            <div className="relative mx-auto w-full max-w-xl">
              <div className="absolute inset-5 rotate-3 rounded-[2.5rem] bg-yellow-300" />

              <div className="relative overflow-hidden rounded-[2.5rem] border-8 border-white bg-white shadow-2xl">
                <img
                  src="/assets/images/music.jpg"
                  alt="Girl learning ukulele in an online lesson"
                  className="h-[320px] w-full object-cover md:h-[430px]"
                />
              </div>

              <div className="absolute -left-5 top-12 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-xl md:-left-10">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-pink-100 text-2xl text-pink-700">
                  <span className="animate-pulse">●</span>
                </div>
                <div>
                  <p className="font-extrabold text-blue-950">
                    Live online classes
                  </p>
                  <p className="text-xs font-semibold text-slate-500">
                    Nursery to Grade 12
                  </p>
                </div>
              </div>

              <div className="absolute -bottom-5 right-0 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-xl md:-right-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-yellow-100 text-2xl text-yellow-600">
                  ★
                </div>
                <div>
                  <p className="font-extrabold text-blue-950">
                    Admissions open
                  </p>
                  <p className="text-xs font-semibold text-slate-500">
                    2027–28
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="academics-content mx-auto max-w-7xl px-5">

        {/* NAVIGATION */}
        <div className="academics-nav my-10 flex flex-wrap justify-center gap-3">
          <a href="/academics/learning-culture" className="nav-link">
            Learning Culture
          </a>
          <a href="/academics/primary" className="nav-link">
            Primary
          </a>
          <a href="/academics/pre-primary" className="nav-link">
            Pre Primary
          </a>
          <a href="/academics/middle" className="nav-link">
            Middle
          </a>
          <a href="/academics/senior-school" className="nav-link">
            Senior School
          </a>
          <a href="/academics/our-partners" className="nav-link">
            Our Partners
          </a>
          <a
            href="/academics/music-arts-partner"
            className="nav-link active"
          >
            Music &amp; Arts
          </a>
        </div>

        {/* INTRODUCTION */}
        <section className="my-14 md:my-20">
          <div className="rounded-3xl border border-blue-100 bg-white p-8 shadow-sm transition-shadow duration-300 hover:shadow-lg md:p-12">
            <div className="mx-auto max-w-4xl text-center">
              <span className="text-sm font-extrabold uppercase tracking-widest text-blue-700">
                Creative Learning
              </span>

              <h2 className="mt-3 mb-6 text-3xl font-extrabold text-blue-950 md:text-4xl">
                Creativity, Expression and Growth
              </h2>

              <p className="text-base leading-relaxed text-slate-700 md:text-lg">
                Music, dance and visual arts give children opportunities to
                discover their interests, express their ideas and develop
                confidence. Through partner academies, learners can explore
                creative activities alongside their regular school timetable.
              </p>
            </div>
          </div>
        </section>

        {/* ACTIVITIES */}
        <section id="activities" className="my-16 md:my-20">
          <div className="mb-12 text-center">
            <span className="text-sm font-extrabold uppercase tracking-widest text-blue-700">
              Discover Your Passion
            </span>

            <h2 className="mt-3 mb-4 text-3xl font-extrabold text-blue-950 md:text-4xl">
              What Children Can Learn
            </h2>

            <p className="mx-auto max-w-3xl text-base leading-relaxed text-slate-700 md:text-lg">
              Children can explore a variety of creative activities, develop
              new skills and discover their interests through guided learning
              experiences.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {activities.map((activity) => (
              <div
                key={activity.number}
                className="group rounded-3xl border border-blue-100 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div
                  className={`mb-6 flex h-16 w-16 items-center justify-center rounded-2xl text-3xl ${activity.color} transition-transform duration-300 group-hover:scale-110`}
                >
                  {activity.icon}
                </div>

                <span className="text-xs font-extrabold tracking-widest text-blue-400">
                  {activity.number}
                </span>

                <h3 className="mt-2 mb-4 text-xl font-extrabold text-blue-950">
                  {activity.title}
                </h3>

                <p className="leading-relaxed text-slate-700">
                  {activity.description}
                </p>

                <div className="mt-6 h-1 w-12 rounded-full bg-blue-700 transition-all duration-300 group-hover:w-20" />
              </div>
            ))}
          </div>

          <p className="mt-7 rounded-xl border border-yellow-200 bg-yellow-50 p-4 text-sm leading-relaxed text-slate-700">
            <strong className="text-yellow-800">Please note:</strong>{' '}
            [PLACEHOLDER: confirm the activities actually available.]
          </p>
        </section>

        {/* PARTNER ACADEMIES */}
        <section className="my-16 md:my-20">
          <div className="rounded-3xl border border-green-200 bg-gradient-to-br from-green-50 to-emerald-100 p-8 md:p-12">
            <div className="mx-auto max-w-4xl text-center">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-green-600 text-3xl text-white shadow-lg">
                ✧
              </div>

              <span className="text-sm font-extrabold uppercase tracking-widest text-green-800">
                Learning Beyond Academics
              </span>

              <h2 className="mt-3 mb-6 text-3xl font-extrabold text-blue-950 md:text-4xl">
                Our Partner Academies
              </h2>

              <p className="text-base leading-relaxed text-slate-700 md:text-lg">
                Edulectual K12 connects families with partner academies offering
                creative learning opportunities. Families can explore
                activities and learn more about available classes as
                partnerships are confirmed.
              </p>

              <p className="mt-6 rounded-xl border border-yellow-300 bg-yellow-50 p-5 text-sm leading-relaxed text-slate-700">
                [PLACEHOLDER: Farah to list confirmed partners with permission
                to name them, their city, the activities they teach and whether
                classes are online or in person. Do not reuse the current list
                until each partnership is confirmed.]
              </p>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="my-16 md:my-20">
          <div className="mb-12 text-center">
            <span className="text-sm font-extrabold uppercase tracking-widest text-blue-700">
              A Simple Process
            </span>

            <h2 className="mt-3 mb-4 text-3xl font-extrabold text-blue-950 md:text-4xl">
              How It Works
            </h2>

            <p className="mx-auto max-w-3xl text-base leading-relaxed text-slate-700 md:text-lg">
              Getting started with a creative activity is easy. Our team helps
              families find the right activity and plan classes around their
              child's learning schedule.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-3">
            {steps.map((step) => (
              <div
                key={step.number}
                className="rounded-3xl border border-blue-100 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-blue-200 bg-blue-100 text-xl font-extrabold text-blue-950">
                  {step.number}
                </div>

                <h3 className="mb-4 text-xl font-extrabold text-blue-950">
                  {step.title}
                </h3>

                <p className="leading-relaxed text-slate-700">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* BENEFITS */}
        <section className="my-16 md:my-20">
          <div className="grid gap-7 lg:grid-cols-3">
            {benefits.map((benefit, index) => (
              <div
                key={benefit.title}
                className="rounded-3xl border border-blue-100 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div
                  className={`mb-6 flex h-14 w-14 items-center justify-center rounded-2xl text-2xl text-blue-950 ${benefit.color}`}
                >
                  {benefit.icon}
                </div>

                <h3 className="mb-5 text-xl font-extrabold text-blue-950">
                  {benefit.title}
                </h3>

                <p className="leading-relaxed text-slate-700">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* EXPLORE MORE */}
        <section className="my-16 rounded-3xl bg-gradient-to-r from-orange-50 to-yellow-100 p-8 md:p-10">
          <h2 className="mb-6 text-2xl font-extrabold text-blue-950 md:text-3xl">
            Explore More
          </h2>

          <div className="flex flex-wrap gap-3">
            {exploreLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="rounded-full border border-blue-200 bg-white px-5 py-3 text-sm font-bold text-blue-900 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-blue-800 hover:text-white"
              >
                {link.label} →
              </a>
            ))}
          </div>
        </section>

        {/* ADMISSIONS CTA */}
        <section id="contact" className="my-20 pb-10">
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-950 p-8 text-center shadow-xl md:p-14">
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blue-400/20 blur-3xl" />
            <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-yellow-300/20 blur-3xl" />

            <div className="relative z-10 mx-auto max-w-4xl">
              <span className="mb-6 inline-block rounded-full border border-white/30 bg-white/10 px-5 py-2 text-sm font-extrabold uppercase tracking-widest text-yellow-200">
                Admissions 2027–28
              </span>

              <h2 className="mb-6 text-3xl font-extrabold text-white md:text-4xl lg:text-5xl">
                Admissions for 2027–28 Are Open
              </h2>

              <p className="mx-auto max-w-3xl text-base leading-relaxed text-blue-100 md:text-lg">
                Try a free 2-week trial class with our teachers, then apply
                when you are ready. The{' '}
                <strong className="text-white">₹999 / USD 12</strong>{' '}
                registration fee is waived during our launch.
              </p>

              <p className="mt-5 text-sm font-semibold text-blue-100 md:text-base">
                Annual fees from{' '}
                <strong className="text-yellow-300">₹71,000</strong> (India) /{' '}
                <strong className="text-yellow-300">USD 2,200</strong>{' '}
                (international families).
                <a
                  href="/fees"
                  className="ml-2 inline-block font-extrabold text-white underline underline-offset-4 hover:text-yellow-200"
                >
                  See full fees →
                </a>
              </p>

              <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
                <a
                  href="/apply-now#free-trial"
                  className="rounded-xl bg-yellow-400 px-8 py-4 font-extrabold text-blue-950 shadow-lg transition-all duration-300 free-trial-cta free-trial-cta-blue trial-cta-no-hover"
                >
                  Book a free 2-week trial →
                </a>

                <a
                  href="/apply-now#apply"
                  className="rounded-xl border border-white/40 bg-white px-8 py-4 font-extrabold text-blue-950 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-50"
                >
                  Apply for 2027–28
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default MusicArtsPartner;