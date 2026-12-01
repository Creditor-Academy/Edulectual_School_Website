import { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Globe,
  Trophy,
  Heart,
  Star,
  BookOpen,
  Laptop,
  CheckCircle2,
  Clock,
  ArrowRight,
  Lightbulb,
} from "lucide-react";

function WhoShouldRegister() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const requirements = [
    "A device, headset and reliable internet connection.",
    "A quiet place to learn.",
    "An adult nearby to support younger children.",
    "Willingness to take part on camera and in discussions.",
  ];

  const faqs = [
    {
      question: "Can my child do online school alongside sports training?",
      answer:
        "Yes. Many families choose online school for this reason. Choose the batch that fits around your child's training schedule.",
    },
    {
      question: "Is online school suitable for children with additional needs?",
      answer:
        "Often, yes. Our inclusion team can discuss your child's needs before you enrol.",
    },
    {
      question: "Can we switch back to a regular school later?",
      answer:
        "Yes. Students earn recognised qualifications and receive reports and transfer documents. [PLACEHOLDER: Confirm transfer certificate process.]",
    },
  ];

  const audiences = [
    {
      title: "Families Who Move or Live Abroad",
      subtitle: "Consistent education across countries",
      description:
        "If you are posted to Dubai, Doha or Muscat, moving between India and the UK, or living in Canada, the US or Australia, your child can keep the same school, teachers and curriculum through every move.",
      icon: Globe,
      color: "bg-sky-100",
      iconColor: "text-sky-600",
      sectionColor: "bg-sky-50",
    },
    {
      title: "Young Athletes, Performers and Specialists",
      subtitle: "Flexible learning for dedicated talents",
      description:
        "Children who train seriously in sport, music, dance or chess need a timetable that leaves room for practice and competitions. Online school can make that balance possible.",
      icon: Trophy,
      color: "bg-rose-100",
      iconColor: "text-rose-600",
      sectionColor: "bg-rose-50",
    },
    {
      title: "Children Who Learn Better at Home",
      subtitle: "A learning environment that fits the child",
      description:
        "Online learning can be helpful for students ready to move ahead, children who find busy classrooms overwhelming, learners recovering from illness or managing health challenges, and children looking for a fresh start after difficult school experiences.",
      icon: Heart,
      color: "bg-purple-100",
      iconColor: "text-purple-600",
      sectionColor: "bg-purple-50",
    },
    {
      title: "Families Wanting a Strong Curriculum Locally Unavailable",
      subtitle: "Quality education without relocating",
      description:
        "Families in India's tier 2 and tier 3 cities can access a Pearson Edexcel British education or a well-taught Indian curriculum without moving to another city.",
      icon: Star,
      color: "bg-amber-100",
      iconColor: "text-amber-600",
      sectionColor: "bg-amber-50",
    },
    {
      title: "Homeschooling Families Who Want Structure",
      subtitle: "Structured learning at home",
      description:
        "If you have been homeschooling and want recognised qualifications, live teachers and a proper curriculum, online school gives you that while keeping learning at home.",
      icon: BookOpen,
      color: "bg-emerald-100",
      iconColor: "text-emerald-600",
      sectionColor: "bg-emerald-50",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-gray-800">

      {/* Announcement Banner */}
      <div className="bg-blue-900 text-white text-center px-4 py-3 text-sm sm:text-base">
        <span className="font-semibold">
          Admissions for 2027-28 are open!
        </span>{" "}
        Founding families save 25% when they enrol by 31 March 2027.{" "}
        <Link
          to="/fees"
          className="underline underline-offset-4 font-bold hover:text-yellow-300"
        >
          See fees and offers →
        </Link>
      </div>

      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-sky-50 via-white to-rose-50 py-16 md:py-24">
        <div className="absolute top-10 left-10 w-40 h-40 bg-yellow-200/40 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-56 h-56 bg-sky-200/40 rounded-full blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 relative">
          {/* Breadcrumb */}
          <div className="text-sm text-gray-500 mb-10">
            <Link to="/" className="hover:text-blue-600">
              Home
            </Link>{" "}
            <span className="mx-2">›</span>
            <Link to="/apply-now" className="hover:text-blue-600">
              Admissions & Fees
            </Link>{" "}
            <span className="mx-2">›</span>
            <span className="text-blue-900 font-semibold">
              Who Should Register
            </span>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Hero Content */}
            <div>
              <span className="inline-flex items-center gap-2 bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full font-bold text-sm mb-6">
                <Star size={16} />
                Who Should Register
              </span>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-blue-900 leading-tight mb-6">
                Who Is Online{" "}
                <span className="text-sky-500">School For?</span>
              </h1>

              <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
                Edulectual K12 Online School works well for many families, but
                not for everyone. Here are the situations where online school
                tends to help most, followed by what your child will need to do
                well.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mt-8">
                <Link
                  to="/apply-now#free-trial"
                  className="inline-flex justify-center items-center gap-2 bg-blue-600 text-white px-7 py-4 rounded-xl font-bold shadow-lg transition-all free-trial-cta trial-cta-no-hover"
                >
                  Book a free 2-week trial <ArrowRight size={18} />
                </Link>

                <Link
                  to="/apply-now#apply"
                  className="inline-flex justify-center items-center bg-white border-2 border-blue-600 text-blue-600 px-7 py-4 rounded-xl font-bold hover:bg-blue-50 transition-all apply-2027-28-cta apply-2027-28-cta-blue"
                >
                  Apply for 2027-28
                </Link>
              </div>

              {/* Hero Highlights */}
              <div className="flex flex-wrap gap-3 mt-8">
                <span className="bg-white shadow-sm border border-gray-100 rounded-full px-4 py-2 text-sm font-semibold text-gray-700">
                  ✓ Nursery to Grade 12
                </span>
                <span className="bg-white shadow-sm border border-gray-100 rounded-full px-4 py-2 text-sm font-semibold text-gray-700">
                  ✓ Live online classes
                </span>
                <span className="bg-white shadow-sm border border-gray-100 rounded-full px-4 py-2 text-sm font-semibold text-gray-700">
                  ✓ Flexible learning
                </span>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative">
              <div className="absolute inset-0 bg-yellow-200 rounded-[2.5rem] rotate-6" />

              <div className="relative rounded-[2.5rem] overflow-hidden border-8 border-white shadow-2xl">
                <img
                  src="/assets/images/family-india.jpg"
                  alt="Family at home with a laptop and drawing activities"
                  className="w-full h-[350px] md:h-[480px] object-cover"
                />
              </div>

              {/* Floating Card */}
              <div className="absolute -bottom-5 -left-4 md:-left-8 bg-white shadow-xl rounded-2xl p-4 md:p-5 flex items-center gap-4">
                <div className="bg-rose-100 p-3 rounded-xl">
                  <Laptop className="text-rose-600" size={28} />
                </div>
                <div>
                  <p className="font-bold text-blue-900">
                    Live online classes
                  </p>
                  <p className="text-sm text-gray-500">
                    Nursery to Grade 12
                  </p>
                </div>
              </div>

              <div className="absolute -top-4 -right-3 bg-yellow-400 text-blue-900 rounded-2xl px-5 py-3 shadow-lg font-bold rotate-3">
                Admissions 2027-28
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <div className="bg-gradient-to-r from-blue-50 to-sky-50 rounded-3xl p-8 md:p-12 border border-blue-100">
            <div className="flex flex-col md:flex-row gap-6 items-start">
              <div className="bg-blue-100 p-4 rounded-2xl">
                <Lightbulb size={36} className="text-blue-600" />
              </div>

              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-blue-900 mb-4">
                  Finding the Right Learning Environment
                </h2>

                <p className="text-lg text-gray-700 leading-relaxed">
                  Edulectual K12 Online School is designed for families seeking
                  a flexible, structured and quality education that fits their
                  circumstances. Whether your family moves frequently, your
                  child pursues specialist activities or you simply want a
                  different learning environment, online schooling may be the
                  right choice. Explore the situations where our approach can
                  help.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAMILY SITUATIONS */}
      <section className="py-16 bg-sky-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-sky-600 font-bold uppercase tracking-wider text-sm">
              A flexible approach
            </span>

            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mt-3">
              Who Can Benefit from Online School?
            </h2>

            <p className="text-gray-600 text-lg mt-4">
              Different families have different needs. Our online school offers
              an alternative learning environment for a variety of situations.
            </p>
          </div>

          {/* First audience */}
          <div className="grid md:grid-cols-2 gap-10 items-center mb-16">
            <div className="relative">
              <div className="absolute inset-0 bg-yellow-200 rounded-3xl rotate-3" />
              <div className="relative rounded-3xl overflow-hidden shadow-xl border-4 border-white">
                <img
                  src="/assets/images/screen-call.jpg"
                  alt="Laptop showing a video lesson"
                  loading="lazy"
                  className="w-full h-[300px] object-cover"
                />
              </div>
            </div>

            <div className="bg-white rounded-3xl p-8 md:p-10 shadow-lg">
              <div className="bg-sky-100 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                <Globe className="text-sky-600" size={32} />
              </div>

              <h3 className="text-2xl md:text-3xl font-bold text-blue-900 mb-3">
                {audiences[0].title}
              </h3>

              <p className="text-sky-600 font-semibold mb-4">
                {audiences[0].subtitle}
              </p>

              <p className="text-gray-600 leading-relaxed text-lg">
                {audiences[0].description}
              </p>
            </div>
          </div>

          {/* Other audience cards */}
          <div className="grid md:grid-cols-2 gap-8">
            {audiences.slice(1).map((audience, index) => {
              const Icon = audience.icon;

              return (
                <div
                  key={audience.title}
                  className={`rounded-3xl p-8 md:p-10 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ${audience.sectionColor}`}
                >
                  <div
                    className={`${audience.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-6`}
                  >
                    <Icon size={32} className={audience.iconColor} />
                  </div>

                  <h3 className="text-2xl font-bold text-blue-900 mb-3">
                    {audience.title}
                  </h3>

                  <p className="font-semibold text-gray-700 mb-4">
                    {audience.subtitle}
                  </p>

                  <p className="text-gray-600 leading-relaxed">
                    {audience.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHAT THE CHILD NEEDS */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full font-bold text-sm mb-5">
                <CheckCircle2 size={16} />
                Getting Started
              </span>

              <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-5">
                What Your Child Will Need
              </h2>

              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                A successful online learning experience starts with a few
                simple essentials. Make sure your child has access to the
                following.
              </p>

              <div className="space-y-4">
                {requirements.map((requirement, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-4 bg-gray-50 p-4 rounded-xl border border-gray-100"
                  >
                    <div className="bg-emerald-100 rounded-full p-2 flex-shrink-0">
                      <CheckCircle2
                        className="text-emerald-600"
                        size={20}
                      />
                    </div>

                    <p className="text-gray-700 font-medium pt-1">
                      {requirement}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-emerald-200 rounded-3xl -rotate-3" />

              <div className="relative bg-white rounded-3xl shadow-xl p-8 border-4 border-white">
                <div className="bg-emerald-50 rounded-2xl p-8 text-center">
                  <Laptop
                    size={80}
                    className="mx-auto text-emerald-600 mb-6"
                  />

                  <h3 className="text-2xl font-bold text-blue-900 mb-3">
                    Ready for Online Learning?
                  </h3>

                  <p className="text-gray-600 leading-relaxed">
                    A supportive home environment, reliable technology and
                    participation in live lessons help children make the most
                    of online education.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* FAQ intro */}
            <div>
              <span className="inline-flex items-center gap-2 bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full text-sm font-bold">
                <Lightbulb size={16} />
                FAQ
              </span>

              <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mt-5 mb-5">
                Frequently Asked Questions
              </h2>

              <p className="text-gray-600 text-lg mb-8">
                Still deciding? Explore more about online schooling, learner
                support and the admissions process.
              </p>

              <div className="flex flex-wrap gap-3">
                {[
                  {
                    label: "Benefits of online school",
                    to: "/why-online-school",
                  },
                  {
                    label: "Special education and learner support",
                    to: "/special-education",
                  },
                  {
                    label: "Requirements checklist",
                    to: "/essential-requirements",
                  },
                  {
                    label: "Apply for 2027-28",
                    to: "/apply-now",
                  },
                ].map((chip) => (
                  <Link
                    key={chip.label}
                    to={chip.to}
                    className="bg-white border border-blue-100 text-blue-700 rounded-full px-4 py-3 text-sm font-semibold hover:bg-blue-600 hover:text-white transition-all"
                  >
                    {chip.label} →
                  </Link>
                ))}
              </div>
            </div>

            {/* FAQ accordion */}
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <details
                  key={faq.question}
                  className="group bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden"
                  open={index === 0}
                >
                  <summary className="cursor-pointer list-none flex items-center justify-between gap-4 p-6 font-bold text-blue-900 text-lg">
                    {faq.question}

                    <span className="text-blue-600 text-2xl group-open:rotate-45 transition-transform flex-shrink-0">
                      +
                    </span>
                  </summary>

                  <div className="px-6 pb-6">
                    <p className="text-gray-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ADMISSIONS CTA */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="relative overflow-hidden rounded-[2rem] bg-blue-900 text-white shadow-2xl">
            <div className="absolute -top-20 -right-20 w-72 h-72 bg-blue-500 rounded-full opacity-30 blur-3xl" />
            <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-yellow-400 rounded-full opacity-20 blur-3xl" />

            <div className="relative grid lg:grid-cols-2 items-center">
              <div className="p-8 md:p-12 lg:p-16">
                <span className="inline-flex bg-yellow-400 text-blue-900 rounded-full px-4 py-2 text-sm font-bold mb-6">
                  Admissions Open
                </span>

                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  Admissions for 2027-28 Are Open!
                </h2>

                <p className="text-blue-100 text-lg leading-relaxed mb-6">
                  Try a free 2-week trial class with our teachers, then apply
                  when you are ready. The{" "}
                  <span className="text-yellow-300 font-bold">
                    ₹999 / USD 12
                  </span>{" "}
                  registration fee is waived during our launch.
                </p>

                <div className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-5 mb-8">
                  <p className="font-semibold text-blue-100 mb-2">
                    Annual fees from
                  </p>

                  <p className="text-2xl font-bold text-yellow-300">
                    ₹71,000 / USD 2,200
                  </p>

                  <Link
                    to="/fees"
                    className="inline-flex items-center gap-2 mt-3 font-bold text-white hover:text-yellow-300 transition-colors"
                  >
                    See full fees <ArrowRight size={16} />
                  </Link>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    to="/apply-now#free-trial"
                    className="inline-flex items-center justify-center gap-2 bg-yellow-400 text-blue-900 px-7 py-4 rounded-xl font-bold transition-all free-trial-cta free-trial-cta-blue trial-cta-no-hover"
                  >
                    Book a free 2-week trial <ArrowRight size={18} />
                  </Link>

                  <Link
                    to="/apply-now#apply"
                    className="inline-flex items-center justify-center bg-white/10 border-2 border-white text-white px-7 py-4 rounded-xl font-bold hover:bg-white hover:text-blue-900 transition-all apply-2027-28-cta"
                  >
                    Apply for 2027-28
                  </Link>
                </div>
              </div>

              <div className="h-full min-h-[300px] lg:min-h-[500px]">
                <img
                  src="/assets/images/girls-wave.jpg"
                  alt="Two girls waving to their class on a laptop"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MOBILE STICKY CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-t border-gray-200 p-3 flex gap-3 md:hidden">
        <Link
          to="/apply-now#apply"
          className="flex-1 text-center bg-white border-2 border-blue-600 text-blue-600 rounded-xl py-3 font-bold apply-2027-28-cta apply-2027-28-cta-blue"
        >
          Apply 2027-28
        </Link>

        <Link
          to="/apply-now#free-trial"
          className="flex-1 text-center bg-blue-600 text-white rounded-xl py-3 font-bold free-trial-cta trial-cta-no-hover"
        >
          Free 2-week trial
        </Link>
      </div>

    </div>
  );
}

export default WhoShouldRegister;