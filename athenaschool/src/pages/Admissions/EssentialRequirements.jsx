import React from "react";
import {
  Wifi,
  Monitor,
  Home,
  Package,
  Volume2,
  Users,
  CheckCircle,
  ArrowRight,
  AlertCircle,
  Lightbulb,
  Clock,
  Star,
  Laptop,
  BookOpen,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function EssentialRequirements() {
  const requirements = [
    {
      icon: Monitor,
      title: "Device",
      description:
        "A laptop or desktop computer is best for daily classes because it has a larger screen and a proper keyboard for writing. A tablet can work for Early Years and early Primary. Phones are fine for checking messages but are too small for full lessons.",
    },
    {
      icon: Wifi,
      title: "Internet Connection",
      description:
        "A stable broadband or fibre connection is more important than a very fast one. We recommend [PLACEHOLDER: minimum Mbps] download speed per learner and a mobile hotspot as a backup for power or line cuts.",
    },
    {
      icon: Home,
      title: "Study Space",
      description:
        "A table and a chair at the right height, good lighting on your child's face, a quiet spot with few distractions and a plug point nearby.",
    },
    {
      icon: Package,
      title: "Learning Materials",
      description:
        "Keep books, a notebook, pencils and the learning kit within reach so your child can participate in lessons and complete activities comfortably.",
    },
    {
      icon: Volume2,
      title: "Audio & Environment",
      description:
        "A working webcam and microphone are essential. A headset or earphones with a microphone can help cut background noise and create a better learning experience.",
    },
    {
      icon: Users,
      title: "A Grown-Up Nearby",
      description:
        "For Nursery to Grade 2, a parent, grandparent or carer should be close by to help with logins and keep younger children on task. From Grade 3 upwards, most children manage on their own after the first few weeks.",
    },
  ];

  const checklistTechnical = [
    "Log in to the learning platform and test camera and sound",
    "Check internet connection and backup hotspot",
    "Update browser and operating system",
    "Charge the device and keep the charger at the desk",
  ];

  const checklistEnvironment = [
    "Set up a comfortable table and chair",
    "Arrange a quiet and well-lit study space",
    "Keep books, notebooks, pencils and learning kit ready",
    "Join the onboarding session before the first class",
  ];

  const exploreLinks = [
    { title: "How online school works", link: "/how-it-works" },
    { title: "Our learning platform and safety", link: "/features" },
    { title: "Class timings", link: "/batch-timings" },
    { title: "Technical help for families", link: "/resources" },
  ];

  return (
    <div className="essential-page">
      {/* Announcement Bar */}
      <div className="essential-announcement">
        <span>
          Admissions for 2027-28 are open. Founding families save 25% when they
          enrol by 31 March 2027.
        </span>
        <Link to="/fees">See fees and offers →</Link>
      </div>

      {/* Hero Section */}
      <section className="essential-hero">
        <div className="essential-hero-container">
          <div className="essential-breadcrumb">
            <Link to="/">Home</Link>
            <span>›</span>
            <Link to="/apply-now">Admissions &amp; Fees</Link>
            <span>›</span>
            <span>What You Need at Home</span>
          </div>

          <div className="essential-hero-grid">
            <div className="essential-hero-content">
              <span className="essential-eyebrow">
                <Star size={16} fill="currentColor" />
                What You Need at Home
              </span>

              <h1>
                Online School Requirements: What Your Child Needs at Home
              </h1>

              <p className="essential-hero-description">
                You do not need special equipment for online school, but a little
                preparation makes a big difference. This checklist covers what
                your child needs before the first day at Athena AI School Online
                School.{" "}
                <span className="essential-placeholder">
                  [PLACEHOLDER: Farah to confirm minimum specifications.]
                </span>
              </p>

              <div className="essential-hero-buttons">
                <Link
                  to="/apply-now#free-trial"
                  className="essential-btn essential-btn-primary free-trial-cta trial-cta-no-hover"
                >
                  Book a free 2-week trial
                  <ArrowRight size={18} />
                </Link>

                <Link
                  to="/apply-now#apply"
                  className="essential-btn essential-btn-secondary apply-2027-28-cta apply-2027-28-cta-blue"
                >
                  Apply for 2027-28
                </Link>
              </div>

              <div className="essential-hero-highlights">
                <div className="essential-highlight">
                  <div className="essential-highlight-icon">
                    <Monitor size={20} />
                  </div>
                  <div>
                    <strong>Simple setup</strong>
                    <span>Everyday devices</span>
                  </div>
                </div>

                <div className="essential-highlight">
                  <div className="essential-highlight-icon">
                    <Users size={20} />
                  </div>
                  <div>
                    <strong>Family support</strong>
                    <span>Help when needed</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="essential-hero-art">
              <div className="essential-hero-ring"></div>

              <div className="essential-hero-image">
                <img
                  src="/assets/images/boy-tablet.jpg"
                  alt="Boy learning on a laptop and tablet"
                />
              </div>

              <div className="essential-floating-card essential-float-one">
                <div className="essential-float-icon essential-float-pink">
                  <span className="essential-live-dot"></span>
                </div>
                <div>
                  <strong>Live online classes</strong>
                  <small>Nursery to Grade 12</small>
                </div>
              </div>

              <div className="essential-floating-card essential-float-two">
                <div className="essential-float-icon essential-float-yellow">
                  <Star size={18} fill="currentColor" />
                </div>
                <div>
                  <strong>Admissions open</strong>
                  <small>2027-28</small>
                </div>
              </div>
            </div>
          </div>
        </div>

        <svg
          className="essential-wave"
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

      {/* Requirements Cards */}
      <section className="essential-section essential-bg-sky">
        <div className="essential-container">
          <div className="essential-section-intro">
            <span className="essential-section-label">
              YOUR LEARNING SETUP
            </span>
            <h2>Everything Your Child Needs to Learn</h2>
            <p>
              A comfortable, well-equipped environment helps children stay
              focused, confident and engaged during live online classes.
            </p>
          </div>

          <div className="essential-requirements-grid">
            {requirements.map((requirement, index) => {
              const Icon = requirement.icon;

              return (
                <div
                  className="essential-requirement-card"
                  key={index}
                >
                  <div className="essential-card-icon">
                    <Icon size={30} />
                  </div>

                  <h3>{requirement.title}</h3>

                  <p>{requirement.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Device Details */}
      <section className="essential-section essential-bg-white">
        <div className="essential-container essential-device-layout">
          <div className="essential-device-visual">
            <div className="essential-device-illustration">
              <Laptop size={90} strokeWidth={1.5} />
              <div className="essential-device-badge">
                <CheckCircle size={22} />
              </div>
            </div>
          </div>

          <div className="essential-device-content">
            <span className="essential-section-label">
              TECHNICAL REQUIREMENTS
            </span>

            <h2>Choose the Right Device</h2>

            <p>
              A laptop or desktop computer is the best choice for regular
              classes. Tablets can work for younger learners, but smartphones
              are not ideal for attending full lessons.
            </p>

            <ul className="essential-tick-list">
              <li>
                <CheckCircle size={19} />
                <span>
                  Recent version of Windows, macOS or ChromeOS with an
                  up-to-date browser.
                </span>
              </li>
              <li>
                <CheckCircle size={19} />
                <span>Working webcam and microphone.</span>
              </li>
              <li>
                <CheckCircle size={19} />
                <span>
                  Headset or earphones with a microphone to cut background
                  noise.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Internet Connection */}
      <section className="essential-section essential-bg-mint">
        <div className="essential-container">
          <div className="essential-callout">
            <div className="essential-callout-icon">
              <Wifi size={28} />
            </div>

            <div className="essential-callout-content">
              <span className="essential-section-label">
                STAY CONNECTED
              </span>
              <h2>Internet Connection</h2>
              <p>
                A stable broadband or fibre connection is more important than a
                very fast one. We recommend{" "}
                <span className="essential-placeholder">
                  [PLACEHOLDER: minimum Mbps]
                </span>{" "}
                download speed per learner and a mobile hotspot as a backup for
                power or line cuts.
              </p>

              <div className="essential-callout-tags">
                <span>
                  <Wifi size={15} /> Stable broadband
                </span>
                <span>
                  <Zap size={15} /> Backup hotspot
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Study Space */}
      <section className="essential-section essential-bg-peach">
        <div className="essential-container essential-study-layout">
          <div className="essential-study-content">
            <span className="essential-section-label">
              CREATE A LEARNING SPACE
            </span>
            <h2>A Comfortable Study Space</h2>
            <p>
              A dedicated study space can help your child build a routine,
              maintain focus and enjoy a more organised learning experience.
            </p>

            <ul className="essential-tick-list">
              <li>
                <CheckCircle size={19} />
                <span>
                  A table and a chair at the right height, so your child can sit
                  comfortably.
                </span>
              </li>
              <li>
                <CheckCircle size={19} />
                <span>Good light on your child's face, not behind them.</span>
              </li>
              <li>
                <CheckCircle size={19} />
                <span>
                  A quiet spot with few distractions and a plug point nearby.
                </span>
              </li>
              <li>
                <CheckCircle size={19} />
                <span>
                  Books, a notebook, pencils and the learning kit within reach.
                </span>
              </li>
            </ul>
          </div>

          <div className="essential-study-visual">
            <div className="essential-study-icon-card">
              <Home size={58} />
              <h3>Learn comfortably</h3>
              <p>Organised space. Better focus. Happier learning.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Adult Support */}
      <section className="essential-section essential-bg-lemon">
        <div className="essential-container">
          <div className="essential-callout essential-callout-yellow">
            <div className="essential-callout-icon">
              <Users size={28} />
            </div>

            <div className="essential-callout-content">
              <span className="essential-section-label">
                FAMILY INVOLVEMENT
              </span>
              <h2>A Grown-Up Nearby</h2>
              <p>
                For Nursery to Grade 2, a parent, grandparent or carer should
                be close by to help with logins and keep younger children on
                task. From Grade 3 upwards, most children manage on their own
                after the first few weeks.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Checklist */}
      <section className="essential-section essential-bg-mint">
        <div className="essential-container">
          <div className="essential-section-intro">
            <span className="essential-section-label">
              GET READY FOR DAY ONE
            </span>
            <h2>Quick Setup Checklist</h2>
            <p>
              Complete these simple steps before your child's first live
              online class.
            </p>
          </div>

          <div className="essential-checklist-card">
            <div className="essential-checklist-header">
              <div className="essential-checklist-header-icon">
                <CheckCircle size={26} />
              </div>
              <div>
                <h3>Ready for Online School?</h3>
                <p>Tick off each step as you prepare.</p>
              </div>
            </div>

            <div className="essential-checklist-columns">
              <div className="essential-checklist-group">
                <h4>
                  <Monitor size={20} />
                  Technical Setup
                </h4>

                {checklistTechnical.map((item, index) => (
                  <label
                    className="essential-checklist-item"
                    key={index}
                  >
                    <input type="checkbox" />
                    <span>{item}</span>
                  </label>
                ))}
              </div>

              <div className="essential-checklist-group">
                <h4>
                  <BookOpen size={20} />
                  Learning Environment
                </h4>

                {checklistEnvironment.map((item, index) => (
                  <label
                    className="essential-checklist-item"
                    key={index}
                  >
                    <input type="checkbox" />
                    <span>{item}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Important Notes */}
      <section className="essential-section essential-bg-sky">
        <div className="essential-container">
          <div className="essential-important-box">
            <div className="essential-important-icon">
              <AlertCircle size={28} />
            </div>

            <div className="essential-important-content">
              <h3>Important Notes</h3>

              <ul>
                <li>
                  <CheckCircle size={18} />
                  <span>
                    A laptop or desktop is recommended for full lessons; tablets
                    may work for younger learners.
                  </span>
                </li>
                <li>
                  <CheckCircle size={18} />
                  <span>
                    A working webcam and microphone are required for
                    participating in live classes.
                  </span>
                </li>
                <li>
                  <CheckCircle size={18} />
                  <span>
                    A stable broadband or fibre connection helps ensure
                    uninterrupted learning.
                  </span>
                </li>
                <li>
                  <CheckCircle size={18} />
                  <span>
                    Keep a mobile hotspot ready as a backup for internet or
                    power disruptions.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* If Something Goes Wrong */}
      <section className="essential-section essential-bg-peach">
        <div className="essential-container">
          <div className="essential-troubleshooting">
            <div className="essential-troubleshooting-icon">
              <ShieldCheck size={30} />
            </div>

            <div>
              <span className="essential-section-label">
                WE'RE HERE TO HELP
              </span>
              <h2>If Something Goes Wrong</h2>
              <p>
                Power cuts and connection drops happen. If your child loses
                connection, they should rejoin as soon as possible, and
                teachers will help them catch up.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Explore More */}
      <section className="essential-section essential-explore-section">
        <div className="essential-container">
          <h2>Explore More</h2>

          <div className="essential-explore-grid">
            {exploreLinks.map((item, index) => (
              <Link
                to={item.link}
                key={index}
                className="essential-explore-link"
              >
                <span>{item.title}</span>
                <ArrowRight size={18} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Admissions CTA */}
      <section className="essential-admissions-section">
        <div className="essential-container">
          <div className="essential-admissions-band">
            <div className="essential-band-content">
              <span className="essential-band-label">
                <Star size={16} fill="currentColor" />
                ADMISSIONS OPEN
              </span>

              <h2>Admissions for 2027-28 Are Open</h2>

              <p>
                Try a free 2-week trial class with our teachers, then apply
                when you are ready. The{" "}
                <strong>₹999 / USD 12</strong> registration fee is waived
                during our launch.
              </p>

              <div className="essential-band-fees">
                Annual fees from{" "}
                <strong>₹71,000</strong> (India) /{" "}
                <strong>USD 2,200</strong> (international families)
                <Link to="/fees">See full fees →</Link>
              </div>

              <div className="essential-admissions-buttons">
                <Link
                  to="/apply-now#free-trial"
                  className="essential-btn essential-btn-white free-trial-cta trial-cta-no-hover"
                >
                  Book a free 2-week trial
                  <ArrowRight size={18} />
                </Link>

                <Link
                  to="/apply-now#apply"
                  className="essential-btn essential-btn-band-secondary apply-2027-28-cta apply-2027-28-cta-blue"
                >
                  Apply for 2027-28
                </Link>
              </div>
            </div>

            <div className="essential-band-image">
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
}