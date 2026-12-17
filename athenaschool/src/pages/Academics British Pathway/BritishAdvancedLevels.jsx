import React from "react";
import "../../Academics.css";
import {
  BookOpen,
  Clock,
  GraduationCap,
  Globe,
  Users,
  Lightbulb,
  Shield,
  ArrowRight,
  Star, 
  Video,
  Award,
} from "lucide-react";
import { Link } from "react-router-dom";
import AdmissionsCTA from "../../components/AdmissionsCTA";

const BritishAdvancedLevels = () => {
  const teachingPoints = [
    "Live, discussion-based lessons with small groups.",
    "Weekly practice questions and written feedback.",
    "Mock exams and revision programmes.",
    "Coaching in independent research and study skills for university.",
  ];

  const faqItems = [
    {
      question: "How many A Levels should my child take?",
      answer:
        "Most students take three subjects. Some take four, usually including Further Mathematics.",
    },
    {
      question: "Can my child join for Grade 12 only?",
      answer:
        "Sometimes, if their Grade 11 subjects match ours. Contact admissions to check. ",
    },
    {
      question: "Are A Level exam fees included?",
      answer:
        "No. Pearson Edexcel exam entry fees are paid separately to the exam centre.",
    },
  ];

  return (
    <>
      <main className="g-home overflow-hidden bg-white text-slate-800 [&_p]:text-left">

        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#eef3ff] via-[#f8f1ff] to-[#fff2e8] py-10 md:py-14 lg:pb-24">
          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#ffe9c8]/80" />
          <div className="absolute -bottom-20 -left-16 h-64 w-64 rounded-full bg-[#ccefe9]/80" />

          <div className="relative z-10 mx-auto max-w-[1200px] px-5 lg:px-10">
            <div className="mb-7 text-sm font-semibold text-[#172554]">
              <Link to="/">Home</Link> &gt; <Link to="/programs">Programmes</Link>{" "}
              &gt; A Levels (Grades 11–12)
            </div>

            <div
              className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14"
              style={{ position: "relative", zIndex: 2 }}
            >
              {/* Hero Text */}
              <div>
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "10px 18px",
                    background: "rgba(255,255,255,.9)",
                    color: "#0f766e",
                    borderRadius: "30px",
                    fontWeight: 800,
                    marginBottom: "20px",
                  }}
                >
                  <Star size={16} fill="currentColor" />
                  A Levels (Grades 11–12)
                </div>

                <h1
                  className="mb-6 text-4xl font-extrabold leading-[1.15] tracking-tight sm:text-5xl lg:text-[48px]"
                  style={{
                    color: "#172554",
                    lineHeight: 1.2,
                    fontFamily: "Fredoka, sans-serif",
                  }}
                >
                  Study A Levels Online (Grades 11–12)
                </h1>

                <p
                  className="mt-5 text-sm leading-[1.85] sm:text-base"
                  style={{
                    color: "#475569",
                    lineHeight: 1.8,
                    maxWidth: "700px",
                  }}
                >
                  Grades 11 and 12 at Edulectual K12 Online School are our online sixth form.
                  Students specialise in three or four subjects at International
                  A Level on the Pearson Edexcel British pathway. A Levels are
                  the main entry qualification for universities in the UK and are
                  used by universities in many other countries, so this is where
                  your child's university plans start to take shape.
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    to="/apply-now#free-trial"
                    className="inline-flex items-center gap-2 rounded-full bg-[#ffc928] px-5 py-3 text-sm font-extrabold text-[#172554] shadow-[0_4px_0_#d9a500] free-trial-cta free-trial-cta-blue trial-cta-no-hover"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "10px",
                      textDecoration: "none",
                    }}
                  >
                    Book a free 2-week trial <ArrowRight size={18} />
                  </Link>

                  <Link
                    to="/apply-now#apply"
                    className="inline-flex items-center justify-center rounded-full border-[1.5px] border-blue-600 bg-white px-5 py-3 text-sm font-extrabold text-blue-700 transition hover:bg-blue-50 apply-2027-28-cta apply-2027-28-cta-blue"
                    style={{ textDecoration: "none" }}
                  >
                    Apply for 2027-28
                  </Link>
                </div>
              </div>

              {/* Hero Image */}
              <div
                className="relative"
                style={{
                  position: "relative",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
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
                    src="/assets/images/stage-alevel.jpg"
                    alt="Senior student studying online on a laptop"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                </div>

                {/* Floating Information Cards */}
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
                    <Video color="#14215B" size={24} />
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

        {/* Structure and Subject Selection */}
        <section className="bg-[#f5f8fc] py-20 lg:py-28">
          <div className="mx-auto max-w-[1200px] px-5 lg:px-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

              {/* Structure Card */}
              <div
                className="card"
                style={{
                  background: "#fff",
                  borderRadius: "28px",
                  padding: "35px",
                  boxShadow: "0 10px 30px rgba(20,33,91,0.06)",
                  borderTop: "6px solid #0B6F6B",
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
                    marginBottom: "20px",
                  }}
                >
                  <BookOpen color="white" size={28} />
                </div>

                <h2
                  style={{
                    color: "#14215B",
                    fontFamily: "Fredoka, sans-serif",
                    marginBottom: "18px",
                    fontSize: "28px",
                  }}
                >
                  How A Levels are structured
                </h2>

                <p
                  style={{
                    lineHeight: 1.8,
                    color: "#475569",
                    textAlign: "left",
                  }}
                >
                  An A Level usually takes two years. The first year leads to the
                  International AS, and the second completes the full
                  International A Level. Grades run from A* to E. Many subjects
                  are assessed in units, so some exams can be taken during the
                  course rather than all at the end.
                </p>
              </div>

              {/* Subject Selection Card */}
              <div
                className="card"
                style={{
                  background: "#fff",
                  borderRadius: "28px",
                  padding: "35px",
                  boxShadow: "0 10px 30px rgba(20,33,91,0.06)",
                  borderTop: "6px solid #F59E0B",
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
                    marginBottom: "20px",
                  }}
                >
                  <GraduationCap color="white" size={28} />
                </div>

                <h2
                  style={{
                    color: "#14215B",
                    fontFamily: "Fredoka, sans-serif",
                    marginBottom: "18px",
                    fontSize: "28px",
                  }}
                >
                  Choosing subjects
                </h2>

                <p
                  style={{
                    lineHeight: 1.8,
                    color: "#475569",
                    textAlign: "left",
                  }}
                >
                  Students pick subjects based on the degree they hope to study.
                  For example, future engineers usually take Mathematics and
                  Physics, medicine applicants usually take Chemistry and
                  Biology, and economics applicants often take Mathematics. Our
                  teachers guide each student through these choices in Grade 10.
                </p>

                <p
                  style={{
                    marginTop: "20px",
                    padding: "15px",
                    background: "#FFF7E0",
                    borderRadius: "15px",
                    color: "#92400E",
                    textAlign: "left",
                  }}
                >
                  <strong>Subject List:</strong> Ask admissions for the subjects open in your child's year. Typical options include English, mathematics, the sciences, humanities, business subjects and a second language.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Teaching and Independent Study */}
        <section className="bg-white py-20 lg:py-28">
          <div className="mx-auto max-w-[1200px] px-5 lg:px-10">
            <div className="academics-section">
              <div style={{ textAlign: "center", marginBottom: "45px" }}>
                <span
                  style={{
                    background: "#FFE0C2",
                    color: "#92400E",
                    padding: "10px 20px",
                    borderRadius: "30px",
                    fontWeight: 800,
                  }}
                >
                  OUR LEARNING APPROACH
                </span>

                <h2
                  style={{
                    color: "#14215B",
                    fontSize: "clamp(28px, 4vw, 42px)",
                    fontFamily: "Fredoka, sans-serif",
                    marginTop: "25px",
                  }}
                >
                  Teaching and independent study
                </h2>
              </div>

              <div
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
                style={{ maxWidth: "900px", margin: "0 auto" }}
              >
                {teachingPoints.map((point, index) => (
                  <div
                    key={index}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "18px",
                      background: "#fff",
                      padding: "25px",
                      borderRadius: "22px",
                      boxShadow: "0 5px 20px rgba(20,33,91,0.05)",
                    }}
                  >
                    <div
                      style={{
                        minWidth: "45px",
                        height: "45px",
                        background: "#0B6F6B",
                        color: "#fff",
                        borderRadius: "50%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontWeight: 800,
                      }}
                    >
                      {index + 1}
                    </div>

                    <p
                      style={{
                        color: "#334155",
                        lineHeight: 1.7,
                        margin: 0,
                        textAlign: "left",
                      }}
                    >
                      {point}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* University Guidance */}
        <section className="bg-[#f7f9fc] px-5 py-20 lg:px-10 lg:py-28">
          <div
            className="mx-auto max-w-5xl"
            style={{
              background: "#fff",
              borderRadius: "30px",
              padding: "40px",
              display: "flex",
              gap: "25px",
              alignItems: "flex-start",
              boxShadow: "0 10px 35px rgba(20,33,91,0.06)",
            }}
          >
            <div
              style={{
                background: "#0B6F6B",
                padding: "18px",
                borderRadius: "20px",
                flexShrink: 0,
              }}
            >
              <Globe color="#fff" size={30} />
            </div>

            <div>
              <h2
                style={{
                  fontFamily: "Fredoka, sans-serif",
                  color: "#14215B",
                  fontSize: "30px",
                  marginBottom: "18px",
                }}
              >
                University and career guidance
              </h2>

              <p
                style={{
                  color: "#475569",
                  lineHeight: 1.8,
                  textAlign: "left",
                }}
              >
                We help students research courses, write personal statements and
                meet application deadlines for universities in the UK, India,
                the Gulf, North America and Australia.
              </p>

              <p
                style={{
                  marginTop: "15px",
                  background: "#FFF7E0",
                  padding: "15px",
                  borderRadius: "12px",
                  color: "#92400E",
                  textAlign: "left",
                }}
              >
                Senior students can ask for guidance on subject choices and what comes after Grade 12.
              </p>
            </div>
          </div>
        </section>

        {/* Exams and Fees */}
        <section className="bg-white py-20 lg:py-28">
          <div className="mx-auto max-w-[1200px] px-5 lg:px-10">
            <div style={{ textAlign: "center", marginBottom: "40px" }}>
              <h2
                style={{
                  fontFamily: "Fredoka, sans-serif",
                  color: "#14215B",
                  fontSize: "clamp(30px, 4vw, 42px)",
                }}
              >
                Exams and fees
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
              <p
                style={{
                  color: "#475569",
                  lineHeight: 1.8,
                  textAlign: "left",
                }}
              >
                Students sit Pearson Edexcel exams at an approved exam centre,
                and exam entry fees are paid separately to the centre.
              </p>

              <h3
                style={{
                  color: "#14215B",
                  fontFamily: "Fredoka, sans-serif",
                  fontSize: "25px",
                  margin: "30px 0 20px",
                }}
              >
                Indicative 2027-28 Tuition Fees
              </h3>

              <div className="overview-table" style={{ overflowX: "auto" }}>
                <table
                  style={{
                    width: "100%",
                    borderCollapse: "collapse",
                  }}
                >
                  <tbody>
                    {[
                      ["India", "₹1,70,000–₹1,95,000"],
                      ["Gulf", "AED 10,000–12,500"],
                      ["UK, US, Canada and Australia", "USD 4,000–5,000"],
                    ].map(([region, fee], index) => (
                      <tr key={index}>
                        <td
                          style={{
                            padding: "20px",
                            fontWeight: 800,
                            color: "#14215B",
                            borderBottom: "1px solid #e2e8f0",
                          }}
                        >
                          {region}
                        </td>

                        <td
                          style={{
                            padding: "20px",
                            color: "#0B6F6B",
                            fontWeight: 800,
                            borderBottom: "1px solid #e2e8f0",
                          }}
                        >
                          {fee}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p
                style={{
                  color: "#64748b",
                  fontSize: "14px",
                  marginTop: "20px",
                  textAlign: "left",
                }}
              >
                Final fees are still to be confirmed.
              </p>
            </div>
          </div>
        </section>

        {/* Online Learning Suitability */}
        <section className="bg-[#f5f8fc] px-5 py-20 lg:px-10 lg:py-28">
          <div
            className="mx-auto max-w-5xl"
            style={{
              background: "#fff",
              borderRadius: "30px",
              padding: "40px",
              display: "flex",
              alignItems: "flex-start",
              gap: "25px",
              boxShadow: "0 10px 30px rgba(20,33,91,0.06)",
            }}
          >
            <div
              style={{
                background: "#14215B",
                padding: "18px",
                borderRadius: "20px",
                flexShrink: 0,
              }}
            >
              <Shield size={30} color="#fff" />
            </div>

            <div>
              <h2
                style={{
                  color: "#14215B",
                  fontFamily: "Fredoka, sans-serif",
                  fontSize: "30px",
                  marginBottom: "18px",
                }}
              >
                Is online A Level study right for my child?
              </h2>

              <p
                style={{
                  color: "#475569",
                  lineHeight: 1.8,
                  textAlign: "left",
                }}
              >
                Online A Levels suit students who are motivated, can manage
                their time and want flexibility, for example to train in a sport,
                live abroad or avoid a long commute. Teachers keep a close eye
                on progress through regular tasks and feedback, so students who
                start to fall behind are spotted early and supported.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-white py-20 lg:py-28">
          <div className="mx-auto max-w-[1200px] px-5 lg:px-10">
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

                <p
                  style={{
                    marginTop: "15px",
                    color: "#64748b",
                    textAlign: "left",
                  }}
                >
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
                    [
                      "Edexcel International A Level exam details",
                      "/edexcel-international-advanced-level",
                    ],
                    ["Online IGCSE (Grades 9–10)", "/british-upper-secondary"],
                    ["NIOS Senior Secondary alternative", "/senior-school"],
                    ["Online school fees", "/fees"],
                    ["Apply for 2027-28", "/apply-now"],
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
                    className="faq-item"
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
                        textAlign: "left",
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

        <AdmissionsCTA
          imageSrc="/assets/images/boy-wave.jpg"
          imageAlt="Boy waving to his online class"
        />

      </main>
    </>
  );
};

export default BritishAdvancedLevels;
