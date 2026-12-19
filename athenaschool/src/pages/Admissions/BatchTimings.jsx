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
import "./BatchTimings.css";

export default function BatchTimings() {
  const gradeData = [
    {
      region: "India",
      timezone: "IST (UTC+5:30)",
      batch: "India batch",
      window: "Contact Admissions for current approved timings",
    },
    {
      region: "UAE, Oman",
      timezone: "GST (UTC+4)",
      batch: "Gulf batch",
      window: "Contact Admissions for current approved timings",
    },
    {
      region: "Qatar, Kuwait, Bahrain",
      timezone: "AST (UTC+3)",
      batch: "Gulf batch",
      window: "Contact Admissions for current approved timings",
    },
    {
      region: "UK",
      timezone: "GMT/BST",
      batch: "UK batch",
      window: "Contact Admissions for current approved timings",
    },
    {
      region: "US and Canada",
      timezone: "ET to PT",
      batch: "North America batch",
      window: "Contact Admissions for current approved timings",
    },
    {
      region: "Australia",
      timezone: "AEST/AWST",
      batch: "Australia batch",
      window: "Contact Admissions for current approved timings",
    },
  ];

  const infoCards = [
    {
      icon: <Monitor size={26} />,
      title: "How long is the school day?",
      text: "The school day is structured according to the learner’s age and programme. For the confirmed daily schedule and live-session duration for your child’s grade, please contact Admissions.",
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
      text: "For the 2027–28 term dates and regional holiday schedule, please contact Admissions.",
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
            <p text-lg max-w-full>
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
                        <span className="bt-schedule-note">{item.window}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <p className="bt-schedule-disclaimer">
            Live class windows vary by region and grade. Please contact Admissions
            for the current approved timetable before selecting a batch.
          </p>
        </div>
      </section>

      {/* Available programmes */}
      <section className="bt-section bt-section-mint">
        <div className="bt-container">
          <div className="bt-section-intro">
            <h2>Programmes Available</h2>
            <p>
              Explore the learning programmes offered across our Early Years,
              primary, secondary and senior school pathways.
            </p>
          </div>

          <div className="bt-program-grid">
            {programs.map((program) => (
              <div className="bt-program-item" key={program}>
                <BookOpen size={19} />
                <span>{program}</span>
              </div>
            ))}
          </div>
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
      <section className="home-admissions-section py-16 lg:py-24">
        <div className="bt-container">
          <div className="home-admissions-cta relative overflow-hidden rounded-[2.5rem]">
            <div className="relative z-10 grid items-stretch lg:grid-cols-[68%_32%]">
            <div className="home-admissions-copy p-8 lg:px-14 lg:py-12">
              <h2 className="max-w-[650px] text-[2.2rem] font-extrabold leading-[1.12] text-white lg:text-[3.15rem]">
                Admissions for 2027-28 Are Open
              </h2>

              <p className="mt-5 max-w-[610px] text-[1.02rem] leading-[1.75] text-white/90 lg:text-[1.08rem]">
                Try a free 2-week trial class with our teachers, then apply
                when you are ready. The{" "}
                <strong>₹999 / USD 12</strong> registration fee is waived
                during our launch.
              </p>

              <div className="home-admissions-fees mt-6 max-w-[610px]">
              <p className="text-[1.05rem] leading-[1.7]">
                Annual fees from ₹71,000 (India) / USD 2,200 (international
                families).
              </p>
                <Link to="/fees" className="home-admissions-fees-link font-bold hover:underline">
                  See full fees →
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/apply-now#free-trial"
                  className="home-admissions-trial-link inline-flex items-center gap-3 rounded-[18px] bg-[#ffd84d] px-7 py-4 font-extrabold text-[#172554] shadow-[0_8px_18px_rgba(15,76,96,0.18)] transition free-trial-cta trial-cta-no-hover"
                >
                  Book a free trial <ArrowRight size={18} />
                </Link>

                <Link
                  to="/apply-now#apply"
                  className="home-admissions-apply-link inline-flex items-center rounded-[18px] border-2 border-white/90 bg-transparent px-7 py-4 font-extrabold text-white transition apply-2027-28-cta"
                >
                  Apply 2027-28
                </Link>
              </div>
            </div>

            <div className="home-admissions-image-wrap h-[350px] lg:h-full lg:min-h-[570px]">
              <img src="/assets/images/toddler-parent.jpg" alt="Parent and child participating in online learning" loading="lazy" className="home-admissions-image h-full w-full object-cover" onError={(e) => { e.currentTarget.style.display = "none"; }} />
            </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
