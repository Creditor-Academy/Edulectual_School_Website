import React from "react";
import "../../Academics.css";
import {
  BookOpen,
  Calculator,
  FlaskConical,
  Globe,
  Monitor,
  Languages,
  Video,
  Clock,
  Star,
  ArrowRight,
  GraduationCap,
  ClipboardCheck,
  Lightbulb,
  ShieldCheck,
  Users,
  Target,
} from "lucide-react";
import { Link } from "react-router-dom";

const BritishLowerSecondary = () => {
  const subjects = [
    {
      title: "English",
      description:
        "Analysing fiction, non-fiction and poetry; writing essays, reports and stories.",
      icon: BookOpen,
      color: "#0B6F6B",
      bg: "#DDF5ED",
    },
    {
      title: "Mathematics",
      description:
        "Algebra, geometry, ratio and proportion, probability and statistics.",
      icon: Calculator,
      color: "#14215B",
      bg: "#DBEAFE",
    },
    {
      title: "Science",
      description:
        "Biology, chemistry and physics taught as distinct strands, with virtual and at-home practicals.",
      icon: FlaskConical,
      color: "#C2410C",
      bg: "#FFEDD5",
    },
    {
      title: "Humanities and Global Perspectives",
      description: "History, geography and current issues.",
      icon: Globe,
      color: "#7C3AED",
      bg: "#EDE9FE",
    },
    {
      title: "Computing",
      description: "Programming concepts, data and digital safety.",
      icon: Monitor,
      color: "#0369A1",
      bg: "#E0F2FE",
    },
    {
      title: "Additional Languages and the Arts",
      description: "[PLACEHOLDER: confirm options.]",
      icon: Languages,
      color: "#BE185D",
      bg: "#FCE7F3",
    },
  ];

  const infoCards = [
    {
      title: "Teaching and independent study",
      description:
        "Students join live lessons on a regular timetable, work in small groups and take on longer projects. We gradually expect more independent study, such as planning work, meeting deadlines and revising, so students are ready for the pace of International GCSE.",
      icon: Video,
      color: "#0B6F6B",
    },
    {
      title: "Assessment and reporting",
      description:
        "Teachers use regular quizzes, written tasks and end-of-term assessments. Parents receive reports and can meet teachers online.",
      note: "[PLACEHOLDER: confirm whether learners take Pearson Edexcel iLowerSecondary achievement tests.]",
      icon: ClipboardCheck,
      color: "#F59E0B",
    },
    {
      title: "Choosing International GCSE subjects",
      description:
        "In Grade 8, students and parents meet with teachers to choose International GCSE subjects for Grades 9–10, based on strengths, interests and future plans.",
      icon: GraduationCap,
      color: "#7C3AED",
    },
  ];

  const faqItems = [
    {
      question: "Which grades are Lower Secondary?",
      answer: "Grades 6, 7 and 8, roughly ages 11 to 14.",
    },
    {
      question:
        "Can my child join in Grade 7 or 8 from another curriculum?",
      answer:
        "Yes. We use a placement check and may suggest some bridging work. [PLACEHOLDER: confirm.]",
    },
    {
      question: "What comes after Grade 8?",
      answer:
        "International GCSE courses in Grades 9–10, then International A Level.",
    },
  ];

  const highlights = [
    {
      title: "Think Critically",
      description:
        "Develop analytical thinking, problem-solving and curiosity through meaningful learning.",
      color: "#DBEAFE",
      accent: "#1D4ED8",
      icon: Lightbulb,
    },
    {
      title: "Learn Independently",
      description:
        "Build study habits, organisation and responsibility for future academic success.",
      color: "#DDF5ED",
      accent: "#0B6F6B",
      icon: Target,
    },
    {
      title: "Prepare for International GCSE",
      description:
        "Strengthen subject knowledge and academic skills for the next stage of education.",
      color: "#EDE9FE",
      accent: "#7C3AED",
      icon: GraduationCap,
    },
  ];

  return (
    <div className="academics-page">
      {/* Announcement Bar */}
      <div
        style={{
          background: "#14215B",
          color: "#fff",
          padding: "12px 20px",
          textAlign: "center",
          fontSize: "14px",
          fontWeight: 700,
        }}
      >
        Admissions for 2027-28 are open. Founding families save 25% when they
        enrol by 31 March 2027.{" "}
        <Link
          to="/fees"
          style={{
            color: "#FFD166",
            textDecoration: "underline",
            marginLeft: "6px",
          }}
        >
          See fees and offers →
        </Link>
      </div>

      {/* Hero Section */}
      <section
        className="relative overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, #FFFFFF 0%, #93C5FD 50%, #14215B 100%)",
          padding: "70px 20px 100px",
          minHeight: "600px",
        }}
      >
        <div className="container mx-auto max-w-7xl">
          {/* Breadcrumb */}
          <div
            style={{
              fontSize: "14px",
              marginBottom: "40px",
              color: "#14215B",
              fontWeight: 700,
            }}
          >
            <Link to="/" style={{ color: "inherit", textDecoration: "none" }}>
              Home
            </Link>{" "}
            &nbsp;›&nbsp;
            <Link
              to="/programs"
              style={{ color: "inherit", textDecoration: "none" }}
            >
              Programmes
            </Link>{" "}
            &nbsp;›&nbsp; British Lower Secondary (Grades 6–8)
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Hero Content */}
            <div>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  background: "#FFF1C2",
                  color: "#14215B",
                  padding: "10px 18px",
                  borderRadius: "30px",
                  fontWeight: 800,
                  marginBottom: "22px",
                }}
              >
                <Star size={16} fill="currentColor" />
                British Lower Secondary (Grades 6–8)
              </span>

              <h1
                style={{
                  fontFamily: "Fredoka, sans-serif",
                  color: "#14215B",
                  fontSize: "clamp(36px, 5vw, 60px)",
                  lineHeight: 1.2,
                  marginBottom: "25px",
                }}
              >
                British Lower Secondary Online (Grades 6–8)
              </h1>

              <p
                style={{
                  fontSize: "18px",
                  lineHeight: 1.8,
                  color: "#334155",
                }}
              >
                British Lower Secondary at Edulectual K12 covers Grades 6–8,
                roughly ages 11 to 14. These are the years when students move
                from learning the basics to thinking like a scientist, a
                historian or a writer. Our Pearson Edexcel-based curriculum
                builds the knowledge and study habits students need before
                they start International GCSE courses in Grade 9.
              </p>

              <div className="cta-buttons" style={{ marginTop: "30px" }}>
                <Link
                  to="/apply-now#free-trial"
                  className="btn-primary"
                  style={{
                    textDecoration: "none",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "10px",
                  }}
                >
                  Book a free 2-week trial <ArrowRight size={18} />
                </Link>

                <Link
                  to="/apply-now#apply"
                  className="btn-secondary"
                  style={{ textDecoration: "none" }}
                >
                  Apply for 2027-28
                </Link>
              </div>
            </div>

            {/* Hero Image */}
            <div
              style={{
                position: "relative",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  width: "350px",
                  height: "350px",
                  borderRadius: "50%",
                  border: "25px solid rgba(255,255,255,0.45)",
                }}
              />

              <div
                style={{
                  width: "100%",
                  maxWidth: "520px",
                  height: "400px",
                  position: "relative",
                  zIndex: 1,
                  borderRadius: "35px",
                  overflow: "hidden",
                  boxShadow: "0 25px 60px rgba(20,33,91,0.2)",
                }}
              >
                <img
                  src="/images/stage-lower.jpg"
                  alt="Middle-school student learning on a tablet"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                />
              </div>

              {/* Floating Card 1 */}
              <div
                style={{
                  position: "absolute",
                  left: "-10px",
                  bottom: "30px",
                  zIndex: 2,
                  background: "#fff",
                  borderRadius: "20px",
                  padding: "16px 20px",
                  boxShadow: "0 10px 35px rgba(0,0,0,0.12)",
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                }}
              >
                <div
                  style={{
                    background: "#FFE4E9",
                    padding: "12px",
                    borderRadius: "15px",
                  }}
                >
                  <Video size={24} color="#14215B" />
                </div>

                <div>
                  <strong style={{ color: "#14215B" }}>
                    Live online classes
                  </strong>
                  <small
                    style={{
                      display: "block",
                      color: "#64748b",
                      marginTop: "3px",
                    }}
                  >
                    Nursery to Grade 12
                  </small>
                </div>
              </div>

              {/* Floating Card 2 */}
              <div
                style={{
                  position: "absolute",
                  right: "-5px",
                  top: "30px",
                  zIndex: 2,
                  background: "#fff",
                  borderRadius: "20px",
                  padding: "16px 20px",
                  boxShadow: "0 10px 35px rgba(0,0,0,0.12)",
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                }}
              >
                <div
                  style={{
                    background: "#FFF1C2",
                    padding: "12px",
                    borderRadius: "15px",
                  }}
                >
                  <Star size={24} color="#14215B" />
                </div>

                <div>
                  <strong style={{ color: "#14215B" }}>
                    Admissions open
                  </strong>
                  <small
                    style={{
                      display: "block",
                      color: "#64748b",
                      marginTop: "3px",
                    }}
                  >
                    2027-28
                  </small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Subjects */}
      <section
        style={{
          padding: "80px 20px",
          background: "#E0F2FE",
        }}
      >
        <div className="container mx-auto max-w-7xl">
          <div style={{ textAlign: "center", marginBottom: "45px" }}>
            <span
              style={{
                display: "inline-block",
                background: "#DBEAFE",
                color: "#14215B",
                padding: "10px 20px",
                borderRadius: "30px",
                fontWeight: 800,
              }}
            >
              EXPLORE OUR CURRICULUM
            </span>

            <h2
              style={{
                fontFamily: "Fredoka, sans-serif",
                color: "#14215B",
                fontSize: "clamp(32px, 4vw, 45px)",
                marginTop: "20px",
              }}
            >
              Subjects
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {subjects.map((subject, index) => {
              const Icon = subject.icon;

              return (
                <div
                  key={index}
                  style={{
                    background: "#fff",
                    borderRadius: "28px",
                    padding: "32px",
                    boxShadow: "0 10px 30px rgba(20,33,91,0.06)",
                    transition: "transform 0.3s ease",
                  }}
                >
                  <div
                    style={{
                      background: subject.color,
                      width: "60px",
                      height: "60px",
                      borderRadius: "18px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginBottom: "22px",
                    }}
                  >
                    <Icon size={28} color="#fff" />
                  </div>

                  <h3
                    style={{
                      fontFamily: "Fredoka, sans-serif",
                      color: "#14215B",
                      fontSize: "24px",
                      marginBottom: "15px",
                    }}
                  >
                    {subject.title}
                  </h3>

                  <p style={{ lineHeight: 1.8, color: "#475569" }}>
                    {subject.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Teaching, Assessment and Subject Selection */}
      <section
        style={{
          padding: "80px 20px",
          background: "#DDF5ED",
        }}
      >
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {infoCards.map((card, index) => {
              const Icon = card.icon;

              return (
                <div
                  key={index}
                  style={{
                    background: "#fff",
                    padding: "35px",
                    borderRadius: "28px",
                    boxShadow: "0 10px 30px rgba(20,33,91,0.06)",
                  }}
                >
                  <div
                    style={{
                      background: card.color,
                      width: "60px",
                      height: "60px",
                      borderRadius: "18px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginBottom: "22px",
                    }}
                  >
                    <Icon size={28} color="#fff" />
                  </div>

                  <h3
                    style={{
                      fontFamily: "Fredoka, sans-serif",
                      color: "#14215B",
                      fontSize: "25px",
                      marginBottom: "18px",
                    }}
                  >
                    {card.title}
                  </h3>

                  <p style={{ color: "#475569", lineHeight: 1.8 }}>
                    {card.description}
                  </p>

                  {card.note && (
                    <p
                      style={{
                        background: "#FFF7E0",
                        color: "#92400E",
                        padding: "15px",
                        borderRadius: "15px",
                        marginTop: "18px",
                        lineHeight: 1.7,
                      }}
                    >
                      {card.note}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Fees */}
      <section
        style={{
          padding: "80px 20px",
          background: "#DDF5ED",
        }}
      >
        <div className="container mx-auto max-w-7xl">
          <div style={{ textAlign: "center", marginBottom: "40px" }}>
            <span
              style={{
                display: "inline-block",
                background: "#CCFBF1",
                color: "#0B6F6B",
                padding: "10px 20px",
                borderRadius: "30px",
                fontWeight: 800,
              }}
            >
              TUITION
            </span>

            <h2
              style={{
                fontFamily: "Fredoka, sans-serif",
                color: "#14215B",
                fontSize: "clamp(32px, 4vw, 45px)",
                marginTop: "20px",
              }}
            >
              Fees
            </h2>
          </div>

          <div
            style={{
              maxWidth: "1000px",
              margin: "0 auto",
              background: "#fff",
              borderRadius: "28px",
              padding: "35px",
              boxShadow: "0 10px 30px rgba(20,33,91,0.06)",
            }}
          >
            <div
              style={{
                display: "flex",
                gap: "15px",
                alignItems: "center",
                marginBottom: "25px",
              }}
            >
              <div
                style={{
                  width: "50px",
                  height: "50px",
                  background: "#C2410C",
                  color: "#fff",
                  borderRadius: "15px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "25px",
                  fontWeight: 800,
                }}
              >
                ₹
              </div>

              <div
                style={{
                  width: "50px",
                  height: "50px",
                  background: "#0B6F6B",
                  color: "#fff",
                  borderRadius: "15px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "25px",
                  fontWeight: 800,
                }}
              >
                $
              </div>
            </div>

            <p style={{ color: "#475569", lineHeight: 1.9, fontSize: "17px" }}>
              2027-28 tuition for Grades 6–8 on the Edexcel pathway is{" "}
              <strong style={{ color: "#0B6F6B" }}>₹1,21,000</strong> a year
              in India and <strong style={{ color: "#0B6F6B" }}>USD 3,000</strong>{" "}
              a year for international families in the UK, US, Canada and
              Australia (Gulf families: AED 7,500–9,500).{" "}
              <Link
                to="/fees"
                style={{
                  color: "#0B6F6B",
                  fontWeight: 800,
                }}
              >
                See all fees →
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* Typical Week */}
      <section
        style={{
          padding: "80px 20px",
          background: "#FFF1E8",
        }}
      >
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div
              style={{
                background: "#fff",
                padding: "35px",
                borderRadius: "28px",
                boxShadow: "0 10px 30px rgba(20,33,91,0.06)",
              }}
            >
              <div
                style={{
                  background: "#0B6F6B",
                  width: "60px",
                  height: "60px",
                  borderRadius: "18px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "22px",
                }}
              >
                <Clock color="#fff" size={28} />
              </div>

              <h2
                style={{
                  fontFamily: "Fredoka, sans-serif",
                  color: "#14215B",
                  fontSize: "28px",
                  marginBottom: "18px",
                }}
              >
                A typical week in Lower Secondary
              </h2>

              <p style={{ color: "#475569", lineHeight: 1.8 }}>
                A week mixes live lessons in each subject with independent
                tasks, a science practical that can be done at home, a group
                project session and time for reading. Teachers set clear
                deadlines on the learning platform, and parents can see what is
                due and what has been handed in.
              </p>
            </div>

            <div
              style={{
                background: "#fff",
                padding: "35px",
                borderRadius: "28px",
                boxShadow: "0 10px 30px rgba(20,33,91,0.06)",
              }}
            >
              <div
                style={{
                  background: "#F59E0B",
                  width: "60px",
                  height: "60px",
                  borderRadius: "18px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "22px",
                }}
              >
                <GraduationCap color="#fff" size={28} />
              </div>

              <h2
                style={{
                  fontFamily: "Fredoka, sans-serif",
                  color: "#14215B",
                  fontSize: "28px",
                  marginBottom: "18px",
                }}
              >
                Preparing for International GCSE
              </h2>

              <p style={{ color: "#475569", lineHeight: 1.8 }}>
                By the end of Grade 8, students should be comfortable writing
                extended answers, solving multi-step maths problems, carrying
                out and writing up simple experiments and revising for tests.
                These are the core skills International GCSE courses build on,
                and we teach them on purpose rather than leaving them to chance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section
        style={{
          padding: "80px 20px",
          background: "#fff",
        }}
      >
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* FAQ Intro */}
            <div>
              <span
                style={{
                  display: "inline-block",
                  background: "#DDF5ED",
                  color: "#0B6F6B",
                  padding: "10px 20px",
                  borderRadius: "30px",
                  fontWeight: 800,
                }}
              >
                FAQ
              </span>

              <h2
                style={{
                  fontFamily: "Fredoka, sans-serif",
                  color: "#14215B",
                  fontSize: "40px",
                  marginTop: "20px",
                }}
              >
                Frequently asked questions
              </h2>

              <p style={{ marginTop: "15px", color: "#64748b" }}>
                Still deciding? Explore more:
              </p>

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "12px",
                  marginTop: "20px",
                }}
              >
                {[
                  ["British Primary (Grades 1–5)", "/british-primary"],
                  [
                    "International GCSE online (Grades 9–10)",
                    "/british-upper-secondary",
                  ],
                  ["Indian curriculum middle school", "/middle"],
                  ["Computational thinking", "/computational-thinking"],
                  ["Online school fees", "/fees"],
                ].map(([label, path], index) => (
                  <Link
                    key={index}
                    to={path}
                    style={{
                      padding: "12px 18px",
                      border: "1px solid #D6E4F0",
                      borderRadius: "30px",
                      color: "#14215B",
                      textDecoration: "none",
                      fontWeight: 700,
                      background: "#F8FAFC",
                    }}
                  >
                    {label}
                  </Link>
                ))}
              </div>
            </div>

            {/* FAQ Accordion */}
            <div>
              {faqItems.map((item, index) => (
                <details
                  key={index}
                  open={index === 0}
                  style={{
                    marginBottom: "15px",
                    background: "#F8FAFC",
                    borderRadius: "20px",
                    padding: "22px",
                    border: "1px solid #E2E8F0",
                  }}
                >
                  <summary
                    style={{
                      cursor: "pointer",
                      color: "#14215B",
                      fontWeight: 800,
                      fontSize: "18px",
                    }}
                  >
                    {item.question}
                  </summary>

                  <p
                    style={{
                      color: "#475569",
                      lineHeight: 1.8,
                      marginTop: "15px",
                    }}
                  >
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Admissions Banner */}
      <section
        style={{
          padding: "60px 20px 80px",
          background: "#fff",
        }}
      >
        <div
          className="container mx-auto max-w-7xl"
          style={{
            position: "relative",
            overflow: "hidden",
            background: "linear-gradient(135deg, #14215B, #0B6F6B)",
            borderRadius: "35px",
            color: "#fff",
          }}
        >
          <div
            className="grid grid-cols-1 md:grid-cols-2 items-center"
            style={{ position: "relative", zIndex: 1 }}
          >
            {/* Banner Text */}
            <div style={{ padding: "45px" }}>
              <h2
                style={{
                  fontFamily: "Fredoka, sans-serif",
                  fontSize: "clamp(30px, 4vw, 42px)",
                  lineHeight: 1.2,
                  marginBottom: "20px",
                }}
              >
                Admissions for 2027-28 are open
              </h2>

              <p style={{ lineHeight: 1.8, marginBottom: "20px" }}>
                Try a free 2-week trial class with our teachers, then apply
                when you are ready. The{" "}
                <strong>₹999 / USD 12</strong> registration fee is waived
                during our launch.
              </p>

              <p style={{ lineHeight: 1.8, marginBottom: "25px" }}>
                Annual fees from <strong>₹71,000</strong> (India) /{" "}
                <strong>USD 2,200</strong> (international families).{" "}
                <Link
                  to="/fees"
                  style={{
                    color: "#FFD166",
                    textDecoration: "underline",
                  }}
                >
                  See full fees →
                </Link>
              </p>

              <div className="cta-buttons">
                <Link
                  to="/apply-now#free-trial"
                  className="btn-primary"
                  style={{
                    textDecoration: "none",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "10px",
                  }}
                >
                  Book a free 2-week trial <ArrowRight size={18} />
                </Link>

                <Link
                  to="/apply-now#apply"
                  className="btn-secondary"
                  style={{
                    background: "#fff",
                    color: "#14215B",
                    textDecoration: "none",
                  }}
                >
                  Apply for 2027-28
                </Link>
              </div>
            </div>

            {/* Banner Image */}
            <div
              style={{
                height: "100%",
                minHeight: "350px",
                overflow: "hidden",
              }}
            >
              <img
                src="/images/family-gulf.jpg"
                alt="Father and son looking at a laptop together at home"
                loading="lazy"
                style={{
                  width: "100%",
                  height: "100%",
                  minHeight: "350px",
                  objectFit: "cover",
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section
        style={{
          padding: "20px 20px 80px",
          background: "#fff",
        }}
      >
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {highlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  style={{
                    background: item.color,
                    borderRadius: "28px",
                    padding: "35px",
                  }}
                >
                  <div
                    style={{
                      width: "60px",
                      height: "60px",
                      borderRadius: "18px",
                      background: item.accent,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginBottom: "20px",
                    }}
                  >
                    <Icon color="#fff" size={28} />
                  </div>

                  <h3
                    style={{
                      fontFamily: "Fredoka, sans-serif",
                      color: "#14215B",
                      fontSize: "25px",
                      marginBottom: "15px",
                    }}
                  >
                    {item.title}
                  </h3>

                  <p style={{ color: "#475569", lineHeight: 1.8 }}>
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Mobile CTA */}
      <div
        className="mcta"
        style={{
          display: "flex",
          gap: "10px",
          justifyContent: "center",
          padding: "15px",
        }}
      >
        <Link
          to="/apply-now#apply"
          className="btn-secondary"
          style={{ textDecoration: "none" }}
        >
          Apply 2027-28
        </Link>

        <Link
          to="/apply-now#free-trial"
          className="btn-primary"
          style={{ textDecoration: "none" }}
        >
          Free 2-week trial
        </Link>
      </div>
    </div>
  );
};

export default BritishLowerSecondary;