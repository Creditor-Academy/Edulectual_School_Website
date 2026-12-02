import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../../Academics.css';
import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  Video,
  CalendarDays,
  ClipboardCheck,
  FileText,
  Laptop,
  Users,
  Star,
  ShieldCheck,
  Award,
  CheckCircle2,
  IndianRupee,
  Globe,
  Clock,
  HelpCircle,
  Sparkles,
  ChevronDown,
} from 'lucide-react';

const SeniorSchool = () => {
  const [openFaq, setOpenFaq] = useState(0);

  const reasons = [
    'A recognised Indian qualification with the flexibility of open schooling.',
    'A wide choice of subjects, so students can build a combination that suits their goals.',
    'Time for sport, the arts or other serious commitments.',
    'Live online teaching and structure, not just self-study.',
  ];

  const teachingMethods = [
    'Live lessons mapped to the NIOS syllabus and study material.',
    'Help with Tutor Marked Assignments (TMAs) and practicals.',
    'Practice papers and mock exams before each exam session.',
    'Revision classes and doubt-clearing sessions.',
  ];

  const faqs = [
    {
      question: 'Is NIOS recognised?',
      answer:
        'NIOS is a national board set up by the Government of India, and its Secondary and Senior Secondary certificates are recognised school qualifications. Check the entry requirements of specific universities.',
    },
    {
      question: 'Can NIOS students take entrance exams?',
      answer:
        "NIOS Senior Secondary students can generally appear for entrance exams. Check each exam's eligibility rules.",
    },
    {
      question: 'Are NIOS exam fees included?',
      answer: 'Please contact admissions to confirm whether NIOS registration and exam fees are included in tuition.',
    },
  ];

  const exploreLinks = [
    { label: 'Indian curriculum Middle School', to: '/academics/middle' },
    { label: 'British IGCSE alternative', to: '/academics/british-upper-secondary' },
    { label: 'A Levels online', to: '/academics/british-advanced-levels' },
    { label: 'Online school fees', to: '/fees' },
    { label: 'Accreditation details', to: '/affiliations-accreditation' },
  ];

  return (
    <div className="academics-page senior-school-page">
      {/* Admissions announcement */}
      <div className="bg-gradient-to-r from-blue-700 to-indigo-700 px-4 py-3 text-center text-sm font-semibold text-white">
        <span>
          Admissions for 2027-28 are open. Founding families save 25% when they
          enrol by 31 March 2027.
        </span>{' '}
        <Link
          to="/fees"
          className="ml-2 inline-flex items-center gap-1 font-extrabold underline underline-offset-4"
        >
          See fees and offers <ArrowRight size={15} />
        </Link>
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-sky-50 via-blue-100 to-indigo-200 py-16 md:py-24">
        <div className="absolute -left-20 top-10 h-64 w-64 rounded-full bg-sky-300/30 blur-3xl" />
        <div className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-pink-300/30 blur-3xl" />

        <div className="academics-content relative z-10 mx-auto max-w-7xl px-5">
          {/* Breadcrumb */}
          <nav className="mb-10 flex flex-wrap items-center gap-2 text-sm font-semibold text-slate-600">
            <Link to="/" className="transition hover:text-blue-700">
              Home
            </Link>
            <span>›</span>
            <span>Programmes</span>
            <span>›</span>
            <span className="text-blue-800">
              NIOS Senior School (Grades 9–12)
            </span>
          </nav>

          {/* Academic Navigation */}
          <div className="academics-nav mb-10 flex flex-wrap gap-2">
            <Link to="/academics/learning-culture" className="nav-link">
              Learning Culture
            </Link>
            <Link to="/academics/primary" className="nav-link">
              Primary
            </Link>
            <Link to="/academics/pre-primary" className="nav-link">
              Pre Primary
            </Link>
            <Link to="/academics/middle" className="nav-link">
              Middle
            </Link>
            <Link
              to="/academics/senior-school"
              className="nav-link active"
              aria-current="page"
            >
              Senior School
            </Link>
            <Link to="/academics/ncf-india" className="nav-link">
              NCF India
            </Link>
            <Link to="/academics/music-arts-partner" className="nav-link">
              Music & Arts Partner
            </Link>
          </div>

          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-extrabold text-blue-800 shadow-sm">
                <Star size={16} className="fill-amber-400 text-amber-500" />
                NIOS Senior School (Grades 9–12)
              </span>

              <h1 className="mb-6 text-4xl font-extrabold leading-tight text-slate-900 md:text-5xl lg:text-6xl">
                NIOS Online School for Class 10 and Class 12
              </h1>

              <p className="text-lg leading-8 text-slate-700">
                Senior School on the Edulectual K12 Indian pathway covers
                Grades 9 to 12. Students study for the National Institute of
                Open Schooling (NIOS) Secondary examination in Class 10 and the
                Senior Secondary examination in Class 12. NIOS is the open
                schooling board set up by the Government of India, and its
                certificates are national school qualifications. We add what
                NIOS study alone does not give a student: daily live teaching,
                a timetable, teachers who follow each student's progress and
                full exam preparation.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  to="/apply-now#free-trial"
                  className="btn-primary inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 font-extrabold shadow-lg transition free-trial-cta trial-cta-no-hover"
                >
                  Book a free 2-week trial <ArrowRight size={18} />
                </Link>
                <Link
                  to="/apply-now#apply"
                  className="btn-secondary inline-flex items-center justify-center rounded-full px-7 py-4 font-extrabold transition hover:-translate-y-1 apply-2027-28-cta"
                >
                  Apply for 2027-28
                </Link>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-xl">
              <div className="absolute -inset-5 rounded-[3rem] bg-gradient-to-br from-blue-300/50 to-pink-200/50 blur-xl" />

              <div className="relative overflow-hidden rounded-[2.5rem] border-8 border-white bg-white shadow-2xl">
                <img
                  src="/assets/images/path-indian.jpg"
                  alt="Teenage student smiling while writing in a notebook"
                  className="h-[360px] w-full object-cover md:h-[470px]"
                />
              </div>

              <div className="absolute -left-5 top-10 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-xl md:-left-10">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-pink-100">
                  <Video className="text-pink-600" size={24} />
                </span>
                <span className="font-extrabold text-slate-800">
                  Live online classes
                  <small className="block text-xs font-semibold text-slate-500">
                    Nursery to Grade 12
                  </small>
                </span>
              </div>

              <div className="absolute -bottom-5 right-0 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-xl md:-right-8">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100">
                  <Star className="fill-amber-400 text-amber-500" size={23} />
                </span>
                <span className="font-extrabold text-slate-800">
                  Admissions open
                  <small className="block text-xs font-semibold text-slate-500">
                    2027-28
                  </small>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Families Choose NIOS */}
      <section className="bg-sky-50 py-16 md:py-20">
        <div className="academics-content mx-auto max-w-7xl px-5">
          <div className="mb-10 text-center">
            <span className="mb-3 inline-block rounded-full bg-sky-100 px-4 py-2 text-sm font-extrabold text-sky-800">
              Flexible learning
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 md:text-4xl">
              Why families choose NIOS with us
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {reasons.map((reason, index) => (
              <div
                key={reason}
                className="flex items-start gap-4 rounded-3xl border border-sky-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-sky-100 text-sky-700">
                  <CheckCircle2 size={23} />
                </span>
                <p className="pt-1 font-bold leading-7 text-slate-700">
                  {reason}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Subjects */}
      <section className="bg-emerald-50 py-14 md:py-16">
        <div className="academics-content mx-auto max-w-7xl px-5">
          <div className="flex flex-col items-start gap-6 rounded-3xl border border-emerald-100 bg-white p-7 shadow-sm md:flex-row md:items-center md:p-10">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-emerald-600 text-white">
              <BookOpen size={30} />
            </div>
            <div>
              <h2 className="mb-3 text-3xl font-extrabold text-slate-900">
                Subjects
              </h2>
              <p className="leading-8 text-slate-700">
                <strong>Subjects offered:</strong>{' '}
                <span className="rounded-lg bg-amber-50 px-2 py-1 font-semibold text-amber-900">
                  [PLACEHOLDER: confirm the NIOS subjects Edulectual K12 teaches
                  at Secondary and Senior Secondary, e.g. English, Hindi,
                  Mathematics, Science and Technology, Social Science, Physics,
                  Chemistry, Biology, Accountancy, Business Studies, Economics,
                  Computer Science.]
                </span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How We Teach */}
      <section className="bg-orange-50 py-16 md:py-20">
        <div className="academics-content mx-auto max-w-7xl px-5">
          <div className="mb-10 text-center">
            <span className="mb-3 inline-block rounded-full bg-orange-100 px-4 py-2 text-sm font-extrabold text-orange-800">
              Our approach
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 md:text-4xl">
              How we teach
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {teachingMethods.map((method, index) => (
              <div
                key={method}
                className="flex items-start gap-4 rounded-3xl bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-orange-100 text-orange-700">
                  {index === 0 && <Video size={23} />}
                  {index === 1 && <ClipboardCheck size={23} />}
                  {index === 2 && <FileText size={23} />}
                  {index === 3 && <BookOpen size={23} />}
                </span>
                <p className="pt-1 font-bold leading-7 text-slate-700">
                  {method}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Registration and After Class 12 */}
      <section className="bg-amber-50 py-16 md:py-20">
        <div className="academics-content mx-auto grid max-w-7xl gap-6 px-5 md:grid-cols-2">
          <div className="rounded-3xl bg-white p-7 shadow-sm md:p-9">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
              <ClipboardCheck size={27} />
            </div>
            <h3 className="mb-4 text-2xl font-extrabold text-slate-900">
              Registration and exams
            </h3>
            <p className="leading-8 text-slate-700">
              Students are registered with NIOS and sit their exams at NIOS
              exam centres. We guide families through registration, subject
              selection and exam dates.
            </p>
            <p className="mt-4 rounded-xl bg-amber-50 p-4 text-sm font-semibold leading-7 text-amber-900">
              [PLACEHOLDER: confirm whether NIOS registration and exam fees are
              paid separately, and whether Edulectual K12 is a NIOS study
              centre.]
            </p>
          </div>

          <div className="rounded-3xl bg-white p-7 shadow-sm md:p-9">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-700">
              <GraduationCap size={28} />
            </div>
            <h3 className="mb-4 text-2xl font-extrabold text-slate-900">
              After Class 12
            </h3>
            <p className="leading-8 text-slate-700">
              NIOS Senior Secondary students can apply to universities and
              colleges in India and abroad, and can sit entrance exams. Our
              teachers help students plan their next step.
            </p>
          </div>
        </div>
      </section>

      {/* Fees */}
      <section className="bg-white py-16 md:py-20">
        <div className="academics-content mx-auto max-w-7xl px-5">
          <div className="mb-8 text-center">
            <span className="mb-3 inline-block rounded-full bg-emerald-100 px-4 py-2 text-sm font-extrabold text-emerald-800">
              2027-28 academic year
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 md:text-4xl">
              Fees
            </h2>
          </div>

          <div className="mx-auto flex max-w-5xl flex-col gap-6 rounded-3xl border border-slate-100 bg-gradient-to-br from-sky-50 via-white to-emerald-50 p-7 shadow-sm md:flex-row md:items-center md:p-10">
            <div className="flex shrink-0 gap-3">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-100 text-2xl font-extrabold text-orange-700">
                ₹
              </span>
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-2xl font-extrabold text-emerald-700">
                $
              </span>
            </div>

            <div>
              <p className="text-lg leading-8 text-slate-700">
                2027-28 tuition on the Indian pathway is{' '}
                <strong className="font-extrabold text-slate-900">
                  ₹87,000
                </strong>{' '}
                a year for Grades 9–10 and{' '}
                <strong className="font-extrabold text-slate-900">
                  ₹92,000
                </strong>{' '}
                a year for Grades 11–12 in India. For international families
                (UK, US, Canada, Australia) it is{' '}
                <strong className="font-extrabold text-slate-900">
                  USD 3,500
                </strong>{' '}
                a year for Grades 9–10 and{' '}
                <strong className="font-extrabold text-slate-900">
                  USD 4,000
                </strong>{' '}
                a year for Grades 11–12. Gulf fees are on the fees page.
              </p>

              <Link
                to="/fees"
                className="mt-4 inline-flex items-center gap-2 font-extrabold text-blue-700 transition hover:gap-3"
              >
                See all fees <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Balancing Commitments */}
      <section className="bg-orange-50 py-14 md:py-16">
        <div className="academics-content mx-auto max-w-7xl px-5">
          <div className="flex flex-col items-start gap-6 rounded-3xl bg-white p-7 shadow-sm md:flex-row md:items-center md:p-10">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-orange-100 text-orange-700">
              <Clock size={30} />
            </div>
            <div>
              <h2 className="mb-3 text-2xl font-extrabold text-slate-900 md:text-3xl">
                Balancing study with other commitments
              </h2>
              <p className="leading-8 text-slate-700">
                Many NIOS students combine school with sport, arts or work
                experience. Our timetable and teacher support help them keep a
                steady pace.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-slate-50 py-16 md:py-20">
        <div className="academics-content mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-2">
          <div>
            <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-2 text-sm font-extrabold text-blue-800">
              <HelpCircle size={16} /> FAQ
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 md:text-4xl">
              Frequently asked questions
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              Still deciding? Explore more:
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              {exploreLinks.map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  className="rounded-full border border-blue-100 bg-white px-4 py-2 text-sm font-bold text-blue-800 shadow-sm transition hover:border-blue-400 hover:bg-blue-50"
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
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenFaq(openFaq === index ? -1 : index)
                  }
                  className="flex w-full items-center justify-between gap-4 p-5 text-left font-extrabold text-slate-900"
                  aria-expanded={openFaq === index}
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    size={20}
                    className={`shrink-0 transition-transform ${
                      openFaq === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {openFaq === index && (
                  <div className="border-t border-slate-100 px-5 pb-5 pt-4 leading-7 text-slate-600">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Admissions CTA */}
      <section className="bg-white px-5 py-16 md:py-20">
        <div className="academics-content mx-auto max-w-7xl">
          <div className="relative grid overflow-hidden rounded-[2rem] bg-gradient-to-br from-blue-800 via-indigo-800 to-purple-900 shadow-2xl lg:grid-cols-2">
            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-2xl" />

            <div className="relative z-10 p-8 text-white md:p-12 lg:p-14">
              <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-extrabold">
                <Sparkles size={16} /> Admissions open
              </span>

              <h2 className="mb-5 text-3xl font-extrabold leading-tight md:text-4xl">
                Admissions for 2027-28 are open
              </h2>

              <p className="leading-8 text-blue-100">
                Try a free 2-week trial class with our teachers, then apply
                when you are ready. The{' '}
                <strong className="text-white">₹999</strong> /{' '}
                <strong className="text-white">USD 12</strong> registration fee
                is waived during our launch.
              </p>

              <p className="mt-5 leading-8 text-blue-100">
                Annual fees from{' '}
                <strong className="text-white">₹71,000</strong> (India) /{' '}
                <strong className="text-white">USD 2,200</strong>{' '}
                (international families).
              </p>

              <Link
                to="/fees"
                className="mt-2 inline-flex items-center gap-2 font-extrabold text-white underline underline-offset-4"
              >
                See full fees <ArrowRight size={17} />
              </Link>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  to="/apply-now#free-trial"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-400 px-6 py-4 font-extrabold text-slate-900 shadow-lg transition free-trial-cta free-trial-cta-blue trial-cta-no-hover"
                >
                  Book a free 2-week trial <ArrowRight size={18} />
                </Link>
                <Link
                  to="/apply-now#apply"
                  className="inline-flex items-center justify-center rounded-full border-2 border-white/70 px-6 py-4 font-extrabold text-white transition hover:bg-white hover:text-blue-900 apply-2027-28-cta"
                >
                  Apply for 2027-28
                </Link>
              </div>
            </div>

            <div className="relative min-h-[300px] lg:min-h-full">
              <img
                src="/assets/images/family-india.jpg"
                alt="Family at home with a laptop and drawing activities"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-indigo-950/30 to-transparent lg:bg-gradient-to-r lg:from-indigo-900/20 lg:to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* Social Highlights */}
      <section className="bg-sky-50 py-14">
        <div className="academics-content mx-auto grid max-w-7xl gap-5 px-5 md:grid-cols-3">
          <div className="rounded-3xl bg-blue-100 p-7">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-white">
              <BookOpen size={24} />
            </div>
            <h3 className="text-xl font-extrabold text-blue-950">
              #Being Edulectual K12
            </h3>
            <p className="mt-2 text-blue-900">
              Flexible learning, meaningful progress.
            </p>
          </div>

          <div className="rounded-3xl bg-emerald-100 p-7">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-600 text-white">
              <Globe size={24} />
            </div>
            <h3 className="text-xl font-extrabold text-emerald-950">
              #Being Edulectual K12
            </h3>
            <p className="mt-2 text-emerald-900">
              Learning beyond the classroom.
            </p>
          </div>

          <div className="rounded-3xl bg-purple-100 p-7">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-600 text-white">
              <Users size={24} />
            </div>
            <h3 className="text-xl font-extrabold text-purple-950">
              #Being Edulectual K12
            </h3>
            <p className="mt-2 text-purple-900">
              Supporting every learner's journey.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SeniorSchool;