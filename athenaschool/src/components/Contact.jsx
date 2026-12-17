import React, { useRef, useState } from "react";
import { isValidEmail, splitParentName, splitPhone } from "../lib/enquiryFields";
import { ENQUIRY_SOURCE, submitEnquiry } from "../lib/submitEnquiry";
import {
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  MessageCircle,
  ShieldCheck,
  Globe,
  ArrowRight,
  Clock,
  GraduationCap,
  Facebook,
  Instagram,
} from "lucide-react";
import pawelImage from "../assets/optimized/pawel-czerwinski--0xCCPIbl3M-unsplash.webp";

const Contact = () => {
  const inputClass =
    "w-full px-4 py-3.5 rounded-xl bg-white border border-slate-200 text-slate-700 placeholder:text-slate-400 focus:border-sky-500 focus:ring-4 focus:ring-sky-100 outline-none transition-all";
  const submittingRef = useRef(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submittingRef.current) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const parentName = String(data.get("parentName") || "").trim();
    const email = String(data.get("email") || "").trim();
    const phoneRaw = String(data.get("phone") || "").trim();
    const country = String(data.get("country") || "").trim();
    const grade = String(data.get("grade") || "").trim();
    const pathway = String(data.get("pathway") || "").trim();
    const message = String(data.get("message") || "").trim();
    const consent = Boolean(form.elements.consent?.checked);
    const name = splitParentName(parentName);
    const phone = splitPhone(phoneRaw, country);

    if (!name.firstName) {
      setError("Enter the parent or guardian name.");
      return;
    }
    if (!isValidEmail(email)) {
      setError("Enter a valid email address.");
      return;
    }
    if (!phone) {
      setError("Enter a phone number with a country code, such as +91 9876543210.");
      return;
    }
    if (!country || !grade || !pathway) {
      setError("Choose a country, grade and pathway.");
      return;
    }
    if (!consent) {
      setError("Please agree to be contacted about admissions.");
      return;
    }

    submittingRef.current = true;
    setIsSubmitting(true);
    setError("");

    try {
      await submitEnquiry({
        firstName: name.firstName,
        lastName: name.lastName,
        countryCode: phone.countryCode,
        phone: phone.phone,
        email,
        consent: "Yes",
        source: ENQUIRY_SOURCE,
        country,
        grade,
        pathway,
        message,
      });
      setSubmitted(true);
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "We could not send your enquiry. Please try again, or email admin@lmsathena.com."
      );
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  const socialLinks = [
    {
      name: "YouTube",
      href: "https://www.youtube.com/@edulectualk12",
      active: true,
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/company/edulectual-k12/",
      active: true,
    },
    {
      name: "Instagram",
      href: "#",
      active: false,
    },
    {
      name: "X",
      href: "#",
      active: false,
    },
    {
      name: "Facebook",
      href: "#",
      active: false,
    },
  ];

  return (
    <section className="relative w-full overflow-hidden bg-white">


      {/* HERO SECTION */}
      <section className="relative bg-gradient-to-br from-sky-50 via-white to-blue-100 py-16 sm:py-20 lg:py-24 overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute top-0 right-0 w-72 h-72 bg-sky-200/40 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-100/70 rounded-full blur-3xl" />

        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 relative z-10">
          {/* Breadcrumbs */}
          <div className="text-sm text-slate-500 mb-10 flex flex-wrap items-center gap-2">
            <a href="/" className="hover:text-blue-600 transition-colors">
              Home
            </a>
            <span>›</span>
            <span>Help & Contact</span>
            <span>›</span>
            <span className="font-semibold text-blue-950">Contact Us</span>
          </div>

          <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
            {/* Hero Text */}
            <div>
              <span className="inline-flex items-center gap-2 bg-white border border-sky-200 rounded-full px-4 py-2 text-sm font-bold text-blue-700 mb-6 shadow-sm">
                <span className="text-yellow-500">★</span> Contact Us
              </span>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-blue-950 leading-tight tracking-tight">
                Contact Athena{" "}
                <span className="text-sky-500">K12 Online School</span>
              </h1>

              <p className="text-lg sm:text-xl text-slate-600 leading-relaxed mt-6 max-w-xl">
                Whether you are choosing a pathway, checking fees, starting an
                application or need help with a class, our team is here to help.
                Choose the option that suits you below. We aim to reply to every
                message within one working day.
              </p>

              <div className="flex flex-col sm:flex-row flex-wrap gap-4 mt-9">
                <a
                  href="/apply-now#free-trial"
                  className="inline-flex justify-center items-center gap-2 bg-blue-600 text-white px-7 py-4 rounded-full font-bold shadow-lg shadow-blue-600/20 transition-all free-trial-cta trial-cta-no-hover"
                >
                  Book a free 2-week trial
                  <ArrowRight className="w-5 h-5" />
                </a>

                <a
                  href="#enquiry"
                  className="inline-flex justify-center items-center gap-2 bg-white text-blue-950 border-2 border-blue-200 hover:border-blue-500 px-7 py-4 rounded-full font-bold transition-all hover:-translate-y-1"
                >
                  Send an enquiry
                </a>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative min-h-[360px] sm:min-h-[450px] flex items-center justify-center">
              <div className="absolute inset-8 sm:inset-12 rounded-[40px] border-2 border-sky-300 rotate-6" />

              <div className="relative w-full max-w-lg h-[350px] sm:h-[450px] rounded-[35px] overflow-hidden shadow-2xl shadow-blue-900/15">
                <img
                  src={pawelImage}
                  alt="Online learning environment"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-blue-950/40 to-transparent" />
              </div>

              {/* Floating Cards */}
              <div className="absolute top-5 left-0 sm:left-3 bg-white shadow-xl rounded-2xl p-4 flex items-center gap-3 animate-[float_4s_ease-in-out_infinite]">
                <div className="w-12 h-12 bg-pink-100 rounded-xl flex items-center justify-center">
                  <GraduationCap className="w-6 h-6 text-blue-600" />
                </div>

                <div>
                  <p className="font-bold text-blue-950">
                    Live online classes
                  </p>
                  <p className="text-xs text-slate-500">Nursery to Grade 12</p>
                </div>
              </div>

              <div className="absolute bottom-5 right-0 sm:right-3 bg-white shadow-xl rounded-2xl p-4 flex items-center gap-3">
                <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center text-yellow-500 text-2xl">
                  ★
                </div>

                <div>
                  <p className="font-bold text-blue-950">
                    Admissions open
                  </p>
                  <p className="text-xs text-slate-500">2027-28</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT INFORMATION CARDS */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-7">
            {/* Admissions */}
            <div className="bg-white border border-slate-100 shadow-lg shadow-slate-200/50 rounded-3xl p-7 sm:p-8 hover:-translate-y-1 transition-transform duration-300">
              <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center mb-6">
                <MessageCircle className="w-7 h-7 text-white" />
              </div>

              <h3 className="text-2xl font-bold text-blue-950 mb-3">
                Admissions
              </h3>

              <p className="text-slate-600 leading-relaxed mb-6">
                For questions about pathways, grades, fees, discounts and the
                free 2-week trial class.
              </p>

              <div className="space-y-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-blue-500 mb-1">
                    India
                  </p>
                  <a
                    href="tel:+919811773207"
                    className="text-slate-800 font-semibold hover:text-blue-600 transition-colors"
                  >
                    +91 98117 73207
                  </a>
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-blue-500 mb-1">
                    USA
                  </p>
                  <a
                    href="tel:+14254009246"
                    className="text-slate-800 font-semibold hover:text-blue-600 transition-colors"
                  >
                    +1 (425) 400-9246
                  </a>
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-blue-500 mb-1">
                    Email
                  </p>
                  <a
                    href="mailto:admin@lmsathena.com"
                    className="text-slate-800 font-semibold hover:text-blue-600 transition-colors break-all"
                  >
                    admin@lmsathena.com
                  </a>
                </div>

                <div>
                  <a
                    href="https://wa.me/919811773207"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-green-50 text-green-700 hover:bg-green-100 rounded-full px-4 py-2 font-semibold text-sm transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    WhatsApp Admissions
                  </a>
                </div>
              </div>
            </div>

            {/* Current Families */}
            <div className="bg-white border border-slate-100 shadow-lg shadow-slate-200/50 rounded-3xl p-7 sm:p-8 hover:-translate-y-1 transition-transform duration-300">
              <div className="w-14 h-14 bg-teal-600 rounded-2xl flex items-center justify-center mb-6">
                <ShieldCheck className="w-7 h-7 text-white" />
              </div>

              <h3 className="text-2xl font-bold text-blue-950 mb-3">
                Current Families & Learner Support
              </h3>

              <p className="text-slate-600 leading-relaxed mb-5">
                For timetable changes, platform access, technical problems or
                questions about your child's progress, contact learner support
                or use the help section of the learning platform.
              </p>

              <a
                href="mailto:admin@lmsathena.com"
                className="inline-flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-800 break-all"
              >
                <Mail className="w-5 h-5 shrink-0" />
                admin@lmsathena.com
              </a>
            </div>

            {/* Offices */}
            <div className="bg-white border border-slate-100 shadow-lg shadow-slate-200/50 rounded-3xl p-7 sm:p-8 hover:-translate-y-1 transition-transform duration-300">
              <div className="w-14 h-14 bg-orange-500 rounded-2xl flex items-center justify-center mb-6">
                <MapPin className="w-7 h-7 text-white" />
              </div>

              <h3 className="text-2xl font-bold text-blue-950 mb-3">
                Our Offices
              </h3>

              <p className="text-slate-600 leading-relaxed mb-6">
                Edulectual K12 Online School is a fully online school. Our offices handle
                administration only and are not teaching campuses.
              </p>

              <div className="space-y-5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-blue-500 mb-2">
                    India
                  </p>

                  <p className="text-slate-700 leading-relaxed">
                    GF-20, Omaxe Square, Jasola District Centre, New Delhi –
                    110025
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100">
                  <p className="text-xs font-bold uppercase tracking-wider text-blue-500 mb-2">
                    USA
                  </p>

                  <p className="text-slate-700 leading-relaxed">
                    600 1st Ave, Seattle, WA 98104
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ENQUIRY SECTION */}
      <section className="py-16 sm:py-20 bg-gradient-to-br from-orange-50 via-rose-50 to-yellow-50">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            {/* FORM */}
            <div
              id="enquiry"
              className="bg-white rounded-[30px] p-7 sm:p-10 shadow-xl shadow-slate-200/60"
            >
              <span className="inline-block bg-sky-50 text-blue-600 rounded-full px-4 py-2 text-sm font-bold mb-5">
                Enquiry Form
              </span>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-950 mb-4">
                Talk to Our Admissions Team
              </h2>

              <p className="text-slate-600 leading-relaxed mb-8">
                Tell us a little about your child and we will get back to you
                within one working day.
              </p>

              {submitted ? (
                <div role="status" className="rounded-2xl border border-sky-100 bg-sky-50 px-6 py-8 text-center">
                  <h3 className="text-2xl font-extrabold text-blue-950">Enquiry received</h3>
                  <p className="mt-3 text-slate-600 leading-relaxed">
                    Thank you. We will get back to you within one working day.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-6 inline-flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-700 text-white py-4 px-6 rounded-xl font-bold text-lg shadow-lg shadow-blue-600/20 transition-all hover:-translate-y-1"
                  >
                    Send another enquiry
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              ) : (
              <form
                className="space-y-6"
                onSubmit={handleSubmit}
              >
                {/* Parent Name */}
                <div>
                  <label
                    htmlFor="parentName"
                    className="block text-sm font-bold text-slate-700 mb-2"
                  >
                    Parent or Guardian Name *
                  </label>

                  <input
                    id="parentName"
                    name="parentName"
                    type="text"
                    required
                    placeholder="Enter your full name"
                    className={inputClass}
                  />
                </div>

                {/* Email and Phone */}
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-bold text-slate-700 mb-2"
                    >
                      Email *
                    </label>

                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="your@email.com"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-bold text-slate-700 mb-2"
                    >
                      Phone with country code *
                    </label>

                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* Country */}
                <div>
                  <label
                    htmlFor="country"
                    className="block text-sm font-bold text-slate-700 mb-2"
                  >
                    Country *
                  </label>

                  <select
                    id="country"
                    name="country"
                    required
                    defaultValue=""
                    className={inputClass}
                  >
                    <option value="" disabled>
                      Select your country
                    </option>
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

                {/* Grade and Pathway */}
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="grade"
                      className="block text-sm font-bold text-slate-700 mb-2"
                    >
                      Child's Current Grade *
                    </label>

                    <select
                      id="grade"
                      name="grade"
                      required
                      defaultValue=""
                      className={inputClass}
                    >
                      <option value="" disabled>
                        Select grade
                      </option>
                      <option>Nursery</option>
                      <option>LKG/KG1</option>
                      <option>UKG/KG2</option>
                      {Array.from({ length: 12 }, (_, i) => (
                        <option key={i + 1}>Grade {i + 1}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="pathway"
                      className="block text-sm font-bold text-slate-700 mb-2"
                    >
                      Preferred Pathway *
                    </label>

                    <select
                      id="pathway"
                      name="pathway"
                      required
                      defaultValue=""
                      className={inputClass}
                    >
                      <option value="" disabled>
                        Select pathway
                      </option>
                      <option>Pearson Edexcel British</option>
                      <option>Indian curriculum (NIOS)</option>
                      <option>Not sure yet</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-bold text-slate-700 mb-2"
                  >
                    Message
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    placeholder="Tell us how we can help..."
                    className={`${inputClass} resize-none`}
                  />
                </div>

                {/* Consent */}
                <label className="flex items-start gap-3 text-sm text-slate-600 leading-relaxed cursor-pointer">
                  <input
                    type="checkbox"
                    name="consent"
                    required
                    className="mt-1 w-4 h-4 accent-blue-600 shrink-0"
                  />

                  <span>
                    I agree to be contacted about admissions. See our{" "}
                    <a href="/privacy" className="text-blue-700 underline">
                      privacy policy
                    </a>
                  </span>
                </label>

                {error && (
                  <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                    {error}
                  </p>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-700 text-white py-4 px-6 rounded-xl font-bold text-lg shadow-lg shadow-blue-600/20 transition-all hover:-translate-y-1 disabled:cursor-wait disabled:opacity-70 disabled:hover:translate-y-0"
                >
                  {isSubmitting ? "Sending…" : "Send Enquiry"}
                  {!isSubmitting && <ArrowRight className="w-5 h-5" />}
                </button>
              </form>
              )}
            </div>

            {/* SIDE CONTENT */}
            <div className="space-y-5">
              {/* Office Hours */}
              <div className="bg-white rounded-3xl p-7 shadow-lg">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center">
                    <Clock className="w-6 h-6 text-orange-500" />
                  </div>

                  <h3 className="text-xl font-bold text-blue-950">
                    Office Hours
                  </h3>
                </div>

                <p className="text-slate-600 leading-relaxed">
                  We reply on working days. Call +91 98117 73207 (India) or +1 (425) 400-9246 (USA), or email admin@lmsathena.com.
                </p>
              </div>

              {/* Send Message */}
              <div className="bg-sky-100/70 rounded-3xl p-7">
                <h3 className="text-xl font-bold text-blue-950 mb-3">
                  Send Us a Message
                </h3>

                <p className="text-slate-600 leading-relaxed">
                  Use the enquiry form to tell us your child's grade, your
                  country and your preferred pathway, and an admissions adviser
                  will get back to you.
                </p>
              </div>

              {/* Before Contact */}
              <div className="bg-blue-100/70 rounded-3xl p-7">
                <h3 className="text-xl font-bold text-blue-950 mb-3">
                  Before You Get in Touch
                </h3>

                <p className="text-slate-600 leading-relaxed">
                  To help us answer quickly, tell us your child's current grade,
                  the country you live in, the pathway you are interested in
                  (British Edexcel or Indian NIOS) and the best time to call.
                  If you are a current family, include your child's name and
                  class.
                </p>
              </div>

              {/* Trial */}
              <div className="bg-yellow-100/70 rounded-3xl p-7">
                <h3 className="text-xl font-bold text-blue-950 mb-3">
                  Book a Free Trial Class
                </h3>

                <p className="text-slate-600 leading-relaxed mb-5">
                  If you would rather see a lesson before talking, book a free
                  2-week trial or demo class. It is the quickest way to find out
                  whether online school suits your child.
                </p>

                <a
                  href="/apply-now#free-trial"
                  className="inline-flex items-center gap-2 bg-blue-600 text-white rounded-full px-6 py-3 font-bold transition-colors free-trial-cta trial-cta-no-hover"
                >
                  Book a free trial
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>

              {/* Social Media */}
              <div className="bg-white rounded-3xl p-7 shadow-lg">
                <h3 className="text-xl font-bold text-blue-950 mb-3">
                  Follow Us
                </h3>

                <p className="text-slate-600 leading-relaxed mb-5">
                  See school news, class highlights and updates on our social
                  channels.
                </p>

                <div className="flex flex-wrap gap-3">
                  {socialLinks.map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      target={social.active ? "_blank" : undefined}
                      rel={social.active ? "noopener noreferrer" : undefined}
                      aria-disabled={!social.active}
                      className={`inline-flex items-center gap-2 px-4 py-3 rounded-xl font-semibold text-sm transition-all ${
                        social.active
                          ? "bg-blue-50 text-blue-700 hover:bg-blue-100"
                          : "bg-slate-100 text-slate-400 cursor-not-allowed"
                      }`}
                      onClick={!social.active ? (e) => e.preventDefault() : undefined}
                    >
                      <ExternalLink className="w-4 h-4" />
                      {social.name}
                      {!social.active && (
                        <span className="text-[10px]">Coming soon</span>
                      )}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EXPLORE MORE */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-blue-950 mb-7">
            Explore More
          </h2>

          <div className="flex flex-wrap gap-3">
            {[
              { text: "Book a free trial or apply", href: "/apply-now" },
              { text: "Fees for 2027-28", href: "/fees" },
              { text: "Answers to common questions", href: "/faq" },
              { text: "Help for current families", href: "/resources" },
            ].map((chip) => (
              <a
                key={chip.text}
                href={chip.href}
                className="px-5 py-3 rounded-full bg-sky-50 border border-sky-100 text-blue-700 font-semibold hover:bg-blue-600 hover:text-white transition-all"
              >
                {chip.text}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ADMISSIONS CTA BANNER */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-blue-700 rounded-[35px] p-8 sm:p-12 lg:p-16 text-white shadow-2xl">
            {/* Decorative Shapes */}
            <div className="absolute top-0 right-0 w-72 h-72 bg-sky-400/10 rounded-full -translate-y-1/2 translate-x-1/3" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-yellow-400/10 rounded-full translate-y-1/2 -translate-x-1/3" />

            <div className="relative z-10 max-w-4xl">
              <span className="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-4 py-2 rounded-full text-sm font-bold text-sky-200 mb-6">
                <Globe className="w-4 h-4" />
                Admissions Open
              </span>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-6 leading-tight">
                Admissions for 2027-28 Are Open
              </h2>

              <p className="text-lg text-blue-100 leading-relaxed mb-5">
                Try a free 2-week trial class with our teachers, then apply
                when you are ready. The{" "}
                <span className="font-bold text-yellow-300">₹999</span> /{" "}
                <span className="font-bold text-yellow-300">USD 12</span>{" "}
                registration fee is waived during our launch.
              </p>

              <p className="text-lg sm:text-xl font-semibold text-sky-200 mb-6">
                Annual fees from{" "}
                <span className="text-yellow-300">₹71,000</span> (India) /{" "}
                <span className="text-yellow-300">USD 2,200</span>{" "}
                (international families).
              </p>

              <a
                href="/fees"
                className="inline-flex items-center gap-2 text-yellow-300 hover:text-white font-bold mb-8 transition-colors"
              >
                See full fees
                <ArrowRight className="w-5 h-5" />
              </a>

              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="/apply-now#free-trial"
                  className="inline-flex items-center justify-center gap-2 bg-sky-400 text-blue-950 px-7 py-4 rounded-full font-bold transition-all free-trial-cta free-trial-cta-blue trial-cta-no-hover"
                >
                  Book a free 2-week trial
                  <ArrowRight className="w-5 h-5" />
                </a>

                <a
                  href="/apply-now#apply"
                  className="inline-flex items-center justify-center gap-2 border-2 border-white/70 hover:bg-white hover:text-blue-950 px-7 py-4 rounded-full font-bold transition-all hover:-translate-y-1 apply-2027-28-cta"
                >
                  Apply for 2027-28
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </section>
  );
};

export default Contact;