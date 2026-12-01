import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  Heart,
  Lightbulb,
  MessageCircle,
  ShieldCheck,
  Users,
  GraduationCap,
  CheckCircle2,
  Monitor,
  Star,
} from "lucide-react";

const ValuesAndEthos = () => {
  const values = [
    {
      title: "Learning first",
      description:
        "Every decision starts with whether it helps children learn. Technology, timetables and policies all serve that aim.",
      icon: <BookOpen size={26} />,
      color: "bg-blue-600",
    },
    {
      title: "Real teachers, real relationships",
      description:
        "Children learn best from adults who know them. Our classes are live, and teachers follow each learner's progress.",
      icon: <Heart size={26} />,
      color: "bg-pink-500",
    },
    {
      title: "Honesty",
      description:
        "We publish our curriculum, our fees and our policies clearly, and we only make claims we can back up.",
      icon: <Star size={26} />,
      color: "bg-amber-500",
    },
    {
      title: "Inclusion",
      description:
        "Children learn in different ways and at different speeds. We plan support for those who need it and stretch for those who are ready.",
      icon: <Users size={26} />,
      color: "bg-teal-600",
    },
    {
      title: "Partnership with parents",
      description:
        "Parents should always know how their child is doing and how to get help. We report regularly and answer questions quickly.",
      icon: <MessageCircle size={26} />,
      color: "bg-purple-600",
    },
    {
      title: "Safety and wellbeing",
      description:
        "A secure platform, sensible screen time and a respectful online community come before anything else.",
      icon: <ShieldCheck size={26} />,
      color: "bg-indigo-600",
    },
  ];

  const commitments = [
    "Same curriculum and standards in every country we serve.",
    "Fees set out openly on our fees page.",
    "A free 2-week trial, so families can judge our teaching for themselves.",
    "Regular parent feedback, reviewed every term.",
  ];

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      {/* Announcement banner */}
      <div className="bg-blue-700 px-4 py-3 text-center text-sm font-semibold text-white">
        Admissions for 2027-28 are open. Founding families save 25% when they
        enrol by 31 March 2027.{" "}
        <Link to="/fees" className="underline underline-offset-2 hover:text-blue-100">
          See fees and offers →
        </Link>
      </div>

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-sky-100 to-blue-200 px-6 py-16 md:px-8 md:py-20">
        <div className="mx-auto max-w-7xl">
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-slate-600">
            <Link to="/" className="hover:text-blue-700">Home</Link>
            <span className="mx-2">›</span>
            <Link to="/about" className="hover:text-blue-700">About</Link>
            <span className="mx-2">›</span>
            <span className="font-semibold text-blue-950">
              Mission, Vision and Values
            </span>
          </nav>

          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-sm font-bold uppercase tracking-wider text-blue-700">
                <Star size={17} /> Mission, Vision and Values
              </span>
              <h1 className="mb-6 text-4xl font-extrabold leading-tight text-blue-950 md:text-5xl">
                Our Mission, Vision and Online School Values
              </h1>
              <p className="text-lg leading-relaxed text-slate-700">
                A school's values only matter if you can see them in its classes.
                This page sets out what Edulectual K12 Online School is trying to
                do and the principles we use when we make decisions about
                teaching, timetables, fees and support.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  to="/apply-now#free-trial"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-7 py-3.5 font-bold text-white shadow-lg transition free-trial-cta trial-cta-no-hover"
                >
                  Book a free 2-week trial <ArrowRight size={18} />
                </Link>
                <Link
                  to="/apply-now#apply"
                  className="rounded-xl border-2 border-blue-700 px-7 py-3.5 font-bold text-blue-800 transition hover:bg-blue-700 hover:text-white apply-2027-28-cta apply-2027-28-cta-blue"
                >
                  Apply for 2027-28
                </Link>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-xl">
              <div className="absolute -inset-4 rounded-[2.5rem] bg-white/50" />
              <img
                src="/assets/images/girls-wave.jpg"
                alt="Two girls waving to their class on a laptop"
                className="relative h-[360px] w-full rounded-[2rem] object-cover shadow-xl md:h-[440px]"
              />
              <div className="absolute -bottom-5 left-4 rounded-2xl bg-white p-4 shadow-lg md:left-8">
                <div className="flex items-center gap-3">
                  <span className="rounded-xl bg-pink-100 p-3 text-pink-600">
                    <Monitor size={22} />
                  </span>
                  <div>
                    <p className="font-bold text-slate-900">Live online classes</p>
                    <p className="text-sm text-slate-600">Nursery to Grade 12</p>
                  </div>
                </div>
              </div>
              <div className="absolute -right-2 top-5 rounded-2xl bg-white p-4 shadow-lg md:-right-4">
                <p className="font-bold text-blue-700">Admissions open</p>
                <p className="text-sm text-slate-600">2027-28</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="bg-gradient-to-r from-emerald-50 to-teal-50 px-6 py-16 md:px-8 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2">
          <article className="rounded-3xl border border-slate-100 bg-white p-8 shadow-sm transition hover:shadow-lg md:p-10">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-white">
              <BookOpen size={27} />
            </div>
            <h2 className="mb-5 text-3xl font-bold text-blue-950">Our mission</h2>
            <p className="text-lg leading-relaxed text-slate-600">
              To give every child, wherever they live, a complete and well-taught
              school education online, with a recognised British or Indian
              qualification at the end of it.
            </p>
          </article>

          <article className="rounded-3xl border border-teal-100 bg-teal-700 p-8 text-white shadow-sm transition hover:shadow-lg md:p-10">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-teal-700">
              <Lightbulb size={27} />
            </div>
            <h2 className="mb-5 text-3xl font-bold">Our vision</h2>
            <p className="text-lg leading-relaxed text-teal-50">
              A world where a family's location, job or circumstances never
              decide the quality of a child's education.
            </p>
          </article>
        </div>
      </section>

      {/* Values */}
      <section className="bg-gradient-to-b from-orange-50/70 to-white px-6 py-16 md:px-8 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 text-center">
            <span className="mb-3 inline-flex rounded-full bg-orange-100 px-4 py-2 text-sm font-bold uppercase tracking-wider text-orange-700">
              What guides us
            </span>
            <h2 className="text-3xl font-bold text-blue-950 md:text-4xl">
              Our values
            </h2>
            <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-slate-600">
              The principles that shape our classrooms, decisions and
              relationships with every learner and family.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((value) => (
              <article
                key={value.title}
                className="group rounded-3xl border border-slate-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div
                  className={`mb-6 flex h-14 w-14 items-center justify-center rounded-2xl ${value.color} text-white shadow-sm transition group-hover:scale-105`}
                >
                  {value.icon}
                </div>
                <h3 className="mb-4 text-xl font-bold text-blue-950">
                  {value.title}
                </h3>
                <p className="leading-relaxed text-slate-600">
                  {value.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How we live our values */}
      <section className="bg-slate-50 px-6 py-16 md:px-8 md:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
          <div>
            <span className="mb-3 inline-flex rounded-full bg-blue-100 px-4 py-2 text-sm font-bold uppercase tracking-wider text-blue-700">
              Our actions
            </span>
            <h2 className="mb-6 text-3xl font-bold text-blue-950 md:text-4xl">
              How we live our values
            </h2>
            <p className="leading-relaxed text-slate-600">
              Our values are reflected in the everyday choices we make, from the
              way we deliver lessons to how we communicate with parents and
              support students.
            </p>
          </div>

          <div className="space-y-4">
            {commitments.map((commitment, index) => (
              <div
                key={commitment}
                className="flex items-start gap-4 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition hover:shadow-md md:p-6"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-700 text-white">
                  <CheckCircle2 size={21} />
                </span>
                <p className="pt-1 leading-relaxed text-slate-700">
                  {commitment}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* When we get it wrong */}
      <section className="px-6 py-16 md:px-8 md:py-20">
        <div className="mx-auto max-w-5xl">
          <div className="rounded-3xl border-l-4 border-amber-400 bg-amber-50 p-8 md:p-12">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-400 text-blue-950">
              <MessageCircle size={26} />
            </div>
            <h2 className="mb-6 text-3xl font-bold text-blue-950">
              When we get it wrong
            </h2>
            <p className="text-lg leading-relaxed text-slate-700">
              No school is perfect. If we fall short of these values, we want to
              hear about it. Tell your child's teacher or contact school
              leadership, and we will respond honestly and explain what we will
              change.
            </p>
          </div>
        </div>
      </section>

      {/* Explore more */}
      <section className="bg-orange-50 px-6 py-12 md:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-6 text-2xl font-bold text-blue-950">Explore more</h2>
          <div className="flex flex-wrap gap-3">
            {[
              ["About Edulectual K12", "/about"],
              ["Our leadership team", "/our-leaders"],
              ["Learning culture in our classes", "/learning-culture"],
              ["Inclusive and special education", "/special-education"],
            ].map(([label, href]) => (
              <Link
                key={href}
                to={href}
                className="rounded-full border border-orange-200 bg-white px-5 py-3 text-sm font-bold text-blue-700 transition hover:border-blue-300 hover:bg-blue-50"
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Admissions CTA */}
      <section className="px-6 py-16 md:px-8 md:py-20">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gradient-to-r from-blue-700 to-sky-500 p-8 text-white md:p-12">
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div>
              <h2 className="mb-5 text-3xl font-bold md:text-4xl">
                Admissions for 2027-28 are open
              </h2>
              <p className="mb-4 text-lg leading-relaxed text-blue-50">
                Try a free 2-week trial class with our teachers, then apply when
                you are ready. The <strong>₹999 / USD 12</strong> registration
                fee is waived during our launch.
              </p>
              <p className="mb-7 font-semibold">
                Annual fees from ₹71,000 (India) / USD 2,200 (international
                families).{" "}
                <Link to="/fees" className="underline underline-offset-2">
                  See full fees →
                </Link>
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/apply-now#free-trial"
                  className="rounded-xl bg-white px-7 py-3.5 font-bold text-blue-700 transition free-trial-cta free-trial-cta-blue trial-cta-no-hover"
                >
                  Book a free 2-week trial
                </Link>
                <Link
                  to="/apply-now#apply"
                  className="rounded-xl border-2 border-white px-7 py-3.5 font-bold text-white transition hover:bg-white hover:text-blue-700 apply-2027-28-cta"
                >
                  Apply for 2027-28
                </Link>
              </div>
            </div>
            <img
              src="/assets/images/boy-wave.jpg"
              alt="Boy waving to his online class"
              loading="lazy"
              className="h-64 w-full rounded-2xl object-cover shadow-xl md:h-80"
            />
          </div>
        </div>
      </section>

      {/* Shared footer is managed by the site's layout. */}
    </div>
  );
};

export default ValuesAndEthos;
