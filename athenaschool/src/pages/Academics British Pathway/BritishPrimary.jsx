import React, { useState } from "react";
import "../../Academics.css";
import {
  BookOpen,
  Calculator,
  FlaskConical,
  Globe,
  Monitor,
  ClipboardCheck,
  ArrowRight,
  Clock,
  Users,
  GraduationCap,
  ChevronDown,
  ChevronUp,
  Star,
  MessageCircle,
  Lightbulb,
  Heart,
  Sparkles,
  Laptop,
  BookMarked,
  Award,
  CheckCircle2,
} from "lucide-react";

const BritishPrimary = () => {
  const [openFaq, setOpenFaq] = useState(0);

  const handleTrialClick = () => {
    window.location.href = "/contact";
  };

  const handleApplyClick = () => {
    window.location.href = "/admissions";
  };

  const subjects = [
    {
      icon: BookOpen,
      title: "English",
      color: "from-blue-500 to-indigo-600",
      bg: "bg-blue-100",
      description:
        "Phonics and early reading in the first years, then fluent reading, comprehension, grammar, spelling and confident writing for different purposes. Children read whole books as well as extracts and learn to talk about what they read.",
    },
    {
      icon: Calculator,
      title: "Mathematics",
      color: "from-violet-500 to-purple-600",
      bg: "bg-purple-100",
      description:
        "Number and place value, the four operations, fractions and decimals, measurement, shape and data. Children practise mental maths and learn to explain their reasoning, not just find answers.",
    },
    {
      icon: FlaskConical,
      title: "Science",
      color: "from-cyan-500 to-blue-600",
      bg: "bg-cyan-100",
      description:
        "Living things, materials, forces, light, sound and the Earth, taught through simple investigations children can do at home with everyday items.",
    },
    {
      icon: Globe,
      title: "Wider Curriculum",
      color: "from-emerald-500 to-teal-600",
      bg: "bg-emerald-100",
      description:
        "Computing, global perspectives and humanities, art and music, and wellbeing sessions. The full subject list and additional languages will be confirmed.",
    },
  ];

  const features = [
    {
      icon: Monitor,
      title: "Live Interactive Classes",
      description:
        "Live online lessons designed to encourage participation, interaction and active learning.",
    },
    {
      icon: Clock,
      title: "Short Learning Sessions",
      description:
        "Age-appropriate sessions with screen breaks and offline activities to keep children engaged.",
    },
    {
      icon: Lightbulb,
      title: "Learning Through Activities",
      description:
        "Games, quizzes, investigations and practical tasks help children explore and understand concepts.",
    },
    {
      icon: Users,
      title: "Small Group Learning",
      description:
        "Teachers encourage questions, discussions and participation. Class size details will be confirmed.",
    },
    {
      icon: ClipboardCheck,
      title: "Continuous Assessment",
      description:
        "Regular classroom activities, end-of-unit checks and feedback help monitor progress.",
    },
    {
      icon: Heart,
      title: "Parent Partnership",
      description:
        "Regular reports and online parent-teacher meetings help parents stay connected with learning.",
    },
  ];

  const assessmentItems = [
    {
      icon: ClipboardCheck,
      title: "Continuous Assessment",
      description:
        "Teachers check understanding during lessons and through classroom activities.",
    },
    {
      icon: BookOpen,
      title: "End-of-Unit Checks",
      description:
        "Children complete checks at the end of learning units to assess understanding.",
    },
    {
      icon: MessageCircle,
      title: "Parent Feedback",
      description:
        "Regular reports and online parent-teacher meetings keep families informed.",
    },
  ];

  const learningExperience = [
    {
      title: "Live Teacher-Led Sessions",
      description:
        "Learn directly from teachers through interactive online classes.",
    },
    {
      title: "Screen Breaks",
      description:
        "Regular breaks help children stay refreshed and focused.",
    },
    {
      title: "Offline Activities",
      description:
        "Reading, handwriting, experiments and creative activities away from the screen.",
    },
    {
      title: "Games and Discussions",
      description:
        "Participate in quizzes, group discussions and interactive activities.",
    },
  ];

  const faqs = [
    {
      question: "What ages is British Primary for?",
      answer:
        "British Primary is designed for Grades 1–5, which is roughly ages 5 to 11.",
    },
    {
      question: "Is it the same curriculum as in the UAE or UK?",
      answer:
        "Our British pathway follows the same Pearson Edexcel-based curriculum in every country we serve.",
    },
    {
      question: "Does my child need to sit exams in primary?",
      answer:
        "There are no public examinations in primary. Teachers assess progress throughout the year through classroom activities and end-of-unit checks. The use of Pearson Edexcel iPrimary achievement tests will be confirmed.",
    },
    {
      question: "How does a typical online primary school day work?",
      answer:
        "Children participate in short, interactive online sessions with screen breaks and off-screen tasks such as reading, handwriting and practical activities. Teachers use games, quizzes and discussions to make learning engaging.",
    },
    {
      question: "Will parents need to assist their children?",
      answer:
        "For Grades 1–2, a parent or carer should be nearby for part of the day to help younger learners with transitions, activities and technical support.",
    },
    {
      question: "What happens after Grade 5?",
      answer:
        "After completing Grade 5, children progress to our British Lower Secondary programme for Grades 6–8, continuing their learning journey with the same school.",
    },
  ];

  const feeCards = [
    {
      region: "India",
      currency: "₹",
      amount: "95,000 – 1,30,000",
      detail: "Indicative annual tuition",
      gradient: "from-orange-400 to-rose-500",
    },
    {
      region: "Gulf",
      currency: "AED",
      amount: "4,500 – 7,500",
      detail: "Indicative annual tuition",
      gradient: "from-teal-400 to-emerald-600",
    },
    {
      region: "International",
      currency: "USD",
      amount: "2,200 – 3,000",
      detail: "UK, US, Canada and Australia",
      gradient: "from-blue-500 to-indigo-600",
    },
  ];

  return (
    <div className="academics-page bg-white overflow-hidden">
      {/* Announcement */}
      <div className="bg-[#14215B] text-white px-4 py-3 text-center text-sm md:text-base">
        <p>
          <span className="font-bold">Admissions for 2027-28 are open!</span>{" "}
          Founding families save 25% when they enrol by 31 March 2027.
          <a
            href="/fees"
            className="ml-2 text-yellow-300 font-bold hover:underline"
          >
            See fees and offers →
          </a>
        </p>
      </div>

      {/* Hero */}
      <section className="relative min-h-[600px] lg:min-h-[680px] bg-gradient-to-br from-[#EAF5FF] via-[#93C5FD] to-[#14215B] overflow-hidden flex items-center">
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-white/30 rounded-full blur-3xl" />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-blue-300/30 rounded-full blur-3xl" />

        <div className="absolute top-24 left-[46%] hidden lg:grid grid-cols-5 gap-3 opacity-30">
          {Array.from({ length: 25 }).map((_, i) => (
            <span key={i} className="w-2 h-2 rounded-full bg-blue-900" />
          ))}
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-10 py-16">
          {/* Breadcrumb */}
          <div className="text-sm text-blue-950/80 mb-8">
            <a href="/" className="hover:text-blue-700">
              Home
            </a>
            <span className="mx-2">›</span>
            <a href="/programs" className="hover:text-blue-700">
              Programmes
            </a>
            <span className="mx-2">›</span>
            <span className="font-semibold">British Primary</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Hero Text */}
            <div className="text-left">
              <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/70 backdrop-blur-sm border border-white/60 text-blue-900 text-sm font-bold mb-6 shadow-sm">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                British Primary (Grades 1–5)
              </span>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#14215B] leading-tight mb-6">
                British Primary
                <span className="block text-blue-800 mt-2">
                  School Online
                </span>
                <span className="block text-2xl md:text-3xl text-blue-950/80 mt-3">
                  Grades 1–5 | Ages 5–11
                </span>
              </h1>

              <p className="text-lg md:text-xl text-blue-950/80 leading-relaxed mb-8 max-w-2xl">
                Our British Primary programme gives children in Grades 1–5,
                roughly ages 5 to 11, a strong start on the Pearson Edexcel
                British pathway. Lessons are taught live online by our teachers,
                and the curriculum is the same whether you live in Abu Dhabi,
                Bengaluru, Manchester or Sydney. It prepares children for Lower
                Secondary and, later, International GCSE.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={handleTrialClick}
                  className="px-8 py-4 bg-[#14215B] text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2"
                >
                  Book a Free 2-Week Trial
                  <ArrowRight className="w-5 h-5" />
                </button>

                <button
                  onClick={handleApplyClick}
                  className="px-8 py-4 bg-white text-[#14215B] border-2 border-blue-200 font-bold rounded-xl hover:bg-blue-50 hover:-translate-y-1 transition-all duration-300"
                >
                  Apply for 2027-28
                </button>
              </div>

              <div className="flex flex-wrap gap-4 mt-8">
                <div className="flex items-center gap-2 text-blue-950">
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                  <span className="font-semibold text-sm">
                    Live Online Classes
                  </span>
                </div>
                <div className="flex items-center gap-2 text-blue-950">
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                  <span className="font-semibold text-sm">
                    Pearson Edexcel Pathway
                  </span>
                </div>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative max-w-xl mx-auto w-full">
              <div className="absolute inset-0 bg-blue-700/20 rounded-[3rem] rotate-6 scale-95" />
              <div className="absolute inset-0 border-4 border-white/50 rounded-[3rem] -rotate-3" />

              <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white">
                <img
                  src="/images/path-british.jpg"
                  alt="Girl waving to her teacher during an online class"
                  className="w-full h-[400px] md:h-[480px] object-cover"
                />
              </div>

              {/* Floating Card */}
              <div className="absolute -left-5 md:-left-10 top-12 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-pink-100 flex items-center justify-center">
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500" />
                  </span>
                </div>
                <div>
                  <p className="font-bold text-[#14215B]">
                    Live Online Classes
                  </p>
                  <p className="text-xs text-gray-500">
                    Nursery to Grade 12
                  </p>
                </div>
              </div>

              <div className="absolute -right-3 md:-right-8 bottom-12 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-yellow-100 flex items-center justify-center">
                  <Star className="w-6 h-6 text-yellow-500 fill-yellow-500" />
                </div>
                <div>
                  <p className="font-bold text-[#14215B]">
                    Admissions Open
                  </p>
                  <p className="text-xs text-gray-500">2027-28</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="max-w-4xl mx-auto text-center">
            <span className="text-blue-600 font-bold tracking-wide uppercase text-sm">
              Grades 1–5 | Ages 5–11
            </span>

            <h2 className="text-3xl md:text-4xl font-bold text-[#14215B] mt-4 mb-6">
              A Strong Foundation for Lifelong Learning
            </h2>

            <p className="text-gray-600 text-lg leading-relaxed">
              Our British Primary programme gives children in Grades 1–5,
              roughly ages 5 to 11, a strong start on the Pearson Edexcel
              British pathway. Lessons are taught live online by our teachers,
              and the curriculum is the same whether you live in Abu Dhabi,
              Bengaluru, Manchester or Sydney. It prepares children for Lower
              Secondary and, later, International GCSE.
            </p>
          </div>
        </div>
      </section>

      {/* Subjects */}
      <section className="py-16 md:py-20 bg-gradient-to-b from-sky-50 to-white">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-blue-600 font-bold uppercase tracking-wide text-sm">
              Curriculum
            </span>

            <h2 className="text-3xl md:text-4xl font-bold text-[#14215B] mt-4 mb-5">
              What Children Learn
            </h2>

            <p className="text-gray-600 text-lg">
              A balanced curriculum that builds academic knowledge, creativity,
              curiosity and essential skills.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {subjects.map((subject, index) => {
              const Icon = subject.icon;

              return (
                <div
                  key={index}
                  className="group bg-white rounded-3xl p-8 md:p-10 shadow-md hover:shadow-xl transition-all duration-300 border border-blue-100 hover:-translate-y-1"
                >
                  <div
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${subject.color} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform`}
                  >
                    <Icon className="w-8 h-8 text-white" />
                  </div>

                  <h3 className="text-2xl font-bold text-[#14215B] mb-4">
                    {subject.title}
                  </h3>

                  <p className="text-gray-600 leading-relaxed">
                    {subject.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Online Learning */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-blue-600 font-bold uppercase tracking-wide text-sm">
                The Online Experience
              </span>

              <h2 className="text-3xl md:text-4xl font-bold text-[#14215B] mt-4 mb-6">
                How a Primary Day Works Online
              </h2>

              <p className="text-gray-600 leading-relaxed text-lg mb-6">
                Learning online doesn't mean sitting in front of a screen all
                day. Our sessions are short, interactive and balanced with
                screen breaks and offline activities.
              </p>

              <p className="text-gray-600 leading-relaxed text-lg">
                Teachers use games, quizzes, group discussions and practical
                tasks to keep children active and engaged. For Grades 1–2, a
                parent or carer should be close by for part of the day.
              </p>

              <div className="mt-8 p-5 bg-blue-50 rounded-2xl border border-blue-100">
                <div className="flex items-start gap-3">
                  <Clock className="w-6 h-6 text-blue-600 mt-1 shrink-0" />
                  <div>
                    <h3 className="font-bold text-[#14215B] mb-2">
                      Flexible and Interactive Learning
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Daily hours, session schedule and class size will be
                      confirmed.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative bg-gradient-to-br from-[#14215B] via-indigo-700 to-blue-800 rounded-[2.5rem] p-8 md:p-10 text-white shadow-xl overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-40 h-40 bg-blue-300/20 rounded-full blur-3xl" />

              <div className="relative z-10">
                <div className="w-14 h-14 bg-white/15 rounded-2xl flex items-center justify-center mb-6">
                  <Laptop className="w-7 h-7 text-white" />
                </div>

                <h3 className="text-2xl md:text-3xl font-bold mb-8">
                  A Balanced Learning Experience
                </h3>

                <div className="space-y-6">
                  {learningExperience.map((item, index) => (
                    <div key={index} className="flex gap-4 items-start">
                      <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                        <Star className="w-5 h-5 text-yellow-300 fill-yellow-300" />
                      </div>

                      <div>
                        <h4 className="font-bold text-lg mb-1">
                          {item.title}
                        </h4>
                        <p className="text-blue-100 text-sm leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-blue-50 via-white to-cyan-50">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-blue-600 font-bold uppercase tracking-wide text-sm">
              The Edulectual Experience
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#14215B] mt-4 mb-5">
              Learning Beyond the Screen
            </h2>
            <p className="text-gray-600 text-lg">
              We combine live instruction, independent activities and
              collaborative learning to create a balanced online school
              experience.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-7 shadow-sm hover:shadow-xl border border-blue-100 transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center mb-5">
                    <Icon className="w-7 h-7 text-white" />
                  </div>

                  <h3 className="text-xl font-bold text-[#14215B] mb-3">
                    {feature.title}
                  </h3>

                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Assessment */}
      <section className="py-16 md:py-20 bg-gradient-to-b from-indigo-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-blue-600 font-bold uppercase tracking-wide text-sm">
              Progress and Growth
            </span>

            <h2 className="text-3xl md:text-4xl font-bold text-[#14215B] mt-4 mb-5">
              Assessment
            </h2>

            <p className="text-gray-600 text-lg leading-relaxed">
              We believe assessment is an essential part of understanding
              every child's learning journey. Our teachers continuously
              monitor progress and provide feedback to support improvement.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {assessmentItems.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="bg-white p-8 rounded-3xl shadow-md border border-blue-100 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center mb-5">
                    <Icon className="w-8 h-8 text-white" />
                  </div>

                  <h3 className="text-xl font-bold text-[#14215B] mb-3">
                    {item.title}
                  </h3>

                  <p className="text-gray-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-8 max-w-3xl mx-auto text-center bg-white rounded-2xl border border-blue-200 p-6 shadow-sm">
            <p className="text-gray-600 text-sm leading-relaxed">
              Pearson Edexcel iPrimary achievement tests, if applicable, will
              be confirmed.
            </p>
          </div>
        </div>
      </section>

      {/* Progression */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="relative overflow-hidden bg-gradient-to-br from-blue-700 via-indigo-700 to-[#14215B] rounded-[2.5rem] p-8 md:p-12 text-white shadow-xl">
            <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-white/10 blur-3xl" />
            <div className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full bg-blue-300/20 blur-3xl" />

            <div className="relative z-10 max-w-4xl mx-auto text-center">
              <div className="w-16 h-16 mx-auto bg-white/20 rounded-2xl flex items-center justify-center mb-6">
                <GraduationCap className="w-8 h-8 text-white" />
              </div>

              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Moving On to Lower Secondary
              </h2>

              <p className="text-blue-100 text-lg leading-relaxed mb-8">
                At the end of Grade 5, children move up to our British Lower
                Secondary programme for Grades 6–8 without changing school.
                This transition helps learners continue building academic
                confidence and prepare for the next stage of their education.
              </p>

              <a
                href="/british-lower-secondary"
                className="inline-flex items-center gap-2 px-7 py-3 bg-white text-blue-900 font-bold rounded-xl hover:bg-blue-50 transition-all"
              >
                Explore Lower Secondary
                <ArrowRight className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Fees */}
      <section className="py-16 md:py-20 bg-gradient-to-b from-sky-50 to-white">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-blue-600 font-bold uppercase tracking-wide text-sm">
              Fee Information
            </span>

            <h2 className="text-3xl md:text-4xl font-bold text-[#14215B] mt-4 mb-5">
              Indicative Tuition Fees for 2027-28
            </h2>

            <p className="text-gray-600 text-lg">
              Tuition fees vary by region. The following figures are
              indicative and final fees are yet to be confirmed.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {feeCards.map((fee, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl p-8 shadow-lg border border-blue-100 text-center hover:-translate-y-1 hover:shadow-xl transition-all duration-300"
              >
                <div
                  className={`w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br ${fee.gradient} flex items-center justify-center mb-6 shadow-lg`}
                >
                  <Award className="w-8 h-8 text-white" />
                </div>

                <h3 className="text-xl font-bold text-[#14215B] mb-4">
                  {fee.region}
                </h3>

                <div className="text-blue-700 text-2xl md:text-3xl font-bold mb-3 break-words">
                  {fee.currency} {fee.amount}
                </div>

                <p className="text-gray-500 text-sm">{fee.detail}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 bg-white rounded-3xl border border-blue-100 shadow-sm p-6 md:p-8 max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row gap-5 items-center text-center md:text-left">
              <div className="w-14 h-14 shrink-0 rounded-2xl bg-yellow-100 flex items-center justify-center">
                <Star className="w-7 h-7 text-yellow-500 fill-yellow-500" />
              </div>

              <div className="flex-1">
                <h3 className="text-xl font-bold text-[#14215B] mb-2">
                  Founding Family Offer
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Founding families can save 25% when they enrol by 31 March
                  2027. Registration fee offers are available during the
                  launch period.
                </p>
              </div>

              <a
                href="/fees"
                className="inline-flex items-center gap-2 text-blue-700 font-bold hover:underline shrink-0"
              >
                View Fees
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <p className="text-center text-gray-500 text-sm mt-8">
            Final tuition fees for the 2027-28 academic year are subject to
            confirmation.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* FAQ Intro */}
            <div>
              <span className="inline-flex items-center gap-2 text-blue-600 font-bold uppercase tracking-wide text-sm">
                <Sparkles className="w-4 h-4" />
                Frequently Asked Questions
              </span>

              <h2 className="text-3xl md:text-4xl font-bold text-[#14215B] mt-4 mb-6">
                Everything You Need to Know
              </h2>

              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                Still deciding? Explore our other programmes, pathways and
                admissions information to help you make the right choice for
                your child.
              </p>

              <div className="flex flex-wrap gap-3">
                {[
                  {
                    label: "British Lower Secondary",
                    href: "/british-lower-secondary",
                  },
                  { label: "Early Years Online", href: "/early-years" },
                  { label: "Indian Primary", href: "/primary" },
                  { label: "Online School Fees", href: "/fees" },
                  { label: "Admissions", href: "/admissions" },
                ].map((chip, index) => (
                  <a
                    key={index}
                    href={chip.href}
                    className="px-4 py-2 bg-blue-50 border border-blue-100 text-blue-800 rounded-full text-sm font-semibold hover:bg-blue-100 transition-colors"
                  >
                    {chip.label}
                  </a>
                ))}
              </div>
            </div>

            {/* FAQ Accordion */}
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className={`border rounded-2xl overflow-hidden transition-all duration-300 ${
                    openFaq === index
                      ? "border-blue-300 shadow-md bg-blue-50/50"
                      : "border-blue-100 bg-white shadow-sm hover:shadow-md"
                  }`}
                >
                  <button
                    onClick={() =>
                      setOpenFaq(openFaq === index ? null : index)
                    }
                    className="w-full flex justify-between items-center gap-4 p-5 md:p-6 text-left"
                  >
                    <span className="font-bold text-[#14215B] text-base md:text-lg">
                      {faq.question}
                    </span>

                    {openFaq === index ? (
                      <ChevronUp className="w-5 h-5 text-blue-600 shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-blue-600 shrink-0" />
                    )}
                  </button>

                  {openFaq === index && (
                    <div className="px-5 md:px-6 pb-6 text-gray-600 leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Admissions CTA */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-blue-600 via-indigo-700 to-[#14215B] shadow-2xl">
            <div className="absolute -top-20 -left-20 w-72 h-72 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-blue-300/20 rounded-full blur-3xl" />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 items-center">
              <div className="px-8 py-12 md:px-12 lg:py-16 text-white">
                <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/15 border border-white/20 text-sm font-bold mb-6">
                  <Star className="w-4 h-4 text-yellow-300 fill-yellow-300" />
                  Admissions Open
                </span>

                <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
                  Admissions for 2027-28 Are Open
                </h2>

                <p className="text-lg md:text-xl text-blue-100 leading-relaxed mb-6">
                  Try a free 2-week trial class with our teachers, then apply
                  when you are ready. The ₹999 / USD 12 registration fee is
                  waived during our launch.
                </p>

                <div className="bg-white/10 border border-white/20 rounded-2xl p-5 mb-8">
                  <p className="text-blue-100 mb-2">
                    Annual fees from
                  </p>

                  <p className="text-2xl md:text-3xl font-bold text-white">
                    ₹71,000 / USD 2,200
                  </p>

                  <p className="text-sm text-blue-100 mt-1">
                    India / International families
                  </p>

                  <a
                    href="/fees"
                    className="inline-flex items-center gap-2 mt-4 text-yellow-300 font-bold hover:underline"
                  >
                    See full fees
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={handleTrialClick}
                    className="px-8 py-4 bg-white text-blue-900 font-bold rounded-xl shadow-lg hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    Book a Free 2-Week Trial
                    <ArrowRight className="w-5 h-5" />
                  </button>

                  <button
                    onClick={handleApplyClick}
                    className="px-8 py-4 bg-white/10 border border-white/40 text-white font-bold rounded-xl hover:bg-white/20 hover:-translate-y-1 transition-all duration-300"
                  >
                    Apply for 2027-28
                  </button>
                </div>
              </div>

              <div className="relative h-full min-h-[350px] lg:min-h-[600px]">
                <img
                  src="/images/family-india.jpg"
                  alt="Family at home with a laptop and drawing activities"
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#14215B]/40 to-transparent lg:bg-gradient-to-l lg:from-[#14215B]/30 lg:to-transparent" />

                <div className="absolute bottom-8 left-6 right-6 md:left-10 md:right-10 bg-white/95 backdrop-blur-sm rounded-2xl p-5 shadow-xl">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-yellow-100 flex items-center justify-center shrink-0">
                      <BookMarked className="w-6 h-6 text-yellow-600" />
                    </div>

                    <div>
                      <p className="font-bold text-[#14215B]">
                        Start Your Learning Journey
                      </p>
                      <p className="text-sm text-gray-600">
                        Discover a school that grows with your child.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BritishPrimary;