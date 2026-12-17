import { Navigate, Routes, Route, useLocation } from "react-router-dom";
import { useEffect, Suspense, lazy } from "react";
import { LEGACY_REDIRECTS, pageUrl } from "./site";

import Navigation from "./components/Navigation";
import Home from "./pages/Home";
import ErrorBoundary from "./components/ErrorBoundary";
import BlogComingSoon from "./pages/BeingAthenaAI/BlogCommingSoon";
import NotFound from "./components/NotFound";

import "./App.css";

// ======================================================
// LAZY-LOADED COMPONENTS
// ======================================================

// Layout Components
const Footer = lazy(() => import("./components/Footer"));
const EnquireTab = lazy(() => import("./components/EnquireTab"));

// Main Pages
const About = lazy(() => import("./pages/About"));
const Programs = lazy(() => import("./components/Programs"));
const Pathway = lazy(() => import("./pages/Pathway"));
const Contact = lazy(() => import("./pages/Contact"));

// Admissions
const ApplyNow = lazy(() => import("./pages/Admissions/ApplyNow"));
const WhoShouldRegister = lazy(
  () => import("./pages/Admissions/WhoShouldRegister")
);
const BatchTimings = lazy(() => import("./pages/Admissions/BatchTimings"));
const EssentialRequirements = lazy(
  () => import("./pages/Admissions/EssentialRequirements")
);
const Fees = lazy(() => import("./pages/Admissions/Fees"));
const PrivacyPolicy = lazy(() =>
  import("./pages/Legal/LegalPage").then((module) => ({ default: module.PrivacyPolicy }))
);
const TermsOfUse = lazy(() =>
  import("./pages/Legal/LegalPage").then((module) => ({ default: module.TermsOfUse }))
);
const RefundsPolicy = lazy(() =>
  import("./pages/Legal/LegalPage").then((module) => ({ default: module.RefundsPolicy }))
);
const SafeguardingPolicy = lazy(() =>
  import("./pages/Legal/LegalPage").then((module) => ({ default: module.SafeguardingPolicy }))
);

// How It Works
const HowItWorks = lazy(
  () => import("./pages/Howitworks/HowItWorksSimple")
);
const SpecialEducation = lazy(
  () => import("./pages/Howitworks/SpecialEducation")
);
const Technology = lazy(() => import("./pages/Howitworks/Technology"));
const Features = lazy(() => import("./pages/Howitworks/Features"));
const WhyOnlineOnly = lazy(
  () => import("./pages/Howitworks/WhyOnlineOnly")
);
const FAQ = lazy(() => import("./pages/Howitworks/FAQ"));
const AffiliationsAccreditation = lazy(
  () => import("./pages/Howitworks/AffiliationsAccreditation")
);
const Resources = lazy(() => import("./pages/Howitworks/Resources"));
const ResourcesDownloads = lazy(
  () => import("./pages/Howitworks/ResourcesDownloads")
);

// Being Athena AI
const Follow = lazy(() => import("./pages/Follow"));
const LearningGarage = lazy(() => import("./pages/LearningGarage"));

// Electives
const Computational = lazy(
  () => import("./pages/Electives/Computational")
);
const Languages = lazy(() => import("./pages/Electives/Languages"));
const InternationalBenchmarkTest = lazy(
  () => import("./pages/Electives/InternationalBenchmarkTest")
);

// Indian Pathway
const NCFIndia = lazy(
  () => import("./pages/Academics Indian Pathway/NCFIndia")
);
const LearningCulture = lazy(
  () => import("./pages/Academics Indian Pathway/LearningCulture")
);
const PrePrimary = lazy(
  () => import("./pages/Academics Indian Pathway/PrePrimary")
);
const Primary = lazy(
  () => import("./pages/Academics Indian Pathway/Primary")
);
const Middle = lazy(
  () => import("./pages/Academics Indian Pathway/Middle")
);
const SeniorSchool = lazy(
  () => import("./pages/Academics Indian Pathway/SeniorSchool")
);
const MusicArtsPartner = lazy(
  () => import("./pages/Academics Indian Pathway/MusicArtsPartner")
);

