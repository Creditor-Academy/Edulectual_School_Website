import React, { useState } from 'react';
import {
  Calculator,
  Phone,
  ChevronDown,
  ChevronUp,
  Users,
  Award,
  CreditCard,
  Gift,
  GraduationCap,
  BookOpen,
  Palette,
  HelpCircle,
  ArrowRight,
  Lightbulb,
  RefreshCw,
  UserPlus,
  Globe,
  Star,
  Sparkles,
  ShieldCheck,
  Heart,
  CheckCircle,
  Monitor,
  MessageCircle,
  BadgePercent,
} from 'lucide-react';
import { Link } from 'react-router-dom';

function Fees() {
  const [selectedLearner, setSelectedLearner] = useState('indian');
  const [selectedGrade, setSelectedGrade] = useState('grade1');
  const [selectedBatch, setSelectedBatch] = useState('standard');
  const [selectedPayment, setSelectedPayment] = useState('annual');
  const [selectedLearning, setSelectedLearning] = useState('capstone');
  const [selectedSchoolType, setSelectedSchoolType] = useState('21kschool');
  const [expandedFAQ, setExpandedFAQ] = useState(null);
  const [expandedFeesFAQ, setExpandedFeesFAQ] = useState(null);

  const grades = [
    'Nursery',
    'KG 1',
    'KG 2',
    'Grade 1',
    'Grade 2',
    'Grade 3',
    'Grade 4',
    'Grade 5',
    'Grade 6',
    'Grade 7',
    'Grade 8',
    'Grade 9',
    'Grade 10',
    'Grade 11',
    'Grade 12',
  ];

  const indianFees = {
    tuition: 67100,
    learning: 5000,
    assessment: 3000,
    textbooks: 2900,
    activities: 1500,
    total: 79500,
  };

  const britishFees = {
    tuition: 97500,
    learning: 7500,
    assessment: 4500,
    textbooks: 6900,
    activities: 3000,
    cambridge: 3500,
    total: 122900,
  };

  const feeRows = [
    {
      stage: 'Nursery – Grade 5',
      subtitle: 'Early Years & Primary',
      indian: '₹71,000',
      british: '₹1,02,000',
      international: 'USD 2,200',
      foundingIndian: '₹53,250',
      foundingBritish: '₹76,500',
      foundingInternational: 'USD 1,650',
    },
    {
      stage: 'Grades 6 – 8',
      subtitle: 'Lower Secondary / Middle',
      indian: '₹83,000',
      british: '₹1,21,000',
      international: 'USD 3,000',
      foundingIndian: '₹62,250',
      foundingBritish: '₹90,750',
      foundingInternational: 'USD 2,250',
    },
    {
      stage: 'Grades 9 – 10',
      subtitle: 'IGCSE / NIOS Secondary',
      indian: '₹87,000',
      british: '₹1,39,000',
      international: 'USD 3,500',
      foundingIndian: '₹65,250',
      foundingBritish: '₹1,04,250',
      foundingInternational: 'USD 2,625',
    },
    {
      stage: 'Grades 11 – 12',
      subtitle: 'A Level / NIOS Senior Secondary',
      indian: '₹92,000',
      british: '₹1,43,000',
      international: 'USD 4,000',
      foundingIndian: '₹69,000',
      foundingBritish: '₹1,07,250',
      foundingInternational: 'USD 3,000',
    },
  ];

  const feesFAQs = [
    {
      q: 'What are the fees for 2027-28?',
      a: 'Annual tuition depends on grade, pathway and country. It starts from ₹71,000 a year in India and USD 2,200 a year for international families. The fee tables on this page list the annual tuition for each stage. Exam entry fees are paid separately.',
    },
    {
      q: 'Are exam fees included in tuition?',
      a: 'No. Pearson Edexcel exam entry fees are paid separately, directly to the exam centre.',
    },
    {
      q: 'Is there a registration fee?',
      a: 'The ₹999 / USD 12 registration fee is waived during our launch.',
    },
    {
      q: 'Can discounts be combined?',
      a: 'Yes. Eligible discounts can be combined up to a maximum of 35% off tuition, subject to the applicable terms.',
    },
    {
      q: 'How does the referral reward work?',
      a: 'When a family you refer joins Edulectual K12 Online School, both families receive a fee credit of ₹5,000 / USD 60.',
    },
    {
      q: 'Do you offer scholarships?',
      a: 'Merit and need-based scholarships of up to 50% off tuition are available. Scholarship application details and deadlines will be confirmed.',
    },
    {
      q: 'What does tuition cover?',
      a: 'Tuition covers live online classes, teacher feedback, assessments and progress reports, and access to the Edulectual K12 learning platform for the full academic year.',
    },
    {
      q: 'Can I pay in instalments?',
      a: 'Payment arrangements can be confirmed with the admissions team once your child’s place is confirmed.',
    },
  ];

  const learningFAQs = [
    {
      q: 'What are Capstone Programs?',
      a: 'Capstone Programs are specialized courses in Financial Literacy, AI, Public Speaking, and more. They help students develop essential 21st-century skills beyond traditional academics.',
    },
    {
      q: 'Who can enroll in Edulectual K12 Learning programmes?',
      a: 'Edulectual K12 Learning programmes are open to all students - both Edulectual K12 Online School students and learners from other schools who want to enhance their skills and knowledge.',
    },
    {
      q: 'How does One-on-One Tutoring work?',
      a: 'Our One-on-One Tutoring provides personalized attention with dedicated educators who tailor the learning experience to your child’s specific needs and learning pace.',
    },
    {
      q: 'Can I combine multiple programs?',
      a: 'Yes! You can enroll in multiple programs simultaneously. Many students combine Capstone Programs with Language courses or Mastery Pathway for comprehensive learning.',
    },
    {
      q: 'What are Edulectual K12 Learning programmes?',
      a: 'Edulectual K12 Learning programmes are supplementary educational programs designed to enhance traditional schooling. They focus on skill development, practical knowledge, and personalized learning approaches.',
    },
    {
      q: 'How do Mastery Pathway help learners improve academically?',
      a: 'Mastery Pathway provides structured, in-depth learning in core subjects with personalized pacing. Students master concepts before advancing, ensuring strong foundational knowledge.',
    },
    {
      q: 'What is included in Capstone and Language programmes?',
      a: 'Capstone programmes include specialized skill courses with hands-on projects. Language programmes include interactive sessions, practice materials, and cultural context for comprehensive language learning.',
    },
    {
      q: 'Are these programmes suitable for both school and non-school learners?',
      a: 'Absolutely! These programs are designed for all learners. School students get integrated access, while non-school learners can join as standalone enrichment programs.',
    },
    {
      q: 'How is learning progress tracked and shared with parents?',
      a: 'Parents receive regular progress reports, assessment results, and personalized feedback. Our digital platform allows tracking of their child’s achievements and areas for improvement.',
    },
    {
      q: 'Do these programmes run alongside regular school learning?',
      a: 'Yes, all Edulectual K12 Learning programs are designed to complement regular schooling. Flexible scheduling ensures they enhance rather than conflict with academic commitments.',
    },
  ];

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">

      {/* ANNOUNCEMENT BAR */}
      <div className="bg-blue-950 text-white px-4 py-3 text-center text-sm font-semibold">
        <span className="text-blue-300">Admissions for 2027-28 are open!</span>
        {' '}Founding families save 25% when they enrol by 31 March 2027.
        <a href="#fees" className="underline underline-offset-4 ml-2 text-white">
          See fees and offers →
        </a>
      </div>

      {/* HERO */}
      <section className="relative flex flex-col lg:flex-row min-h-[650px] overflow-hidden bg-blue-950">
        <div className="w-full lg:w-1/2 p-8 md:p-16 lg:p-24 flex flex-col justify-center text-white relative z-10">
          <div className="inline-flex items-center gap-2 text-blue-300 font-bold tracking-widest uppercase mb-6 text-sm">
            <Star size={18} />
            Fees 2027-28
          </div>

          <h1 className="text-5xl md:text-6xl xl:text-7xl font-extrabold leading-tight mb-8">
            Online School
            <span className="text-blue-300 block">Fees 2027-28</span>
          </h1>

          <p className="text-blue-100 text-lg max-w-xl leading-relaxed">
            Admissions are open for the 2027-28 academic year at Edulectual K12 Online School.
            Tuition depends on your child's grade, the pathway you choose and the country you live in.
          </p>

          <p className="text-blue-100 mt-5 text-lg leading-relaxed">
            Annual tuition starts from{' '}
            <strong className="text-white">₹71,000</strong> in India and{' '}
            <strong className="text-white">USD 2,200</strong> for international families.
          </p>

          <div className="flex flex-wrap gap-4 mt-10">
            <a
              href="/apply-now#free-trial"
              className="bg-blue-300 text-blue-950 px-8 py-4 rounded-xl font-bold transition-all flex items-center gap-3 free-trial-cta free-trial-cta-blue trial-cta-no-hover"
            >
              Book a free 2-week trial
              <ArrowRight size={20} />
            </a>

            <a
              href="/apply-now#apply"
              className="border border-white/30 text-white px-8 py-4 rounded-xl font-bold hover:bg-white hover:text-blue-950 transition-all apply-2027-28-cta"
            >
              Apply for 2027-28
            </a>
          </div>

          <div className="flex flex-wrap gap-6 mt-10 text-sm text-blue-200">
            <div className="flex items-center gap-2">
              <Monitor size={18} />
              Live online classes
            </div>
            <div className="flex items-center gap-2">
              <GraduationCap size={18} />
              Nursery to Grade 12
            </div>
          </div>
        </div>

        <div className="w-full lg:w-1/2 relative min-h-[400px] lg:min-h-auto">
          <img
            src="/assets/images/family-gulf.jpg"
            alt="Father and son looking at a laptop together at home"
            className="absolute inset-0 w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-blue-950/25"></div>

          <div className="absolute bottom-8 left-8 right-8 md:left-auto md:right-10 md:max-w-sm">
            <div className="bg-white rounded-2xl p-6 shadow-2xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-pink-100 flex items-center justify-center">
                  <Sparkles className="text-pink-500" size={24} />
                </div>
                <div>
                  <div className="font-black text-blue-950">Admissions Open</div>
                  <div className="text-slate-500 text-sm">Academic year 2027-28</div>
                </div>
              </div>
              <div className="text-4xl font-black text-blue-950 mb-2">
                25% OFF
              </div>
              <p className="text-slate-500 text-sm">
                Founding family offer available until 31 March 2027.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="py-20 bg-white border-b border-slate-100">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { n: '01', label: 'Pathways', val: '2' },
              { n: '02', label: 'Scholarship Opportunities', val: '50%' },
              { n: '03', label: 'Grade Levels', val: '12+' },
              { n: '04', label: 'Global Reach', val: 'Worldwide' },
            ].map((stat) => (
              <div key={stat.n} className="border-t-2 border-blue-950 pt-6">
                <span className="text-blue-300 font-bold block mb-2">{stat.n}</span>
                <div className="text-4xl font-black text-blue-950 mb-1">{stat.val}</div>
                <div className="text-slate-500 uppercase text-xs font-bold tracking-widest">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ANNUAL FEES */}
      <section id="fees" className="py-24 bg-white">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="mb-12 text-center">
            <span className="inline-block text-blue-400 font-bold uppercase tracking-widest text-sm mb-4">
              Tuition in ₹ and $
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-blue-950">
              Annual Tuition 2027-28
            </h2>
            <p className="text-slate-500 mt-6 max-w-3xl mx-auto">
              Transparent annual tuition for Indian and international families.
              Choose the pathway that best suits your child's educational goals.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-4 mb-8">
            <div className="rounded-2xl bg-blue-50 p-6 flex items-center gap-4">
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-xl font-black text-blue-950">
                ₹
              </div>
              <div>
                <div className="font-bold text-blue-950">Indian Families</div>
                <div className="text-slate-500 text-sm">Fees in INR</div>
              </div>
            </div>

            <div className="rounded-2xl bg-sky-50 p-6 flex items-center gap-4">
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-xl font-black text-blue-950">
                $
              </div>
              <div>
                <div className="font-bold text-blue-950">International Families</div>
                <div className="text-slate-500 text-sm">Fees in USD</div>
              </div>
            </div>

            <div className="rounded-2xl bg-amber-50 p-6 flex items-center gap-4">
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-xl font-black text-blue-950">
                AED
              </div>
              <div>
                <div className="font-bold text-blue-950">Gulf Families</div>
                <div className="text-slate-500 text-sm">Fees in AED</div>
              </div>
            </div>
          </div>

          <div className="overflow-x-auto rounded-3xl border border-slate-200 shadow-sm">
            <table className="w-full min-w-[850px] text-left">
              <thead>
                <tr className="bg-blue-950 text-white">
                  <th className="p-6 font-bold">Stage</th>
                  <th className="p-6 font-bold">
                    Indian Pathway
                    <span className="block text-blue-300 text-xs mt-2">India · INR/year</span>
                  </th>
                  <th className="p-6 font-bold">
                    Edexcel British Pathway
                    <span className="block text-blue-300 text-xs mt-2">India · INR/year</span>
                  </th>
                  <th className="p-6 font-bold">
                    International Families
                    <span className="block text-blue-300 text-xs mt-2">USD/year</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {feeRows.map((row, index) => (
                  <tr
                    key={row.stage}
                    className={`${index % 2 === 0 ? 'bg-white' : 'bg-slate-50'} border-b border-slate-100`}
                  >
                    <td className="p-6">
                      <div className="font-bold text-blue-950">{row.stage}</div>
                      <div className="text-sm text-slate-500 mt-1">{row.subtitle}</div>
                    </td>
                    <td className="p-6 font-bold text-blue-950">{row.indian}</td>
                    <td className="p-6 font-bold text-blue-950">{row.british}</td>
                    <td className="p-6 font-bold text-blue-950">{row.international}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 rounded-2xl bg-amber-50 border border-amber-200 p-6 md:p-8">
            <div className="flex items-start gap-4">
              <Lightbulb className="text-amber-500 flex-shrink-0" size={26} />
              <div className="text-slate-700 leading-relaxed">
                <p className="font-bold text-amber-950 mb-2">
                  Annual tuition per year
                </p>
                <p>
                  USD figures are the price for international families in the UK,
                  US, Canada and Australia, not a currency conversion.
                  Exam entry fees are paid separately.
                </p>
                <p className="mt-4 font-bold text-amber-950">
                  Gulf families (UAE, Qatar, Oman, Kuwait, Bahrain), AED per year:
                </p>
                <ul className="mt-2 grid sm:grid-cols-2 gap-2 text-sm">
                  <li>Nursery – Grade 5: AED 4,500 – 7,500</li>
                  <li>Grades 6 – 8: AED 7,500 – 9,500</li>
                  <li>Grades 9 – 10: AED 9,000 – 11,000</li>
                  <li>Grades 11 – 12: AED 10,000 – 12,500</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOUNDING FAMILY OFFER */}
      <section id="offers" className="py-24 bg-amber-50">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="bg-blue-950 rounded-[2rem] overflow-hidden shadow-2xl">
            <div className="p-8 md:p-12 text-white">
              <div className="inline-flex items-center gap-2 bg-blue-300 text-blue-950 px-4 py-2 rounded-full text-xs font-black uppercase tracking-widest mb-6">
                <Star size={16} />
                Founding Family Offer
              </div>

              <h2 className="text-3xl md:text-5xl font-black mb-4">
                25% Off Year 1
              </h2>
              <p className="text-blue-200 text-xl font-bold mb-4">
                Fee locked for 3 years
              </p>
              <p className="text-blue-100 max-w-3xl leading-relaxed">
                Enrol by 31 March 2027 to join as a founding family.
                Enjoy 25% off your first year's tuition.
              </p>
            </div>

            <div className="bg-white p-6 md:p-10">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[750px] text-left">
                  <thead>
                    <tr className="bg-slate-100 text-blue-950">
                      <th className="p-4 rounded-tl-xl">Stage</th>
                      <th className="p-4">Indian Pathway</th>
                      <th className="p-4">Edexcel Pathway</th>
                      <th className="p-4 rounded-tr-xl">International</th>
                    </tr>
                  </thead>
                  <tbody>
                    {feeRows.map((row, index) => (
                      <tr
                        key={row.stage}
                        className={`${index % 2 === 0 ? 'bg-white' : 'bg-slate-50'} border-b border-slate-100`}
                      >
                        <td className="p-4 font-bold text-blue-950">{row.stage}</td>
                        <td className="p-4">
                          <span className="block text-slate-400 line-through text-sm">
                            {row.indian}
                          </span>
                          <span className="font-black text-green-700">
                            {row.foundingIndian}
                          </span>
                        </td>
                        <td className="p-4">
                          <span className="block text-slate-400 line-through text-sm">
                            {row.british}
                          </span>
                          <span className="font-black text-green-700">
                            {row.foundingBritish}
                          </span>
                        </td>
                        <td className="p-4">
                          <span className="block text-slate-400 line-through text-sm">
                            {row.international}
                          </span>
                          <span className="font-black text-green-700">
                            {row.foundingInternational}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="px-8 md:px-12 py-8 text-blue-200 text-sm">
              <p className="font-bold text-white mb-2">
                Limited founding seats
              </p>
              Places are limited to the first 200 students.
              Discounts can be combined up to a maximum of 35% off tuition.
            </div>
          </div>

          {/* OFFER CARDS */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
              <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center mb-6">
                <BadgePercent className="text-blue-950" size={28} />
              </div>
              <div className="text-3xl font-black text-blue-300 mb-3">15% OFF</div>
              <h3 className="text-xl font-black text-blue-950 mb-3">Early Bird</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                15% off when you enrol by 31 May 2027 (India and the Gulf) or by
                31 July 2027 (UK, US, Canada and Australia).
              </p>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
              <div className="w-14 h-14 rounded-2xl bg-pink-100 flex items-center justify-center mb-6">
                <Users className="text-pink-500" size={28} />
              </div>
              <div className="text-3xl font-black text-blue-300 mb-3">10–15% OFF</div>
              <h3 className="text-xl font-black text-blue-950 mb-3">Sibling Discount</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                10% off for the second child and 15% off for the third.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
              <div className="w-14 h-14 rounded-2xl bg-amber-100 flex items-center justify-center mb-6">
                <Gift className="text-amber-500" size={28} />
              </div>
              <div className="text-3xl font-black text-blue-300 mb-3">
                ₹5,000 / $60
              </div>
              <h3 className="text-xl font-black text-blue-950 mb-3">Referral Reward</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                When a family you refer joins, both families receive a fee credit
                of ₹5,000 / USD 60.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
              <div className="w-14 h-14 rounded-2xl bg-green-100 flex items-center justify-center mb-6">
                <Heart className="text-green-600" size={28} />
              </div>
              <div className="text-3xl font-black text-blue-300 mb-3">FREE</div>
              <h3 className="text-xl font-black text-blue-950 mb-3">2-Week Trial</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                A free 2-week trial or demo class, and the ₹999 / USD 12
                registration fee waived.
              </p>
            </div>
          </div>

          {/* TRIAL CTA */}
          <div className="mt-12 bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-slate-200 flex flex-col lg:flex-row justify-between items-center gap-8">
            <div>
              <h3 className="text-3xl font-black text-blue-950 mb-4">
                See it for yourself
              </h3>
              <p className="text-slate-500 leading-relaxed max-w-2xl">
                Join live classes with our teachers before you pay anything.
                The ₹999 / USD 12 registration fee is waived during our launch.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <a
                href="/apply-now#free-trial"
                className="bg-blue-950 text-white px-8 py-4 rounded-xl font-bold transition-all flex items-center gap-2 free-trial-cta trial-cta-no-hover"
              >
                Book a free 2-week trial
                <ArrowRight size={20} />
              </a>
              <a
                href="/apply-now#apply"
                className="border border-blue-950 text-blue-950 px-8 py-4 rounded-xl font-bold hover:bg-blue-50 transition-all apply-2027-28-cta apply-2027-28-cta-blue"
              >
                Apply for 2027-28
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT TUITION COVERS */}
      <section className="py-24 bg-sky-50">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <span className="text-blue-400 font-bold uppercase tracking-widest text-sm">
                What's included
              </span>
              <h2 className="text-4xl font-black text-blue-950 mt-4 mb-6">
                What Tuition Covers
              </h2>
              <p className="text-slate-600 leading-relaxed mb-8">
                Tuition covers live online classes, teacher feedback, assessments
                and progress reports, and access to the Edulectual K12 learning
                platform for the full academic year.
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  'Live online classes',
                  'Teacher feedback',
                  'Assessments',
                  'Progress reports',
                  'Learning platform access',
                  'Academic support',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle className="text-green-500 flex-shrink-0" size={20} />
                    <span className="text-slate-700 font-semibold">{item}</span>
                  </div>
                ))}
              </div>

              <p className="mt-8 text-sm text-amber-700 bg-amber-50 p-4 rounded-xl">
                [PLACEHOLDER: confirm whether the learning kit and books are included.]
              </p>
            </div>

            <div className="bg-white rounded-3xl p-8 md:p-10 shadow-lg border border-slate-100">
              <div className="w-16 h-16 rounded-2xl bg-orange-100 flex items-center justify-center mb-6">
                <ShieldCheck className="text-orange-600" size={32} />
              </div>
              <h3 className="text-2xl font-black text-blue-950 mb-4">
                Exam Fees Are Separate
              </h3>
              <p className="text-slate-500 leading-relaxed">
                Pearson Edexcel exam entry fees for International GCSE and
                International A Level are not included in tuition. They are paid
                directly to the exam centre where your child sits the exam.
              </p>
              <p className="mt-6 text-sm text-amber-700 bg-amber-50 p-4 rounded-xl">
                [PLACEHOLDER: confirm whether NIOS exam fees are also paid separately.]
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* MORE WAYS TO SAVE */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center mb-16">
            <span className="text-blue-400 font-bold uppercase tracking-widest text-sm">
              Save More
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-blue-950 mt-4">
              More Ways to Save
            </h2>
            <p className="text-slate-500 mt-6">
              Discounts can be combined up to a maximum of 35% off tuition.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="rounded-3xl bg-blue-50 p-8">
              <CreditCard className="text-blue-950 mb-6" size={32} />
              <div className="text-3xl font-black text-blue-300 mb-3">10% OFF</div>
              <h3 className="text-xl font-black text-blue-950 mb-3">
                Full-Year Payment
              </h3>
              <p className="text-slate-500 text-sm">
                10% off tuition when you pay the full year in one go.
              </p>
            </div>

            <div className="rounded-3xl bg-pink-50 p-8">
              <Award className="text-pink-500 mb-6" size={32} />
              <div className="text-3xl font-black text-blue-300 mb-3">
                UP TO 50%
              </div>
              <h3 className="text-xl font-black text-blue-950 mb-3">
                Scholarships
              </h3>
              <p className="text-slate-500 text-sm">
                Merit and need-based scholarships of up to 50% off tuition.
              </p>
            </div>

            <div className="rounded-3xl bg-amber-50 p-8">
              <RefreshCw className="text-amber-500 mb-6" size={32} />
              <div className="text-3xl font-black text-blue-300 mb-3">10% OFF</div>
              <h3 className="text-xl font-black text-blue-950 mb-3">
                Switching Schools
              </h3>
              <p className="text-slate-500 text-sm">
                10% off tuition when switching from another online school.
              </p>
            </div>

            <div className="rounded-3xl bg-green-50 p-8">
              <UserPlus className="text-green-600 mb-6" size={32} />
              <div className="text-3xl font-black text-blue-300 mb-3">
                ₹999 / $12
              </div>
              <h3 className="text-xl font-black text-blue-950 mb-3">
                Registration
              </h3>
              <p className="text-slate-500 text-sm">
                Registration fee waived during our launch.
              </p>
            </div>
          </div>

          <div className="mt-8 bg-amber-50 border border-amber-200 rounded-2xl p-6">
            <p className="text-amber-900 leading-relaxed">
              <strong>Exam entry fees are separate:</strong> Pearson Edexcel exam
              entry fees are paid directly to the exam centre and are not part
              of tuition. [PLACEHOLDER: confirm whether NIOS exam fees are also
              paid separately.]
            </p>
          </div>
        </div>
      </section>

      {/* PAYMENT INFORMATION */}
      <section className="py-24 bg-emerald-50">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm flex flex-col md:flex-row gap-8 items-start">
            <div className="w-16 h-16 rounded-2xl bg-green-100 flex items-center justify-center flex-shrink-0">
              <CreditCard className="text-green-700" size={32} />
            </div>
            <div>
              <h2 className="text-3xl font-black text-blue-950 mb-4">
                How to Pay
              </h2>
              <p className="text-slate-500 leading-relaxed">
                Once your child's place is confirmed, you can pay for the full
                year or by instalment. Any discounts are applied before your
                first invoice.
              </p>
              <p className="text-sm text-amber-700 bg-amber-50 rounded-xl p-4 mt-6">
                [PLACEHOLDER: instalment options and accepted payment methods.]
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <span className="text-blue-400 font-bold uppercase tracking-widest text-sm">
                FAQ
              </span>
              <h2 className="text-4xl md:text-5xl font-black text-blue-950 mt-4">
                Frequently Asked Questions
              </h2>
              <p className="text-slate-500 mt-6 leading-relaxed">
                Still deciding? Explore our admissions, pathways and exam
                information to find the right option for your child.
              </p>

              <div className="flex flex-wrap gap-3 mt-8">
                {[
                  { text: 'Apply for 2027-28', href: '/apply-now' },
                  { text: 'Refer a family', href: '/refer-a-parent' },
                  { text: 'Compare pathways', href: '/pathway' },
                  { text: 'IGCSE exams', href: '/edexcel-international-gcse' },
                  { text: 'More FAQs', href: '/faq' },
                ].map((link) => (
                  <a
                    key={link.text}
                    href={link.href}
                    className="px-4 py-3 rounded-full border border-slate-200 text-blue-950 font-semibold text-sm hover:bg-blue-50 transition-all"
                  >
                    {link.text} →
                  </a>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              {feesFAQs.map((faq, index) => (
                <div
                  key={index}
                  className="border border-slate-200 rounded-2xl overflow-hidden"
                >
                  <button
                    onClick={() =>
                      setExpandedFeesFAQ(
                        expandedFeesFAQ === index ? null : index
                      )
                    }
                    className="w-full flex items-center justify-between p-6 text-left hover:bg-slate-50 transition-all"
                  >
                    <span className="font-bold text-blue-950 pr-4">{faq.q}</span>
                    {expandedFeesFAQ === index ? (
                      <ChevronUp className="text-blue-300 flex-shrink-0" />
                    ) : (
                      <ChevronDown className="text-blue-300 flex-shrink-0" />
                    )}
                  </button>

                  {expandedFeesFAQ === index && (
                    <div className="px-6 pb-6">
                      <p className="text-slate-500 leading-relaxed">{faq.a}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ADMISSIONS CTA */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-7xl">
          <div className="relative bg-blue-950 rounded-[2rem] overflow-hidden">
            <div className="grid lg:grid-cols-2">
              <div className="p-8 md:p-16 relative z-10 text-white">
                <span className="text-blue-300 font-bold uppercase tracking-widest text-sm">
                  Admissions 2027-28
                </span>

                <h2 className="text-4xl md:text-5xl font-black mt-4 mb-6">
                  Start Your Child's Learning Journey
                </h2>

                <p className="text-blue-100 leading-relaxed mb-6">
                  Try a free 2-week trial class with our teachers, then apply
                  when you are ready. The ₹999 / USD 12 registration fee is
                  waived during our launch.
                </p>

                <div className="bg-blue-900/50 rounded-xl p-5 mb-8">
                  <div className="font-bold text-blue-300 mb-2">Annual fees from</div>
                  <div className="text-2xl font-black">
                    ₹71,000 <span className="text-blue-300 text-lg">India</span>
                  </div>
                  <div className="text-2xl font-black mt-2">
                    USD 2,200{' '}
                    <span className="text-blue-300 text-lg">International</span>
                  </div>
                  <a href="#fees" className="underline mt-4 inline-block">
                    See full fees →
                  </a>
                </div>

                <div className="flex flex-wrap gap-4">
                  <a
                    href="/apply-now#free-trial"
                    className="bg-blue-300 text-blue-950 px-8 py-4 rounded-xl font-bold transition-all flex items-center gap-2 free-trial-cta free-trial-cta-blue trial-cta-no-hover"
                  >
                    Book a free 2-week trial
                    <ArrowRight size={20} />
                  </a>

                  <a
                    href="/apply-now#apply"
                    className="border border-white/30 text-white px-8 py-4 rounded-xl font-bold hover:bg-white hover:text-blue-950 transition-all apply-2027-28-cta"
                  >
                    Apply for 2027-28
                  </a>
                </div>
              </div>

              <div className="relative min-h-[350px]">
                <img
                  src="/assets/images/family-india.jpg"
                  alt="Family at home with a laptop and drawing activities"
                  className="absolute inset-0 w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-blue-950/20"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SCHOOL FOOTER */}
      <footer className="bg-slate-950 text-white pt-20 pb-10">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12">
            {/* BRAND */}
            <div className="lg:col-span-1">
              <div className="text-2xl font-black text-white mb-6">
                Edulectual K12
              </div>
              <p className="text-slate-400 text-sm leading-relaxed">
                Edulectual K12 Online School is a fully online school for Nursery
                to Grade 12, teaching the Pearson Edexcel British pathway and
                the Indian curriculum with NIOS exams to families in India,
                the Gulf, the UK, North America and Australia.
              </p>
            </div>

            {/* PROGRAMMES */}
            <div>
              <h4 className="font-black text-white mb-6">Programmes</h4>
              <ul className="space-y-3 text-sm text-slate-400">
                {[
                  ['Early Years', '/early-years'],
                  ['British Primary', '/british-primary'],
                  ['Indian Primary', '/primary'],
                  ['Middle School', '/middle'],
                  ['IGCSE', '/british-upper-secondary'],
                  ['A Levels', '/british-advanced-levels'],
                  ['NIOS Senior School', '/senior-school'],
                ].map(([label, href]) => (
                  <li key={label}>
                    <a href={href} className="hover:text-blue-300 transition-colors">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* ADMISSIONS */}
            <div>
              <h4 className="font-black text-white mb-6">Admissions</h4>
              <ul className="space-y-3 text-sm text-slate-400">
                {[
                  ['Fees 2027-28', '/fees'],
                  ['How to apply', '/apply-now'],
                  ['Class timings', '/batch-timings'],
                  ['Refer a family', '/refer-a-parent'],
                  ['FAQs', '/faq'],
                ].map(([label, href]) => (
                  <li key={label}>
                    <a href={href} className="hover:text-blue-300 transition-colors">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* SCHOOL */}
            <div>
              <h4 className="font-black text-white mb-6">School</h4>
              <ul className="space-y-3 text-sm text-slate-400">
                {[
                  ['About us', '/about'],
                  ['Our leaders', '/our-leaders'],
                  ['Our values', '/values-and-ethos'],
                  ['How it works', '/how-it-works'],
                  ['Special education', '/special-education'],
                  ['Contact', '/contact'],
                ].map(([label, href]) => (
                  <li key={label}>
                    <a href={href} className="hover:text-blue-300 transition-colors">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* CONTACT */}
            <div>
              <h4 className="font-black text-white mb-6">Contact</h4>
              <ul className="space-y-4 text-sm text-slate-400">
                <li>
                  <a href="tel:+919811773207" className="hover:text-blue-300">
                    Phone (India): +91 98117 73207
                  </a>
                </li>
                <li>
                  <a href="tel:+14254009246" className="hover:text-blue-300">
                    Phone (USA): +1 (425) 400-9246
                  </a>
                </li>
                <li>
                  <a href="mailto:farah@lmsathena.com" className="hover:text-blue-300">
                    farah@lmsathena.com
                  </a>
                </li>
                <li>
                  <a
                    href="https://wa.me/919811773207"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-blue-300"
                  >
                    WhatsApp: +91 98117 73207
                  </a>
                </li>
              </ul>

              <div className="mt-6 text-sm text-slate-400 space-y-4">
                <p>
                  <strong className="text-white">India Office:</strong>
                  <br />
                  GF-20, Omaxe Square, Jasola District Centre,
                  New Delhi – 110025
                </p>
                <p>
                  <strong className="text-white">USA Office:</strong>
                  <br />
                  600 1st Ave, Seattle, WA 98104
                </p>
                <p className="text-xs">
                  Edulectual K12 is a fully online school. Our offices handle
                  administration only.
                </p>
              </div>

              {/* SOCIAL LINKS */}
              <div className="mt-8">
                <h4 className="font-black text-white mb-4">Follow Us</h4>
                <div className="flex gap-4">
                  <a
                    href="https://www.youtube.com/@edulectualk12"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Edulectual K12 YouTube"
                    className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-300 hover:text-blue-950 transition-all"
                  >
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                      <path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.7 15.1V8.9L15.5 12z" />
                    </svg>
                  </a>

                  <a
                    href="https://www.linkedin.com/company/edulectual-k12/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Edulectual K12 LinkedIn"
                    className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-300 hover:text-blue-950 transition-all"
                  >
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                      <path d="M4.98 3.5A2.5 2.5 0 1 1 5 8.5a2.5 2.5 0 0 1-.02-5zM3 9.75h4v11.5H3zM9.5 9.75h3.8v1.6h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1v5.85h-4v-5.2c0-1.24-.02-2.84-1.73-2.84-1.73 0-2 1.35-2 2.75v5.29h-4z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* FOOTER BOTTOM */}
          <div className="border-t border-slate-800 mt-16 pt-8 flex flex-col gap-6 text-xs text-slate-500">
            <p>
              © 2026 Edulectual K12 Online School. All rights reserved. · Privacy
              [PLACEHOLDER: link] · Terms [PLACEHOLDER: link] · Refunds
              [PLACEHOLDER: link] · Safeguarding [PLACEHOLDER: link]
            </p>
            <p>
              Pearson Edexcel and NIOS qualifications are awarded by those
              organisations. [PLACEHOLDER: registered legal entity name]
            </p>
          </div>
        </div>
      </footer>

      {/* MOBILE STICKY CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-white/95 backdrop-blur-md border-t border-slate-200 p-3 flex gap-3 shadow-2xl">
        <a
          href="/apply-now#apply"
          className="flex-1 py-3 rounded-xl border border-blue-950 text-blue-950 text-center font-bold text-sm apply-2027-28-cta apply-2027-28-cta-blue"
        >
          Apply 2027-28
        </a>
        <a
          href="/apply-now#free-trial"
          className="flex-1 py-3 rounded-xl bg-blue-950 text-white text-center font-bold text-sm free-trial-cta trial-cta-no-hover"
        >
          Free 2-week trial
        </a>
      </div>

    </div>
  );
}

export default Fees;