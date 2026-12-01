import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Plus,
  Minus,
  CheckCircle2,
  Send,
  RotateCcw,
  ArrowRight,
  Users,
  Gift,
  Share2,
  GraduationCap,
  Sparkles,
  MessageCircle,
  Clock,
  ShieldCheck,
  BadgeCheck,
} from "lucide-react";

import ReferParentImg1 from "../../assets/optimized/refer-page-image1.webp";
import ReferParentImg2 from "../../assets/optimized/refer-page-image2.webp";
import RewardImg from "../../assets/optimized/rewards.webp";

const ReferAParent = () => {
  const [isTermsOpen, setIsTermsOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [formMessage, setFormMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const referralBenefits = [
    "₹5,000 / USD 60 for both families",
    "Simple referral process",
    "Share with friends and relatives",
    "Help another family discover online learning",
  ];

  const steps = [
    {
      number: "01",
      title: "Get your referral code",
      description:
        "Current Edulectual K12 families can find their personal referral code on the parent dashboard or request one from the admissions team.",
      icon: Gift,
      color: "bg-blue-100 text-[#074D8D]",
    },
    {
      number: "02",
      title: "Share it",
      description:
        "Send your code to friends, relatives or colleagues who may be looking for a flexible, well-structured online school.",
      icon: Share2,
      color: "bg-emerald-100 text-emerald-700",
    },
    {
      number: "03",
      title: "They enrol",
      description:
        "When the referred child's place is confirmed and their first fee payment is made, the referral is complete.",
      icon: GraduationCap,
      color: "bg-amber-100 text-amber-700",
    },
    {
      number: "04",
      title: "You both get credit",
      description:
        "Both families receive a ₹5,000 / USD 60 credit against tuition fees.",
      icon: BadgeCheck,
      color: "bg-orange-100 text-orange-700",
    },
  ];

  const terms = [
    "The referred family must be new to Edulectual K12 Online School.",
    "The referral code must be provided during the application process to qualify for the programme.",
    "The referral is complete once the referred child's place is confirmed and their first fee payment is made.",
    "Both families receive a ₹5,000 / USD 60 tuition fee credit.",
    "The credit is applied against tuition fees and cannot be exchanged for cash. [PLACEHOLDER: confirm]",
    "Referral credit can be combined with other offers within the 35% overall discount cap. [PLACEHOLDER: confirm how the credit counts toward the cap]",
    "Any limit on the number of referrals is subject to confirmation. [PLACEHOLDER: confirm whether there is a cap]",
    "The referral programme is subject to the school's applicable admissions and fee policies.",
  ];

  const faqs = [
    {
      question: "How much is the referral reward?",
      answer:
        "Both the referring family and the new family receive a ₹5,000 / USD 60 tuition fee credit after a successful enrolment.",
    },
    {
      question: "When is the referral credit applied?",
      answer:
        "The credit is applied after the referred family's place is confirmed and their first fee payment is made. [PLACEHOLDER: confirm exact timing.]",
    },
    {
      question: "Can I refer more than one family?",
      answer:
        "[PLACEHOLDER: confirm whether there is a limit on the number of families you can refer.]",
    },
    {
      question: "Who can refer a family?",
      answer:
        "Any parent or guardian of a current Edulectual K12 learner can refer another family.",
    },
    {
      question: "Can the referral credit be exchanged for cash?",
      answer:
        "The credit is intended to be applied against tuition fees and cannot be exchanged for cash. [PLACEHOLDER: confirm.]",
    },
    {
      question: "Is there a referral reward amount for Gulf families?",
      answer:
        "The current published reward is ₹5,000 / USD 60 for each family. [PLACEHOLDER: AED amount for Gulf families.]",
    },
  ];

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!email.trim()) {
      setFormMessage("Please enter your registered email address.");
      return;
    }

    setFormMessage(
      "Thank you! Please contact the admissions team to request your referral code. [PLACEHOLDER: connect referral-code request form.]"
    );
  };

  const handleReset = () => {
    setEmail("");
    setFormMessage("");
  };

  return (
    <main className="min-h-screen bg-white font-sans text-gray-700 selection:bg-blue-100">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#F0F7FF] via-white to-[#FFF9E8]">
        <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-blue-100/60 blur-3xl" />
        <div className="absolute top-40 -right-24 h-80 w-80 rounded-full bg-yellow-100/60 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 pb-24 pt-12 lg:pt-16">
          <nav
            aria-label="Breadcrumb"
            className="mb-12 flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-[0.15em] text-gray-400"
          >
            <Link
              to="/"
              className="transition-colors hover:text-[#074D8D]"
            >
              Home
            </Link>
            <span>›</span>
            <span>Admissions &amp; Fees</span>
            <span>›</span>
            <span className="text-[#074D8D]">Refer a Family</span>
          </nav>

          <div className="grid items-center gap-14 lg:grid-cols-2">
            <div>
              <span className="mb-6 inline-flex items-center gap-2 rounded-full bg-blue-100 px-5 py-2 text-xs font-extrabold uppercase tracking-wider text-[#074D8D]">
                <Sparkles size={15} />
                Refer a Family
              </span>

              <h1 className="mb-7 text-4xl font-black leading-[1.08] tracking-tight text-[#074D8D] sm:text-5xl md:text-6xl xl:text-7xl">
                Refer a Family to Our Online School and You Both Get{" "}
                <span className="text-[#2563EB]">₹5,000</span> /{" "}
                <span className="text-[#2563EB]">USD 60</span>
              </h1>

              <p className="mb-9 max-w-2xl text-base leading-8 text-gray-600 sm:text-lg">
                If you know a family looking for a flexible, well-structured
                school, introduce them to Edulectual K12 Online School. When
                their child joins, both families receive a fee credit of{" "}
                <strong className="text-[#074D8D]">₹5,000 / USD 60</strong>.
                It is our way of thanking you for spreading the word.
              </p>

              <div className="mb-10 grid gap-3 sm:grid-cols-2">
                {referralBenefits.map((benefit, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 rounded-2xl border border-blue-50 bg-white/90 p-4 shadow-sm"
                  >
                    <CheckCircle2
                      size={21}
                      className="shrink-0 text-emerald-500"
                    />
                    <span className="text-xs font-extrabold leading-relaxed text-[#074D8D] sm:text-sm">
                      {benefit}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-4">
                <a
                  href="#referral-code"
                  className="group inline-flex items-center gap-3 rounded-xl bg-[#074D8D] px-7 py-4 text-xs font-black uppercase tracking-widest text-white shadow-xl transition-all hover:-translate-y-1 hover:bg-[#063d70]"
                >
                  Get My Referral Code
                  <ArrowRight
                    size={17}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </a>

                <Link
                  to="/apply-now#free-trial"
                  className="inline-flex items-center gap-2 rounded-xl border-2 border-[#074D8D] bg-white px-7 py-4 text-xs font-black uppercase tracking-widest text-[#074D8D] transition-all free-trial-cta free-trial-cta-blue trial-cta-no-hover"
                >
                  Book a Free 2-Week Trial
                </Link>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-xl">
              <div className="absolute inset-5 rotate-6 rounded-[3rem] bg-[#FFC107]/30" />

              <div className="relative overflow-hidden rounded-[2.5rem] border-8 border-white shadow-2xl">
                <img
                  src={ReferParentImg1}
                  alt="Families discovering flexible online education"
                  className="h-[390px] w-full object-cover sm:h-[510px]"
                  fetchPriority="high"
                />
              </div>

              <div className="absolute -left-3 top-12 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-xl sm:-left-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-pink-100 text-pink-600">
                  <Users size={24} />
                </div>
                <div>
                  <p className="text-sm font-black text-[#074D8D]">
                    Live online classes
                  </p>
                  <p className="text-xs text-gray-500">Nursery to Grade 12</p>
                </div>
              </div>

              <div className="absolute -right-2 bottom-10 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-xl sm:-right-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
                  <Gift size={24} />
                </div>
                <div>
                  <p className="text-sm font-black text-[#074D8D]">
                    ₹5,000 / USD 60
                  </p>
                  <p className="text-xs text-gray-500">Credit for both families</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Referral code form */}
      <section
        id="referral-code"
        className="scroll-mt-24 bg-white px-6 py-20"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="mb-4 inline-block text-xs font-black uppercase tracking-[0.2em] text-[#2563EB]">
              Start referring
            </span>

            <h2 className="mb-6 text-3xl font-black leading-tight text-[#074D8D] sm:text-4xl">
              Get Your Unique Referral Code
            </h2>

            <p className="mb-6 max-w-xl text-base leading-8 text-gray-500">
              Current Edulectual K12 families can find their personal referral
              code on the parent dashboard or request one from the admissions
              team.
            </p>

            <div className="rounded-2xl border border-amber-100 bg-amber-50 p-5">
              <div className="flex items-start gap-3">
                <MessageCircle
                  size={22}
                  className="mt-1 shrink-0 text-amber-600"
                />
                <p className="text-sm leading-7 text-gray-600">
                  Not sure where to find your code? Contact our admissions team
                  and they can guide you through the process.
                </p>
              </div>
            </div>

            <Link
              to="/contact"
              className="mt-6 inline-flex items-center gap-2 font-extrabold text-[#074D8D] hover:text-blue-600"
            >
              Contact admissions <ArrowRight size={17} />
            </Link>
          </div>

          <div className="relative overflow-hidden rounded-[2rem] border border-gray-100 bg-white p-7 shadow-[0_25px_70px_rgba(7,77,141,0.10)] sm:p-10">
            <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-blue-50" />

            <div className="relative">
              <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-[#074D8D]">
                <Send size={25} />
              </div>

              <h3 className="mb-2 text-xl font-black text-[#074D8D]">
                Request Your Referral Code
              </h3>

              <p className="mb-7 text-sm leading-6 text-gray-500">
                Enter the email address registered with Edulectual K12.
              </p>

              <form onSubmit={handleSubmit}>
                <label
                  htmlFor="referral-email"
                  className="mb-3 block text-[11px] font-black uppercase tracking-widest text-gray-500"
                >
                  Registered Primary Email *
                </label>

                <input
                  id="referral-email"
                  type="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    setFormMessage("");
                  }}
                  placeholder="example@mail.com"
                  required
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-5 py-4 text-sm outline-none transition-all placeholder:text-gray-400 focus:border-[#074D8D] focus:bg-white focus:ring-4 focus:ring-blue-50"
                />

                <p className="mt-4 text-xs italic leading-6 text-gray-400">
                  Enter your registered email address to request your unique
                  referral code. You can then share it with friends, relatives,
                  or colleagues who are looking for an online school.
                </p>

                {formMessage && (
                  <p
                    role="status"
                    className="mt-4 rounded-xl bg-blue-50 p-3 text-sm leading-6 text-[#074D8D]"
                  >
                    {formMessage}
                  </p>
                )}

                <div className="mt-7 flex flex-wrap gap-3">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#5D5DFF] px-5 py-4 text-xs font-black uppercase tracking-widest text-white shadow-lg transition-all hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <Send size={15} />
                    Submit
                  </button>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-5 py-4 text-xs font-black uppercase tracking-widest text-gray-500 transition-all hover:bg-gray-50"
                  >
                    <RotateCcw size={15} />
                    Reset
                  </button>
                </div>
              </form>

              <p className="mt-5 text-[10px] leading-5 text-gray-400">
                [PLACEHOLDER: connect this form to the referral-code request
                workflow before publishing.]
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-[#F0F7FF] px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="mb-4 inline-block rounded-full bg-blue-100 px-5 py-2 text-[11px] font-black uppercase tracking-widest text-[#074D8D]">
              Four simple steps
            </span>

            <h2 className="text-3xl font-black text-[#074D8D] sm:text-4xl">
              How the Referral Programme Works
            </h2>

            <p className="mt-5 text-base leading-7 text-gray-500">
              Share your experience with another family and both families can
              benefit from a tuition fee credit.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.number}
                  className="group relative rounded-3xl border border-blue-50 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="mb-7 flex items-center justify-between">
                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-2xl ${step.color}`}
                    >
                      <Icon size={25} />
                    </div>

                    <span className="text-4xl font-black text-gray-100">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="mb-4 text-lg font-black text-[#074D8D]">
                    {step.title}
                  </h3>

                  <p className="text-sm leading-7 text-gray-500">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Who can refer */}
      <section className="bg-white px-6 py-24">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-14 md:flex-row">
          <div className="w-full md:w-1/2">
            <img
              src={ReferParentImg2}
              alt="Parents sharing their online school experience"
              loading="lazy"
              className="h-[350px] w-full rounded-[2.5rem] object-cover shadow-2xl sm:h-[450px]"
            />
          </div>

          <div className="w-full md:w-1/2">
            <span className="mb-4 inline-block text-xs font-black uppercase tracking-[0.2em] text-[#2563EB]">
              Our community
            </span>

            <h2 className="mb-7 text-3xl font-black leading-tight text-[#074D8D] sm:text-4xl">
              Who Can <span className="text-[#FFC107]">Refer?</span>
              <br />
              Our Edulectual K12 Families.
            </h2>

            <p className="text-base leading-8 text-gray-500">
              Any parent or guardian of a current Edulectual K12 learner can
              refer another family. If you know someone who could benefit from
              flexible, structured online learning, share your referral code
              with them.
            </p>

            <p className="mt-5 text-base leading-8 text-gray-500">
              There is no limit on how many families you refer{" "}
              <span className="font-bold text-[#074D8D]">
                [PLACEHOLDER: confirm whether there is a cap].
              </span>
            </p>

            <div className="mt-8 flex items-start gap-4 rounded-2xl bg-blue-50 p-5">
              <Users className="mt-1 shrink-0 text-[#074D8D]" size={24} />
              <p className="text-sm font-bold leading-7 text-[#074D8D]">
                Your recommendation could help another family find an online
                school that works for their child and their lifestyle.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why families refer */}
      <section className="bg-[#FFF9E8] px-6 py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
          <div className="order-2 md:order-1">
            <span className="mb-4 inline-block text-xs font-black uppercase tracking-[0.2em] text-amber-600">
              Word of mouth matters
            </span>

            <h2 className="mb-7 text-3xl font-black leading-tight text-[#074D8D] sm:text-4xl">
              Why Families <span className="text-[#E5A900]">Refer</span> Us
            </h2>

            <div className="space-y-5 text-base leading-8 text-gray-600">
              <p>
                Parents tell their friends when something works. If online
                school has made your family's life easier, perhaps after a
                move, alongside a sport or because your child learns better at
                home, someone you know may need the same option.
              </p>

              <p>
                If Edulectual K12 has been the right choice for your family,
                your recommendation can help another family discover a learning
                environment that fits their needs.
              </p>
            </div>

            <div className="mt-8 rounded-2xl border border-amber-100 bg-white p-5">
              <p className="text-sm font-black uppercase leading-7 tracking-wider text-[#074D8D]">
                Share your experience. Help another family. Get ₹5,000 / USD
                60 credit each.
              </p>
            </div>
          </div>

          <div className="order-1 md:order-2">
            <img
              src={RewardImg}
              alt="Edulectual K12 referral programme reward"
              loading="lazy"
              className="h-[320px] w-full rounded-[2.5rem] object-cover shadow-2xl sm:h-[420px]"
            />
          </div>
        </div>
      </section>

      {/* Terms and FAQs */}
      <section className="bg-white px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 text-center">
            <span className="mb-4 inline-block text-xs font-black uppercase tracking-[0.2em] text-[#2563EB]">
              Good to know
            </span>

            <h2 className="text-3xl font-black text-[#074D8D] sm:text-4xl">
              Terms &amp; Frequently Asked Questions
            </h2>
          </div>

          <div className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm">
            <button
              type="button"
              aria-expanded={isTermsOpen}
              aria-controls="referral-terms-content"
              onClick={() => setIsTermsOpen(!isTermsOpen)}
              className="flex w-full items-center justify-between gap-5 p-6 text-left transition-colors hover:bg-gray-50 sm:p-8"
            >
              <span className="text-sm font-black uppercase tracking-widest text-[#074D8D] sm:text-base">
                Referral Terms &amp; Conditions and FAQs
              </span>

              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-all ${
                  isTermsOpen
                    ? "rotate-180 bg-[#074D8D] text-white"
                    : "bg-blue-50 text-[#074D8D]"
                }`}
              >
                {isTermsOpen ? <Minus size={20} /> : <Plus size={20} />}
              </span>
            </button>

            {isTermsOpen && (
              <div
                id="referral-terms-content"
                className="border-t border-gray-100 p-6 sm:p-8"
              >
                <div className="mb-12">
                  <h3 className="mb-6 text-xl font-black text-[#074D8D]">
                    Terms in Brief
                  </h3>

                  <div className="grid gap-4 md:grid-cols-2">
                    {terms.map((term, index) => (
                      <div
                        key={index}
                        className="flex items-start gap-4 rounded-2xl border border-gray-100 bg-gray-50/70 p-5"
                      >
                        <div className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                          <CheckCircle2 size={15} />
                        </div>

                        <p className="text-sm leading-7 text-gray-600">
                          {term}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t border-gray-100 pt-10">
                  <h3 className="mb-7 text-xl font-black text-[#074D8D]">
                    Frequently Asked Questions
                  </h3>

                  <div className="grid gap-5 md:grid-cols-2">
                    {faqs.map((faq, index) => (
                      <div
                        key={index}
                        className="rounded-2xl border border-gray-100 bg-gray-50/70 p-6"
                      >
                        <h4 className="mb-3 font-black leading-6 text-[#074D8D]">
                          {faq.question}
                        </h4>

                        <p className="text-sm leading-7 text-gray-500">
                          {faq.answer}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <p className="mt-5 text-center text-xs leading-6 text-gray-400">
            Referral programme details are subject to confirmation of the
            placeholders shown above and the school's final referral policy.
          </p>
        </div>
      </section>

      {/* Explore more */}
      <section className="bg-[#F0F7FF] px-6 py-16">
        <div className="mx-auto max-w-7xl text-center">
          <h2 className="mb-4 text-2xl font-black text-[#074D8D]">
            Still Deciding?
          </h2>

          <p className="mb-8 text-sm text-gray-500">
            Explore more about Edulectual K12 and our admissions process.
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            {[
              { label: "Fees and 2027-28 Offers", to: "/fees" },
              { label: "How to Apply", to: "/apply-now" },
              { label: "How Online School Works", to: "/how-it-works" },
              { label: "Contact Admissions", to: "/contact" },
            ].map((item) => (
              <Link
                key={item.label}
                to={item.to}
                className="rounded-full border border-blue-100 bg-white px-5 py-3 text-xs font-extrabold text-[#074D8D] shadow-sm transition-all hover:-translate-y-1 hover:border-[#074D8D] hover:shadow-md"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-6 py-20">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-[#074D8D] px-7 py-16 shadow-2xl sm:px-14 sm:py-20 lg:px-20">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-blue-400/20 blur-2xl" />
          <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-[#FFC107]/20 blur-2xl" />

          <div className="relative z-10 grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-2 text-xs font-black uppercase tracking-widest text-amber-300">
                <Clock size={15} />
                Admissions Open
              </span>

              <h2 className="mb-7 text-3xl font-black leading-tight text-white sm:text-4xl md:text-5xl">
                Admissions for{" "}
                <span className="text-[#FFC107]">2027-28</span> Are Open
              </h2>

              <p className="mb-6 max-w-2xl text-base leading-8 text-blue-100">
                Try a free 2-week trial class with our teachers, then apply
                when you are ready. The ₹999 / USD 12 registration fee is
                waived during our launch.
              </p>

              <p className="mb-8 text-sm font-bold leading-7 text-white">
                Annual fees from{" "}
                <span className="text-[#FFC107]">₹71,000</span> (India) /{" "}
                <span className="text-[#FFC107]">USD 2,200</span>{" "}
                (international families).
                <Link
                  to="/fees"
                  className="ml-2 inline-flex items-center gap-1 text-amber-300 underline underline-offset-4 transition-colors hover:text-white"
                >
                  See full fees <ArrowRight size={15} />
                </Link>
              </p>

              <div className="flex flex-wrap gap-4">
                <Link
                  to="/apply-now#free-trial"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#FFC107] px-7 py-4 text-xs font-black uppercase tracking-widest text-[#074D8D] shadow-xl transition-all free-trial-cta free-trial-cta-blue trial-cta-no-hover"
                >
                  Book a Free 2-Week Trial
                  <ArrowRight size={16} />
                </Link>

                <Link
                  to="/apply-now#apply"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-7 py-4 text-xs font-black uppercase tracking-widest text-[#074D8D] shadow-xl transition-all hover:-translate-y-1 hover:bg-blue-50 apply-2027-28-cta apply-2027-28-cta-blue"
                >
                  Apply for 2027-28
                </Link>
              </div>
            </div>

            <div className="hidden lg:col-span-4 lg:block">
              <div className="rounded-[2rem] border border-white/20 bg-white/10 p-7 backdrop-blur-sm">
                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FFC107] text-[#074D8D]">
                  <Gift size={32} />
                </div>

                <h3 className="mb-3 text-xl font-black text-white">
                  Share the opportunity
                </h3>

                <p className="text-sm leading-7 text-blue-100">
                  Introduce a family to Edulectual K12 and help them discover
                  flexible online learning.
                </p>

                <div className="mt-6 flex items-center gap-3 border-t border-white/20 pt-5">
                  <ShieldCheck className="text-[#FFC107]" size={25} />
                  <span className="text-xs font-bold text-white">
                    A thank-you credit for both families
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ReferAParent;