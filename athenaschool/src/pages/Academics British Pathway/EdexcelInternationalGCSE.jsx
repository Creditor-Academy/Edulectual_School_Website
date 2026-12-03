import React from "react";
import { Link } from "react-router-dom";
import {
  Monitor,
  Clock,
  Star,
  GraduationCap,
  Tag,
  ArrowRight,
  CheckCircle,
  BookOpen,
  Award,
  Users,
  MapPin,
  FileText,
} from "lucide-react";
import "../../Academics.css";
import "./EdexcelExamPages.css";

const EdexcelInternationalGCSE = () => {
  const qualificationCards = [
    {
      icon: <Monitor size={26} />,
      title: "About the Qualification",
      text: "Pearson Edexcel International GCSEs are qualifications for students of around 14 to 16, designed for an international audience. Each subject is assessed mainly through written exams at the end of the course and graded 9 to 1. Many students take between five and nine subjects.",
    },
    {
      icon: <Clock size={26} />,
      title: "Exam Series",
      text: (
        <>
          Pearson runs International GCSE exams in set exam series each year,
          with the main series in the summer and further series for some
          subjects. Teachers plan the course so students are ready for the
          series they enter.
          <br />
          <span className="igcse-placeholder">
            [PLACEHOLDER: Confirm which series Athena AI School students usually
            enter.]
          </span>
        </>
      ),
    },
  ];

  const preparationPoints = [
    "Topic-by-topic teaching mapped to the Pearson specification.",
    "Timed past-paper practice with mark schemes.",
    "Mock exams and individual feedback.",
    "Exam-technique workshops in the final term.",
  ];

  const examCentrePoints = [
    "Help you find a centre near your home in India, the Gulf, the UK or elsewhere.",
    "Explain entry deadlines, which are usually several months before the exam.",
    "Provide coursework or endorsement evidence where a subject needs it.",
  ];

  const centreCards = [
    {
      icon: <Star size={26} />,
      title: "Choosing an Exam Centre",
      text: "When choosing a centre, check that it accepts external candidates for the subjects your child takes, how far it is from home, its entry deadlines and its fees. Centres in the Gulf, India and the UK publish this information on their websites or will confirm it by email. We share a checklist so families can compare centres easily.",
    },
    {
      icon: <Tag size={26} />,
      title: "Results and Certificates",
      text: "Results are released by Pearson on a set date after each series, and certificates follow later through the exam centre. We help students understand their results and plan the next step.",
    },
  ];

  const faqs = [
    {
      question: "How is the Edexcel International GCSE graded?",
      answer: "International GCSEs are graded from 9 (highest) to 1.",
    },
    {
      question: "Can online students sit Edexcel exams?",
      answer:
        "Yes. They sit exams in person at a Pearson-approved exam centre that accepts external candidates.",
    },
    {
      question: "Who pays the exam fees?",
      answer:
        "Families pay exam entry fees directly to the exam centre. They are not included in tuition.",
    },
  ];

  return (
    <div className="academics-page igcse-page">
      {/* Announcement Banner */}
      <div className="igcse-announcement">
        <div className="igcse-container">
          <p>
            Admissions for 2027-28 are open. Founding families save 25% when
            they enrol by 31 March 2027.
          </p>
          <Link to="/fees">
            See fees and offers <ArrowRight size={15} />
          </Link>
        </div>
      </div>

      {/* Hero Section */}
      <section className="igcse-hero">
        <div className="igcse-blob igcse-blob-one" />
        <div className="igcse-blob igcse-blob-two" />
        <div className="igcse-dots" />

        <div className="igcse-container">
          <div className="igcse-hero-grid">
            <div className="igcse-hero-content">
              <div className="igcse-breadcrumb">
                <Link to="/">Home</Link>
                <span>›</span>
                <span>Pathways &amp; Curriculum</span>
                <span>›</span>
                <span>Edexcel International GCSE</span>
              </div>

              <span className="igcse-eyebrow">
                <Star size={17} fill="currentColor" />
                Edexcel International GCSE
              </span>

              <h1>Edexcel International GCSE Online: Courses and Exams</h1>

              <p className="igcse-lead">
                This page focuses on the Pearson Edexcel International GCSE
                qualification itself: how it is graded, when exams take place
                and how entries work for an online student. For our Grades 9–10
                programme as a whole, see our online IGCSE school page.
              </p>

              <div className="igcse-cta-row">
                <Link
                  to="/apply-now#free-trial"
                  className="igcse-btn igcse-btn-primary free-trial-cta trial-cta-no-hover"
                >
                  Book a free 2-week trial <ArrowRight size={18} />
                </Link>

                <Link
                  to="/apply-now#apply"
                  className="igcse-btn igcse-btn-secondary apply-2027-28-cta"
                >
                  Apply for 2027-28
                </Link>
              </div>

              <div className="igcse-hero-trust">
                <div>
                  <GraduationCap size={20} />
                  <span>International curriculum</span>
                </div>
                <div>
                  <Monitor size={20} />
                  <span>Live online learning</span>
                </div>
              </div>
            </div>

            {/* Hero Image */}
            <div className="igcse-hero-art">
              <div className="igcse-ring" />

              <div className="igcse-hero-photo">
                <img
                  src="/assets/images/live-student.jpg"
                  alt="Student taking notes while a teacher speaks on screen"
                />
              </div>

              <div className="igcse-floating-card igcse-float-one">
                <span className="igcse-float-icon igcse-pink">
                  <span className="igcse-live-dot" />
                </span>
                <span>
                  Live online classes
                  <small>Nursery to Grade 12</small>
                </span>
              </div>

              <div className="igcse-floating-card igcse-float-two">
                <span className="igcse-float-icon igcse-yellow">
                  <Star size={18} fill="currentColor" />
                </span>
                <span>
                  Admissions open
                  <small>2027-28</small>
                </span>
              </div>
            </div>
          </div>
        </div>

        <svg
          className="igcse-wave"
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 50 C240 90,480 10,720 40 S1200 80,1440 30 V80 H0Z"
            fill="#fff"
          />
        </svg>
      </section>

      {/* Qualification and Exam Series */}
      <section className="igcse-section igcse-bg-mint">
        <div className="igcse-container">
          <div className="igcse-grid igcse-grid-two">
            {qualificationCards.map((card, index) => (
              <article
                className={`igcse-card igcse-info-card igcse-card-${index}`}
                key={card.title}
              >
                <div className="igcse-icon-box">{card.icon}</div>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Exam Centres */}
      <section className="igcse-section igcse-bg-peach">
        <div className="igcse-container">
          <div className="igcse-section-intro">
            <span className="igcse-eyebrow">Exam guidance</span>
            <h2>Exam Centres and Entries for Online Students</h2>
            <p>
              Because Athena AI School is an online school, students sit their
              exams in person at a Pearson-approved exam centre, often a local
              school or British Council office that accepts external candidates.
              We will:
            </p>
          </div>

          <div className="igcse-tick-list">
            {examCentrePoints.map((point, index) => (
              <div className="igcse-tick-item" key={index}>
                <CheckCircle size={21} />
                <span>{point}</span>
              </div>
            ))}
          </div>

          <div className="igcse-note-box">
            <FileText size={22} />
            <p>
              Exam entry fees are set by the exam centre and paid directly to
              it, so they are not part of our tuition.
            </p>
          </div>
        </div>
      </section>

      {/* Preparation */}
      <section className="igcse-section">
        <div className="igcse-container">
          <div className="igcse-section-intro">
            <span className="igcse-eyebrow">Academic support</span>
            <h2>How We Prepare Students</h2>
            <p>
              Our online teaching approach combines structured subject
              instruction, exam preparation and personalised feedback to help
              students build confidence.
            </p>
          </div>

          <div className="igcse-preparation-layout">
            <div className="igcse-preparation-image">
              <img
                src="/assets/images/live-student.jpg"
                alt="Student participating in an online lesson"
                loading="lazy"
              />
              <div className="igcse-image-caption">
                <BookOpen size={22} />
                <span>Structured learning and exam preparation</span>
              </div>
            </div>

            <div className="igcse-preparation-list">
              {preparationPoints.map((point, index) => (
                <div className="igcse-preparation-item" key={index}>
                  <div className="igcse-check-icon">
                    <CheckCircle size={20} />
                  </div>
                  <p>{point}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Centres and Results */}
      <section className="igcse-section igcse-bg-lemon">
        <div className="igcse-container">
          <div className="igcse-grid igcse-grid-two">
            {centreCards.map((card, index) => (
              <article
                className={`igcse-card igcse-info-card igcse-card-${index}`}
                key={card.title}
              >
                <div className="igcse-icon-box">{card.icon}</div>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="igcse-section igcse-faq-section">
        <div className="igcse-container igcse-faq-grid">
          <div className="igcse-faq-intro">
            <span className="igcse-eyebrow">FAQ</span>
            <h2>Frequently Asked Questions</h2>
            <p>Still deciding? Explore more:</p>

            <div className="igcse-chips">
              <Link to="/british-upper-secondary">
                Online IGCSE school (Grades 9–10)
              </Link>
              <Link to="/edexcel-international-advanced-level">
                Edexcel International A Level
              </Link>
              <Link to="/edexcel-uk">
                Pearson Edexcel at Athena AI School
              </Link>
              <Link to="/fees">Online school fees</Link>
            </div>
          </div>

          <div className="igcse-faq-list">
            {faqs.map((faq, index) => (
              <details className="igcse-faq-item" key={index} open={index === 0}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Admissions */}
      <section className="igcse-admissions-section">
        <div className="igcse-container">
          <div className="igcse-admissions-band">
            <div className="igcse-admissions-blob" />

            <div className="igcse-admissions-content">
              <span className="igcse-eyebrow igcse-admissions-eyebrow">
                Admissions open
              </span>

              <h2>Admissions for 2027-28 Are Open</h2>

              <p>
                Try a free 2-week trial class with our teachers, then apply
                when you are ready. The{" "}
                <span className="igcse-money">₹999</span> /{" "}
                <span className="igcse-money">USD 12</span> registration fee
                is waived during our launch.
              </p>

              <p className="igcse-fees-text">
                Annual fees from{" "}
                <span className="igcse-money">₹71,000</span> (India) /{" "}
                <span className="igcse-money">USD 2,200</span> (international
                families)
                <Link to="/fees" className="igcse-fees-link">
                  See full fees <ArrowRight size={16} />
                </Link>
              </p>

              <div className="igcse-cta-row">
                <Link
                  to="/apply-now#free-trial"
                  className="igcse-btn igcse-btn-primary free-trial-cta trial-cta-no-hover"
                >
                  Book a free 2-week trial <ArrowRight size={18} />
                </Link>

                <Link
                  to="/apply-now#apply"
                  className="igcse-btn igcse-btn-light apply-2027-28-cta apply-2027-28-cta-blue"
                >
                  Apply for 2027-28
                </Link>
              </div>
            </div>

            <div className="igcse-admissions-image">
              <img
                src="/assets/images/toddler-parent.jpg"
                alt="Mother and toddler waving at a laptop"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Sticky CTA */}
      <div className="igcse-mobile-cta">
        <Link to="/apply-now#apply" className="igcse-btn igcse-btn-secondary apply-2027-28-cta">
          Apply 2027-28
        </Link>
        <Link
          to="/apply-now#free-trial"
          className="igcse-btn igcse-btn-primary free-trial-cta trial-cta-no-hover"
        >
          Free 2-week trial
        </Link>
      </div>
    </div>
  );
};

export default EdexcelInternationalGCSE;