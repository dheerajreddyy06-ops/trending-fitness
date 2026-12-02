import React from 'react';
import { Award } from 'lucide-react';

export default function Hero({ onOpenTourModal, onScrollTo, onNavigate }) {
  return (
    <section className="hero" id="home">
      <div className="hero-content">

        {/* Left Column: Stacked Display Typography & Subtext */}
        <div className="hero-left">

          {/* Massive Condensed Display Headline */}
          <div className="headline-group">
            <h1>
              STRONGER <br className="hero-break-desktop" />
              TODAY
              <br />
              BETTER <br className="hero-break-desktop" />
              TOMORROW
            </h1>
          </div>

          {/* Supporting Copy & Documented Member Results Link */}
          <div className="hero-subcontent">

            <div className="hero-text-block">
              <h2>TRAIN HARD. STAY FOCUSED</h2>
              <p>
                Build strength, improve endurance and unlock your peak physical capability with structured coaching under Coach Akshay.
              </p>
            </div>

            <button
              type="button"
              onClick={() => (onNavigate ? onNavigate('transformations') : onScrollTo('transformations'))}
              className="hero-avatars-row group text-left cursor-pointer"
              aria-label="View 14 documented member transformations"
            >
              <div className="avatars">
                <img
                  src="/images/avatar-athlete-1.webp"
                  alt="Member transformation result 1"
                  width="34"
                  height="34"
                  decoding="async"
                />
                <img
                  src="/images/avatar-athlete-2.webp"
                  alt="Member transformation result 2"
                  width="34"
                  height="34"
                  decoding="async"
                />
                <img
                  src="/images/avatar-athlete-3.webp"
                  alt="Member transformation result 3"
                  width="34"
                  height="34"
                  decoding="async"
                />
              </div>
              <div className="avatars-label">
                <div className="flex items-center gap-1.5 text-[#080808] font-extrabold text-xs leading-none">
                  <Award className="w-4 h-4 text-[#080808] shrink-0" aria-hidden="true" />
                  <span>COACH AKSHAY • 10+ YRS</span>
                </div>
                <span className="text-xs font-bold tracking-wide text-[#080808]/85 group-hover:underline whitespace-nowrap">
                  14+ Member Transformations ↗
                </span>
              </div>
            </button>

          </div>

        </div>

        {/* Primary Floating "START ▶" CTA Pill */}
        <button
          type="button"
          onClick={() => onOpenTourModal('Start Training Program')}
          className="start-button"
          aria-label="Start training program inquiry"
        >
          <span>START</span>
          <span className="play-icon" aria-hidden="true">▶</span>
        </button>

        {/* Right Column: Dominant Widescreen 3:2 Gym Floor Showcase */}
        <div className="hero-image">
          <img
            src="/images/hero-strength-floor.webp"
            srcSet="/images/hero-strength-mobile.webp 570w, /images/hero-strength-floor.webp 840w"
            sizes="(max-width: 900px) 92vw, 51vw"
            alt="Trending Fitness strength floor featuring plate-loaded leg press, strength murals, and barbell stations"
            width="840"
            height="560"
            fetchpriority="high"
            loading="eager"
            decoding="async"
          />
        </div>

        {/* Bottom Left Supporting Cards */}
        <div className="image-gallery">

          <button
            type="button"
            className="gallery-card gallery-card-one"
            onClick={() => onScrollTo('facilities')}
            aria-label="Inspect Barbell and Power Platform zone"
            title="Barbell & Power Platform"
          >
            <img
              src="/images/hero-deadlift.webp"
              alt="Athlete deadlifting on barbell platform"
              width="560"
              height="373"
              decoding="async"
            />
          </button>

          <button
            type="button"
            className="gallery-card gallery-card-two"
            onClick={() => onScrollTo('facilities')}
            aria-label="Inspect Plyometrics and Conditioning Floor zone"
            title="Plyometrics & Conditioning Floor"
          >
            <img
              src="/images/hero-boxjump.webp"
              alt="Athlete performing explosive box jump"
              width="420"
              height="629"
              decoding="async"
            />
          </button>

          <button
            type="button"
            onClick={() => onOpenTourModal('Strength Equipment Walkthrough')}
            className="gallery-expand"
            aria-label="Book strength floor walkthrough"
            title="Explore Strength Floor"
          >
            +
          </button>

          <button
            type="button"
            onClick={() => onScrollTo('facilities')}
            className="gallery-arrow"
            aria-label="Jump to facilities section"
            title="View Facilities"
          >
            ↗
          </button>

        </div>

      </div>
    </section>
  );
}
