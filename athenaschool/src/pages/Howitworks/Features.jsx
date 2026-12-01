import React from "react";
import { Link } from "react-router-dom";
import {
  BookOpen,
  Users,
  Clock,
  Star,
  Tag,
  Monitor,
  Laptop,
  Tablet,
  Headphones,
  GraduationCap,
  Heart,
  Globe,
  Lightbulb,
  ShieldCheck,
  MessageCircle,
  ClipboardCheck,
  FileText,
  Video,
  Languages,
  Palette,
  Bot,
  Wifi,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  UserRound,
  Trophy,
  CalendarCheck,
} from "lucide-react";

const Features = () => {
  const learnersFeatures = [
    {
      icon: Globe,
      title: "Live Classes",
      description:
        "Teacher-led lessons on a fixed timetable for your region, with discussion, questions and group work.",
      color: "bg-pink-100 text-pink-600",
    },
    {
      icon: Video,
      title: "Assignments and Projects",
      description:
        "Practice tasks after lessons, longer projects each term, and written feedback from teachers on the platform.",
      color: "bg-sky-100 text-sky-600",
    },
    {
      icon: Clock,
      title: "Assessments",
      description:
        "Quizzes, end-of-unit checks and term assessments, plus mock exams and exam preparation in Grades 9–12.",
      color: "bg-amber-100 text-amber-600",
    },
    {
      icon: Star,
      title: "Group Work and Clubs",
      description:
        "Breakout rooms, presentations, a learner council and a student podcast give children opportunities to work and speak together.",
      color: "bg-purple-100 text-purple-600",
    },
    {
      icon: Tag,
      title: "Learning Materials",
      description:
        "Digital resources on the platform for every lesson to support classroom learning and independent practice.",
      color: "bg-emerald-100 text-emerald-600",
    },
    {
      icon: Trophy,
      title: "Student Activities",
      description:
        "Opportunities to collaborate, explore interests, develop leadership and participate in a wider learning community.",
      color: "bg-orange-100 text-orange-600",
    },
  ];

  const parentFeatures = [
    "A parent view of timetable, attendance, assignments and grades.",
    "Regular progress reports [PLACEHOLDER: frequency].",
    "Online parent–teacher meetings.",
    "Onboarding and routine guidance for learning at home.",
  ];

  const supportFeatures = [
    "Learner support for technical issues.",
    "An inclusion team for children with additional needs.",
    "University and career guidance in the senior years.",
  ];

  const enrichmentFeatures = [
    {
      icon: Languages,
      title: "Languages",
      description:
        "Explore additional languages and develop communication skills.",
    },
    {
      icon: Lightbulb,
      title: "Computational Thinking",
      description:
        "Develop logical reasoning, problem-solving and digital thinking.",
    },
    {
      icon: Palette,
      title: "Music and Arts",
      description:
        "Explore creativity through artistic expression, music and activities.",
    },
    {
      icon: Bot,
      title: "Learning Garage",
      description:
        "Making, robotics and hands-on workshops for creative exploration.",
    },
  ];

  const platformFeatures = [
    {
      icon: Video,
      title: "The Virtual Classroom",
      description:
        "Live lessons run in a virtual classroom with video, audio, a shared whiteboard, screen sharing, polls and breakout rooms. Teachers can bring students into small groups, check answers in real time and give individual help.",
    },
    {
      icon: FileText,
      title: "Assignments and Feedback",
      description:
        "Teachers post tasks after lessons. Students upload their work, and teachers mark it and return feedback, so everything stays in one timeline that parents can see too.",
    },
    {
      icon: ClipboardCheck,
      title: "Progress Tracking",
      description:
        "Attendance, assignment completion and assessment results are recorded. Teachers use this to spot children who need help early, and parents see the same picture in their dashboard.",
    },
  ];

  const safetyFeatures = [
    {
      icon: ShieldCheck,
      title: "Learner Login and Access",
      description:
        "Each learner has a unique login. Classes are only open to enrolled students and staff.",
    },
    {
      icon: Users,
      title: "Classroom Controls",
      description:
        "Teachers control who can speak, share screens and chat in lessons.",
    },
    {
      icon: Heart,
      title: "Safety and Privacy",
      description:
        "Personal data is handled according to our privacy policy [PLACEHOLDER: link] and applicable law.",
    },
    {
      icon: Laptop,
      title: "Everyday Device Compatibility",
      description:
        "The platform runs in a modern web browser on a laptop, desktop or tablet. There is nothing complicated to install. [PLACEHOLDER: confirm app availability.]",
    },
    {
      icon: Bot,
      title: "AI Tools, Used Carefully",
      description:
        "Where we use AI, for example to suggest practice questions or flag when a learner may need support, teachers stay in charge and decide what reaches children. [PLACEHOLDER: confirm the AI features in use.]",
    },
    {
      icon: MessageCircle,
      title: "Help When You Need It",
      description:
        "If something goes wrong, learner support can help by message, email or call during support hours, and common fixes are listed on our help page.",
    },
  ];

  const setupFeatures = [
    {
      icon: Monitor,
      title: "Study Table",
      description: "A dedicated and organised learning space.",
    },
    {
      icon: UserRound,
      title: "Comfortable Chair",
      description: "Comfortable seating for focused learning.",
    },
    {
      icon: Laptop,
      title: "Laptop or Desktop",
      description: "Recommended primary learning device.",
    },
    {
      icon: Tablet,
      title: "Tablet",
      description: "An alternative device for younger learners.",
    },
  ];

  const excludedFeatures = [
    {
      icon: GraduationCap,
      title: "Exam Entry Fees",
      description:
        "Pearson Edexcel exam entry fees are paid directly to the exam centre and are not included in tuition. [PLACEHOLDER: confirm NIOS exam fees and any other extras.]",
    },
    {
      icon: Star,
      title: "Optional Enrichment",
      description:
        "Optional enrichment activities such as Learning Garage workshops or partner music classes may involve additional costs.",
    },
    {
      icon: Laptop,
      title: "Home Equipment",
      description:
        "The device, internet connection and learning setup at home are provided by the family.",
    },
  ];

  const Card = ({ icon: Icon, title, description, color = "bg-blue-100 text-blue-600" }) => (
    <div className="group h-full rounded-2xl bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div
        className={`mb-5 flex h-14 w-14 items-center justify-center rounded-2xl ${color}`}
      >
        <Icon size={27} />
      </div>
      <h3 className="mb-3 text-xl font-bold text-slate-800">{title}</h3>
      <p className="leading-relaxed text-slate-600">{description}</p>
    </div>
  );

  const TickItem = ({ children }) => (
    <li className="flex items-start gap-3 rounded-xl bg-white/80 p-4 shadow-sm">
      <CheckCircle2
        className="mt-0.5 shrink-0 text-emerald-500"
        size={21}
      />
      <span className="leading-relaxed text-slate-700">{children}</span>
    </li>
  );

  return (
    <div className="min-h-screen overflow-hidden bg-white font-sans text-slate-800">

      {/* Announcement */}
      <div className="bg-blue-950 px-4 py-3 text-center text-sm font-semibold text-white">
        Admissions for 2027-28 are open. Founding families save 25% when they
        enrol by 31 March 2027.
        <Link
          to="/fees"
          className="ml-2 inline-block font-bold text-yellow-300 underline underline-offset-4"
        >
          See fees and offers →
        </Link>
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-sky-100 to-blue-200 py-20 md:py-28">
        <div className="absolute -left-32 top-10 h-72 w-72 rounded-full bg-pink-200/40 blur-3xl" />
        <div className="absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-yellow-200/40 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5">
          <div className="mb-8 flex flex-wrap items-center gap-2 text-sm text-slate-600">
            <Link to="/" className="hover:text-blue-700">
              Home
            </Link>
            <span>›</span>
            <span>Online Learning</span>
            <span>›</span>
            <span className="font-semibold text-blue-700">
              Features and Technology
            </span>
          </div>

          <div className="grid items-center gap-14 lg:grid-cols-2">
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/80 px-5 py-2 text-sm font-bold text-blue-700 shadow-sm">
                <Sparkles size={17} />
                Features and Technology
              </div>

              <h1 className="mb-6 text-4xl font-extrabold leading-tight text-blue-950 md:text-5xl lg:text-6xl">
                Online School Features:
                <span className="mt-2 block text-blue-600">
                  What's Included at Edulectual K12
                </span>
              </h1>

              <p className="max-w-xl text-lg leading-relaxed text-slate-700 md:text-xl">
                When you enrol with Edulectual K12 Online School, your child
                gets a complete school experience delivered online. This page
                lists what is included so you can compare like with like.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  to="/apply-now#free-trial"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-7 py-4 font-bold text-white shadow-lg shadow-blue-200 transition free-trial-cta trial-cta-no-hover"
                >
                  Book a free 2-week trial
                  <ArrowRight size={18} />
                </Link>

                <Link
                  to="/apply-now#apply"
                  className="rounded-xl border-2 border-blue-600 px-7 py-4 font-bold text-blue-700 transition hover:bg-blue-600 hover:text-white apply-2027-28-cta apply-2027-28-cta-blue"
                >
                  Apply for 2027-28
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                {["Nursery to Grade 12", "Live Online Classes", "Global Learning"].map(
                  (item) => (
                    <span
                      key={item}
                      className="rounded-full bg-white/70 px-4 py-2 text-sm font-semibold text-blue-900 shadow-sm"
                    >
                      ✓ {item}
                    </span>
                  )
                )}
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-lg">
              <div className="absolute -inset-5 rounded-[3rem] bg-gradient-to-tr from-pink-200 via-yellow-100 to-blue-300 opacity-70 blur-xl" />

              <div className="relative overflow-hidden rounded-[2.5rem] border-8 border-white shadow-2xl">
                <img
                  src="/assets/images/tablet-girl.jpg"
                  alt="Girl learning on a tablet at home"
                  className="h-[450px] w-full object-cover"
                />
              </div>

              <div className="absolute -left-5 top-10 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-xl md:-left-10">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-pink-100">
                  <Video className="text-pink-600" />
                </div>
                <div>
                  <p className="font-bold text-slate-800">Live online classes</p>
                  <p className="text-sm text-slate-500">Nursery to Grade 12</p>
                </div>
              </div>

              <div className="absolute -bottom-5 -right-3 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-xl md:-right-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-yellow-100">
                  <Star className="text-amber-500" />
                </div>
                <div>
                  <p className="font-bold text-slate-800">Admissions open</p>
                  <p className="text-sm text-slate-500">2027-28</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Learner Features */}
      <section className="bg-gradient-to-b from-sky-50 to-white py-20">
        <div className="mx-auto max-w-7xl px-5">
          <div className="mb-12 text-center">
            <span className="mb-3 inline-block rounded-full bg-blue-100 px-4 py-2 text-sm font-bold text-blue-700">
              The student experience
            </span>
            <h2 className="text-3xl font-extrabold text-blue-950 md:text-4xl">
              Everything learners need to thrive
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
              A complete learning experience combining live teaching, feedback,
              assessments, collaboration and digital learning resources.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {learnersFeatures.map((feature) => (
              <Card
                key={feature.title}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                color={feature.color}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Parent Features */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-5">
          <div className="mb-12 text-center">
            <span className="mb-3 inline-block rounded-full bg-purple-100 px-4 py-2 text-sm font-bold text-purple-700">
              Parent partnership
            </span>
            <h2 className="text-3xl font-extrabold text-blue-950 md:text-4xl">
              Features for parents
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
              Stay informed, involved and connected to your child's learning
              journey.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {parentFeatures.map((feature, index) => (
              <TickItem key={index}>{feature}</TickItem>
            ))}
          </div>
        </div>
      </section>

      {/* Support */}
      <section className="bg-gradient-to-br from-orange-50 to-pink-50 py-20">
        <div className="mx-auto max-w-7xl px-5">
          <div className="mb-12 text-center">
            <span className="mb-3 inline-block rounded-full bg-orange-100 px-4 py-2 text-sm font-bold text-orange-700">
              We're here to help
            </span>
            <h2 className="text-3xl font-extrabold text-blue-950 md:text-4xl">
              Support throughout the journey
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {supportFeatures.map((feature, index) => (
              <div
                key={index}
                className="flex items-start gap-4 rounded-2xl bg-white p-6 shadow-sm transition hover:shadow-lg"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-100">
                  {index === 0 ? (
                    <Monitor className="text-orange-600" />
                  ) : index === 1 ? (
                    <Heart className="text-orange-600" />
                  ) : (
                    <GraduationCap className="text-orange-600" />
                  )}
                </div>
                <p className="font-semibold leading-relaxed text-slate-700">
                  {feature}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enrichment */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-5">
          <div className="mb-12 text-center">
            <span className="mb-3 inline-block rounded-full bg-green-100 px-4 py-2 text-sm font-bold text-green-700">
              Beyond academics
            </span>
            <h2 className="text-3xl font-extrabold text-blue-950 md:text-4xl">
              Optional enrichment
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
              Opportunities for learners to explore new interests, develop
              creativity and discover their strengths.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {enrichmentFeatures.map((feature) => (
              <Card
                key={feature.title}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                color="bg-green-100 text-green-600"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Home Setup */}
      <section className="bg-gradient-to-br from-emerald-50 to-teal-50 py-20">
        <div className="mx-auto max-w-7xl px-5">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <span className="mb-3 inline-block rounded-full bg-emerald-100 px-4 py-2 text-sm font-bold text-emerald-700">
                Learning from home
              </span>

              <h2 className="mb-6 text-3xl font-extrabold text-emerald-950 md:text-4xl">
                Recommended setup at home
              </h2>

              <p className="mb-6 text-lg leading-relaxed text-slate-700">
                A study table and a comfortable chair, a laptop or desktop (a
                tablet for the youngest), and a headset with a microphone.
                Prepare a comfortable space where learners can attend classes
                and focus on their work.
              </p>

              <Link
                to="/essential-requirements"
                className="inline-flex items-center gap-2 font-bold text-emerald-700 hover:text-emerald-900"
              >
                See the full requirements page
                <ArrowRight size={18} />
              </Link>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              {setupFeatures.map((feature) => (
                <Card
                  key={feature.title}
                  icon={feature.icon}
                  title={feature.title}
                  description={feature.description}
                  color="bg-emerald-100 text-emerald-600"
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Learning Platform */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-50 py-20">
        <div className="mx-auto max-w-7xl px-5">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <span className="mb-3 inline-block rounded-full bg-blue-100 px-4 py-2 text-sm font-bold text-blue-700">
                Connected learning
              </span>

              <h2 className="mb-6 text-3xl font-extrabold text-blue-950 md:text-4xl">
                Our Online School Learning Platform
              </h2>

              <p className="mb-6 text-lg leading-relaxed text-slate-700">
                Every Edulectual K12 class, assignment and report lives on one
                learning platform. We built it with Athena LMS, a
                learning-technology company [PLACEHOLDER: Farah to confirm
                this wording], so that children, teachers and parents each
                see what they need in one place.
              </p>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 rounded-3xl bg-blue-200/50 blur-xl" />
              <div className="relative overflow-hidden rounded-3xl bg-white p-3 shadow-xl">
                <img
                  src="/assets/images/boy-tablet.jpg"
                  alt="Boy learning on a laptop and tablet"
                  loading="lazy"
                  className="h-[350px] w-full rounded-2xl object-cover"
                />
              </div>
            </div>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {platformFeatures.map((feature) => (
              <Card
                key={feature.title}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                color="bg-blue-100 text-blue-600"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Virtual Classroom */}
      <section className="bg-gradient-to-br from-purple-50 to-pink-50 py-20">
        <div className="mx-auto max-w-7xl px-5">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="relative">
              <div className="absolute -inset-4 rounded-3xl bg-purple-200/50 blur-xl" />
              <div className="relative overflow-hidden rounded-3xl bg-white p-3 shadow-xl">
                <img
                  src="/assets/images/early-letters.jpg"
                  alt="Young child holding a letter card in an online class"
                  loading="lazy"
                  className="h-[350px] w-full rounded-2xl object-cover"
                />
              </div>
            </div>

            <div>
              <span className="mb-3 inline-block rounded-full bg-purple-100 px-4 py-2 text-sm font-bold text-purple-700">
                Interactive lessons
              </span>

              <h2 className="mb-6 text-3xl font-extrabold text-blue-950 md:text-4xl">
                The virtual classroom
              </h2>

              <p className="text-lg leading-relaxed text-slate-700">
                Live lessons run in a virtual classroom with video, audio, a
                shared whiteboard, screen sharing, polls and breakout rooms.
                Teachers can bring students into small groups, check answers
                in real time and give individual help.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Learning Materials */}
      <section className="bg-gradient-to-br from-yellow-50 to-orange-50 py-20">
        <div className="mx-auto max-w-7xl px-5">
          <div className="mb-12 text-center">
            <span className="mb-3 inline-block rounded-full bg-yellow-100 px-4 py-2 text-sm font-bold text-yellow-700">
              Learning resources
            </span>
            <h2 className="text-3xl font-extrabold text-blue-950 md:text-4xl">
              Learning materials and progress
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <Card
              icon={BookOpen}
              title="Assignments and Feedback"
              description="Teachers post tasks after lessons. Students upload their work, and teachers mark it and return feedback, so everything stays in one timeline that parents can see too."
              color="bg-yellow-100 text-yellow-600"
            />

            <Card
              icon={ClipboardCheck}
              title="Progress Tracking"
              description="Attendance, assignment completion and assessment results are recorded automatically. Teachers use this to spot children who need help early, and parents see the same picture in their dashboard."
              color="bg-orange-100 text-orange-600"
            />
          </div>
        </div>
      </section>

      {/* Safety */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-5">
          <div className="mb-12 text-center">
            <span className="mb-3 inline-block rounded-full bg-indigo-100 px-4 py-2 text-sm font-bold text-indigo-700">
              Responsible learning
            </span>
            <h2 className="text-3xl font-extrabold text-blue-950 md:text-4xl">
              Safety and privacy
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
              A structured learning environment with managed access, teacher
              controls and a focus on responsible technology use.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {safetyFeatures.map((feature) => (
              <Card
                key={feature.title}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                color="bg-indigo-100 text-indigo-600"
              />
            ))}
          </div>
        </div>
      </section>

      {/* What is not included */}
      <section className="bg-gradient-to-br from-rose-50 to-orange-50 py-20">
        <div className="mx-auto max-w-7xl px-5">
          <div className="mb-12 text-center">
            <span className="mb-3 inline-block rounded-full bg-rose-100 px-4 py-2 text-sm font-bold text-rose-700">
              Transparent fees
            </span>
            <h2 className="text-3xl font-extrabold text-blue-950 md:text-4xl">
              What is not included
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
              To avoid surprises, here is what sits outside tuition.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {excludedFeatures.map((feature) => (
              <Card
                key={feature.title}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                color="bg-rose-100 text-rose-600"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Trial */}
      <section className="bg-gradient-to-br from-green-50 to-emerald-50 py-20">
        <div className="mx-auto max-w-7xl px-5">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <span className="mb-3 inline-block rounded-full bg-green-100 px-4 py-2 text-sm font-bold text-green-700">
                Experience it first
              </span>

              <h2 className="mb-6 text-3xl font-extrabold text-blue-950 md:text-4xl">
                Try it before you decide
              </h2>

              <p className="text-lg leading-relaxed text-slate-700">
                Every feature on this page is part of the free 2-week trial
                or demo class, so your child can experience live lessons,
                feedback and the platform before you apply.
              </p>

              <Link
                to="/apply-now#free-trial"
                className="mt-8 inline-flex items-center gap-2 rounded-xl bg-green-600 px-7 py-4 font-bold text-white shadow-lg shadow-green-200 transition free-trial-cta free-trial-cta-blue trial-cta-no-hover"
              >
                Book a free 2-week trial
                <ArrowRight size={18} />
              </Link>
            </div>

            <div className="overflow-hidden rounded-3xl shadow-xl">
              <img
                src="/assets/images/girls-wave.jpg"
                alt="Two girls waving to their class on a laptop"
                loading="lazy"
                className="h-[350px] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Explore more */}
      <section className="bg-orange-50 py-14">
        <div className="mx-auto max-w-7xl px-5">
          <h2 className="mb-6 text-2xl font-extrabold text-blue-950">
            Explore more
          </h2>

          <div className="flex flex-wrap gap-3">
            {[
              { text: "How online school works", link: "/how-it-works" },
              { text: "Our learning platform", link: "/features" },
              {
                text: "Device and internet requirements",
                link: "/essential-requirements",
              },
              { text: "Fees and what tuition covers", link: "/fees" },
            ].map((chip) => (
              <Link
                key={chip.text}
                to={chip.link}
                className="rounded-full border border-orange-200 bg-white px-5 py-3 font-semibold text-slate-700 shadow-sm transition hover:border-orange-400 hover:bg-orange-100 hover:text-orange-800"
              >
                {chip.text} →
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-5 py-20">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-blue-600 via-blue-700 to-blue-950 p-8 text-white shadow-2xl md:p-14">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-yellow-300/20 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-pink-300/20 blur-3xl" />

          <div className="relative grid items-center gap-12 lg:grid-cols-2">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-bold">
                <CalendarCheck size={17} />
                Admissions 2027-28
              </div>

              <h2 className="mb-6 text-3xl font-extrabold md:text-5xl">
                Admissions for 2027-28 are open!
              </h2>

              <p className="mb-5 text-lg leading-relaxed text-blue-100">
                Try a free 2-week trial class with our teachers, then apply
                when you are ready. The{" "}
                <span className="font-bold text-yellow-300">₹999</span> /{" "}
                <span className="font-bold text-yellow-300">USD 12</span>{" "}
                registration fee is waived during our launch.
              </p>

              <p className="mb-8 text-lg font-semibold text-white">
                Annual fees from{" "}
                <span className="text-yellow-300">₹71,000</span> (India) /{" "}
                <span className="text-yellow-300">USD 2,200</span>{" "}
                (international families).
              </p>

              <Link
                to="/fees"
                className="mb-8 inline-block font-bold text-yellow-300 underline underline-offset-4 hover:text-yellow-100"
              >
                See full fees →
              </Link>

              <div className="flex flex-wrap gap-4">
                <Link
                  to="/apply-now#free-trial"
                  className="inline-flex items-center gap-2 rounded-xl bg-yellow-400 px-7 py-4 font-bold text-blue-950 transition free-trial-cta free-trial-cta-blue trial-cta-no-hover"
                >
                  Book a free 2-week trial
                  <ArrowRight size={18} />
                </Link>

                <Link
                  to="/apply-now#apply"
                  className="rounded-xl border-2 border-white px-7 py-4 font-bold text-white transition hover:bg-white hover:text-blue-950 apply-2027-28-cta"
                >
                  Apply for 2027-28
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 rounded-3xl bg-white/10 blur-xl" />
              <div className="relative overflow-hidden rounded-3xl border-4 border-white/20 shadow-xl">
                <img
                  src="/assets/images/girls-wave.jpg"
                  alt="Two girls waving to their class on a laptop"
                  loading="lazy"
                  className="h-[400px] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Features;