import React, { memo } from "react";
import { ArrowRight, Video, Star, GraduationCap, Sparkles } from "lucide-react";
import heroImage from "../assets/gemini.webp (2).webp";

const Hero = memo(() => {
  const learningTags = [
    "India",
    "UAE",
    "Qatar",
    "Oman",
    "Kuwait",
    "Bahrain",
    "UK",
    "Australia",
    "USA",
    "Canada",
  ];

  return (
    <section className="ek-v2-hero">
      {/* Decorative Background */}
      <div className="ek-v2-hero-blob ek-v2-blob-blue" />
      <div className="ek-v2-hero-blob ek-v2-blob-peach" />
      <div className="ek-v2-hero-blob ek-v2-blob-mint" />

      {/* Decorative Dot Grid */}
      <div className="ek-v2-hero-dots" aria-hidden="true">
        {Array.from({ length: 35 }).map((_, index) => (
          <span key={index} />
        ))}
      </div>

      {/* Hero Content Container */}
      <div className="ek-v2-hero-container">
        {/* LEFT CONTENT */}
        <div className="ek-v2-hero-content">
          {/* Admission Badge */}
          <div className="ek-v2-admission-badge">
            <Sparkles size={15} />
            <span>Admissions Open for 2027–28</span>
          </div>

          {/* Heading */}
          <h1 className="ek-v2-hero-heading">
            Online School for
            <br />
            Nursery to Grade 12,
            <br />
            <span className="ek-v2-heading-highlight">
              Wherever You Live
            </span>
          </h1>

          {/* Main Description */}
          <p className="ek-v2-hero-lead">
            A world of learning, right from home. Edulectual K12 Online School
            School brings qualified teachers, live online classes and
            recognised learning pathways to your child's screen.
          </p>

          {/* Secondary Description */}
          <p className="ek-v2-hero-description">
            Choose the Pearson Edexcel British pathway from Primary
            through International GCSE to International A Level, or the
            Indian curriculum pathway leading to NIOS examinations.
            Wherever your family lives, your child can learn, grow and
            build a bright future with us.
          </p>

          {/* CTA Buttons */}
          <div className="ek-v2-hero-actions">
            <a
              href="/contact"
              className="ek-v2-btn-primary free-trial-cta trial-cta-no-hover"
            >
              Book a free 2-week trial
              <ArrowRight size={19} className="ek-v2-btn-arrow" />
            </a>

            <a
              href="/apply-now"
              className="ek-v2-btn-secondary apply-2027-28-cta"
            >
              Apply for 2027-28
              <ArrowRight size={19} className="ek-v2-btn-arrow" />
            </a>
          </div>

          {/* Trust Indicators */}
          <div className="ek-v2-hero-trust">
            <div className="ek-v2-trust-item">
              <span className="ek-v2-trust-icon ek-v2-trust-blue">
                <GraduationCap size={21} />
              </span>
              <span>Nursery – Grade 12</span>
            </div>

            <div className="ek-v2-trust-item">
              <span className="ek-v2-trust-icon ek-v2-trust-teal">
                <Video size={19} />
              </span>
              <span>Live online classes</span>
            </div>

            <div className="ek-v2-trust-item">
              <span className="ek-v2-trust-icon ek-v2-trust-yellow">
                <Star size={19} />
              </span>
              <span>Two curriculum pathways</span>
            </div>
          </div>

          {/* Country Tags */}
          <div className="ek-v2-hero-country-area">
            <p className="ek-v2-country-heading">
              Learning with families across the world
            </p>

            <div className="ek-v2-country-tags">
              {learningTags.map((tag) => (
                <span key={tag} className="ek-v2-country-tag">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT VISUAL */}
        <div className="ek-v2-hero-visual">
          {/* Decorative Circle */}
          <div className="ek-v2-visual-circle" />

          {/* Photo Ring */}
          <div className="ek-v2-hero-photo-ring">
            <div className="ek-v2-hero-photo-wrapper">
              <img
                src={heroImage}
                alt="Child learning from home during an online school lesson"
                loading="eager"
                fetchPriority="high"
                decoding="async"
              />
            </div>
          </div>

          {/* Decorative Sparkles */}
          <div className="ek-v2-visual-sparkle ek-v2-sparkle-one">
            ✦
          </div>

          <div className="ek-v2-visual-sparkle ek-v2-sparkle-two">
            ✧
          </div>

          {/* Live Class Floating Card */}
          <div className="ek-v2-floating-card ek-v2-live-card">
            <div className="ek-v2-floating-icon ek-v2-live-icon">
              <Video size={22} />
            </div>

            <div className="ek-v2-floating-content">
              <strong>Live online classes</strong>
              <span>With qualified teachers</span>
            </div>
          </div>

          {/* Grade Floating Card */}
          <div className="ek-v2-floating-card ek-v2-grade-card">
            <div className="ek-v2-floating-icon ek-v2-grade-icon">
              <GraduationCap size={23} />
            </div>

            <div className="ek-v2-floating-content">
              <strong>Nursery – Grade 12</strong>
              <span>Edexcel or NIOS</span>
            </div>
          </div>

          {/* Global Learning Floating Card */}
          <div className="ek-v2-floating-card ek-v2-global-card">
            <div className="ek-v2-global-icon">
              🌍
            </div>

            <div className="ek-v2-floating-content">
              <strong>Learn from anywhere</strong>
              <span>Across 10 countries</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Wave Decoration */}
      <div className="ek-v2-hero-bottom-shape" aria-hidden="true" />
    </section>
  );
});

Hero.displayName = "Hero";

export default Hero;