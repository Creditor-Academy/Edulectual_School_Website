import React from "react";
import { Link } from "react-router-dom";
import {
  Monitor,
  Clock,
  Star,
  GraduationCap,
  Tag,
  Users,
  ArrowRight,
  CheckCircle,
  BookOpen,
} from "lucide-react";
import "../../Academics.css";
import "./EdexcelExamPages.css";

const EdexcelInternationalAdvancedLevel = () => {
  const structureCards = [
    {
      icon: <Monitor size={26} />,
      title: "How IAL is structured",
      text: "Most IAL subjects are split into units. The first units make up the International AS, roughly the first year, and the remaining units complete the full International A Level. Because units are examined separately, students can spread their exams across the two years.",
    },
    {
      icon: <Clock size={26} />,
      title: "Grading and resits",
      text: "Full International A Levels are graded A* to E. Students can resit individual units to improve. Resit policies and result considerations are explained to families during the academic planning process.",
    },
    {
      icon: <Star size={26} />,
      title: "Exam series and centres",
      text: "Pearson offers IAL exams in several series each year for many subjects. Online students sit them in person at a Pearson-approved exam centre. We help each family choose a centre, plan units and meet entry deadlines. Exam fees are paid directly to the centre.",
    },
  ];

  const planningCards = [
    {
      icon: <Star size={26} />,
      title: "Universities",
      text: "International A Levels are accepted for university entry in the UK and by universities in many other countries. Always check the requirements of the specific universities and courses your child is considering.",
    },
    {
      icon: <Tag size={26} />,
      title: "Planning your unit timetable",
      text: "Because IAL is modular, each student's exam plan can be shaped around their strengths and university deadlines. Some students sit AS units at the end of Grade 11, then complete A Level units in Grade 12. Others spread units more evenly. Teachers plan with each family and review progress after each series.",
    },
    {
      icon: <Users size={26} />,
      title: "Practical and endorsement requirements",
      text: "Some science subjects include practical skills that must be evidenced. We explain how practical work is completed and recorded for online students and how this fits with the exam centre's requirements.",
    },
  ];

  const teachingPoints = [
    "Units taught in the order students will sit them.",
    "Past-paper practice and examiner-style marking.",
    "Mock exams before each examination series.",
    "Guidance on predicted grades for university applications.",
  ];

  return (
    <div className="academics-page ial-page">

      {/* Announcement Bar */}
      <div className="ial-announcement">
        Admissions for 2027-28 are open. Founding families save 25% when they
        enrol by 31 March 2027.
        <Link to="/fees">
          See fees and offers <ArrowRight size={15} />
        </Link>
      </div>

      {/* Hero Section */}
      <section className="ial-hero">
        <div className="ial-hero-decor ial-blob-one" />
        <div className="ial-hero-decor ial-blob-two" />

        <div className="ial-container">
          <div className="ial-breadcrumb">
            <Link to="/">Home</Link>
            <span>›</span>
            <Link to="/pathway">Pathways &amp; Curriculum</Link>
            <span>›</span>
            <span>Edexcel International A Level</span>
          </div>

          <div className="ial-hero-grid">
            <div className="ial-hero-content">
              <span className="ial-eyebrow">
                <Star size={16} fill="currentColor" />
                Edexcel International A Level
              </span>

              <h1>Edexcel International A Level (IAL) Online</h1>

              <p className="ial-lead">
                This page explains the Pearson Edexcel International A Level,
                usually shortened to IAL, from an exam point of view: how units
                work, when you can sit them and what online students need to
                arrange. For subject choices and our wider Grades 11–12
                programme, see our A Levels online page.
              </p>

              <div className="ial-cta-row">
                <Link to="/apply-now#free-trial" className="ial-btn ial-btn-primary free-trial-cta trial-cta-no-hover">
                  Book a free 2-week trial <ArrowRight size={18} />
                </Link>

                <Link to="/apply-now#apply" className="ial-btn ial-btn-secondary apply-2027-28-cta">
                  Apply for 2027-28
                </Link>
              </div>
            </div>

            <div className="ial-hero-art">
              <div className="ial-ring" />

              <div className="ial-hero-photo">
                <img
                  src="/assets/images/girl-curly.jpg"
                  alt="Girl writing notes beside her laptop"
                />
              </div>

              <div className="ial-float ial-float-one">
                <div className="ial-float-icon ial-pink">
                  <Monitor size={20} />
                </div>
                <div>
                  <strong>Live online classes</strong>
                  <small>Nursery to Grade 12</small>
                </div>
              </div>

              <div className="ial-float ial-float-two">
                <div className="ial-float-icon ial-yellow">
                  <Star size={20} />
                </div>
                <div>
                  <strong>Admissions open</strong>
                  <small>2027-28</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Structure Cards */}
      <section className="ial-section ial-bg-mint">
        <div className="ial-container">
          <div className="ial-grid ial-grid-three">
            {structureCards.map((card, index) => (
              <article
                className={`ial-card ial-info-card ial-card-${index}`}
                key={card.title}
              >
                <div className="ial-icon-box">{card.icon}</div>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Teaching */}
      <section className="ial-section">
        <div className="ial-container">
          <div className="ial-section-intro">
            <span className="ial-eyebrow">Our approach</span>
            <h2>How we teach IAL</h2>
            <p>
              Structured learning, focused examination preparation and
              individualised academic guidance.
            </p>
          </div>

          <div className="ial-teaching-box">
            <div className="ial-teaching-image">
              <img
                src="/assets/images/girl-curly.jpg"
                alt="Student studying during an online lesson"
                loading="lazy"
              />
            </div>

            <ul className="ial-tick-list">
              {teachingPoints.map((point) => (
                <li key={point}>
                  <CheckCircle size={21} />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Planning and University Cards */}
      <section className="ial-section ial-bg-lemon">
        <div className="ial-container">
          <div className="ial-grid ial-grid-three">
            {planningCards.map((card, index) => (
              <article
                className={`ial-card ial-info-card ial-card-${index}`}
                key={card.title}
              >
                <div className="ial-icon-box">{card.icon}</div>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="ial-faq-section">
        <div className="ial-container ial-faq-grid">
          <div className="ial-faq-intro">
            <span className="ial-eyebrow">FAQ</span>
            <h2>Frequently asked questions</h2>

            <p>Still deciding? Explore more:</p>

            <div className="ial-chips">
              <Link to="/british-advanced-levels">
                A Levels online (Grades 11–12)
              </Link>
              <Link to="/edexcel-international-gcse">
                Edexcel International GCSE
              </Link>
              <Link to="/edexcel-uk">
                Pearson Edexcel at Athena AI School
              </Link>
              <Link to="/fees">Fees for 2027-28</Link>
            </div>
          </div>

          <div className="ial-faq-list">
            <details open>
              <summary>What is the difference between AS and A Level?</summary>
              <p>
                The International AS covers roughly the first half of the course.
                Adding the remaining units completes the full International
                A Level.
              </p>
            </details>

            <details>
              <summary>Can units be resat?</summary>
              <p>
                Yes, individual units can be resat to improve results, subject
                to the applicable examination rules.
              </p>
            </details>

            <details>
              <summary>Are exam fees included in tuition?</summary>
              <p>
                No. Families pay exam entry fees directly to the exam centre.
              </p>
            </details>
          </div>
        </div>
      </section>

      {/* Admissions CTA */}
      <section className="ial-admissions-section">
        <div className="ial-container">
          <div className="ial-admissions-band">
            <div className="ial-band-decor" />

            <div className="ial-band-content">
              <span className="ial-eyebrow">
                <GraduationCap size={18} />
                Join Athena AI School
              </span>

              <h2>Admissions for 2027-28 are open</h2>

              <p>
                Try a free 2-week trial class with our teachers, then apply
                when you are ready. The{" "}
                <strong>₹999 / USD 12</strong> registration fee is waived
                during our launch.
              </p>

              <p className="ial-fees-text">
                Annual fees from <strong>₹71,000</strong> (India) /{" "}
                <strong>USD 2,200</strong> (international families).
                <Link to="/fees">See full fees →</Link>
              </p>

              <div className="ial-cta-row">
                <Link
                  to="/apply-now#free-trial"
                  className="ial-btn ial-btn-primary free-trial-cta trial-cta-no-hover"
                >
                  Book a free 2-week trial <ArrowRight size={18} />
                </Link>

                <Link
                  to="/apply-now#apply"
                  className="ial-btn ial-btn-light apply-2027-28-cta apply-2027-28-cta-blue"
                >
                  Apply for 2027-28
                </Link>
              </div>
            </div>

            <div className="ial-band-image">
              <img
                src="/assets/images/boy-wave.jpg"
                alt="Boy waving to his online class"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default EdexcelInternationalAdvancedLevel;