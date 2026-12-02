import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  GraduationCap,
  HeartHandshake,
  Lightbulb,
  Monitor,
  Users,
} from "lucide-react";

export default function SpecialEducation() {
  const supportSteps = [
    {
      title: "Understanding your child",
      description:
        "We review any existing reports and talk with parents and, if useful, your child. Where needed, we may suggest an assessment by a qualified professional.",
    },
    {
      title: "A learning support plan",
      description:
        "Together we agree a plan with clear goals and the adjustments your child will receive in class.",
    },
    {
      title: "In the online classroom",
      description: "",
      bullets: [
        "Instructions given in short steps and repeated in writing.",
        "Extra time for tasks and flexible ways to show learning.",
        "Seating in smaller breakout groups when helpful.",
        "Captions, adjustable text size and use of assistive tools.",
      ],
    },
    {
      title: "Remedial and small-group sessions",
      description:
        "Short, focused sessions to strengthen reading, writing or maths skills.",
      placeholder: "Confirm availability and any extra cost.",
    },
    {
      title: "Review",
      description:
        "We review the plan each term with parents and adjust it as your child grows.",
    },
  ];

  const faqs = [
    {
      question: "Can my child with dyslexia join?",
      answer:
        "Usually, yes. We will discuss your child's needs and agree a support plan before they start.",
    },
    {
      question: "Do you offer one-to-one support?",
      answer: "Please contact the inclusion team to confirm whether one-to-one support is available and what it costs.",
    },
    {
      question: "Can my child get extra time in board exams?",
      answer:
        "Access arrangements are approved by Pearson or NIOS under their rules. We help you apply.",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white text-gray-800">
      {/* Announcement */}
      <div className="bg-blue-700 px-4 py-3 text-center text-sm font-semibold text-white">
        Admissions for 2027-28 are open. Founding families save 25% when they
        enrol by 31 March 2027.{" "}
        <Link to="/fees" className="underline underline-offset-2">
          See fees and offers →
        </Link>
      </div>

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-r from-blue-100 via-sky-100 to-blue-200 py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-sm font-bold text-blue-700">
                <HeartHandshake size={18} /> Special Education
              </div>
              <h1 className="mb-6 text-4xl font-bold leading-tight text-gray-900 md:text-5xl">
                Special Needs and Inclusive Education at Our Online School
              </h1>
              <p className="text-lg leading-relaxed text-gray-700">
                Every child deserves to be taught in a way that works for them.
                At Edulectual K12 Online School, our inclusion team works with
                families, teachers and, where needed, outside specialists to
                support children with special educational needs (SEN) and other
                learning differences. For some children, learning online at home
                is itself a real help: fewer distractions, a familiar space and
                lessons they can revisit.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  to="/apply-now#free-trial"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-7 py-3 font-bold text-white shadow transition free-trial-cta trial-cta-no-hover"
                >
                  Book a free 2-week trial <ArrowRight size={18} />
                </Link>
                <Link
                  to="/contact#enquiry"
                  className="rounded-xl border-2 border-blue-600 px-7 py-3 font-bold text-blue-700 transition hover:bg-blue-600 hover:text-white"
                >
                  Talk to our inclusion team
                </Link>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-xl">
              <div className="absolute -inset-4 rounded-[2.5rem] bg-white/50" />
              <img
                src="/assets/images/parent-help-2.jpg"
                alt="Father helping his daughter with schoolwork"
                className="relative h-[360px] w-full rounded-[2rem] object-cover shadow-xl md:h-[440px]"
              />
              <div className="absolute -bottom-5 left-4 rounded-2xl bg-white p-4 shadow-lg md:left-8">
                <div className="flex items-center gap-3">
                  <span className="rounded-xl bg-pink-100 p-3 text-pink-700">
                    <Monitor size={22} />
                  </span>
                  <div>
                    <p className="font-bold">Live online classes</p>
                    <p className="text-sm text-gray-600">Nursery to Grade 12</p>
                  </div>
                </div>
              </div>
              <div className="absolute -right-2 top-5 rounded-2xl bg-white p-4 shadow-lg md:-right-4">
                <p className="font-bold text-blue-700">Admissions open</p>
                <p className="text-sm text-gray-600">2027-28</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="border-b bg-white">
        <div className="container mx-auto flex items-center gap-2 px-4 py-4 text-sm text-gray-600">
          <Link to="/" className="hover:text-blue-600">Home</Link>
          <span>›</span>
          <span>Programmes</span>
          <span>›</span>
          <span className="font-semibold text-blue-700">Special Education</span>
        </div>
      </nav>

      <main className="container mx-auto px-4 py-14 md:py-16">
        <div className="mx-auto max-w-6xl">
          {/* Who we support */}
          <section className="mb-16 rounded-3xl bg-blue-50 p-7 md:p-10">
            <div className="mb-5 inline-flex rounded-2xl bg-blue-600 p-3 text-white">
              <Users size={26} />
            </div>
            <h2 className="mb-5 text-3xl font-bold text-blue-950">
              Who we support
            </h2>
            <p className="mb-4 leading-relaxed text-gray-700">
              We welcome enquiries about children with, for example, dyslexia and
              other specific learning difficulties, attention difficulties,
              autism, speech and language needs, anxiety, or physical and medical
              conditions. Before enrolment, we talk with you to understand your
              child's needs and whether we can meet them well.
            </p>
            <p className="text-gray-700">
              <strong>Support eligibility:</strong>{" "}
              <span className="font-semibold text-amber-800">
                [PLACEHOLDER: confirm the range of needs the team can currently
                support.]
              </span>
            </p>
          </section>

          {/* How support works */}
          <section className="mb-16">
            <div className="mb-9 text-center">
              <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-bold text-green-800">
                <Lightbulb size={18} /> Our support process
              </span>
              <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
                How support works
              </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {supportSteps.map((step, index) => (
                <article
                  key={step.title}
                  className={`rounded-2xl border border-gray-100 p-6 shadow-sm ${
                    index === 2 ? "md:col-span-2" : ""
                  }`}
                >
                  <div className="mb-4 flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-600 text-lg font-bold text-white">
                      {index + 1}
                    </span>
                    <h3 className="pt-1 text-xl font-bold text-gray-900">
                      {step.title}
                    </h3>
                  </div>
                  {step.description && (
                    <p className="leading-relaxed text-gray-700">
                      {step.description}
                    </p>
                  )}
                  {step.bullets && (
                    <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                      {step.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-3 text-gray-700">
                          <CheckCircle2
                            size={20}
                            className="mt-0.5 shrink-0 text-green-600"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {step.placeholder && (
                    <p className="mt-4 rounded-xl bg-amber-50 p-4 text-sm font-semibold text-amber-900">
                      [PLACEHOLDER: {step.placeholder}]
                    </p>
                  )}
                </article>
              ))}
            </div>
          </section>

          {/* Exams and parents */}
          <section className="mb-16 grid gap-6 md:grid-cols-2">
            <article className="rounded-3xl bg-yellow-50 p-7 md:p-8">
              <div className="mb-5 inline-flex rounded-2xl bg-yellow-500 p-3 text-white">
                <BookOpen size={26} />
              </div>
              <h2 className="mb-5 text-2xl font-bold text-yellow-950">
                Exams and access arrangements
              </h2>
              <p className="leading-relaxed text-gray-700">
                For Pearson Edexcel and NIOS exams, eligible students may be able
                to receive access arrangements such as extra time or a reader.
                These are approved by the exam board under its own rules, and we
                help families gather the evidence needed.
              </p>
            </article>

            <article className="rounded-3xl bg-purple-50 p-7 md:p-8">
              <div className="mb-5 inline-flex rounded-2xl bg-purple-600 p-3 text-white">
                <HeartHandshake size={26} />
              </div>
              <h2 className="mb-5 text-2xl font-bold text-purple-950">
                Working with parents
              </h2>
              <p className="leading-relaxed text-gray-700">
                Parents know their child best. We share progress often and agree
                strategies you can use at home.
              </p>
            </article>
          </section>

          {/* FAQ */}
          <section className="mb-16 rounded-3xl bg-indigo-50 p-7 md:p-10">
            <div className="mb-8">
              <span className="mb-3 inline-flex rounded-full bg-indigo-100 px-4 py-2 text-sm font-bold text-indigo-700">
                FAQ
              </span>
              <h2 className="text-3xl font-bold text-indigo-950">
                Frequently asked questions
              </h2>
            </div>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <details
                  key={faq.question}
                  open={index === 0}
                  className="rounded-2xl bg-white p-5 shadow-sm"
                >
                  <summary className="cursor-pointer text-lg font-bold text-gray-900">
                    {faq.question}
                  </summary>
                  <p className="mt-3 leading-relaxed text-gray-700">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/who-should-register" className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-blue-700 shadow-sm hover:bg-blue-100">
                Who online school suits
              </Link>
              <Link to="/how-it-works" className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-blue-700 shadow-sm hover:bg-blue-100">
                How online school works
              </Link>
              <Link to="/resources" className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-blue-700 shadow-sm hover:bg-blue-100">
                Learner support and resources
              </Link>
              <Link to="/contact" className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-blue-700 shadow-sm hover:bg-blue-100">
                Contact the inclusion team
              </Link>
            </div>
          </section>

          {/* Admissions CTA */}
          <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 to-sky-500 p-8 text-white md:p-12">
            <div className="grid items-center gap-8 lg:grid-cols-2">
              <div>
                <h2 className="mb-5 text-3xl font-bold md:text-4xl">
                  Admissions for 2027-28 are open
                </h2>
                <p className="mb-4 text-lg leading-relaxed text-blue-50">
                  Try a free 2-week trial class with our teachers, then apply
                  when you are ready. The{" "}
                  <strong>₹999 / USD 12</strong> registration fee is waived
                  during our launch.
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
                    className="rounded-xl bg-white px-7 py-3 font-bold text-blue-700 transition free-trial-cta free-trial-cta-blue trial-cta-no-hover"
                  >
                    Book a free 2-week trial
                  </Link>
                  <Link
                    to="/apply-now#apply"
                    className="rounded-xl border-2 border-white px-7 py-3 font-bold text-white transition hover:bg-white hover:text-blue-700 apply-2027-28-cta"
                  >
                    Apply for 2027-28
                  </Link>
                </div>
              </div>
              <img
                src="/assets/images/boy-tablet.jpg"
                alt="Boy joining an online class from home on a laptop"
                loading="lazy"
                className="h-64 w-full rounded-2xl object-cover shadow-xl md:h-80"
              />
            </div>
          </section>
        </div>
      </main>

      {/* Footer contact details are intentionally linked to the shared site footer. */}
    </div>
  );
}
