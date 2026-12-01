import React from "react";
import {
  Clock,
  Users,
  Calendar,
  Info,
  ArrowRight,
  Monitor,
  Star,
  Tag,
  Globe,
  BookOpen,
  ChevronRight,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function BatchTimings() {
  const gradeData = [
    {
      region: "India",
      timezone: "IST (UTC+5:30)",
      batch: "India batch",
      window: "[PLACEHOLDER]",
    },
    {
      region: "UAE, Oman",
      timezone: "GST (UTC+4)",
      batch: "Gulf batch",
      window: "[PLACEHOLDER]",
    },
    {
      region: "Qatar, Kuwait, Bahrain",
      timezone: "AST (UTC+3)",
      batch: "Gulf batch",
      window: "[PLACEHOLDER]",
    },
    {
      region: "UK",
      timezone: "GMT/BST",
      batch: "UK batch",
      window: "[PLACEHOLDER]",
    },
    {
      region: "US and Canada",
      timezone: "ET to PT",
      batch: "North America batch",
      window: "[PLACEHOLDER]",
    },
    {
      region: "Australia",
      timezone: "AEST/AWST",
      batch: "Australia batch",
      window: "[PLACEHOLDER]",
    },
  ];

  const infoCards = [
    {
      icon: <Monitor size={26} />,
      title: "How long is the school day?",
      text: "The length of the online day grows with age. Younger children have shorter sessions with breaks for movement and play, while older students have longer study blocks and more independent work.",
      placeholder: "[PLACEHOLDER: hours per day for each stage.]",
      color: "card-blue",
    },
    {
      icon: <Clock size={26} />,
      title: "Breaks and screen time",
      text: "We build regular breaks into every timetable and keep live sessions short for younger learners. Teachers set off-screen activities such as reading, drawing, experiments and handwriting practice.",
      color: "card-pink",
    },
    {
      icon: <Calendar size={26} />,
      title: "Holidays and term dates",
      text: "[PLACEHOLDER: link to the 2027-28 academic calendar with term dates and holidays for each region.]",
      color: "card-yellow",
    },
    {
      icon: <Tag size={26} />,
      title: "Changing batch",
      text: "If you move country or your routine changes, you can request a different batch through learner support, subject to seats being available.",
      color: "card-purple",
    },
    {
      icon: <Users size={26} />,
      title: "Choosing the right batch",
      text: "Pick the batch whose live window falls in your child's best hours for concentration, usually the morning for younger children. Think about other commitments too, such as sport training, music lessons or a parent's working hours. If two batches could work, choose the one that leaves time for a proper break and some outdoor time each day.",
      color: "card-green",
    },
  ];

  const programs = [
    "Early Years (Nursery–KG)",
    "Pre-Primary (Nursery, LKG, UKG)",
    "British Primary (Grades 1–5)",
    "Indian Primary (Grades 1–5)",
    "British Lower Secondary (Grades 6–8)",
    "Indian Middle School (Grades 6–8)",
    "IGCSE (Grades 9–10)",
    "A Levels (Grades 11–12)",
    "NIOS Senior School (Grades 9–12)",
  ];

  return (
    <div className="batch-timings-page">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Nunito:wght@400;600;700;800&display=swap');

        .batch-timings-page {
          font-family: 'Nunito', sans-serif;
          color: #14215b;
          background: #fff;
          overflow: hidden;
        }

        .batch-timings-page * {
          box-sizing: border-box;
        }

        .batch-timings-page h1,
        .batch-timings-page h2,
        .batch-timings-page h3,
        .batch-timings-page h4 {
          font-family: 'Fredoka', sans-serif;
        }

        .batch-timings-page a {
          text-decoration: none;
        }

        .bt-container {
          width: min(1180px, 92%);
          margin: 0 auto;
        }

        .bt-announcement {
          background: #14215b;
          color: white;
          text-align: center;
          padding: 12px 20px;
          font-size: 14px;
          font-weight: 800;
        }

        .bt-announcement a {
          color: #ffd75e;
          margin-left: 8px;
        }

        .bt-hero {
          position: relative;
          padding: 80px 0 100px;
          background: linear-gradient(135deg, #eaf7ff, #fff4f7 55%, #fff9dc);
          overflow: hidden;
        }

        .bt-hero::before,
        .bt-hero::after {
          content: "";
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
        }

        .bt-hero::before {
          width: 350px;
          height: 350px;
          top: -170px;
          right: -100px;
          background: #c7e9ff;
          opacity: .65;
        }

        .bt-hero::after {
          width: 280px;
          height: 280px;
          bottom: -160px;
          left: -80px;
          background: #ffdbe7;
          opacity: .65;
        }

        .bt-crumbs {
          font-size: 14px;
          font-weight: 800;
          margin-bottom: 28px;
          color: #6676a9;
        }

        .bt-crumbs a {
          color: #3c64bd;
        }

        .bt-hero-grid {
          display: grid;
          grid-template-columns: 1.1fr .9fr;
          gap: 55px;
          align-items: center;
          position: relative;
          z-index: 1;
        }

        .bt-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #fff;
          color: #3767c7;
          padding: 10px 18px;
          border-radius: 30px;
          font-size: 14px;
          font-weight: 800;
          box-shadow: 0 5px 20px rgba(20,33,91,.06);
        }

        .bt-hero h1 {
          font-size: clamp(42px, 5vw, 68px);
          line-height: 1.08;
          font-weight: 700;
          margin: 20px 0;
          color: #14215b;
        }

        .bt-hero h1 span {
          color: #4382e8;
        }

        .bt-lead {
          font-size: 18px;
          line-height: 1.8;
          color: #50618f;
          max-width: 650px;
        }

        .bt-cta-row {
          display: flex;
          flex-wrap: wrap;
          gap: 14px;
          margin-top: 30px;
        }

        .bt-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          border-radius: 50px;
          padding: 14px 25px;
          font-size: 15px;
          font-weight: 800;
          transition: .25s ease;
          border: 2px solid transparent;
        }

        .bt-btn:hover {
          transform: translateY(-3px);
        }

        .bt-btn-primary {
          background: #3977e8;
          color: white;
          box-shadow: 0 8px 20px rgba(57,119,232,.25);
        }

        .bt-btn-secondary {
          background: white;
          color: #14215b;
          border-color: #dce6fa;
        }

        .bt-hero-art {
          min-height: 360px;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .bt-hero-photo {
          width: 100%;
          max-width: 460px;
          height: 350px;
          background: linear-gradient(135deg, #a9d9ff, #ffe2ec);
          border-radius: 40px;
          border: 10px solid white;
          box-shadow: 0 25px 60px rgba(20,33,91,.12);
          position: relative;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .bt-hero-photo img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .bt-photo-placeholder {
          text-align: center;
          padding: 30px;
          color: #14215b;
        }

        .bt-photo-placeholder svg {
          margin: 0 auto 15px;
        }

        .bt-floating {
          position: absolute;
          background: white;
          padding: 15px 18px;
          border-radius: 18px;
          box-shadow: 0 15px 40px rgba(20,33,91,.12);
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 14px;
          font-weight: 800;
          z-index: 2;
        }

        .bt-floating small {
          display: block;
          color: #8290b5;
          margin-top: 3px;
          font-size: 12px;
        }

        .bt-float-one {
          left: -15px;
          top: 20px;
        }

        .bt-float-two {
          right: -10px;
          bottom: 20px;
        }

        .bt-float-icon {
          width: 44px;
          height: 44px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 14px;
          background: #ffe4e9;
          color: #3977e8;
        }

        .bt-live-dot {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: #f45a78;
          display: inline-block;
          margin-right: 8px;
        }

        .bt-section {
          padding: 75px 0;
        }

        .bt-section-sky {
          background: #eef8ff;
        }

        .bt-section-mint {
          background: #effbf6;
        }

        .bt-section-lemon {
          background: #fff9df;
        }

        .bt-section-peach {
          background: #fff0e7;
        }

        .bt-section-intro {
          text-align: center;
          max-width: 850px;
          margin: 0 auto 45px;
        }

        .bt-section-intro h2 {
          font-size: clamp(30px, 4vw, 44px);
          margin-bottom: 15px;
          color: #14215b;
        }

        .bt-section-intro p {
          font-size: 17px;
          line-height: 1.8;
          color: #52628c;
        }

        .bt-table-card {
          background: white;
          border-radius: 28px;
          overflow: hidden;
          box-shadow: 0 15px 45px rgba(20,33,91,.08);
          border: 1px solid #e7effa;
        }

        .bt-table-header {
          padding: 30px;
          background: linear-gradient(120deg, #3977e8, #14215b);
          color: white;
        }

        .bt-table-header h2 {
          font-size: 30px;
          margin: 0 0 8px;
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .bt-table-header p {
          margin: 0;
          color: #dce8ff;
          line-height: 1.6;
        }

        .bt-table-wrap {
          overflow-x: auto;
        }

        .bt-table {
          width: 100%;
          border-collapse: collapse;
          min-width: 680px;
        }

        .bt-table th,
        .bt-table td {
          padding: 22px 24px;
          text-align: left;
        }

        .bt-table thead {
          background: #e9f3ff;
        }

        .bt-table th {
          color: #14215b;
          font-weight: 800;
        }

        .bt-table tbody tr {
          border-bottom: 1px solid #e8edf5;
          transition: .2s ease;
        }

        .bt-table tbody tr:hover {
          background: #f5faff;
        }

        .bt-table tbody tr:last-child {
          border-bottom: none;
        }

        .bt-region {
          font-weight: 800;
          color: #14215b;
        }

        .bt-table td {
          color: #53638e;
          line-height: 1.7;
        }

        .bt-region-icon {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          border-radius: 12px;
          background: #eaf4ff;
          margin-right: 12px;
          color: #3977e8;
          vertical-align: middle;
        }

        .bt-placeholder {
          display: inline-block;
          background: #fff2d6;
          color: #956626;
          border: 1px dashed #e7bd69;
          padding: 5px 12px;
          border-radius: 10px;
          font-weight: 800;
          font-size: 13px;
        }

        .bt-grid {
          display: grid;
          gap: 25px;
        }

        .bt-grid-two {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }

        .bt-info-card {
          padding: 30px;
          border-radius: 28px;
          background: white;
          box-shadow: 0 10px 35px rgba(20,33,91,.06);
          border: 1px solid #e8eef9;
          transition: transform .25s ease, box-shadow .25s ease;
        }

        .bt-info-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 18px 45px rgba(20,33,91,.1);
        }

        .bt-info-card h3 {
          font-size: 25px;
          margin: 18px 0 12px;
        }

        .bt-info-card p {
          font-size: 16px;
          line-height: 1.8;
          color: #53638e;
          margin: 0;
        }

        .bt-card-icon {
          width: 58px;
          height: 58px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 18px;
          color: white;
        }

        .card-blue .bt-card-icon {
          background: #4382e8;
        }

        .card-pink .bt-card-icon {
          background: #ed7799;
        }

        .card-yellow .bt-card-icon {
          background: #e7b53f;
        }

        .card-purple .bt-card-icon {
          background: #8975dc;
        }

        .card-green .bt-card-icon {
          background: #47b995;
        }

        .bt-highlight {
          border-radius: 30px;
          padding: 40px;
          background: linear-gradient(135deg, #4382e8, #14215b);
          color: white;
          box-shadow: 0 15px 45px rgba(20,33,91,.15);
        }

        .bt-highlight h3 {
          font-size: 32px;
          margin: 0 0 18px;
        }

        .bt-highlight p {
          font-size: 17px;
          line-height: 1.8;
          margin: 0 0 15px;
          color: #edf4ff;
        }

        .bt-highlight p:last-child {
          margin-bottom: 0;
        }

        .bt-highlight .bt-placeholder {
          background: #fff1d7;
          color: #956626;
        }

        .bt-dst {
          display: flex;
          gap: 18px;
          align-items: flex-start;
          background: #eaf5ff;
          border-left: 6px solid #4382e8;
          border-radius: 20px;
          padding: 28px;
          margin-bottom: 40px;
        }

        .bt-dst-icon {
          background: white;
          color: #4382e8;
          width: 45px;
          height: 45px;
          flex-shrink: 0;
          display: flex;
          justify-content: center;
          align-items: center;
          border-radius: 14px;
        }

        .bt-dst h4 {
          font-size: 23px;
          margin: 0 0 8px;
        }

        .bt-dst p {
          margin: 0;
          color: #52628c;
          line-height: 1.8;
        }

        .bt-chips {
          display: flex;
          flex-wrap: wrap;
          gap: 14px;
          margin-top: 25px;
        }

        .bt-chip {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: white;
          border: 1px solid #f0d4c5;
          color: #14215b;
          border-radius: 50px;
          padding: 12px 20px;
          font-weight: 800;
          transition: .2s ease;
        }

        .bt-chip:hover {
          background: #14215b;
          color: white;
          transform: translateY(-2px);
        }

        .bt-admission-band {
          display: grid;
          grid-template-columns: 1.3fr .7fr;
          gap: 30px;
          align-items: center;
          padding: 45px;
          background: linear-gradient(135deg, #14215b, #3977e8);
          border-radius: 35px;
          color: white;
          position: relative;
          overflow: hidden;
          box-shadow: 0 20px 50px rgba(20,33,91,.18);
        }

        .bt-admission-band h2 {
          font-size: clamp(32px, 4vw, 45px);
          margin: 0 0 15px;
        }

        .bt-admission-band p {
          font-size: 17px;
          line-height: 1.8;
          color: #e4edff;
        }

        .bt-admission-band .bt-fees {
          font-weight: 800;
          color: white;
        }

        .bt-admission-band img {
          width: 100%;
          height: 280px;
          object-fit: cover;
          border-radius: 25px;
          border: 5px solid rgba(255,255,255,.3);
        }

        .bt-admission-band .bt-btn-primary {
          background: #ffd75e;
          color: #14215b;
        }

        .bt-admission-band .bt-btn-secondary {
          background: white;
          color: #14215b;
          border-color: white;
        }

        .bt-footer {
          background: #14215b;
          color: white;
          padding: 65px 0 25px;
        }

        .bt-footer-grid {
          display: grid;
          grid-template-columns: 1.4fr repeat(4, 1fr);
          gap: 35px;
        }

        .bt-footer h4 {
          color: #ffd75e;
          font-size: 22px;
          margin: 0 0 15px;
        }

        .bt-footer p {
          color: #d6e1ff;
          line-height: 1.8;
          font-size: 14px;
        }

        .bt-footer ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .bt-footer li {
          margin-bottom: 10px;
          font-size: 14px;
          color: #d6e1ff;
        }

        .bt-footer a {
          color: #d6e1ff;
          transition: color .2s ease;
        }

        .bt-footer a:hover {
          color: #ffd75e;
        }

        .bt-footer-bottom {
          margin-top: 40px;
          padding-top: 25px;
          border-top: 1px solid rgba(255,255,255,.2);
          display: flex;
          flex-wrap: wrap;
          gap: 20px;
          justify-content: space-between;
          font-size: 13px;
          color: #aebfe9;
        }

        .bt-logo {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          font-family: 'Fredoka', sans-serif;
          font-size: 25px;
          font-weight: 700;
          color: white;
        }

        .bt-logo-mark {
          width: 42px;
          height: 42px;
          border-radius: 14px;
          background: #ffd75e;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #14215b;
        }

        @media(max-width: 900px) {
          .bt-hero-grid {
            grid-template-columns: 1fr;
            gap: 35px;
          }

          .bt-hero-art {
            min-height: 320px;
          }

          .bt-grid-two {
            grid-template-columns: 1fr;
          }

          .bt-admission-band {
            grid-template-columns: 1fr;
          }

          .bt-footer-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media(max-width: 600px) {
          .bt-hero {
            padding: 55px 0 75px;
          }

          .bt-hero h1 {
            font-size: 42px;
          }

          .bt-hero-art {
            min-height: 260px;
          }

          .bt-hero-photo {
            height: 260px;
            border-radius: 25px;
          }

          .bt-floating {
            padding: 10px 12px;
            font-size: 12px;
          }

          .bt-float-one {
            left: 0;
            top: 0;
          }

          .bt-float-two {
            right: 0;
            bottom: 0;
          }

          .bt-section {
            padding: 55px 0;
          }

          .bt-table-header {
            padding: 22px;
          }

          .bt-table-header h2 {
            font-size: 24px;
          }

          .bt-info-card,
          .bt-highlight {
            padding: 25px;
          }

          .bt-admission-band {
            padding: 28px;
            border-radius: 25px;
          }

          .bt-cta-row {
            flex-direction: column;
          }

          .bt-btn {
            width: 100%;
          }

          .bt-footer-grid {
            grid-template-columns: 1fr;
          }

          .bt-footer-bottom {
            flex-direction: column;
          }
        }
      `}</style>

      {/* Announcement */}
      <div className="bt-announcement">
        Admissions for 2027-28 are open. Founding families save 25% when they
        enrol by 31 March 2027.
        <Link to="/fees">See fees and offers →</Link>
      </div>

      {/* Hero */}
      <section className="bt-hero">
        <div className="bt-container">
          <div className="bt-crumbs">
            <Link to="/">Home</Link>
            <ChevronRight size={14} style={{ display: "inline" }} />
            Admissions &amp; Fees
            <ChevronRight size={14} style={{ display: "inline" }} />
            Class Timings
          </div>

          <div className="bt-hero-grid">
            <div>
              <span className="bt-eyebrow">
                <Star size={16} fill="currentColor" /> Class Timings
              </span>

              <h1>
                Online School Class Timings for <span>Every Time Zone</span>
              </h1>

              <p className="bt-lead">
                Because Edulectual K12 Online School teaches families from India
                to Canada, we run live classes in batches arranged by time zone.
                Your child joins the batch that fits your local day, so lessons
                never fall in the middle of the night. Each pathway follows the
                same curriculum whichever batch your child joins.
              </p>

              <div className="bt-cta-row">
                <Link to="/apply-now#free-trial" className="bt-btn bt-btn-primary free-trial-cta">
                  Book a free 2-week trial <ArrowRight size={19} />
                </Link>

                <Link to="/apply-now#apply" className="bt-btn bt-btn-secondary apply-2027-28-cta">
                  Apply for 2027-28 <ArrowRight size={19} />
                </Link>
              </div>
            </div>

            <div className="bt-hero-art">
              <div className="bt-hero-photo">
                <img
                  src="/assets/images/screen-call.jpg"
                  alt="Laptop showing a live online lesson"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
                <div className="bt-photo-placeholder">
                  <Monitor size={60} />
                  <h3>Live Online Learning</h3>
                  <p>Nursery to Grade 12</p>
                </div>
              </div>

              <div className="bt-floating bt-float-one">
                <div className="bt-float-icon">
                  <span className="bt-live-dot"></span>
                </div>
                <div>
                  Live online classes
                  <small>Nursery to Grade 12</small>
                </div>
              </div>

              <div className="bt-floating bt-float-two">
                <div className="bt-float-icon" style={{ background: "#fff4d5" }}>
                  <Star size={22} fill="#e7b53f" color="#e7b53f" />
                </div>
                <div>
                  Admissions open
                  <small>2027-28</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Regional batches */}
      <section className="bt-section bt-section-sky">
        <div className="bt-container">
          <div className="bt-section-intro">
            <h2>Batches by Region</h2>
            <p>
              Explore our live class batches across different regions and time
              zones. Choose the schedule that works best for your family.
            </p>
          </div>

          <div className="bt-table-card">
            <div className="bt-table-header">
              <h2>
                <Globe size={28} /> Batches by Region
              </h2>
              <p>
                Select the batch that best fits your local time zone.
              </p>
            </div>

            <div className="bt-table-wrap">
              <table className="bt-table">
                <thead>
                  <tr>
                    <th>Region</th>
                    <th>Time Zone</th>
                    <th>Batch</th>
                    <th>Live Class Window (Local Time)</th>
                  </tr>
                </thead>

                <tbody>
                  {gradeData.map((item, index) => (
                    <tr key={index}>
                      <td className="bt-region">{item.region}</td>
                      <td>{item.timezone}</td>
                      <td>{item.batch}</td>
                      <td>
                        <span className="bt-placeholder">{item.window}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <p style={{ marginTop: 25, color: "#53638e", lineHeight: 1.8 }}>
            <span className="bt-placeholder">
              [PLACEHOLDER: Farah to confirm batch start and end times for each
              region and stage.]
            </span>
          </p>
        </div>
      </section>

      {/* Information cards */}
      <section className="bt-section bt-section-mint">
        <div className="bt-container">
          <div className="bt-grid bt-grid-two">
            {infoCards.map((card, index) => (
              <div className={`bt-info-card ${card.color}`} key={index}>
                <div className="bt-card-icon">{card.icon}</div>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
                {card.placeholder && (
                  <p style={{ marginTop: 15 }}>
                    <span className="bt-placeholder">{card.placeholder}</span>
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Same curriculum */}
      <section className="bt-section bt-section-lemon">
        <div className="bt-container">
          <div className="bt-highlight">
            <h3>Same Curriculum in Every Batch</h3>
            <p>
              Every batch follows the same lesson plan, so a child in the Gulf
              batch and a child in the India batch learn the same content in the
              same week. Assessments and reports are the same too, which keeps
              things fair for every learner and makes it easy to change batch if
              your family moves.
            </p>

            <div className="bt-dst" style={{ marginTop: 25, marginBottom: 0 }}>
              <div className="bt-dst-icon">
                <Info size={24} />
              </div>
              <div>
                <h4>Daylight Saving Changes</h4>
                <p>
                  When clocks change in the UK, North America or Australia,
                  local class times may shift by an hour. We tell families in
                  advance and update timetables on the learning platform.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Explore more */}
      <section className="bt-section bt-section-peach">
        <div className="bt-container">
          <h2 style={{ fontSize: 30 }}>Explore More</h2>

          <div className="bt-chips">
            <Link to="/how-it-works" className="bt-chip">
              <BookOpen size={18} /> How online school works
            </Link>

            <Link to="/essential-requirements" className="bt-chip">
              <ChevronRight size={18} /> What you need at home
            </Link>

            <Link to="/apply-now" className="bt-chip apply-2027-28-cta apply-2027-28-cta-blue">
              <ChevronRight size={18} /> Apply for 2027-28
            </Link>

            <Link to="/contact" className="bt-chip">
              <ChevronRight size={18} /> Contact learner support
            </Link>
          </div>
        </div>
      </section>

      {/* Admission CTA */}
      <section className="bt-section">
        <div className="bt-container">
          <div className="bt-admission-band">
            <div>
              <h2>Admissions for 2027-28 Are Open</h2>

              <p>
                Try a free 2-week trial class with our teachers, then apply
                when you are ready. The{" "}
                <strong>₹999 / USD 12</strong> registration fee is waived
                during our launch.
              </p>

              <p className="bt-fees">
                Annual fees from ₹71,000 (India) / USD 2,200 (international
                families).
                <Link to="/fees" style={{ color: "#ffd75e", marginLeft: 8 }}>
                  See full fees →
                </Link>
              </p>

              <div className="bt-cta-row">
                <Link
                  to="/apply-now#free-trial"
                  className="bt-btn bt-btn-primary free-trial-cta"
                >
                  Book a free 2-week trial <ArrowRight size={19} />
                </Link>

                <Link
                  to="/apply-now#apply"
                  className="bt-btn bt-btn-secondary apply-2027-28-cta"
                >
                  Apply for 2027-28 <ArrowRight size={19} />
                </Link>
              </div>
            </div>

            <img
              src="/assets/images/toddler-parent.jpg"
              alt="Parent and child participating in online learning"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
          </div>
        </div>
      </section>
    </div>
  );
}