// British Pathway
const CambridgeInternationalUK = lazy(
  () => import("./pages/Academics British Pathway/CambridgeInternationalUK")
);
const EdexcelUK = lazy(
  () => import("./pages/Academics British Pathway/EdexcelUK")
);
const EarlyYears = lazy(
  () => import("./pages/Academics British Pathway/EarlyYears")
);
const BritishPrimary = lazy(
  () => import("./pages/Academics British Pathway/BritishPrimary")
);
const BritishLowerSecondary = lazy(
  () => import("./pages/Academics British Pathway/BritishLowerSecondary")
);
const BritishUpperSecondary = lazy(
  () => import("./pages/Academics British Pathway/BritishUpperSecondary")
);
const CambridgeIGCSE = lazy(
  () => import("./pages/Academics British Pathway/CambridgeIGCSE")
);
const EdexcelInternationalGCSE = lazy(
  () => import("./pages/Academics British Pathway/EdexcelInternationalGCSE")
);
const BritishAdvancedLevels = lazy(
  () => import("./pages/Academics British Pathway/BritishAdvancedLevels")
);
const CambridgeAdvancedLevel = lazy(
  () => import("./pages/Academics British Pathway/CambridgeAdvancedLevel")
);
const EdexcelInternationalAdvancedLevel = lazy(
  () => import("./pages/Academics British Pathway/EdexcelInternationalAdvancedLevel")
);

// Being Athena AI Pages
const WallOfLove = lazy(
  () => import("./pages/BeingAthenaAI/WallOfLove")
);
const ReferAParent = lazy(
  () => import("./pages/BeingAthenaAI/ReferAParent")
);
const LearnerLedPodcast = lazy(
  () => import("./pages/BeingAthenaAI/LearnerLedPodcast")
);
const StudentSpotlight = lazy(
  () => import("./pages/BeingAthenaAI/StudentSpotlight")
);
const MeetOurAcademicCrew = lazy(
  () => import("./pages/BeingAthenaAI/MeetOurAcademicCrew")
);
const LearnerWork = lazy(
  () => import("./pages/BeingAthenaAI/LearnerWork")
);
const ParentsSpeak = lazy(
  () => import("./pages/BeingAthenaAI/ParentsSpeak")
);
const Press = lazy(
  () => import("./pages/BeingAthenaAI/Press")
);
const Awards = lazy(
  () => import("./pages/BeingAthenaAI/Awards")
);
const OurLearnerCouncil = lazy(
  () => import("./pages/BeingAthenaAI/OurLearnerCouncil")
);

// About Pages
const WhatSetsUsApart = lazy(
  () => import("./pages/About/WhatSetsUsApart")
);
const ValuesAndEthos = lazy(
  () => import("./pages/About/ValuesAndEthos")
);
const AthenaAIGroup = lazy(
  () => import("./pages/About/AthenaAIGroup")
);
const OurLeaders = lazy(
  () => import("./pages/About/OurLeaders")
);
const HabitsOfMind = lazy(
  () => import("./pages/About/HabitsOfMind")
);
const AthenaAISchool = lazy(
  () => import("./pages/About/AthenaAISchool")
);
const MissionBridge = lazy(
  () => import("./pages/About/MissionBridge")
);
const WhyOnlineSchool = lazy(
  () => import("./pages/About/WhyOnlineSchool")
);
const OurVision = lazy(
  () => import("./pages/About/OurVision")
);

// ======================================================
// SCROLL TO TOP
// ======================================================

function LegacyRedirect({ to }) {
  const { search, hash } = useLocation();
  return <Navigate to={`${to}${search}${hash}`} replace />;
}

function ScrollToTopWrapper({ children }) {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, [location.pathname]);

  useEffect(() => {
    const defaultCanonical = document.querySelector(
      'link[rel="canonical"][data-default-canonical="true"]'
    );

    if (location.pathname === "/") {
      if (!defaultCanonical) {
        const canonical = document.createElement("link");
        canonical.rel = "canonical";
        canonical.href = pageUrl("/");
        canonical.setAttribute("data-default-canonical", "true");
        document.head.appendChild(canonical);
      }
    } else {
      defaultCanonical?.remove();
      document
        .querySelectorAll('[data-default-seo="true"]')
        .forEach((element) => element.remove());
    }
  }, [location.pathname]);

  return children;
}

// ======================================================
// PAGE WRAPPER
// ======================================================

function Page({ children }) {
  return (
    <ScrollToTopWrapper>
      {children}
    </ScrollToTopWrapper>
  );
}

// ======================================================
// LOADING FALLBACK
// ======================================================

function PageLoader() {
  return (
    <div className="min-h-[50vh] flex items-center justify-center px-6">
      <p className="text-gray-500 text-lg font-medium">
        Loading page...
      </p>
    </div>
  );
}

// ======================================================
// APP
// ======================================================

