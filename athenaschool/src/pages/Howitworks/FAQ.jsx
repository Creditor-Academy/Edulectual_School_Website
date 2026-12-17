import { useState, useMemo } from "react";
import AdmissionsCTA from "../../components/AdmissionsCTA";
import {
  Search,
  ChevronDown,
  ArrowRight,
  BookOpen,
  Users,
  X,
  Star,
  Globe,
  GraduationCap,
  ShieldCheck,
  Monitor,
  MessageCircle,
} from "lucide-react";
import { Link } from "react-router-dom";
import "./FAQ.css";

const FAQ = () => {
  const [activeCategory, setActiveCategory] = useState("about");
  const [expandedItems, setExpandedItems] = useState({});
  const [searchTerm, setSearchTerm] = useState("");

  const categories = {
    about: {
      title: "About the school",
      color: "#1660D9",
      icon: Globe,
      questions: [
        {
          question: "What is Edulectual K12 Online School?",
          answer:
            "A fully online school for children from Nursery to Grade 12. We teach two pathways, the Pearson Edexcel British curriculum and the Indian curriculum with NIOS examinations, and each follows the same curriculum in every country we serve.",
        },
        {
          question: "Who leads the school?",
          answer:
            "Edulectual K12 Online School is led by co-founders PaulMichael Rowland and Javed Irshad, who also co-founded Athena LMS. See our leadership page.",
        },
        {
          question: "Is the school recognised?",
          answer:
            "The British pathway follows Pearson Edexcel programmes and the Indian pathway prepares learners for NIOS examinations. The qualification awarded depends on the selected pathway and level.",
        },
        {
          question: "Is there a campus?",
          answer:
            "No. We are fully online. Our India and USA offices handle administration only.",
        },
        {
          question: "Which countries do you serve?",
          answer:
            "India, the UAE, Qatar, Oman, Kuwait, Bahrain, the UK, Australia, the US and Canada.",
        },
        {
          question: "Is admission open to all families?",
          answer:
            "Yes. We welcome children of every religion, caste, community and background.",
        },
        {
          question: "Is it only for homeschooling families?",
          answer:
            "No. Edulectual K12 Online School is a full-time school. It suits relocating families, young athletes and artists, children who learn better at home, and homeschoolers who want structure and recognised exams.",
        },
        {
          question:
            "How is this different from the online classes my child's regular school runs?",
          answer:
            "Our whole school is designed for online learning: the timetable, the teaching methods, the platform and the support. Online is our main way of teaching, not a temporary substitute.",
        },
      ],
    },

    academics: {
      title: "Curriculum and learning",
      color: "#0D7F7A",
      icon: GraduationCap,
      questions: [
        {
          question: "Which curricula do you follow?",
          answer:
            "The Pearson Edexcel British pathway (Primary, Lower Secondary, International GCSE, International A Level) and the Indian curriculum pathway leading to NIOS exams.",
        },
        {
          question: "What is the medium of instruction?",
          answer: "English, on both pathways.",
        },
        {
          question: "Do you offer second or foreign languages?",
          answer:
            "Language choices vary by stage and pathway. Available options are confirmed during the admissions and placement process.",
        },
        {
          question: "How are exams conducted?",
          answer:
            "Class assessments happen online. Board exams, Pearson Edexcel or NIOS, are sat in person at approved exam centres.",
        },
        {
          question: "How will I know my child is learning?",
          answer:
            "Through regular assessments, teacher feedback on the platform, progress reports and parent–teacher meetings.",
        },
        {
          question: "How is promotion to the next grade decided?",
          answer:
            "Promotion is based on course completion, assessment progress and the academic requirements of the next grade.",
        },
        {
          question: "Is there homework?",
          answer:
            "Learners receive age-appropriate practice and projects outside live classes. The amount varies by grade and course.",
        },
        {
          question: "Will my child still write by hand?",
          answer:
            "Yes. Children write in notebooks, especially in the younger grades, and upload photos of their work for feedback.",
        },
        {
          question: "What about sports, arts and activities?",
          answer:
            "We set movement breaks and activity tasks, offer music and arts through partner academies and run Learning Garage workshops. Families are encouraged to keep up local sport and clubs.",
        },
        {
          question: "What if my child needs extra help?",
          answer:
            "Teachers identify learning gaps through lessons and assessments, provide targeted feedback and coordinate additional support with families.",
        },
      ],
    },

    classes: {
      title: "Classes and daily life",
      color: "#F5B400",
      icon: Users,
      questions: [
        {
          question: "Are classes live?",
          answer:
            "Core lessons are taught live by teachers. Session recordings or recap materials may be available for revision, subject to the teacher and programme.",
        },
        {
          question: "How many hours a day are live classes?",
          answer:
            "Daily live-class time varies by stage, typically ranging from 2-3 hours in the early years to a fuller timetable in senior school.",
        },
        {
          question: "How many students are in a class?",
          answer:
            "Classes are kept in small groups so teachers can interact with learners; the exact size may vary by grade and subject.",
        },
        {
          question: "What are the class timings?",
          answer:
            "Classes run in batches by time zone. See the batch timings page.",
        },
        {
          question: "Can my child change batch?",
          answer:
            "Yes, on request, if seats are available in the new batch.",
        },
        {
          question: "Does an adult need to be present?",
          answer:
            "For Nursery to Grade 2, an adult should be nearby for part of the day. Older students usually manage on their own after the first few weeks.",
        },
        {
          question: "What if my child misses a class?",
          answer:
            "Please contact your child’s teacher to discuss how to catch up after an absence and whether a recording is available.",
        },
        {
          question: "How do I report an absence?",
          answer:
            "Through the parent dashboard or by messaging the class teacher.",
        },
        {
          question: "I am worried about screen time. What do you do?",
          answer:
            "We keep live sessions age-appropriate, build in breaks and set off-screen activities such as reading, writing, experiments and making.",
        },
        {
          question: "Will my child make friends?",
          answer:
            "Group work, clubs, the learner council and the student podcast help children connect, including with classmates in other countries.",
        },
        {
          question: "Is there a uniform?",
          answer:
            "Online sessions do not require a traditional school uniform. Families may receive guidance for presentations or official school events.",
        },
        {
          question: "Do you celebrate festivals and events?",
          answer:
            "The school runs assemblies, theme days and learner-led events that respect the cultural backgrounds of its international community.",
        },
        {
          question: "Are teachers full-time?",
          answer:
            "The teaching team includes full-time educators and specialist instructors, all selected for subject knowledge and online teaching skills.",
        },
        {
          question: "Will there be parent–teacher meetings?",
          answer:
            "Yes. Progress meetings and feedback sessions are scheduled throughout the academic year.",
        },
      ],
    },

    technology: {
      title: "Technology and safety",
      color: "#E8590C",
      icon: ShieldCheck,
      questions: [
        {
          question: "What device do I need?",
          answer:
            "A laptop or desktop with a webcam and a headset is best. A tablet is fine for the youngest children. See the requirements page.",
        },
        {
          question: "Do I need a printer?",
          answer:
            "A printer is useful but not essential for every learner. Some worksheets or assessment activities may need to be printed.",
        },
        {
          question: "Is the platform safe?",
          answer:
            "Each learner has a unique login, classes are open only to enrolled students and staff, and teachers control audio, video and chat.",
        },
        {
          question: "Will my child's data be protected?",
          answer:
            "Please contact the school for its current privacy policy and information about how student data is handled.",
        },
        {
          question: "Can students see each other's contact details?",
          answer:
            "No. Personal contact details are not shared between students.",
        },
        {
          question: "Is there a mobile app?",
          answer:
            "Learning is delivered through the school’s browser-based platform. A laptop or desktop provides the most complete experience.",
        },
      ],
    },

    admissions: {
      title: "Admissions and fees",
      color: "#7C5CE0",
      icon: BookOpen,
      questions: [
        {
          question: "How do I apply?",
          answer:
            "Book a free trial or call, complete the online form, take a placement check, then confirm and pay. See the apply page.",
        },
        {
          question: "Can families outside India apply?",
          answer: "Yes, from any of the countries we serve.",
        },
        {
          question: "Can my child join mid-year?",
          answer:
            "Mid-year entry is considered after a placement review and depends on available seats and the child’s prior learning.",
        },
        {
          question: "Can I enrol for only some subjects?",
          answer:
            "Electives and add-on programmes are available in some stages, while core programme enrolment follows the full grade structure.",
        },
        {
          question: "Do twins or siblings need separate registrations?",
          answer:
            "Yes, each child is registered separately. Siblings receive 10% off for the second child and 15% off for the third.",
        },
        {
          question: "What are the fees?",
          answer:
            "2027-28 tuition starts from ₹71,000 a year in India and USD 2,200 a year for international families. The fees page lists the fee for every stage and pathway.",
        },
        {
          question: "How can I pay?",
          answer:
            "Available payment methods and instalment plans are shown during enrolment and confirmed by the admissions team.",
        },
        {
          question: "Is the fee refundable?",
          answer:
            "Fees are non-refundable after enrolment unless a specific refund or cancellation clause applies to the family’s offer.",
        },
        {
          question: "Can my child move to a regular school later?",
          answer:
            "Yes. The school can provide academic reports and reasonable transfer documentation based on the learner’s records.",
        },
      ],
    },
  };

  const filteredQuestions = useMemo(() => {
    const questions = categories[activeCategory].questions;
    const term = searchTerm.toLowerCase().trim();

    return questions.filter(
      ({ question, answer }) =>
        question.toLowerCase().includes(term) ||
        answer.toLowerCase().includes(term)
    );
  }, [activeCategory, searchTerm, categories]);

  const toggleItem = (index) => {
    const key = `${activeCategory}-${index}`;
    setExpandedItems((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const setAllItems = (expanded) => {
    setExpandedItems((prev) => {
      const updated = { ...prev };

      filteredQuestions.forEach((_, index) => {
        updated[`${activeCategory}-${index}`] = expanded;
      });

      return updated;
    });
  };

  const changeCategory = (key) => {
    setActiveCategory(key);
    setSearchTerm("");
  };

  const faqStructuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: Object.values(categories)
      .flatMap((category) => category.questions)
      .filter(
        (item) =>
          item?.question &&
          item?.answer &&
          !/\[PLACEHOLDER/i.test(item.question) &&
          !/\[PLACEHOLDER/i.test(item.answer)
      )
      .map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
  };

  return (
    <div className="faq-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqStructuredData).replace(/</g, "\\u003c"),
        }}
      />
      {/* Hero */}
      <section className="faq-hero">
        <div className="faq-blob faq-blob-one" />
        <div className="faq-blob faq-blob-two" />
        <div className="faq-dots" />

        <div className="faq-container">
          <div className="faq-breadcrumb">
            <Link to="/">Home</Link>
            <span>›</span>
            <span>Help &amp; Contact</span>
            <span>›</span>
            <span>FAQs</span>
          </div>

          <div className="faq-hero-grid">
            <div className="faq-hero-content">
              <span className="faq-eyebrow">
                <Star size={16} fill="currentColor" /> FAQs
              </span>

              <h1>Online School FAQs</h1>

              <p className="faq-hero-description">
                Find answers to common questions about Edulectual K12 Online School
                School. For details that depend on your child’s programme or
                current availability, contact our admissions team.
              </p>

              <div className="faq-hero-buttons">
                <Link
                  to="/apply-now#free-trial"
                  className="faq-btn faq-btn-primary free-trial-cta trial-cta-no-hover"
                >
                  Book a free 2-week trial <ArrowRight size={17} />
                </Link>

                
                <Link
  to="/apply-now#apply"
  className="inline-flex items-center justify-center bg-yellow-400 border-2 border-yellow-400 text-blue-950 hover:bg-yellow-500 hover:border-yellow-500 font-bold px-6 py-4 rounded-xl transition-all shadow-md apply-2027-28-cta"
>
  Apply for 2027-28
</Link>
              </div>
            </div>

            <div className="faq-hero-art">
              <div className="faq-hero-ring" />

              <div className="faq-hero-photo">
                <img
                  src="/assets/images/boy-wave.jpg"
                  alt="Boy waving to his online class"
                />
              </div>

              <div className="faq-floating-card faq-floating-one">
                <span className="faq-floating-icon faq-live-icon">
                  <Monitor size={19} />
                </span>
                <span>
                  Live online classes
                  <small>Nursery to Grade 12</small>
                </span>
              </div>

              <div className="faq-floating-card faq-floating-two">
                <span className="faq-floating-icon faq-star-icon">
                  <Star size={19} fill="currentColor" />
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
          className="faq-wave"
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

      {/* Main FAQ content */}
      <section className="faq-main-section">
        <div className="faq-container faq-content-container">
          {/* Search */}
          <div className="faq-search-wrapper">
            <div className="faq-search">
              <Search size={20} />
              <input
                type="text"
                placeholder="Search frequently asked questions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />

              {searchTerm && (
                <button
                  className="faq-clear-search"
                  onClick={() => setSearchTerm("")}
                  aria-label="Clear search"
                >
                  <X size={18} />
                </button>
              )}
            </div>
          </div>

          {/* Category tabs */}
          <div className="faq-category-tabs">
            {Object.entries(categories).map(([key, category]) => {
              const Icon = category.icon;

              return (
                <button
                  key={key}
                  onClick={() => changeCategory(key)}
                  className={`faq-category-tab ${
                    activeCategory === key ? "faq-category-active" : ""
                  }`}
                >
                  <Icon size={18} />
                  <span>{category.title}</span>
                </button>
              );
            })}
          </div>

          {/* FAQ card */}
          <div className="faq-card">
            <div className="faq-card-header">
              <div className="faq-card-title">
                <span
                  className="faq-category-number"
                  style={{ background: categories[activeCategory].color }}
                >
                  {Object.keys(categories).indexOf(activeCategory) + 1}
                </span>
                <h2>{categories[activeCategory].title}</h2>
              </div>

              <div className="faq-controls">
                <button onClick={() => setAllItems(true)}>Expand all</button>
                <span />
                <button onClick={() => setAllItems(false)}>
                  Collapse all
                </button>
              </div>
            </div>

            <div className="faq-items">
              {filteredQuestions.length ? (
                filteredQuestions.map((item, index) => {
                  const itemKey = `${activeCategory}-${index}`;
                  const isExpanded = !!expandedItems[itemKey];

                  return (
                    <div
                      key={itemKey}
                      className={`faq-item ${
                        isExpanded ? "faq-item-open" : ""
                      }`}
                    >
                      <button
                        className="faq-question"
                        onClick={() => toggleItem(index)}
                        aria-expanded={isExpanded}
                      >
                        <span>{item.question}</span>
                        <span
                          className={`faq-chevron ${
                            isExpanded ? "faq-chevron-open" : ""
                          }`}
                        >
                          <ChevronDown size={20} />
                        </span>
                      </button>

                      {isExpanded && (
                        <div className="faq-answer">
                          <p>{item.answer}</p>
                        </div>
                      )}
                    </div>
                  );
                })
              ) : (
                <div className="faq-no-results">
                  <Search size={38} />
                  <p>
                    No questions found matching <strong>"{searchTerm}"</strong>.
                  </p>
                  <button onClick={() => setSearchTerm("")}>
                    Clear search
                  </button>
                </div>
              )}
            </div>

            {filteredQuestions.length > 0 && (
              <div className="faq-result-count">
                Showing {filteredQuestions.length} question
                {filteredQuestions.length !== 1 ? "s" : ""}
              </div>
            )}
          </div>

          {/* Explore more */}
          <section className="faq-explore-section">
            <h2>Explore more</h2>
            <div className="faq-chips">
              <Link to="/fees">Online school fees</Link>
              <Link to="/apply-now">How to apply</Link>
              <Link to="/how-it-works">How online school works</Link>
              <Link to="/essential-requirements">
                Device requirements
              </Link>
              <Link to="/contact">Contact admissions</Link>
            </div>
          </section>
        </div>
      </section>
      {/* CTA */}
      <section className="faq-cta-section">
        <div className="faq-container">
          <div className="faq-cta-band">
            <div className="faq-cta-blob" />

            <div className="faq-cta-content">
              <span className="faq-cta-eyebrow">
                <MessageCircle size={18} /> We're here to help
              </span>

              <h2>Still have a question?</h2>

              <p>
                Our admissions team is happy to help. Book a free 2-week trial
                class or send us your question.
              </p>

              <div className="faq-cta-buttons">
                <Link
                  to="/apply-now#free-trial"
                  className="faq-btn faq-btn-primary free-trial-cta trial-cta-no-hover"
                >
                  Book a free 2-week trial <ArrowRight size={17} />
                </Link>

                <Link to="/contact" className="faq-btn faq-btn-light">
                  Contact admissions
                </Link>
              </div>
            </div>

            <div className="faq-cta-image">
              <img
                src="/assets/images/boy-wave.jpg"
                alt="Boy waving to his online class"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>
      <AdmissionsCTA />
    </div>
  );
};

export default FAQ;
