import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Star,
  BookOpen,
  Users,
  Lightbulb,
  Monitor,
  Clock,
  Globe,
  GraduationCap,
  Languages,
  Target,
  MessageCircle,
  Heart,
  CheckCircle,
  Sparkles,
  ClipboardCheck,
  PlayCircle,
} from 'lucide-react';

import '../../Academics.css';

const NCFIndia = () => {
  const stages = [
    {
      icon: <Star size={27} />,
      title: 'Foundational Stage',
      subtitle: 'Ages 3–8, Nursery to Grade 2',
      description:
        'Play, stories, activities and early literacy and numeracy development help children build a strong foundation for learning.',
      color: 'c1',
    },
    {
      icon: <BookOpen size={27} />,
      title: 'Preparatory Stage',
      subtitle: 'Grades 3–5',
      description:
        "Discovery, discussion and more structured reading, writing and mathematics support children's growing understanding and confidence.",
      color: 'c2',
    },
    {
      icon: <Users size={27} />,
      title: 'Middle Stage',
      subtitle: 'Grades 6–8',
      description:
        'Subject concepts, experiments, projects and exploratory learning help students develop critical thinking and independent learning skills.',
      color: 'c3',
    },
    {
      icon: <Lightbulb size={27} />,
      title: 'Secondary Stage',
      subtitle: 'Grades 9–12',
      description:
        'Students develop subject depth, explore choices and prepare for board examinations through the NIOS pathway.',
      color: 'c4',
    },
  ];

  const ncfIdeas = [
    {
      icon: <Monitor size={27} />,
      title: 'Competencies, Not Cramming',
      description:
        'Teachers plan lessons around what children should be able to do, such as explaining, measuring, comparing or arguing. Skills are checked through activities and short tasks as well as tests.',
      color: 'c2',
    },
    {
      icon: <Languages size={27} />,
      title: 'Languages',
      description:
        'Children learn in English and are encouraged to use and value their home language, helping them connect learning with their cultural and linguistic experiences.',
      color: 'c3',
      placeholder: true,
    },
    {
      icon: <Sparkles size={27} />,
      title: 'Learning Beyond the Screen',
      description:
        'Projects encourage children to observe their surroundings, talk to family members and create things at home, connecting school learning to real life.',
      color: 'c4',
    },
    {
      icon: <ClipboardCheck size={27} />,
      title: 'Assessment for Learning',
      description:
        'Frequent and specific feedback helps children and parents understand progress, identify strengths and know what to work on next.',
      color: 'c5',
    },
  ];

  const exploreLinks = [
    {
      title: 'Indian Curriculum Primary',
      link: '/academics/primary',
    },
    {
      title: 'Online Middle School',
      link: '/academics/middle',
    },
    {
      title: 'NIOS Senior School',
      link: '/academics/senior-school',
    },
    {
      title: 'Pre-Primary Classes',
      link: '/academics/pre-primary',
    },
  ];

  return (
    <div className="academics-page ncf-india-page">

      {/* Announcement Bar */}
      <div className="announce">
        Admissions for 2027-28 are open. Founding families save 25% when
        they enrol by 31 March 2027.
        <Link to="/fees">
          See fees and offers <ArrowRight size={14} />
        </Link>
      </div>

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
            <span>Pathways &amp; Curriculum</span>
            <span>›</span>
            <span>NCF and the Indian Pathway</span>
          </nav>

          <div className="hero-grid">

            <div className="hero-content">

              <span className="eyebrow">
                <Star size={15} fill="currentColor" />
                NCF and the Indian Pathway
              </span>

              <h1>
                Learning Shaped by India's National Curriculum Framework
                (NCF)
              </h1>

              <p className="lead">
                India's National Curriculum Framework (NCF), developed
                under the National Education Policy 2020, describes what
                good school education should look like at every stage.

                It calls for learning that builds real competencies rather
                than rote memory, respects children's home languages,
                uses play in the early years and links subjects to everyday
                life.

                Our Indian curriculum pathway draws on these ideas in an
                online setting.

                <span className="ph">
                  {' '}
                  [PLACEHOLDER: Farah to confirm the wording of how closely
                  the pathway follows NCF.]
                </span>
              </p>

              <div className="cta-row mt-8">
                <Link
                  to="/apply-now#free-trial"
                  className="btn btn-primary"
                >
                  Book a free 2-week trial
                  <ArrowRight size={17} />
                </Link>

                <Link
                  to="/apply-now#apply"
                  className="btn btn-secondary"
                >
                  Apply for 2027-28
                </Link>
              </div>

              <div className="hero-highlights">
                <span>
                  <CheckCircle size={17} />
                  Live online classes
                </span>
                <span>
                  <CheckCircle size={17} />
                  Nursery to Grade 12
                </span>
              </div>

            </div>

            {/* Hero Image */}
            <div className="hero-art">

              <div className="ring"></div>

              <div className="photo">
                <img
                  src="/images/parent-help.jpg"
                  alt="Mother helping her daughter with homework"
                />
              </div>

              <div className="float f1">
                <span className="ic">
                  <Monitor size={20} />
                </span>

                <span>
                  Live online classes
                  <small>Nursery to Grade 12</small>
                </span>
              </div>

              <div className="float f2">
                <span className="ic">
                  <Star size={20} />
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

      {/* Academics Navigation */}
      <section className="academics-navigation-section">
        <div className="container">

          <div className="academics-nav">

            <Link
              to="/academics/learning-culture"
              className="nav-link"
            >
              Learning Culture
            </Link>

            <Link
              to="/academics/primary"
              className="nav-link"
            >
              Primary
            </Link>

            <Link
              to="/academics/pre-primary"
              className="nav-link"
            >
              Pre Primary
            </Link>

            <Link
              to="/academics/middle"
              className="nav-link"
            >
              Middle
            </Link>

            <Link
              to="/academics/senior-school"
              className="nav-link"
            >
              Senior School
            </Link>

            <Link
              to="/academics/ncf-india"
              className="nav-link active"
            >
              NCF India
            </Link>

            <Link
              to="/academics/music-arts-partner"
              className="nav-link"
            >
              Music &amp; Arts Partner
            </Link>

          </div>
        </div>
      </section>

      {/* 5+3+3+4 Structure */}
      <section className="sec bg-sky">
        <div className="container">

          <div className="sec-intro">
            <span className="eyebrow">
              <GraduationCap size={16} />
              Our Learning Structure
            </span>

            <h2>
              The 5+3+3+4 Stages and How We Follow Them
            </h2>

            <p>
              The National Curriculum Framework recognises four important
              stages of school education, supporting children's learning
              and development as they grow.
            </p>
          </div>

          <div className="grid g4">

            {stages.map((stage, index) => (
              <div
                className={`card pastel ${stage.color}`}
                key={index}
              >
                <div className="ic">
                  {stage.icon}
                </div>

                <h3>{stage.title}</h3>

                <h4 className="stage-subtitle">
                  {stage.subtitle}
                </h4>

                <p>{stage.description}</p>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* NCF Ideas in Online Classroom */}
      <section className="sec">

        <div className="container">

          <div className="sec-intro">

            <span className="eyebrow">
              <BookOpen size={16} />
              Our Teaching Approach
            </span>

            <h2>
              What NCF Ideas Look Like in Our Online Classroom
            </h2>

            <p>
              We aim to make learning meaningful, interactive and
              connected to everyday experiences.
            </p>

          </div>

          <div className="grid g2">

            {ncfIdeas.map((idea, index) => (
              <div
                className={`card pastel ${idea.color}`}
                key={index}
              >

                <div className="ic">
                  {idea.icon}
                </div>

                <h3>{idea.title}</h3>

                <p>{idea.description}</p>

                {idea.placeholder && (
                  <span className="ph">
                    [PLACEHOLDER: Confirm second-language offer.]
                  </span>
                )}

              </div>
            ))}

          </div>

        </div>

      </section>

      {/* Parent Information */}
      <section className="sec bg-mint">

        <div className="container">

          <div className="sec-intro">
            <span className="eyebrow">
              <Heart size={16} />
              For Families
            </span>

            <h2>
              Making Learning Meaningful for Every Child
            </h2>

            <p>
              A balanced learning experience that supports children's
              understanding, confidence and curiosity.
            </p>
          </div>

          <div className="grid g2 info-grid">

            <div className="card info c0">

              <div className="ic">
                <Users size={27} />
              </div>

              <h3>What This Means for Parents</h3>

              <p>
                You can expect fewer long lists to memorise and more
                activities, discussions and projects.

                Your child will still practise basic skills regularly,
                and assessment will tell you what your child can do as
                well as their marks.
              </p>

            </div>

            <div className="card info c1">

              <div className="ic">
                <PlayCircle size={27} />
              </div>

              <h3>Try a Lesson</h3>

              <p>
                Book a free 2-week trial class on our Indian pathway to
                see these ideas in a real lesson.

                Experience how our teachers encourage participation,
                curiosity and meaningful learning in an online classroom.
              </p>

              <Link
                to="/apply-now#free-trial"
                className="btn btn-primary mt-5"
              >
                Book Your Free Trial
                <ArrowRight size={17} />
              </Link>

            </div>

          </div>

        </div>

      </section>

      {/* Explore More */}
      <section className="sec tight bg-peach">

        <div className="container">

          <h2 className="explore-heading">
            Explore More
          </h2>

          <div className="chips">

            {exploreLinks.map((item, index) => (
              <Link
                to={item.link}
                key={index}
              >
                {item.title}
                <ArrowRight size={15} />
              </Link>
            ))}

          </div>

        </div>

      </section>

      {/* Admissions CTA */}
      <section className="admissions-cta-section">

        <div className="container">

          <div className="band">

            <span className="blob b5"></span>

            <div className="band-c">

              <span className="eyebrow">
                <Sparkles size={16} />
                Join Edulectual K12
              </span>

              <h2>
                Admissions for 2027-28 Are Open
              </h2>

              <p>
                Try a free 2-week trial class with our teachers, then
                apply when you are ready. The{' '}
                <span className="money">₹999</span> /{' '}
                <span className="money">USD 12</span> registration fee
                is waived during our launch.
              </p>

              <p className="band-fees">
                Annual fees from{' '}
                <span className="money">₹71,000</span> (India) /{' '}
                <span className="money">USD 2,200</span> (international
                families).

                <Link
                  to="/fees"
                  className="band-link"
                >
                  See full fees <ArrowRight size={15} />
                </Link>
              </p>

              <div className="cta-row">

                <Link
                  to="/apply-now#free-trial"
                  className="btn btn-primary"
                >
                  Book a free 2-week trial
                  <ArrowRight size={17} />
                </Link>

                <Link
                  to="/apply-now#apply"
                  className="btn btn-light"
                >
                  Apply for 2027-28
                </Link>

              </div>

            </div>

            <div className="band-img">
              <img
                src="/images/family-india.jpg"
                alt="Family at home with a laptop and drawing activities"
                loading="lazy"
              />
            </div>

          </div>

        </div>

      </section>

      {/* Footer */}
      <footer className="academics-footer">

        <div className="container">

          <div className="f-grid f5">

            {/* Brand */}
            <div>

              <div className="logo">
                <span className="logo-mark"></span>

                <span className="logo-text">
                  Edulectual K12
                  <small>ONLINE SCHOOL</small>
                </span>
              </div>

              <p>
                Edulectual K12 Online School is a fully online school
                for Nursery to Grade 12, teaching the Pearson Edexcel
                British pathway and the Indian curriculum with NIOS
                exams to families in India, the Gulf, the UK, North
                America and Australia.
              </p>

            </div>

            {/* Programmes */}
            <div>
              <h4>Programmes</h4>

              <ul>
                <li><Link to="/programmes/early-years">Early Years</Link></li>
                <li><Link to="/programmes/british-primary">British Primary</Link></li>
                <li><Link to="/academics/primary">Indian Primary</Link></li>
                <li><Link to="/academics/middle">Middle School</Link></li>
                <li><Link to="/programmes/igcse">IGCSE</Link></li>
                <li><Link to="/programmes/a-levels">A Levels</Link></li>
                <li><Link to="/academics/senior-school">NIOS Senior School</Link></li>
              </ul>

            </div>

            {/* Admissions */}
            <div>
              <h4>Admissions</h4>

              <ul>
                <li><Link to="/fees">Fees 2027-28</Link></li>
                <li><Link to="/apply-now">How to apply</Link></li>
                <li><Link to="/batch-timings">Class timings</Link></li>
                <li><Link to="/refer-a-parent">Refer a family</Link></li>
                <li><Link to="/faq">FAQs</Link></li>
              </ul>

            </div>

            {/* School */}
            <div>
              <h4>School</h4>

              <ul>
                <li><Link to="/about">About us</Link></li>
                <li><Link to="/our-leaders">Our leaders</Link></li>
                <li><Link to="/values-and-ethos">Our values</Link></li>
                <li><Link to="/how-it-works">How it works</Link></li>
                <li><Link to="/special-education">Special education</Link></li>
                <li><Link to="/contact">Contact</Link></li>
              </ul>

            </div>

            {/* Contact */}
            <div>

              <h4>Contact</h4>

              <ul className="contact-list">

                <li>
                  Phone (India): +91 98117 73207
                </li>

                <li>
                  Phone (USA): +1 (425) 400-9246
                </li>

                <li>
                  Email:{' '}
                  <a href="mailto:farah@lmsathena.com">
                    farah@lmsathena.com
                  </a>
                </li>

                <li>
                  WhatsApp:{' '}
                  <a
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

              <p className="office-note">
                Edulectual K12 is a fully online school. Our offices
                handle administration only.
              </p>

              <div className="socials">

                <h4>Follow Us</h4>

                <div className="soc-row">

                  <a
                    href="https://www.youtube.com/@edulectualk12"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Edulectual K12 on YouTube"
                  >
                    <PlayCircle size={19} />
                  </a>

                  <a
                    href="https://www.linkedin.com/company/edulectual-k12/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Edulectual K12 on LinkedIn"
                  >
                    <Globe size={19} />
                  </a>

                  <span
                    className="soc-off"
                    title="Instagram link coming soon [PLACEHOLDER: Instagram URL]"
                  >
                    <Heart size={19} />
                  </span>

                </div>

              </div>

            </div>

          </div>

          {/* Footer Bottom */}
          <div className="f-bottom">

            <span>
              © 2026 Edulectual K12 Online School. All rights reserved.
              {' · '}
              Privacy <span className="ph">[PLACEHOLDER: link]</span>
              {' · '}
              Terms <span className="ph">[PLACEHOLDER: link]</span>
              {' · '}
              Refunds <span className="ph">[PLACEHOLDER: link]</span>
              {' · '}
              Safeguarding <span className="ph">[PLACEHOLDER: link]</span>
            </span>

            <span>
              Pearson Edexcel and NIOS qualifications are awarded by
              those organisations.
              {' '}
              <span className="ph">
                [PLACEHOLDER: registered legal entity name]
              </span>
            </span>

          </div>

        </div>

      </footer>

      {/* Mobile CTA */}
      <div className="mcta">

        <Link
          to="/apply-now#apply"
          className="btn btn-secondary"
        >
          Apply 2027-28
        </Link>

        <Link
          to="/apply-now#free-trial"
          className="btn btn-primary"
        >
          Free 2-week trial
        </Link>

      </div>

    </div>
  );
};

export default NCFIndia;