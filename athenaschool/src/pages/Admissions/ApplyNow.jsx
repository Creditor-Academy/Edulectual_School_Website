
import React from "react";
import AdmissionsCTA from "../../components/AdmissionsCTA";
import {
  FileText,
  Users,
  Clock,
  CheckCircle,
  Package,
  Download,
  ArrowRight,
  GraduationCap,
  Star,
  Globe,
  Phone,
  Mail,
  MapPin,
  Youtube,
  Linkedin,
  BookOpen,
  Laptop,
} from "lucide-react";

const dates = [
  {
    date: "31 March 2027",
    title: "Founding-Family Deadline",
    description:
      "Get 25% off year-one tuition, fees locked for 3 years and founding-family benefits. Available for the first 200 students.",
    color: "bg-[#1660D9]",
  },
  {
    date: "31 May 2027",
    title: "India and Gulf Early-Bird Deadline",
    description:
      "Families applying from India and the Gulf can receive 15% off tuition fees by applying before the early-bird deadline.",
    color: "bg-[#0D7F7A]",
  },
  {
    date: "31 July 2027",
    title: "International Early-Bird Deadline",
    description:
      "Families from the UK, US, Canada and Australia can receive 15% off tuition fees before the early-bird deadline.",
    color: "bg-[#7C5CE0]",
  },
  {
    date: "During Launch",
    title: "Free Trial and Registration",
    description:
      "Enjoy a free 2-week trial class and a waived ₹999 / USD 12 registration fee during our launch period.",
    color: "bg-[#E8590C]",
  },
];

const steps = [
  {
    number: 1,
    title: "Book a Free Trial or Call",
    description:
      "Book a free 2-week trial or demo class so your child can experience live lessons, or schedule a short call with our admissions team to discuss the pathways.",
    icon: Clock,
    color: "#1660D9",
  },
  {
    number: 2,
    title: "Complete the Application Form",
    description:
      "Fill in the online application form with your child's details, current grade and preferred pathway. There is no registration fee during our launch.",
    icon: FileText,
    color: "#0D7F7A",
  },
  {
    number: 3,
    title: "Placement Check",
    description:
      "We use a short online assessment to help place your child in the right class according to their learning level. Placement-test requirements are subject to confirmation.",
    icon: CheckCircle,
    color: "#F5B400",
  },
  {
    number: 4,
    title: "Offer and Payment",
    description:
      "We confirm your child's place by email. You can then pay the tuition fees, with any applicable discounts already applied.",
    icon: Package,
    color: "#E8590C",
  },
  {
    number: 5,
    title: "Get Set Up",
    description:
      "Receive your login details for the Athena AI School learning platform and your timetable according to your region.",
    icon: Laptop,
    color: "#7C5CE0",
  },
  {
    number: 6,
    title: "First Day of Class",
    description:
      "Your child joins their online class, meets their teacher and begins their learning journey with Athena AI School.",
    icon: GraduationCap,
    color: "#B4237A",
  },
];

const documents = [
  "Child's birth certificate.",
  "Photo ID for the parent or guardian and the child (for example Aadhaar, Emirates ID or passport).",
  "The most recent school report, if your child has attended school.",
  "A transfer or leaving certificate, if your child is moving from another school.",
];

const faqs = [
  {
    question: "When do admissions for 2027-28 close?",
    answer:
      "Founding-family places close on 31 March 2027. Early-bird pricing ends on 31 May 2027 for India and the Gulf, and 31 July 2027 for the UK, US, Canada and Australia. The final admission closing date is subject to confirmation.",
  },
  {
    question: "Can we apply mid-year?",
    answer:
      "Mid-year admission availability and eligibility are subject to confirmation from the admissions team.",
  },
  {
    question: "Is there an application fee?",
    answer:
      "No. The ₹999 / USD 12 registration fee is waived during our launch period.",
  },
  {
    question: "Can we apply from outside India?",
    answer:
      "Yes. We accept families from India, the UAE, Qatar, Oman, Kuwait, Bahrain, the UK, Australia, the US and Canada.",
  },
];

const QuickInfo = ({ icon: Icon, title, description }) => (
  <div className="group rounded-3xl border border-blue-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
      <Icon size={28} />
    </div>
    <h3 className="mb-2 text-lg font-bold text-[#14215B]">{title}</h3>
    <p className="text-sm leading-7 text-slate-600">{description}</p>
  </div>
);

