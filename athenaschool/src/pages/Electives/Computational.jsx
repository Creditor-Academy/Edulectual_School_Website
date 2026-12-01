import React from "react";
import {
  Brain,
  Cpu,
  Lightbulb,
  Target,
  ArrowRight,
  Code2,
  Puzzle,
  Users,
  GraduationCap,
  Sparkles,
  Rocket,
  BookOpen,
  Star,
  Monitor,
} from "lucide-react";

const Computational = () => {
  const coreIdeas = [
    {
      title: "Breaking Problems Down",
      description:
        "Splitting a big problem into smaller parts that are easier to solve, like planning a project one step at a time.",
      icon: Target,
      color: "bg-[#FF6B6B]",
      bg: "bg-[#FFF0F0]",
    },
    {
      title: "Spotting Patterns",
      description:
        "Noticing what is similar between problems so earlier solutions can be reused.",
      icon: Cpu,
      color: "bg-[#FFD166]",
      bg: "bg-[#FFF8E7]",
    },
    {
      title: "Focusing on What Matters",
      description:
        "Ignoring unnecessary detail to see the heart of a problem, which is called abstraction.",
      icon: Lightbulb,
      color: "bg-[#6C63FF]",
      bg: "bg-[#F0EEFF]",
    },
    {
      title: "Writing Clear Steps",
      description:
        "Designing a precise sequence of instructions, an algorithm, that a person or computer can follow.",
      icon: Brain,
      color: "bg-[#38BDF8]",
      bg: "bg-[#EAF8FF]",
    },
  ];

  const learningStages = [
    {
      title: "Early Years and Primary",
      description:
        "Unplugged puzzles, sequencing games and block-based coding.",
      icon: Puzzle,
      color: "bg-[#FFF0E5]",
      iconColor: "text-[#F97316]",
    },
    {
      title: "Grades 6–8",
      description:
        "Block and text-based programming, simple apps and games, and data projects.",
      icon: Users,
      color: "bg-[#E7F9EE]",
      iconColor: "text-[#16A34A]",
    },
    {
      title: "Grades 9–12",
      description:
        "Programming in a text language and, on the British pathway, Computer Science as an International GCSE or A Level option [PLACEHOLDER: confirm].",
      icon: GraduationCap,
      color: "bg-[#EEEAFE]",
      iconColor: "text-[#7C3AED]",
    },
  ];

  const pathways = [
    {
      title: "Why it matters",
      description:
        "Children who can break down a problem and test their ideas become more confident in every subject. They also gain a head start in the digital skills that many future careers need.",
      icon: Brain,
      color: "bg-[#FF6B6B]",
    },
    {
      title: "Hands-on extension",
      description:
        "Children who love building can take it further in our Learning Garage robotics and electronics workshops.",
      icon: Rocket,
      color: "bg-[#38BDF8]",
    },
    {
      title: "Connections across subjects",
      description:
        "Computational thinking turns up everywhere. In maths, children break word problems into steps. In science, they spot patterns in results. In writing, they plan story structures before drafting. Teachers help learners use the same problem-solving habits across the curriculum.",
      icon: Lightbulb,
      color: "bg-[#FFD166]",
    },
  ];

  const exploreLinks = [
    {
      label: "British Lower Secondary subjects",
      href: "/british-lower-secondary",
    },
    {
      label: "Online IGCSE school",
      href: "/british-upper-secondary",
    },
    {
      label: "Learning Garage robotics",
      href: "/learning-garage",
    },
    {
      label: "Features included",
      href: "/features",
    },
  ];

  const trialLink = "/apply-now#free-trial";
  const applyLink = "/apply-now#apply";

  return (
    <div className="min-h-screen overflow-hidden bg-[#F8FBFF] text-[#14215B]">
      {/* Announcement Bar */}
      <div className="bg-[#14215B] px-4 py-3 text-center text-sm font-semibold text-white">
        <span>
          Admissions for 2027-28 are open. Founding families save 25% when they
          enrol by 31 March 2027.
        </span>{" "}
        <a
          href="/fees"
          className="ml-1 inline-block font-bold text-[#FFD166] hover:underline"
        >
          See fees and offers →
        </a>
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#EAF5FF] via-[#D9ECFF] to-[#B8D8FF] px-4 py-16 md:py-24">
        <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#FFD166]/30 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-[#A5F3FC]/50 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          {/* Breadcrumb */}
          <div className="mb-10 flex flex-wrap items-center gap-2 text-sm text-[#52648D]">
            <a href="/" className="hover:text-[#2563EB]">
              Home
            </a>
            <span>›</span>
            <span>Pathways &amp; Curriculum</span>
            <span>›</span>
            <span className="font-semibold text-[#14215B]">
              Computational Thinking and Coding
            </span>
          </div>

          <div className="grid items-center gap-12 lg:grid-cols-2">
            {/* Hero Text */}
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/80 px-5 py-2 text-sm font-bold text-[#2563EB] shadow-sm">
                <Star className="h-4 w-4 fill-[#FFD166] text-[#FFD166]" />
                Computational Thinking and Coding
              </div>

              <h1 className="mb-6 text-4xl font-extrabold leading-tight text-[#14215B] md:text-5xl lg:text-6xl">
                Computational Thinking and Coding for Kids
              </h1>

              <p className="max-w-2xl text-lg leading-8 text-[#445577] md:text-xl">
                Computational thinking is a way of solving problems that computer
                scientists use, but it is useful everywhere: in maths, science,
                writing and everyday life. At Edulectual K12 Online School,
                children learn it step by step, first through puzzles and games
                and later through real programming.
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <a
                  href={trialLink}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#2563EB] px-8 py-4 font-bold text-white shadow-lg shadow-blue-500/20 transition free-trial-cta trial-cta-no-hover"
                >
                  Book a free 2-week trial
                  <ArrowRight className="h-5 w-5" />
                </a>

                <a
                  href={applyLink}
                  className="inline-flex items-center justify-center rounded-full border-2 border-[#14215B] bg-white/70 px-8 py-4 font-bold text-[#14215B] transition hover:-translate-y-1 hover:bg-white apply-2027-28-cta apply-2027-28-cta-blue"
                >
                  Apply for 2027-28
                </a>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                {["Creative learning", "Logical thinking", "Coding skills"].map(
                  (tag, index) => (
                    <span
                      key={tag}
                      className={`rounded-full px-4 py-2 text-sm font-bold ${
                        index === 0
                          ? "bg-[#FFE4E9] text-[#C2415D]"
                          : index === 1
                          ? "bg-[#FFF2CC] text-[#925E00]"
                          : "bg-[#E0F2FE] text-[#0369A1]"
                      }`}
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative mx-auto w-full max-w-lg">
              <div className="absolute -inset-5 rounded-[3rem] bg-white/40 rotate-6" />
              <div className="absolute -inset-2 rounded-[2.5rem] bg-[#FFD166] -rotate-3" />

              <div className="relative overflow-hidden rounded-[2.5rem] border-8 border-white bg-white shadow-2xl">
                <img
                  src="/assets/images/coding.jpg"
                  alt="Boy working on code at a computer"
                  className="h-[350px] w-full object-cover md:h-[450px]"
                />
              </div>

              {/* Floating Cards */}
              <div className="absolute -left-8 top-8 rounded-2xl bg-white p-4 shadow-xl sm:-left-12">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-[#FFE4E9] p-3">
                    <Monitor className="h-6 w-6 text-[#E11D48]" />
                  </div>
                  <div>
                    <p className="font-bold text-[#14215B]">
                      Live online classes
                    </p>
                    <p className="text-sm text-gray-500">Nursery to Grade 12</p>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-8 -right-4 rounded-2xl bg-white p-4 shadow-xl sm:-right-10">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-[#FFF4CC] p-3">
                    <Star className="h-6 w-6 fill-[#F59E0B] text-[#F59E0B]" />
                  </div>
                  <div>
                    <p className="font-bold text-[#14215B]">Admissions open</p>
                    <p className="text-sm text-gray-500">2027-28</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Four Core Ideas */}
      <section className="relative bg-[#EAF6FF] px-4 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <span className="mb-3 inline-block rounded-full bg-white px-5 py-2 text-sm font-bold text-[#2563EB]">
              Think • Explore • Create
            </span>
            <h2 className="text-3xl font-extrabold md:text-4xl">
              The Four Core Ideas
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-[#52648D]">
              Four simple ways of thinking that help children tackle challenges
              and become confident problem-solvers.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {coreIdeas.map((idea, index) => {
              const Icon = idea.icon;

              return (
                <div
                  key={idea.title}
                  className={`${idea.bg} group rounded-[2rem] border border-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl`}
                >
                  <div
                    className={`${idea.color} mb-6 flex h-16 w-16 items-center justify-center rounded-2xl shadow-md transition group-hover:rotate-6`}
                  >
                    <Icon className="h-8 w-8 text-white" />
                  </div>

                  <span className="mb-2 block text-sm font-bold text-[#64748B]">
                    IDEA {index + 1}
                  </span>

                  <h3 className="mb-4 text-xl font-extrabold text-[#14215B]">
                    {idea.title}
                  </h3>

                  <p className="leading-7 text-[#52648D]">
                    {idea.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Learning Stages */}
      <section className="bg-white px-4 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <span className="mb-3 inline-block rounded-full bg-[#FFF4CC] px-5 py-2 text-sm font-bold text-[#925E00]">
              Learning progression
            </span>

            <h2 className="text-3xl font-extrabold md:text-4xl">
              What Children Do at Each Stage
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-lg text-[#52648D]">
              Coding and computational thinking grow alongside children's
              abilities, starting with playful exploration and progressing
              towards real-world programming.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {learningStages.map((stage) => {
              const Icon =
                stage.title === "Early Years and Primary"
                  ? Puzzle
                  : stage.title === "Grades 6–8"
                  ? Code2
                  : GraduationCap;

              return (
                <div
                  key={stage.title}
                  className={`${stage.color} group rounded-[2rem] p-8 transition duration-300 hover:-translate-y-2 hover:shadow-xl`}
                >
                  <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-sm">
                    <Icon className={`h-8 w-8 ${stage.iconColor}`} />
                  </div>

                  <h3 className="mb-4 text-2xl font-extrabold text-[#14215B]">
                    {stage.title}
                  </h3>

                  <p className="leading-7 text-[#52648D]">
                    {stage.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why It Matters, Hands-on, Cross-curricular */}
      <section className="bg-gradient-to-br from-[#E9FFF5] to-[#E5F5FF] px-4 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 md:grid-cols-3">
            {pathways.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-[2rem] bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                >
                  <div
                    className={`${item.color} mb-6 flex h-16 w-16 items-center justify-center rounded-2xl shadow-sm`}
                  >
                    <Icon className="h-8 w-8 text-white" />
                  </div>

                  <h3 className="mb-4 text-2xl font-extrabold text-[#14215B]">
                    {item.title}
                  </h3>

                  <p className="leading-8 text-[#52648D]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Explore More */}
      <section className="bg-[#FFF3E8] px-4 py-14">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-6 text-2xl font-extrabold text-[#14215B]">
            Explore More
          </h2>

          <div className="flex flex-wrap gap-3">
            {exploreLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="rounded-full border border-[#E7CDB5] bg-white px-5 py-3 font-bold text-[#14215B] transition hover:-translate-y-1 hover:border-[#2563EB] hover:text-[#2563EB] hover:shadow-md"
              >
                {link.label} →
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Admissions CTA */}
      <section className="px-4 py-20">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#14215B] via-[#2563EB] to-[#60A5FA] p-8 text-white shadow-2xl md:p-12 lg:p-16">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-[#FFD166]/20 blur-3xl" />

          <div className="relative grid items-center gap-10 lg:grid-cols-2">
            <div>
              <span className="mb-4 inline-block rounded-full bg-white/20 px-5 py-2 text-sm font-bold">
                Admissions open
              </span>

              <h2 className="mb-6 text-3xl font-extrabold md:text-4xl lg:text-5xl">
                Admissions for 2027-28 are open
              </h2>

              <p className="mb-6 text-lg leading-8 text-white/90">
                Try a free 2-week trial class with our teachers, then apply when
                you are ready. The{" "}
                <span className="font-extrabold text-[#FFD166]">
                  ₹999 / USD 12
                </span>{" "}
                registration fee is waived during our launch.
              </p>

              <p className="mb-8 text-lg font-semibold text-white/90">
                Annual fees from{" "}
                <span className="font-extrabold text-[#FFD166]">
                  ₹71,000
                </span>{" "}
                (India) /{" "}
                <span className="font-extrabold text-[#FFD166]">
                  USD 2,200
                </span>{" "}
                (international families).
                <a
                  href="/fees"
                  className="ml-2 font-extrabold text-[#FFD166] underline underline-offset-4 hover:text-white"
                >
                  See full fees →
                </a>
              </p>

              <div className="flex flex-col gap-4 sm:flex-row">
                <a
                  href={trialLink}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FFD166] px-8 py-4 font-extrabold text-[#14215B] transition free-trial-cta free-trial-cta-blue trial-cta-no-hover"
                >
                  Book a free 2-week trial
                  <ArrowRight className="h-5 w-5" />
                </a>

                <a
                  href={applyLink}
                  className="inline-flex items-center justify-center rounded-full border-2 border-white px-8 py-4 font-extrabold text-white transition hover:-translate-y-1 hover:bg-white hover:text-[#14215B] apply-2027-28-cta"
                >
                  Apply for 2027-28
                </a>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 rotate-3 rounded-[2rem] bg-[#FFD166]" />

              <div className="relative overflow-hidden rounded-[2rem] border-8 border-white shadow-xl">
                <img
                  src="/assets/images/boy-tablet.jpg"
                  alt="Boy joining an online class from home on a laptop"
                  loading="lazy"
                  className="h-[320px] w-full object-cover md:h-[400px]"
                />
              </div>

              <div className="absolute -bottom-5 -left-5 rounded-2xl bg-white px-5 py-4 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-[#E0F2FE] p-3">
                    <Sparkles className="h-6 w-6 text-[#2563EB]" />
                  </div>
                  <div>
                    <p className="font-extrabold text-[#14215B]">
                      Learn. Build. Explore.
                    </p>
                    <p className="text-sm text-gray-500">
                      Learning without limits
                    </p>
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

export default Computational;