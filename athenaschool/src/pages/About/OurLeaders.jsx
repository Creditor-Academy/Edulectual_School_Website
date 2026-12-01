import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  MessageCircle,
  Users,
  GraduationCap,
  HeartHandshake,
  Briefcase,
  Star,
  Globe,
  PlayCircle,
  Heart,
  CheckCircle,
  Sparkles,
  BookOpen,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import "../../Academics.css";
import "./OurLeaders.css";

const OurLeaders = () => {
  const categories = [
    "What sets us apart?",
    "Values & Ethos",
    "Our Leaders",
    "Habits of Mind",
  ];

  const coFounders = [
    {
      name: "PaulMichael Rowland",
      title: "Co-Founder",
      tagline: "Transforming how the world learns.",
      description:
        "PaulMichael is a visionary leader with over 15 years of experience in educational technology. He is passionate about creating learning solutions that transform lives and bridge the gap between traditional and digital education. He is also a co-founder of Athena LMS, the learning platform company behind our technology.",
      image: "/assets/images/founder-paulmichael.jpg",
      alt: "PaulMichael Rowland, Co-Founder of Edulectual K12 Online School",
    },
    {
      name: "Javed Irshad",
      title: "Co-Founder",
      tagline: "Crafting engaging learning experiences.",
      description:
        "An education specialist with 25 years of experience, including 8 years in e-learning and content writing. An expert in designing engaging learning experiences that captivate and educate, and a co-founder of Athena LMS.",
      image: "/assets/images/founder-javed.jpg",
      alt: "Javed Irshad, Co-Founder of Edulectual K12 Online School",
    },
  ];

  const schoolLeaders = [
    {
      title: "Head of School",
      description: "[PLACEHOLDER: name, qualifications, short bio, photo]",
    },
    {
      title: "Head of British Pathway (Pearson Edexcel)",
      description: "[PLACEHOLDER: name, bio, photo]",
    },
    {
      title: "Head of Indian Pathway (NIOS)",
      description: "[PLACEHOLDER: name, bio, photo]",
    },
    {
      title: "Head of Learner Support and Inclusion",
      description: "[PLACEHOLDER: name, bio, photo]",
    },
  ];

  const leadershipSteps = [
    "01. Class Teacher",
    "02. Pathway Head",
    "03. School Leadership",
  ];

  const exploreLinks = [
    {
      title: "About Edulectual K12 Online School",
      link: "/about",
    },
    {
      title: "Meet Our Teachers",
      link: "/meet-our-academic-crew",
    },
    {
      title: "Our Values and Ethos",
      link: "/values-and-ethos",
    },
    {
      title: "Contact the School",
      link: "/contact",
    },
  ];

  return (
    <div className="academics-page leaders-page">

      {/* Hero Section */}
      <section className="hero page relative overflow-hidden">

        <span className="blob b1"></span>
        <span className="blob b2"></span>
        <span className="dots"></span>

        <div className="container relative z-10">

          {/* Breadcrumb */}
          <nav className="academics-breadcrumb crumbs">
            <Link to="/">Home</Link>
            <span>›</span>
            <span>About</span>
            <span>›</span>
            <span>Our Leaders</span>
          </nav>

          <div className="hero-grid">

            {/* Hero Content */}
            <div>

              <span className="eyebrow">
                <Star size={15} fill="currentColor" />
                Our Leaders
              </span>

              <h1>Edulectual K12 Leadership Team</h1>

              <p className="lead" style={{ marginTop: "22px" }}>
                Our leaders bring together long experience in education
                and in learning technology. They set the direction for
                the school, look after the quality of teaching and make
                sure every family gets a clear, honest service. This page
                introduces our co-founders and the team that runs the
                school day to day.
              </p>

              <div className="cta-row" style={{ marginTop: "30px" }}>

                <Link
                  to="/apply-now#free-trial"
                  className="btn btn-primary free-trial-cta trial-cta-no-hover"
                >
                  Book a free 2-week trial
                  <ArrowRight size={17} />
                </Link>

                <Link
                  to="/apply-now#apply"
                  className="btn btn-secondary apply-2027-28-cta apply-2027-28-cta-blue"
                >
                  Apply for 2027-28
                </Link>

              </div>

              <div className="hero-highlights">
                <span>
                  <CheckCircle size={17} />
                  Experienced leadership
                </span>

                <span>
                  <CheckCircle size={17} />
                  Education and technology
                </span>
              </div>

            </div>

            {/* Founder Images */}
            <div className="noart">

              <div className="founder-duo">

                {coFounders.map((leader, index) => (
                  <figure key={index}>
                    <img
                      src={leader.image}
                      alt={leader.alt}
                      loading={index === 0 ? "eager" : "lazy"}
                    />

                    <figcaption>{leader.name}</figcaption>
                  </figure>
                ))}

              </div>

              <div className="founder-badge">
                <span className="ic">
                  <Users size={20} />
                </span>

                <span>
                  Experienced Co-Founders
                  <small>Building better learning experiences</small>
                </span>
              </div>

            </div>

          </div>
        </div>

        <svg
          className="wave"
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 50 C240 90 480 10 720 40 S1200 80 1440 30 V80 H0Z"
            fill="#fff"
          />
        </svg>

      </section>

      {/* About Navigation */}
      <section className="academics-navigation-section">
        <div className="container">

          <div className="academics-nav">

            {categories.map((category, index) => {
              const links = [
                "/what-sets-us-apart",
                "/values-and-ethos",
                "/our-leaders",
                "/habits-of-mind",
              ];

              return (
                <Link
                  key={index}
                  to={links[index]}
                  className={`nav-link ${
                    category === "Our Leaders" ? "active" : ""
                  }`}
                >
                  {category}
                </Link>
              );
            })}

          </div>

        </div>
      </section>

      {/* Co-Founders Section */}
      <section className="sec">

        <div className="container">

          <div className="sec-intro">

            <span className="eyebrow">
              <Star size={15} />
              Meet the Visionaries
            </span>

            <h2>
              Our <span className="text-blue-400">Co-Founders</span>
            </h2>

            <p>
              Meet the people behind Edulectual K12 and the vision
              shaping our approach to online education.
            </p>

          </div>

          <div className="grid g2">

            {coFounders.map((leader, index) => (
              <div className="leader" key={index}>

                <div className="avatar photo-av">
                  <img
                    src={leader.image}
                    alt={leader.alt}
                    loading="lazy"
                  />
                </div>

                <div>

                  <span className="eyebrow">
                    {leader.title}
                  </span>

                  <h3>{leader.name}</h3>

                  <p className="quote">
                    "{leader.tagline}"
                  </p>

                  <p>{leader.description}</p>

                  <div className="leader-role">
                    <Users size={16} />
                    <span>{leader.title}</span>
                  </div>

                </div>

              </div>
            ))}

          </div>

        </div>

      </section>

      {/* School Leadership */}
      <section className="sec bg-sky">

        <div className="container">

          <div className="sec-intro">

            <span className="eyebrow">
              <GraduationCap size={16} />
              Academic Leadership
            </span>

            <h2>
              School <span className="text-blue-400">Leadership</span>
            </h2>

            <p>
              The academic team leads curriculum planning, teacher
              training and assessment for both pathways.
            </p>

          </div>

          <div className="grid g4">

            {schoolLeaders.map((leader, index) => (
              <div className={`card pastel c${index + 1}`} key={index}>

                <div className="ic">
                  <GraduationCap size={27} />
                </div>

                <h3>{leader.title}</h3>

                <p>{leader.description}</p>

              </div>
            ))}

          </div>

        </div>

      </section>

      {/* How Leadership Works With Families */}
      <section className="sec bg-mint">

        <div className="container">

          <div className="sec-intro">

            <span className="eyebrow">
              <HeartHandshake size={16} />
              Family Support
            </span>

            <h2>How Leadership Works With Families</h2>

            <p>
              We believe in open communication, transparent processes
              and working together to support every learner.
            </p>

          </div>

          <div className="grid g3 info-grid">

            <div className="card info c0">

              <div className="ic">
                <MessageCircle size={27} />
              </div>

              <h3>How Leadership Works With Families</h3>

              <p>
                Parents can raise questions with the class teacher first,
                then with the pathway head, and finally with school
                leadership. We aim to answer every query within{" "}
                <span className="ph">
                  [PLACEHOLDER: response time]
                </span>
                . Feedback from parents and learners is reviewed every
                term and used to improve the timetable, teaching and
                support.
              </p>

              <div className="leadership-steps">

                {leadershipSteps.map((step, index) => (
                  <div className="leadership-step" key={index}>
                    <CheckCircle size={17} />
                    <span>{step}</span>
                  </div>
                ))}

              </div>

            </div>

            <div className="card info c1">

              <div className="ic">
                <Briefcase size={27} />
              </div>

              <h3>Join Our Team</h3>

              <p>
                We are always glad to hear from experienced teachers
                who want to teach online on the British or Indian pathway.
                Email us to explore opportunities.
              </p>

              <a
                href="mailto:farah@lmsathena.com"
                className="mail"
              >
                farah@lmsathena.com
                <ArrowUpRight size={16} />
              </a>

            </div>

            <div className="card info c2">

              <div className="ic">
                <Globe size={27} />
              </div>

              <h3>Where to Find Us</h3>

              <p>
                Our leadership team can be reached through the contact
                page. Parents are welcome to request a call with a
                pathway head about their child's learning.
              </p>

              <Link
                to="/contact"
                className="btn btn-primary mt-5"
              >
                Contact the School
                <ArrowRight size={16} />
              </Link>

            </div>

          </div>

        </div>

      </section>

      {/* Explore More */}
      <section className="sec tight bg-peach">

        <div className="container">

          <h2 style={{ fontSize: "28px" }}>
            Explore More
          </h2>

          <div className="chips">

            {exploreLinks.map((item, index) => (
              <Link to={item.link} key={index}>
                {item.title}
                <ArrowRight size={15} />
              </Link>
            ))}

          </div>

        </div>

      </section>

      {/* Admissions CTA */}
      <section className="sec admissions-cta-section">

        <div className="container">

          <div className="band">

            <span className="blob b5"></span>

            <div className="band-c">

              <span className="eyebrow">
                <Sparkles size={16} />
                Admissions Now Open
              </span>

              <h2>Admissions for 2027-28 are open</h2>

              <p>
                Try a free 2-week trial class with our teachers, then
                apply when you are ready. The{" "}
                <span className="money">₹999</span> /{" "}
                <span className="money">USD 12</span> registration fee
                is waived during our launch.
              </p>

              <p className="band-fees">
                Annual fees from{" "}
                <span className="money">₹71,000</span> (India) /{" "}
                <span className="money">USD 2,200</span> (international
                families).

                <Link to="/fees" className="band-link">
                  See full fees <ArrowRight size={15} />
                </Link>
              </p>

              <div className="cta-row">

                <Link
                  to="/apply-now#free-trial"
                  className="btn btn-primary free-trial-cta trial-cta-no-hover"
                >
                  Book a free 2-week trial
                  <ArrowRight size={17} />
                </Link>

                <Link
                  to="/apply-now#apply"
                  className="btn btn-light apply-2027-28-cta apply-2027-28-cta-blue"
                >
                  Apply for 2027-28
                </Link>

              </div>

            </div>

            <div className="band-img">
              <img
                src="/assets/images/girls-wave.jpg"
                alt="Two girls waving to their class on a laptop"
                loading="lazy"
              />
            </div>

          </div>

        </div>

      </section>

      {/* Footer */}
      {/* <footer className="academics-footer">

        <div className="container">

          <div className="f-grid f5"> */}

            {/* Brand */}
            {/* <div>

              <div className="logo" style={{ marginBottom: "16px" }}>
                <span className="logo-mark"></span>

                <span className="logo-text">
                  Edulectual K12
                  <small>ONLINE SCHOOL</small>
                </span>
              </div>

              <p style={{ fontSize: "14.5px" }}>
                Edulectual K12 Online School is a fully online school
                for Nursery to Grade 12, teaching the Pearson Edexcel
                British pathway and the Indian curriculum with NIOS
                exams to families in India, the Gulf, the UK, North
                America and Australia.
              </p>

            </div> */}

            {/* Programmes */}
            {/* <div>

              <h4>Programmes</h4>

              <ul>
                <li><Link to="/early-years">Early Years</Link></li>
                <li><Link to="/british-primary">British Primary</Link></li>
                <li><Link to="/primary">Indian Primary</Link></li>
                <li><Link to="/middle">Middle School</Link></li>
                <li><Link to="/british-upper-secondary">IGCSE</Link></li>
                <li><Link to="/british-advanced-levels">A Levels</Link></li>
                <li><Link to="/senior-school">NIOS Senior School</Link></li>
              </ul>

            </div>

            {/* Admissions */}
            {/* <div>

              <h4>Admissions</h4>

              <ul>
                <li><Link to="/fees">Fees 2027-28</Link></li>
                <li><Link to="/apply-now">How to apply</Link></li>
                <li><Link to="/batch-timings">Class timings</Link></li>
                <li><Link to="/refer-a-parent">Refer a family</Link></li>
                <li><Link to="/faq">FAQs</Link></li>
              </ul>

            </div> */}

            {/* School */}
            {/* <div>

              <h4>School</h4>

              <ul>
                <li><Link to="/about">About us</Link></li>
                <li><Link to="/our-leaders">Our leaders</Link></li>
                <li><Link to="/values-and-ethos">Our values</Link></li>
                <li><Link to="/how-it-works">How it works</Link></li>
                <li><Link to="/special-education">Special education</Link></li>
                <li><Link to="/contact">Contact</Link></li>
              </ul>

            </div> */}

            {/* Contact */}
            {/* <div>

              <h4>Contact</h4>

              <ul style={{ fontSize: "14px" }}>

                <li>
                  Phone (India): +91 98117 73207
                </li>

                <li>
                  Phone (USA): +1 (425) 400-9246
                </li>

                <li>
                  Email:{" "}
                  <a
                    className="mail"
                    href="mailto:farah@lmsathena.com"
                  >
                    farah@lmsathena.com
                  </a>
                </li>

                <li>
                  WhatsApp:{" "}
                  <a
                    className="mail"
                    href="https://wa.me/919811773207"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    +91 98117 73207
                  </a>
                </li>

                <li>
                  India office: GF-20, Omaxe Square, Jasola District
                  Centre, New Delhi – 110025
                </li>

                <li>
                  USA office: 600 1st Ave, Seattle, WA 98104
                </li>

              </ul>

              <p style={{ fontSize: "13px", marginTop: "8px" }}>
                Edulectual K12 is a fully online school. Our offices
                handle administration only.
              </p>

              {/* Social Links */}
              {/* <div className="socials">

                <h4 style={{ margin: "14px 0 8px" }}>
                  Follow Us
                </h4>

                <div className="soc-row">

                  <a
                    className="soc soc-youtube"
                    href="https://www.youtube.com/@edulectualk12"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Edulectual K12 on YouTube"
                  >
                    <PlayCircle size={19} />
                  </a>

                  <a
                    className="soc soc-linkedin"
                    href="https://www.linkedin.com/company/edulectual-k12/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Edulectual K12 on LinkedIn"
                  >
                    <Globe size={19} />
                  </a>

                  <span
                    className="soc soc-off"
                    title="Instagram link coming soon [PLACEHOLDER: Instagram URL]"
                    aria-disabled="true"
                  >
                    <Heart size={19} />
                  </span>

                  <span
                    className="soc soc-off"
                    title="X link coming soon [PLACEHOLDER: X URL]"
                    aria-disabled="true"
                  >
                    <ArrowUpRight size={19} />
                  </span>

                  <span
                    className="soc soc-off"
                    title="Facebook link coming soon [PLACEHOLDER: Facebook URL]"
                    aria-disabled="true"
                  >
                    <Users size={19} />
                  </span>

                </div>

              </div>

            </div> */}

          {/* </div> */}

          {/* Footer Bottom */}
          {/* <div className="f-bottom">

            <span>
              © 2026 Edulectual K12 Online School. All rights reserved.
              {" · "}
              Privacy <span className="ph">[PLACEHOLDER: link]</span>
              {" · "}
              Terms <span className="ph">[PLACEHOLDER: link]</span>
              {" · "}
              Refunds <span className="ph">[PLACEHOLDER: link]</span>
              {" · "}
              Safeguarding <span className="ph">[PLACEHOLDER: link]</span>
            </span>

            <span>
              Pearson Edexcel and NIOS qualifications are awarded by
              those organisations.{" "}
              <span className="ph">
                [PLACEHOLDER: registered legal entity name]
              </span>
            </span>

          </div> */}
{/* 
        </div> */}

      {/* </footer> */}

      {/* Mobile CTA */}
      <div className="mcta">

        <Link
          to="/apply-now#apply"
          className="btn btn-secondary apply-2027-28-cta apply-2027-28-cta-blue"
        >
          Apply 2027-28
        </Link>

        <Link
          to="/apply-now#free-trial"
          className="btn btn-primary free-trial-cta trial-cta-no-hover"
        >
          Free 2-week trial
        </Link>

      </div>

    </div>
  );
};

export default OurLeaders;