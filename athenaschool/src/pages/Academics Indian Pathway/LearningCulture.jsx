import React, { useState } from 'react';
import AdmissionsCTA from '../../components/AdmissionsCTA';

const LearningCulture = () => {
  const [activeValue, setActiveValue] = useState(null);
  const [activeRoutine, setActiveRoutine] = useState(null);

  const values = [
    {
      title: 'Curiosity',
      icon: '01',
      description:
        'Questions are welcome. Teachers leave time for "why" and "what if", and children are encouraged to follow their interests in projects.',
      detail:
        'Learners are encouraged to ask questions, explore new ideas, challenge assumptions and turn their interests into meaningful projects.',
    },
    {
      title: 'Respect',
      icon: '02',
      description:
        'Cameras on where possible, one speaker at a time and kind, specific feedback. Online manners are taught explicitly from the first day.',
      detail:
        'We build a classroom where every voice matters. Learners practise listening, communicating thoughtfully and treating classmates with kindness.',
    },
    {
      title: 'Effort over speed',
      icon: '03',
      description:
        'We praise good thinking and persistence, not just quick answers. Mistakes are part of learning and are discussed openly.',
      detail:
        'Learners develop confidence through practice, reflection and persistence. We value the learning process as much as the final answer.',
    },
    {
      title: 'Working together',
      icon: '04',
      description:
        'Breakout groups, shared documents and presentations help children learn with and from each other, even across countries.',
      detail:
        'Collaborative activities help learners develop teamwork, communication, empathy and the confidence to share their ideas.',
    },
  ];

  const routines = [
    {
      title: 'Welcome & check-in',
      description: 'A short welcome and check-in at the start of the day.',
      detail:
        'Learners begin their school day by connecting with teachers and classmates, helping create a welcoming and supportive atmosphere.',
    },
    {
      title: 'Clear learning goals',
      description: 'Clear learning goals for each session.',
      detail:
        'Every lesson begins with a clear purpose so learners understand what they are learning and what they should achieve.',
    },
    {
      title: 'Movement & screen breaks',
      description: 'Regular movement and screen breaks.',
      detail:
        'Breaks are built into learning routines to encourage movement, refresh focus and support healthy online learning habits.',
    },
    {
      title: 'Reflection',
      description: 'A quick reflection at the end of lessons.',
      detail:
        'Learners reflect on what they learned, what challenged them and what they would like to explore next.',
    },
  ];

  const cultureTabs = [
    {
      title: 'Shared expectations',
      content:
        'Teachers set expectations together with each class at the start of the year and revisit them each term. Learners understand how to communicate, participate and support each other.',
    },
    {
      title: 'Positive recognition',
      content:
        'Positive behaviour, thoughtful contributions, teamwork and effort are recognised publicly to encourage a supportive learning environment.',
    },
    {
      title: 'Calm resolution',
      content:
        'Problems are handled privately and calmly. Teachers listen, guide learners towards positive choices and involve parents where needed.',
    },
  ];

  return (
    
      <div className="min-h-screen bg-white text-slate-700">

        {/* Hero */}
        <section className="bg-[#f5f8fc] px-5 py-16 lg:px-10 lg:py-24">
          <div className="mx-auto grid max-w-[1200px] items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="max-w-xl">
              <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-extrabold uppercase tracking-[0.12em] text-teal-700 shadow-sm">
                <span className="h-2 w-2 rounded-full bg-teal-500" />
                Learning at Athena
              </span>
              <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-[#172554] sm:text-5xl lg:text-[3.5rem]">
                Learning Culture
                <span className="mt-2 block text-blue-600">Curious. Confident. Connected.</span>
              </h1>
              <p className="mt-5 text-base leading-7 text-slate-600 sm:text-lg">
                Building curious, confident, respectful and collaborative learners through thoughtful teaching and a supportive online community.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href="/apply-now#free-trial" className="inline-flex items-center justify-center rounded-full bg-[#ffc928] px-6 py-3.5 text-sm font-extrabold text-[#172554] shadow-[0_4px_0_#d9a500] free-trial-cta trial-cta-no-hover">
                  Book a free 2-week trial
                </a>
                <a href="/apply-now#application" className="inline-flex items-center justify-center rounded-full border border-blue-200 bg-white px-6 py-3.5 text-sm font-extrabold text-blue-700 apply-2027-28-cta">
                  Apply for 2027-28
                </a>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-[560px]">
              <div className="absolute -inset-3 rotate-2 rounded-[2rem] bg-[#cdeee6]" />
              <img src="/assets/images/teacher-home.jpg" alt="A teacher supporting a learner during an online lesson" className="relative h-[320px] w-full rounded-[1.75rem] object-cover shadow-xl sm:h-[420px]" />
            </div>
          </div>
        </section>

        <main>
          <div className="mx-auto max-w-[1200px] px-5 pt-8 lg:px-10">
            <p className="text-sm font-semibold text-slate-500"><a href="/" className="text-blue-600 hover:underline">Home</a><span className="mx-2">/</span>Learning Culture</p>
            <nav aria-label="Indian pathway pages" className="mt-5 flex flex-wrap gap-2">
              {[
                ['Learning Culture', '/academics/learning-culture'],
                ['Primary', '/academics/primary'],
                ['Pre Primary', '/academics/pre-primary'],
                ['Middle', '/academics/middle'],
                ['Senior School', '/academics/senior-school'],
                ['Our Partners', '/academics/our-partners'],
                ['Music & Arts Partner', '/academics/music-arts-partner'],
              ].map(([label, href]) => (
                <a key={label} href={href} className={`rounded-full border px-4 py-2 text-sm font-bold transition ${label === 'Learning Culture' ? 'border-blue-600 bg-blue-600 text-white' : 'border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700'}`}>
                  {label}
                </a>
              ))}
            </nav>
          </div>

          {/* Introduction */}
          <div className="mx-auto max-w-[1200px] px-5 py-14 lg:px-10">
            <h2 className="mb-4 text-3xl font-extrabold text-[#172554] lg:text-4xl">Our Online School Learning Culture</h2>

            <p className="mt-4 max-w-3xl text-lg leading-7 text-slate-600">
              A culture of curiosity, kindness, confidence and collaboration
            </p>

            <p className="max-w-4xl text-base leading-7 text-slate-600">
              Culture is what happens in a school when nobody is making a speech
              about it. At Athena AI School, it is the way teachers
              greet children at the start of a session, how classmates respond
              to a wrong answer and how families are treated when they ask for
              help. This page describes the culture we work to build in every
              online class.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a href="/apply-now#free-trial" className="inline-flex items-center justify-center rounded-full bg-[#ffc928] px-6 py-3.5 text-sm font-extrabold text-[#172554] shadow-[0_4px_0_#d9a500] free-trial-cta trial-cta-no-hover">
                Book a free 2-week trial
              </a>
              <a href="/apply-now#application" className="inline-flex items-center justify-center rounded-full border border-blue-200 bg-white px-6 py-3.5 text-sm font-extrabold text-blue-700 apply-2027-28-cta">
                Apply for 2027-28
              </a>
            </div>
          </div>

          {/* Values */}
          <div className="mx-auto max-w-[1200px] px-5 py-14 lg:px-10">
            <h2 className="mb-4 text-3xl font-extrabold text-[#172554] lg:text-4xl">Four Things We Value in Class</h2>

            <p className="mt-4 max-w-3xl text-lg leading-7 text-slate-600">
              The principles that shape how we learn, communicate and grow
              together.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
              {values.map((value, index) => (
                <div
                  key={index}
                  onClick={() =>
                    setActiveValue(activeValue === index ? null : index)
                  }
                  className="cursor-pointer rounded-[1.75rem] border border-slate-100 bg-[#f5f8fc] p-7 text-slate-700 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-lg font-extrabold text-blue-700">
                      {value.icon}
                    </div>

                    <h3 className="text-xl font-extrabold text-[#172554]">{value.title}</h3>
                  </div>

                  <p className="leading-7 text-slate-600">{value.description}</p>

                  {activeValue === index && (
                    <div className="mt-4 border-t border-slate-200 pt-4 animate-fade-in">
                      <p className="font-medium leading-7 text-slate-600">{value.detail}</p>
                    </div>
                  )}

                  <div className="mt-4 text-sm font-bold text-blue-700">
                    {activeValue === index
                      ? '− Click to close'
                      : '+ Explore this value'}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Routines */}
          <div className="mx-auto max-w-[1200px] px-5 py-14 lg:px-10">
            <h2 className="mb-4 text-3xl font-extrabold text-[#172554] lg:text-4xl">Routines That Make It Work</h2>

            <p className="mt-4 max-w-3xl text-lg leading-7 text-slate-600">
              Small daily routines make online learning structured, engaging and
              meaningful.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
              {routines.map((routine, index) => (
                <div
                  key={index}
                  className="cursor-pointer rounded-[1.75rem] border border-slate-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                  onClick={() =>
                    setActiveRoutine(activeRoutine === index ? null : index)
                  }
                >
                  <div className="flex items-center gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-lg font-extrabold text-blue-700">
                      0{index + 1}
                    </span>
                    <h3 className="text-xl font-extrabold text-[#172554]">{routine.title}</h3>
                  </div>

                  <p className="mt-3 leading-7 text-slate-600">{routine.description}</p>

                  {activeRoutine === index && (
                    <div className="mt-4 rounded-2xl bg-blue-50 p-4 animate-fade-in">
                      <p className="leading-7 text-slate-600">{routine.detail}</p>
                    </div>
                  )}

                  <p className="mt-4 text-sm font-bold text-blue-700">
                    {activeRoutine === index
                      ? '− Show less'
                      : '+ Learn more'}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Beyond Lessons */}
          <div className="mx-auto max-w-[1200px] px-5 py-14 lg:px-10">
            <h2 className="mb-4 text-3xl font-extrabold text-[#172554] lg:text-4xl">Beyond Lessons</h2>

            <p className="mt-4 max-w-3xl text-lg leading-7 text-slate-600">
              Learning, leadership and friendship beyond the classroom.
            </p>

            <p className="max-w-4xl text-base leading-7 text-slate-600">
              Learners lead a student council, produce a student podcast and run
              clubs. These give children a voice and help them form friendships
              beyond their class.
            </p>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              <div className="rounded-[1.75rem] border border-slate-100 bg-[#f5f8fc] p-7">
                <h3 className="mb-3 text-xl font-extrabold text-[#172554]">Student Council</h3>
                <p className="leading-7 text-slate-600">
                  Learners have opportunities to share ideas, contribute to
                  their school community and develop leadership skills.
                </p>
              </div>

              <div className="rounded-[1.75rem] border border-slate-100 bg-[#f5f8fc] p-7">
                <h3 className="mb-3 text-xl font-extrabold text-[#172554]">Student Podcast</h3>
                <p className="leading-7 text-slate-600">
                  Learners express ideas, share stories, explore topics and
                  practise communication through podcasting.
                </p>
              </div>

              <div className="rounded-[1.75rem] border border-slate-100 bg-[#f5f8fc] p-7">
                <h3 className="mb-3 text-xl font-extrabold text-[#172554]">Student Clubs</h3>
                <p className="leading-7 text-slate-600">
                  Clubs encourage learners to discover shared interests,
                  collaborate, explore hobbies and connect with classmates.
                </p>
              </div>
            </div>
          </div>

          {/* Parents as Partners */}
          <div className="mx-auto max-w-[1200px] px-5 py-14 lg:px-10">
            <h2 className="mb-4 text-3xl font-extrabold text-[#172554] lg:text-4xl">Parents as Partners</h2>

            <p className="mt-4 max-w-3xl text-lg leading-7 text-slate-600">
              Learning works best when school and home work together.
            </p>

            <div className="rounded-[1.75rem] border border-blue-100 bg-[#f5f8fc] p-7 sm:p-10">
              <p className="text-xl font-semibold leading-8 text-[#172554] sm:text-2xl">
                We share what children are learning and how to support it at
                home, so school and home pull in the same direction.
              </p>
            </div>

            <p className="max-w-4xl text-base leading-7 text-slate-600">
              Parents are an important part of the learning journey. By keeping
              families informed about learning goals, progress and classroom
              routines, we help create a supportive environment where children
              can grow both at school and at home.
            </p>
          </div>

          {/* Interactive Culture Section */}
          <div className="mx-auto max-w-[1200px] px-5 py-14 lg:px-10">
            <h2 className="mb-4 text-3xl font-extrabold text-[#172554] lg:text-4xl">How Culture Is Built Online</h2>

            <p className="mt-4 max-w-3xl text-lg leading-7 text-slate-600">
              Our culture is built through shared expectations, positive
              encouragement and thoughtful communication.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              {cultureTabs.map((tab, index) => (
                <button
                  key={index}
                  onClick={() => setActiveRoutine(index + 10)}
                  className={`rounded-[1.5rem] border p-6 text-left transition duration-300 hover:-translate-y-1 hover:shadow-lg ${activeRoutine === index + 10 ? 'border-blue-300 bg-blue-50' : 'border-slate-100 bg-white'}`}
                >
                  <h3 className="text-xl font-extrabold text-[#172554]">{tab.title}</h3>

                  <p className="mt-3 leading-7 text-slate-600">
                    {activeRoutine === index + 10
                      ? tab.content
                      : 'Click to explore how we put this into practice.'}
                  </p>

                  <span className="mt-4 block text-sm font-bold text-blue-700">
                    {activeRoutine === index + 10
                      ? '− Selected'
                      : '+ Explore'}
                  </span>
                </button>
              ))}
            </div>

            <p className="mt-8 max-w-4xl text-base leading-7 text-slate-600">
              Teachers set expectations together with each class at the start of
              the year and revisit them each term. Positive behaviour is
              recognised publicly, and any problems are dealt with privately
              and calmly, with parents involved where needed.
            </p>
          </div>

          {/* Trial */}
          <div className="mx-auto max-w-[1200px] px-5 py-14 lg:px-10">
            <h2 className="mb-4 text-3xl font-extrabold text-[#172554] lg:text-4xl">See It for Yourself</h2>

            <p className="mt-4 max-w-3xl text-lg leading-7 text-slate-600">
              Experience our learning culture firsthand.
            </p>

            <p className="max-w-4xl text-base leading-7 text-slate-600">
              The best way to understand our culture is to join a lesson. Book a
              free 2-week trial class and watch how teachers and students work
              together.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a href="/apply-now#free-trial" className="inline-flex items-center justify-center rounded-full bg-[#ffc928] px-6 py-3.5 text-sm font-extrabold text-[#172554] shadow-[0_4px_0_#d9a500] free-trial-cta trial-cta-no-hover">
                Book a free 2-week trial
              </a>
            </div>
          </div>

          <AdmissionsCTA />
        </main>
      </div>
  );
};

export default LearningCulture;
