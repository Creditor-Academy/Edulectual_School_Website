import React from "react";
import { Link } from "react-router-dom";
import {
  Star,
  ArrowRight,
  BookOpen,
  Users,
  GraduationCap,
  Monitor,
  Clock,
  CheckCircle,
  Globe,
  Lightbulb,
  Tag,
  Award,
} from "lucide-react";
import "../../Academics.css";
import "./EdexcelUK.css";

const EdexcelUK = () => {
  const whyEdexcel = [
    "One clear path from Primary through Lower Secondary, International GCSE and International A Level.",
    "International versions of each qualification, written for students outside the UK.",
    "Flexible exam series and unit-based A Levels that suit online students.",
    "Recognition by universities in the UK and in many other countries.",
  ];

  const pathwayStages = [
    {
      icon: <Tag size={26} />,
      grade: "Grades 1–5",
      title: "British Primary",
      text: "Building strong foundations in core subjects and developing curiosity.",
      color: "edx-stage-one",
    },
    {
      icon: <Users size={26} />,
      grade: "Grades 6–8",
      title: "British Lower Secondary",
      text: "Developing subject knowledge, independent thinking and academic confidence.",
      color: "edx-stage-two",
    },
    {
      icon: <Lightbulb size={26} />,
      grade: "Grades 9–10",
      title: "International GCSE",
      text: "Exploring subject choices and preparing for internationally recognised qualifications.",
      color: "edx-stage-three",
    },
    {
      icon: <GraduationCap size={26} />,
      grade: "Grades 11–12",
      title: "International A Level",
      text: "Specialising in subjects for higher education and future career goals.",
      color: "edx-stage-four",
    },
  ];

  const infoCards = [
    {
      icon: <Monitor size={26} />,
      title: "Our Relationship with Pearson",
      text: (
        <>
          <span className="edx-placeholder">
            [PLACEHOLDER: Farah to confirm Edulectual K12's status with Pearson,
            e.g. approved centre number or partner status. Do not publish any
            logo or claim until this is confirmed.]
          </span>{" "}
          Where we are not the exam centre, students sit exams at a
          Pearson-approved centre near them, and entry fees are paid directly
          to that centre.
        </>
      ),
      color: "edx-card-one",
    },
    {
      icon: <Globe size={26} />,
      title: "Same Curriculum in Every Country",
      text: "Whether your family lives in the UAE, India, Qatar, Oman, Kuwait, Bahrain, the UK, Australia, the US or Canada, the Edexcel pathway at Edulectual K12 follows the same curriculum and standards. If you move, your child keeps the same school and the same teachers.",
      color: "edx-card-two",
    },
    {
      icon: <Star size={26} />,
      title: "What the Pathway Looks Like in Practice",
      text: "In Primary and Lower Secondary, the focus is on strong foundations in English, mathematics and science, alongside computing, humanities and the arts. Students then choose their International GCSE subjects at the end of Grade 8 and, two years later, the three or four subjects they will take to International A Level. At each step, teachers and families discuss choices together.",
      color: "edx-card-three",
    },
    {
      icon: <Clock size={26} />,
      title: "Assessment Along the Way",
      text: (
        <>
          Before the formal exams in Grades 10 to 12, students are assessed
          through class tasks, end-of-unit checks and termly assessments.
          These give parents a clear picture of progress and help teachers
          plan support.
          <br />
          <br />
          <span className="edx-placeholder">
            [PLACEHOLDER: Confirm whether Pearson iPrimary and iLowerSecondary
            achievement tests are used.]
          </span>
        </>
      ),
      color: "edx-card-four",
    },
  ];

  const suitedPoints = [
    "Families who expect to move between countries.",
    "Students hoping to go to university in the UK or abroad.",
    "Families in the Gulf and elsewhere who prefer a British curriculum.",
    "Students who benefit from flexible, unit-based A Level exams.",
  ];

  const exploreLinks = [
    {
      label: "British Primary",
      to: "/british-primary",
    },
    {
      label: "Online IGCSE school",
      to: "/british-upper-secondary",
    },
    {
      label: "A Levels online",
      to: "/british-advanced-levels",
    },
    {
      label: "Accreditation and affiliations",
      to: "/affiliations-accreditation",
    },
  ];

  return (
    <div className="academics-page edexcel-page">
      {/* Announcement Banner */}
      <div className="edx-announcement">
        <div className="edx-container edx-announcement-inner">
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
      <section className="edx-hero">
        <span className="edx-blob edx-blob-one" />
        <span className="edx-blob edx-blob-two" />
        <span className="edx-dots" />

        <div className="edx-container">
          <div className="edx-hero-grid">
            <div className="edx-hero-content">
              <nav className="edx-breadcrumb" aria-label="Breadcrumb">
                <Link to="/">Home</Link>
                <span>›</span>
                <span>Pathways &amp; Curriculum</span>
                <span>›</span>
                <span>Pearson Edexcel</span>
              </nav>

              <span className="edx-eyebrow">
                <Star size={17} fill="currentColor" />
                Pearson Edexcel
              </span>

              <h1>
                Pearson Edexcel Online School: Our British Pathway
              </h1>

              <p className="edx-lead">
                Edulectual K12 Online School builds its British pathway on
                Pearson Edexcel, a UK awarding organisation that offers
                qualifications to schools around the world. This page explains
                why we chose Edexcel and how the pathway fits together from
                Grade 1 to Grade 12.
              </p>

              <div className="edx-cta-row">
                <Link
                  to="/apply-now#free-trial"
                  className="edx-btn edx-btn-primary free-trial-cta trial-cta-no-hover"
                >
                  Book a free 2-week trial <ArrowRight size={18} />
                </Link>

                <Link
                  to="/apply-now#apply"
                  className="edx-btn edx-btn-secondary apply-2027-28-cta"
                >
                  Apply for 2027-28
                </Link>
              </div>

              <div className="edx-hero-features">
                <div>
                  <Monitor size={20} />
                  <span>Live online learning</span>
                </div>
                <div>
                  <GraduationCap size={20} />
                  <span>Primary to A Level</span>
                </div>
              </div>
            </div>

            {/* Hero Image */}
            <div className="edx-hero-art">
              <div className="edx-ring" />

              <div className="edx-photo">
                <img
                  src="/assets/images/teen-classroom.jpg"
                  alt="Smiling student using a laptop"
                />
              </div>

              <div className="edx-float edx-float-one">
                <span className="edx-float-icon edx-pink">
                  <span className="edx-live-dot" />
                </span>
                <span>
                  Live online classes
                  <small>Nursery to Grade 12</small>
                </span>
              </div>

              <div className="edx-float edx-float-two">
                <span className="edx-float-icon edx-yellow">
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

        {/* Hero Wave */}
        <svg
          className="edx-wave"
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

      {/* Why Pearson Edexcel */}
      <section className="edx-section edx-bg-sky">
        <div className="edx-container">
          <div className="edx-section-intro">
            <span className="edx-eyebrow">Our curriculum</span>
            <h2>Why Pearson Edexcel</h2>
            <p>
              A structured international pathway that supports progression,
              academic flexibility and university preparation.
            </p>
          </div>

          <div className="edx-benefit-grid">
            {whyEdexcel.map((point, index) => (
              <div className="edx-benefit-card" key={index}>
                <div className="edx-benefit-icon">
                  <CheckCircle size={22} />
                </div>
                <p>{point}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pathway Stage by Stage */}
      <section className="edx-section">
        <div className="edx-container">
          <div className="edx-section-intro">
            <span className="edx-eyebrow">Academic progression</span>
            <h2>The Pathway, Stage by Stage</h2>
            <p>
              Students progress through a connected learning pathway, building
              academic foundations before moving towards specialised
              qualifications.
            </p>
          </div>

          <div className="edx-stage-grid">
            {pathwayStages.map((stage, index) => (
              <article
                className={`edx-stage-card ${stage.color}`}
                key={stage.grade}
              >
                <div className="edx-stage-icon">{stage.icon}</div>
                <span className="edx-stage-grade">{stage.grade}</span>
                <h3>{stage.title}</h3>
                <p>{stage.text}</p>
                {index !== pathwayStages.length - 1 && (
                  <div className="edx-stage-arrow">
                    <ArrowRight size={22} />
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Information Cards */}
      <section className="edx-section edx-bg-mint">
        <div className="edx-container">
          <div className="edx-info-grid">
            {infoCards.map((card, index) => (
              <article
                className={`edx-info-card ${card.color}`}
                key={card.title}
              >
                <div className="edx-info-icon">{card.icon}</div>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Who the Pathway Suits */}
      <section className="edx-section edx-bg-lemon">
        <div className="edx-container">
          <div className="edx-section-intro">
            <span className="edx-eyebrow">Find your pathway</span>
            <h2>Who the Edexcel Pathway Suits</h2>
            <p>
              The British pathway may be a good fit for families looking for
              internationally aligned learning and a flexible academic
              progression.
            </p>
          </div>

          <div className="edx-suited-layout">
            <div className="edx-suited-image">
              <img
                src="/assets/images/teen-classroom.jpg"
                alt="Student learning through an online classroom"
                loading="lazy"
              />
              <div className="edx-image-caption">
                <Globe size={22} />
                <span>Learning across borders</span>
              </div>
            </div>

            <div className="edx-suited-list">
              {suitedPoints.map((point, index) => (
                <div className="edx-suited-item" key={index}>
                  <CheckCircle size={21} />
                  <span>{point}</span>
                </div>
              ))}

              <div className="edx-suited-note">
                <p>
                  If you are unsure whether the Edexcel pathway suits your
                  child, book a free trial class and talk to our British
                  pathway team.
                </p>
                <Link
                  to="/apply-now#free-trial"
                  className="edx-inline-link free-trial-cta trial-cta-no-hover"
                >
                  Book a free trial <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Explore More */}
      <section className="edx-section edx-bg-peach edx-section-tight">
        <div className="edx-container">
          <h2 className="edx-explore-heading">Explore More</h2>

          <div className="edx-chips">
            {exploreLinks.map((link) => (
              <Link to={link.to} key={link.label}>
                {link.label} <ArrowRight size={15} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Admissions CTA */}
      <section className="edx-admissions-section">
        <div className="edx-container">
          <div className="edx-admissions-band">
            <span className="edx-admissions-blob" />

            <div className="edx-band-content">
              <span className="edx-eyebrow edx-band-eyebrow">
                Admissions open
              </span>

              <h2>Admissions for 2027-28 Are Open</h2>

              <p>
                Try a free 2-week trial class with our teachers, then apply
                when you are ready. The{" "}
                <span className="edx-money">₹999</span> /{" "}
                <span className="edx-money">USD 12</span> registration fee
                is waived during our launch.
              </p>

              <p className="edx-band-fees">
                Annual fees from{" "}
                <span className="edx-money">₹71,000</span> (India) /{" "}
                <span className="edx-money">USD 2,200</span> (international
                families)
                <Link to="/fees" className="edx-band-link">
                  See full fees <ArrowRight size={16} />
                </Link>
              </p>

              <div className="edx-cta-row">
                <Link
                  to="/apply-now#free-trial"
                  className="edx-btn edx-btn-primary free-trial-cta trial-cta-no-hover"
                >
                  Book a free 2-week trial <ArrowRight size={18} />
                </Link>

                <Link
                  to="/apply-now#apply"
                  className="edx-btn edx-btn-light apply-2027-28-cta apply-2027-28-cta-blue"
                >
                  Apply for 2027-28
                </Link>
              </div>
            </div>

            <div className="edx-band-image">
              <img
                src="/assets/images/girls-wave.jpg"
                alt="Two girls waving to their class on a laptop"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Sticky CTA */}
      <div className="edx-mobile-cta">
        <Link to="/apply-now#apply" className="edx-btn edx-btn-secondary apply-2027-28-cta">
          Apply 2027-28
        </Link>
        <Link
          to="/apply-now#free-trial"
          className="edx-btn edx-btn-primary free-trial-cta trial-cta-no-hover"
        >
          Free 2-week trial
        </Link>
      </div>
    </div>
  );
};

export default EdexcelUK;