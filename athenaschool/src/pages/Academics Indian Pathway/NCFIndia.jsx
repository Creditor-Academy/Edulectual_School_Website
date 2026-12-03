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
import './NCFIndia.css';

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
                  className="btn btn-primary free-trial-cta trial-cta-no-hover"
                >
                  Book a free 2-week trial
                  <ArrowRight size={17} />
                </Link>

                <Link
                  to="/apply-now#apply"
                  className="btn btn-secondary apply-2027-28-cta"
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
                  src="/assets/images/parent-help.jpg"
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
                Join Athena AI School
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
                src="/assets/images/family-india.jpg"
                alt="Family at home with a laptop and drawing activities"
                loading="lazy"
              />
            </div>

          </div>

        </div>

      </section>

    </div>
  );
};

export default NCFIndia;