const TimelineItem = ({ item, index }) => (
  <div className="relative flex gap-5 md:gap-7">
    {index !== dates.length - 1 && (
      <div className="absolute left-[23px] top-12 h-[calc(100%+16px)] w-0.5 bg-blue-100" />
    )}

    <div
      className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white shadow-sm ${item.color}`}
    >
      <Star size={20} />
    </div>

    <div className="pb-8">
      <span className="mb-2 inline-block rounded-full bg-blue-50 px-3 py-1 text-sm font-bold text-blue-700">
        {item.date}
      </span>
      <h3 className="mb-2 text-xl font-bold text-[#14215B]">
        {item.title}
      </h3>
      <p className="leading-7 text-slate-600">{item.description}</p>
    </div>
  </div>
);

const StepCard = ({ step }) => {
  const Icon = step.icon;

  return (
    <div className="relative rounded-3xl border border-slate-100 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div
        className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl text-white"
        style={{ backgroundColor: step.color }}
      >
        <Icon size={26} />
      </div>

      <div
        className="absolute right-6 top-6 flex h-10 w-10 items-center justify-center rounded-full bg-slate-50 font-bold text-slate-500"
      >
        {step.number}
      </div>

      <h3 className="mb-3 text-xl font-bold text-[#14215B]">
        {step.title}
      </h3>

      <p className="text-sm leading-7 text-slate-600">
        {step.description}
      </p>
    </div>
  );
};

const ApplyNow = () => {
  return (
    <div className="min-h-screen overflow-hidden bg-white text-slate-700">



     

      <main>

        {/* HERO */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#F0F7FF] via-white to-[#E9F3FF] py-16 md:py-24">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-blue-200/40 blur-3xl" />
          <div className="absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-yellow-200/30 blur-3xl" />

          <div className="relative mx-auto max-w-7xl px-4 md:px-8">

            {/* Breadcrumb */}
            <div className="mb-8 text-sm text-slate-500">
              <a href="/" className="hover:text-blue-600">Home</a>
              <span className="mx-2">›</span>
              <span>Admissions & Fees</span>
              <span className="mx-2">›</span>
              <span className="font-semibold text-blue-600">How to Apply</span>
            </div>

            <div className="grid items-center gap-12 lg:grid-cols-2">

              {/* Hero Content */}
              <div>
                <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-2 text-sm font-bold text-blue-700">
                  <Star size={16} fill="currentColor" />
                  How to Apply
                </span>

                <h1 className="text-4xl font-bold leading-tight text-[#14215B] md:text-5xl lg:text-6xl">
                  Online School Admission{" "}
                  <span className="text-blue-600">2027-28</span>: How to Apply
                </h1>

                <p className="mt-6 text-lg leading-8 text-slate-600">
                  Admissions for the 2027-28 academic year at Athena AI School
                  Online School are open now. You can apply from India, the UAE,
                  Qatar, Oman, Kuwait, Bahrain, the UK, Australia, the US or
                  Canada, and the process is the same everywhere. It takes a few
                  steps, and most of it happens online.
                </p>

                <p className="mt-3 text-sm font-semibold text-orange-600">
                  [PLACEHOLDER: Confirm which grades are open for 2027-28.]
                </p>

                <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                  <a
                    href="#application"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-7 py-4 font-bold text-white shadow-lg shadow-blue-200 transition hover:bg-blue-700"
                    style={{ color: "#ffffff" }}
                  >
                    Start Your Application
                    <ArrowRight size={20} />
                  </a>

                  <a
                    href="#free-trial"
                    className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-blue-200 bg-white px-7 py-4 font-bold text-blue-700 transition free-trial-cta free-trial-cta-blue trial-cta-no-hover"
                  >
                    <Download size={20} />
                    Book a Free 2-Week Trial
                  </a>
                </div>

                <div className="mt-8 flex flex-wrap gap-4">
                  <div className="flex items-center gap-2 rounded-xl bg-white px-4 py-3 shadow-sm">
                    <CheckCircle size={20} className="text-green-600" />
                    <span className="text-sm font-bold text-slate-700">
                      Online admissions
                    </span>
                  </div>
                  <div className="flex items-center gap-2 rounded-xl bg-white px-4 py-3 shadow-sm">
                    <Globe size={20} className="text-blue-600" />
                    <span className="text-sm font-bold text-slate-700">
                      Global families
                    </span>
                  </div>
                </div>
              </div>

              {/* Hero Image */}
              <div className="relative mx-auto w-full max-w-xl">
                <div className="absolute inset-0 rotate-3 rounded-[3rem] bg-blue-200" />

                <div className="relative overflow-hidden rounded-[3rem] border-8 border-white shadow-2xl">
                  <img
                    src="/assets/images/parent-help.jpg"
                    alt="Mother helping her daughter with homework"
                    className="h-[420px] w-full object-cover md:h-[520px]"
                  />
                </div>

                {/* Floating badges */}
                <div className="absolute -left-4 top-10 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-xl md:-left-8">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-pink-100">
                    <span className="relative h-3 w-3 rounded-full bg-red-500">
                      <span className="absolute inset-0 animate-ping rounded-full bg-red-400 opacity-75" />
                    </span>
                  </div>
                  <div>
                    <p className="font-bold text-[#14215B]">
                      Live Online Classes
                    </p>
                    <p className="text-sm text-slate-500">
                      Nursery to Grade 12
                    </p>
                  </div>
                </div>

                <div className="absolute -bottom-5 right-2 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-xl md:-right-8">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-yellow-100 text-yellow-600">
                    <Star size={25} fill="currentColor" />
                  </div>
                  <div>
                    <p className="font-bold text-[#14215B]">
                      Admissions Open
                    </p>
                    <p className="text-sm text-slate-500">2027-28</p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* QUICK INFO */}
        <section className="py-16">
          <div className="mx-auto max-w-7xl px-4 md:px-8">

            <div className="mb-12 text-center">
              <span className="mb-3 inline-block rounded-full bg-blue-50 px-4 py-2 text-sm font-bold text-blue-600">
                Admission Overview
              </span>

              <h2 className="text-3xl font-bold text-[#14215B] md:text-4xl">
                A Simple Process for Every Family
              </h2>

              <p className="mx-auto mt-4 max-w-3xl leading-7 text-slate-600">
                Apply from wherever you are. Our online admissions process is
                designed to make your child's transition into online schooling
                straightforward.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <QuickInfo
                icon={Users}
                title="Global Admissions"
                description="Apply from India, the Gulf, the UK, Australia, the US or Canada."
              />

              <QuickInfo
                icon={Clock}
                title="Key Admission Dates"
                description="Early-bird and founding-family offers available for 2027-28."
              />

              <QuickInfo
                icon={CheckCircle}
                title="Free Trial"
                description="Experience live online classes with a free 2-week trial."
              />

              <QuickInfo
                icon={Package}
                title="Easy Application"
                description="A simple online process with guidance from our admissions team."
              />
            </div>

            {/* Tagline */}
            <div className="mt-12 text-center">
              <div className="inline-block rounded-full bg-gradient-to-r from-blue-500 to-blue-700 px-6 py-4 text-white shadow-lg md:px-10">
                <p className="text-lg font-bold md:text-xl">
                  Your Child's Learning Journey Starts Here!
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* KEY DATES */}
        <section className="bg-[#FFF9F2] py-20">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 md:px-8 lg:grid-cols-2">

            <div>
              <span className="mb-3 inline-block rounded-full bg-orange-100 px-4 py-2 text-sm font-bold text-orange-700">
                Key Dates
              </span>

              <h2 className="text-3xl font-bold text-[#14215B] md:text-4xl">
                Key Dates and Offers
              </h2>

              <p className="mb-10 mt-4 leading-7 text-slate-600">
                Take advantage of our special launch offers and early-bird
                admission benefits for the 2027-28 academic year.
              </p>

              <div>
                {dates.map((item, index) => (
                  <TimelineItem key={item.date} item={item} index={index} />
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute -left-5 -top-5 h-24 w-24 rounded-full bg-yellow-200" />

              <div className="relative overflow-hidden rounded-[2.5rem] border-8 border-white shadow-xl">
                <img
                  src="/assets/images/family-india.jpg"
                  alt="Family at home with a laptop and drawing activities"
                  loading="lazy"
                  className="h-[450px] w-full object-cover"
                />
              </div>

              <div className="absolute -bottom-6 left-5 rounded-2xl bg-white p-5 shadow-xl md:left-10">
                <p className="text-sm font-bold text-slate-500">
                  Academic Year
                </p>
                <p className="text-2xl font-bold text-blue-600">
                  2027-28
                </p>
                <p className="text-sm font-semibold text-green-600">
                  Admissions Open
                </p>
              </div>
            </div>

          </div>
        </section>

        {/* ADMISSION STEPS */}
        <section id="free-trial" className="bg-[#EFF6FF] py-20">
          <div className="mx-auto max-w-7xl px-4 md:px-8">

            <div className="mb-12 text-center">
              <span className="mb-3 inline-block rounded-full bg-blue-100 px-4 py-2 text-sm font-bold text-blue-600">
                6 Simple Steps
              </span>

              <h2 className="text-3xl font-bold text-[#14215B] md:text-4xl">
                Step-by-Step Admission Process
              </h2>

              <p className="mx-auto mt-4 max-w-3xl leading-7 text-slate-600">
                Our admission process is designed to make joining Athena AI School
                Online School simple, convenient and seamless for families
                everywhere.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {steps.map((step) => (
                <StepCard key={step.number} step={step} />
              ))}
            </div>

          </div>
        </section>

        {/* DOCUMENTS + APPLICATION FORM */}
        <section id="apply" className="bg-[#FFF9F2] py-20">
          <div className="mx-auto max-w-7xl px-4 md:px-8">
            <div className="grid gap-8 lg:grid-cols-2">

              {/* Documents */}
              <div className="rounded-[2rem] bg-white p-8 shadow-sm md:p-10">
                <span className="mb-3 inline-block rounded-full bg-green-50 px-4 py-2 text-sm font-bold text-green-600">
                  Admission Checklist
                </span>

                <h2 className="mb-4 text-3xl font-bold text-[#14215B]">
                  Documents You Will Need
                </h2>

                <p className="mb-8 leading-7 text-slate-600">
                  Please prepare the following documents to complete your child's
                  admission process.
                </p>

                <ul className="space-y-5">
                  {documents.map((document, index) => (
                    <li key={index} className="flex items-start gap-4">
                      <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-green-50 text-green-600">
                        <CheckCircle size={20} />
                      </div>

                      <span className="leading-7 text-slate-700">
                        {document}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 rounded-2xl border border-orange-200 bg-orange-50 p-5">
                  <p className="font-bold text-orange-800">
                    Application Form
                  </p>
                  <p className="mt-2 text-sm leading-7 text-orange-700">
                    [PLACEHOLDER: Link the real online application form.]
                  </p>
                </div>
              </div>

              {/* Enquiry Form */}
              <div id="application" className="rounded-[2rem] bg-white p-8 shadow-sm md:p-10">
                <span className="mb-3 inline-block rounded-full bg-blue-50 px-4 py-2 text-sm font-bold text-blue-600">
                  Enquiry Form
                </span>

                <h2 className="text-3xl font-bold text-[#14215B]">
                  Talk to Our Admissions Team
                </h2>

                <p className="mb-8 mt-3 leading-7 text-slate-600">
                  Tell us a little about your child and we will get back to you.
                  <span className="block mt-2 text-sm font-semibold text-orange-600">
                    [PLACEHOLDER: Confirm enquiry response time.]
                  </span>
                </p>

                <form
                  action="#"
                  onSubmit={(e) => {
                    e.preventDefault();
                    alert(
                      "Enquiry form UI is ready. Connect your backend or form service to submit enquiries."
                    );
                  }}
                  className="grid gap-5 sm:grid-cols-2"
                >
                  <div>
                    <label className="mb-2 block text-sm font-bold text-slate-700">
                      Parent or Guardian Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Enter your name"
                      className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-bold text-slate-700">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="Enter your email"
                      className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-bold text-slate-700">
                      Phone with Country Code *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91"
                      className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-bold text-slate-700">
                      Country *
                    </label>
                    <select
                      required
                      defaultValue=""
                      className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    >
                      <option value="" disabled>Select Country</option>
                      <option>India</option>
                      <option>UAE</option>
                      <option>Qatar</option>
                      <option>Oman</option>
                      <option>Kuwait</option>
                      <option>Bahrain</option>
                      <option>UK</option>
                      <option>Australia</option>
                      <option>US</option>
                      <option>Canada</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-bold text-slate-700">
                      Child's Current Grade *
                    </label>
                    <select
                      required
                      defaultValue=""
                      className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    >
                      <option value="" disabled>Select Grade</option>
                      <option>Nursery</option>
                      <option>LKG / KG1</option>
                      <option>UKG / KG2</option>
                      {Array.from({ length: 12 }, (_, i) => (
                        <option key={i + 1}>Grade {i + 1}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-bold text-slate-700">
                      Preferred Pathway *
                    </label>
                    <select
                      required
                      defaultValue=""
                      className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    >
                      <option value="" disabled>Select Pathway</option>
                      <option>Pearson Edexcel British</option>
                      <option>Indian Curriculum (NIOS)</option>
                      <option>Not Sure Yet</option>
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="mb-2 block text-sm font-bold text-slate-700">
                      Message
                    </label>
                    <textarea
                      rows="4"
                      placeholder="Tell us more about your child's educational needs..."
                      className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="flex cursor-pointer items-start gap-3 text-sm leading-6 text-slate-600">
                      <input
                        type="checkbox"
                        required
                        className="mt-1 h-4 w-4 accent-blue-600"
                      />
                      <span>
                        I agree to be contacted about admissions.
                        <span className="block text-orange-600">
                          [PLACEHOLDER: Link privacy policy.]
                        </span>
                      </span>
                    </label>
                  </div>

                  <div className="sm:col-span-2">
                    <button
                      type="submit"
                      className="flex w-full items-center justify-center gap-2 rounded-full bg-blue-600 px-7 py-4 font-bold text-white shadow-lg shadow-blue-200 transition hover:bg-blue-700"
                    >
                      Send Enquiry
                      <ArrowRight size={20} />
                    </button>
                  </div>
                </form>

              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-20">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 md:px-8 lg:grid-cols-2">

            {/* FAQ Intro */}
            <div>
              <span className="mb-3 inline-block rounded-full bg-blue-50 px-4 py-2 text-sm font-bold text-blue-600">
                FAQ
              </span>

              <h2 className="text-3xl font-bold text-[#14215B] md:text-4xl">
                Frequently Asked Questions
              </h2>

              <p className="mt-4 leading-7 text-slate-600">
                Still deciding? Explore more information about fees, timings
                and the requirements for online learning.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {[
                  ["Online school fees for 2027-28", "/fees"],
                  ["Device and internet requirements", "/essential-requirements"],
                  ["Class timings by region", "/batch-timings"],
                  ["Who our school suits", "/who-should-register"],
                  ["Talk to admissions", "/contact"],
                ].map(([label, href]) => (
                  <a
                    key={label}
                    href={href}
                    className="rounded-full border border-blue-100 bg-blue-50 px-4 py-3 text-sm font-semibold text-blue-700 transition hover:bg-blue-100"
                  >
                    {label} →
                  </a>
                ))}
              </div>
            </div>

            {/* FAQ Accordions */}
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <details
                  key={index}
                  className="group rounded-2xl border border-blue-100 bg-white p-6 shadow-sm transition hover:shadow-md"
                >
                  <summary className="cursor-pointer list-none pr-6 text-lg font-bold text-[#14215B]">
                    <span className="mr-3 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-sm font-bold text-blue-600">
                      {index + 1}
                    </span>
                    {faq.question}
                  </summary>

                  <p className="mt-5 border-t border-blue-50 pt-4 leading-7 text-slate-600">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>

          </div>
        </section>

        <AdmissionsCTA applyHref="#application" />

      </main>


      {/* WHATSAPP FLOATING BUTTON */}
      <a
        href="https://wa.me/919811773207"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact us on WhatsApp"
        className="fixed bottom-24 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-xl transition hover:scale-110 hover:bg-green-600 md:bottom-6"
      >
        <Phone size={24} />
      </a>

      {/* MOBILE CTA BAR */}
      <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-blue-100 bg-white p-3 shadow-2xl md:hidden">
        <div className="mx-auto flex max-w-7xl gap-3">
          <a
            href="#application"
            className="flex-1 rounded-full border border-blue-200 px-4 py-3 text-center text-sm font-bold text-blue-700 apply-2027-28-cta apply-2027-28-cta-blue"
          >
            Apply 2027-28
          </a>

          <a
            href="#free-trial"
            className="flex-1 rounded-full bg-blue-600 px-4 py-3 text-center text-sm font-bold text-white free-trial-cta trial-cta-no-hover"
          >
            Free 2-Week Trial
          </a>
        </div>
      </div>

    </div>
  );
};

export default ApplyNow;