function App() {
  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-white">

        {/* Main Navigation */}
        <Navigation />

        {/* Main Route Content */}
        <Suspense fallback={<PageLoader />}>
          <Routes>

            {/* Home */}
            <Route
              path="/"
              element={<Page><Home /></Page>}
            />

            {/* Main Website */}
            <Route path="/pathway" element={<Page><Pathway /></Page>} />
            <Route path="/about" element={<Page><About /></Page>} />
            <Route path="/programs" element={<Page><Programs /></Page>} />
            <Route path="/programmes" element={<Page><Programs /></Page>} />
            <Route path="/contact" element={<Page><Contact /></Page>} />
            <Route path="/follow" element={<Page><Follow /></Page>} />
            <Route path="/floww" element={<Page><Follow /></Page>} />
            <Route path="/learning-garage" element={<Page><LearningGarage /></Page>} />

            {/* Admissions & Fees */}
            <Route path="/apply-now" element={<Page><ApplyNow /></Page>} />
            <Route path="/who-should-register" element={<Page><WhoShouldRegister /></Page>} />
            <Route path="/batch-timings" element={<Page><BatchTimings /></Page>} />
            <Route path="/essential-requirements" element={<Page><EssentialRequirements /></Page>} />
            <Route path="/fees" element={<Page><Fees /></Page>} />

            {/* Admissions Aliases */}
            <Route path="/how-to-apply" element={<Page><ApplyNow /></Page>} />
            <Route path="/class-timings" element={<Page><BatchTimings /></Page>} />
            <Route path="/refer-a-family" element={<Page><ReferAParent /></Page>} />
            <Route path="/refer-a-parent" element={<Page><ReferAParent /></Page>} />

            {/* Online Learning */}
            <Route path="/how-it-works" element={<Page><HowItWorks /></Page>} />
            <Route path="/special-education" element={<Page><SpecialEducation /></Page>} />
            <Route path="/technology" element={<Page><Technology /></Page>} />
            <Route path="/features" element={<Page><Features /></Page>} />
            <Route path="/why-online-only" element={<Page><WhyOnlineOnly /></Page>} />
            <Route path="/why-online-school" element={<Page><WhyOnlineSchool /></Page>} />
            <Route path="/learning-culture" element={<Page><LearningCulture /></Page>} />

            {/* Help & Contact */}
            <Route path="/faq" element={<Page><FAQ /></Page>} />
            <Route path="/resources" element={<Page><Resources /></Page>} />
            <Route path="/help-and-support" element={<Page><Resources /></Page>} />
            <Route path="/affiliations-accreditation" element={<Page><AffiliationsAccreditation /></Page>} />
            <Route path="/accreditation" element={<Page><AffiliationsAccreditation /></Page>} />
            <Route path="/resources-downloads" element={<Page><ResourcesDownloads /></Page>} />
            <Route path="/prospectus-downloads" element={<Page><ResourcesDownloads /></Page>} />

            {/* Electives */}
            <Route path="/computational-thinking" element={<Page><Computational /></Page>} />
            <Route path="/languages" element={<Page><Languages /></Page>} />
            <Route path="/international-benchmark-test" element={<Page><InternationalBenchmarkTest /></Page>} />

            {/* Indian Pathway */}
            <Route path="/ncf-india" element={<Page><NCFIndia /></Page>} />
            <Route path="/learning-culture-india" element={<Page><LearningCulture /></Page>} />
            <Route path="/pre-primary" element={<Page><PrePrimary /></Page>} />
            <Route path="/primary" element={<Page><Primary /></Page>} />
            <Route path="/middle" element={<Page><Middle /></Page>} />
            <Route path="/senior-school" element={<Page><SeniorSchool /></Page>} />
            <Route path="/music-arts-partner" element={<Page><MusicArtsPartner /></Page>} />

            {/* British Pathway */}
            <Route path="/cambridge-international-uk" element={<Page><CambridgeInternationalUK /></Page>} />
            <Route path="/edexcel-uk" element={<Page><EdexcelUK /></Page>} />
            <Route path="/early-years" element={<Page><EarlyYears /></Page>} />
            <Route path="/british-primary" element={<Page><BritishPrimary /></Page>} />
            <Route path="/british-lower-secondary" element={<Page><BritishLowerSecondary /></Page>} />
            <Route path="/british-upper-secondary" element={<Page><BritishUpperSecondary /></Page>} />
            <Route path="/igcse" element={<Page><BritishUpperSecondary /></Page>} />
            <Route path="/cambridge-igcse" element={<Page><CambridgeIGCSE /></Page>} />
            <Route path="/edexcel-international-gcse" element={<Page><EdexcelInternationalGCSE /></Page>} />
            <Route path="/british-advanced-levels" element={<Page><BritishAdvancedLevels /></Page>} />
            <Route path="/a-levels" element={<Page><BritishAdvancedLevels /></Page>} />
            <Route path="/cambridge-advanced-level" element={<Page><CambridgeAdvancedLevel /></Page>} />
            <Route path="/edexcel-international-advanced-level" element={<Page><EdexcelInternationalAdvancedLevel /></Page>} />

            {/* Pathway Aliases */}
            <Route path="/british-vs-indian-pathway" element={<Page><Pathway /></Page>} />
            <Route path="/pathways" element={<Page><Pathway /></Page>} />

            {/* Being Athena AI */}
            <Route path="/wall-of-love" element={<Page><WallOfLove /></Page>} />
            <Route path="/learner-led-podcast" element={<Page><LearnerLedPodcast /></Page>} />
            <Route path="/student-spotlight" element={<Page><StudentSpotlight /></Page>} />
            <Route path="/meet-our-academic-crew" element={<Page><MeetOurAcademicCrew /></Page>} />
            <Route path="/our-teachers" element={<Page><MeetOurAcademicCrew /></Page>} />
            <Route path="/learner-work" element={<Page><LearnerWork /></Page>} />
            <Route path="/parents-speak" element={<Page><ParentsSpeak /></Page>} />
            <Route path="/press" element={<Page><Press /></Page>} />
            <Route path="/awards" element={<Page><Awards /></Page>} />
            <Route path="/our-learner-council" element={<Page><OurLearnerCouncil /></Page>} />

            {/* About */}
            <Route path="/what-sets-us-apart" element={<Page><WhatSetsUsApart /></Page>} />
            <Route path="/why-choose-us" element={<Page><WhatSetsUsApart /></Page>} />

            <Route path="/k12-online-school" element={<Page><AthenaAISchool /></Page>} />
            <Route path="/wisdom-ai-school" element={<Page><AthenaAISchool /></Page>} />
            <Route path="/igcse" element={<Page><CambridgeIGCSE /></Page>} />
            <Route path="/a-levels" element={<Page><BritishAdvancedLevels /></Page>} />
            <Route path="/music-arts" element={<Page><MusicArtsPartner /></Page>} />
            <Route path="/book-trial" element={<Page><ApplyNow /></Page>} />
            <Route path="/apply" element={<Page><ApplyNow /></Page>} />
            <Route path="/academics/ncf-india" element={<Page><NCFIndia /></Page>} />
            <Route path="/academics/learning-culture" element={<Page><LearningCulture /></Page>} />
            <Route path="/academics/pre-primary" element={<Page><PrePrimary /></Page>} />
            <Route path="/academics/primary" element={<Page><Primary /></Page>} />
            <Route path="/academics/middle" element={<Page><Middle /></Page>} />
            <Route path="/academics/senior-school" element={<Page><SeniorSchool /></Page>} />
            <Route path="/academics/music-arts-partner" element={<Page><MusicArtsPartner /></Page>} />

            <Route path="/our-vision" element={<Page><OurVision /></Page>} />
            <Route path="/mission-bridge" element={<Page><MissionBridge /></Page>} />
            <Route path="/mission-vision-values" element={<Page><ValuesAndEthos /></Page>} />
            <Route path="/values-and-ethos" element={<Page><ValuesAndEthos /></Page>} />

            <Route path="/k12-online-group" element={<Page><AthenaAIGroup /></Page>} />
            <Route path="/wisdom-ai-group" element={<Page><AthenaAIGroup /></Page>} />

            <Route path="/our-leaders" element={<Page><OurLeaders /></Page>} />
            <Route path="/habits-of-mind" element={<Page><HabitsOfMind /></Page>} />
            <Route path="/privacy" element={<Page><PrivacyPolicy /></Page>} />
            <Route path="/terms" element={<Page><TermsOfUse /></Page>} />
            <Route path="/refunds" element={<Page><RefundsPolicy /></Page>} />
            <Route path="/safeguarding" element={<Page><SafeguardingPolicy /></Page>} />

            {/* Blog */}
            <Route
              path="/blog"
              element={<Page><BlogComingSoon /></Page>}
            />

            {Object.entries(LEGACY_REDIRECTS).map(([from, to]) => (
              <Route
                key={from}
                path={from}
                element={<LegacyRedirect to={to} />}
              />
            ))}

            {/* ==================================================
                REAL CLIENT-SIDE 404 ROUTE
                Unknown paths render NotFound.
                They are NOT redirected to the homepage.
            ================================================== */}
            <Route
              path="*"
              element={
                <Page>
                  <NotFound />
                </Page>
              }
            />

          </Routes>
        </Suspense>

        {/* Footer */}
        <Suspense fallback={null}>
          <Footer />
        </Suspense>

        {/* Floating Enquiry Tab */}
        <Suspense fallback={null}>
          <EnquireTab />
        </Suspense>

      </div>
    </ErrorBoundary>
  );
}

export default App;
