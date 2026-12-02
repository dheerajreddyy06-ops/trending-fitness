import React, { useState } from 'react';
import { Award, MapPin, ArrowUpRight } from 'lucide-react';

const HERO_FLOORS = [
  {
    id: 'strength',
    shortLabel: '01 Strength',
    badge: 'Zone 01 • Strength Floor',
    caption: '45° Plate-Loaded Leg Press, Racks & Strength Walls',
    src: '/images/hero/hero-club-strength-v3.webp',
    mobSrc: '/images/hero/hero-club-strength-v3-mob.webp',
    alt: 'Trending Fitness strength floor featuring plate-loaded leg press, strength murals, and barbell stations',
  },
  {
    id: 'turf',
    shortLabel: '02 Turf Deck',
    badge: 'Zone 03 • Conditioning Deck',
    caption: 'Green Sprint Turf Track, Dual Racks & Chevella Rd View',
    src: '/images/hero/hero-club-turf-v3.webp',
    mobSrc: '/images/hero/hero-club-turf-v3-mob.webp',
    alt: 'Trending Fitness conditioning deck with green sprint turf track, Smith racks, and panoramic windows',
  },
];

export default function Hero({ onOpenTourModal, onScrollTo, onNavigate }) {
  const [activeFloorIdx, setActiveFloorIdx] = useState(0);
  const activeFloor = HERO_FLOORS[activeFloorIdx];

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
                  src="/images/hero/avatar-athlete-1.webp"
                  alt="Member transformation result 1"
                  width="34"
                  height="34"
                  decoding="async"
                />
                <img
                  src="/images/hero/avatar-athlete-2.webp"
                  alt="Member transformation result 2"
                  width="34"
                  height="34"
                  decoding="async"
                />
                <img
                  src="/images/hero/avatar-athlete-3.webp"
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

        {/* Right Column: Obsidian-Framed Widescreen 3:2 Gym Showcase */}
        <div className="hero-showcase">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 px-1">
            <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-widest text-white/75 min-w-0">
              <MapPin className="w-3.5 h-3.5 text-[#D7FF36] shrink-0" aria-hidden="true" />
              <span className="truncate">Rajput Haveli • Moinabad</span>
            </div>

            <div className="flex items-center gap-1.5" role="group" aria-label="Switch gym floor view">
              {HERO_FLOORS.map((floor, idx) => {
                const isSelected = idx === activeFloorIdx;
                return (
                  <button
                    key={floor.id}
                    type="button"
                    onClick={() => setActiveFloorIdx(idx)}
                    aria-pressed={isSelected}
                    className={`min-h-9 px-3 py-1.5 rounded-full text-[11px] font-black uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap ${
                      isSelected
                        ? 'bg-[#D7FF36] text-[#080808]'
                        : 'bg-white/10 text-white/80 hover:bg-white/20 hover:text-white'
                    }`}
                  >
                    {floor.shortLabel}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="hero-showcase-media">
            <img
              key={activeFloor.id}
              src={activeFloor.src}
              srcSet={`${activeFloor.mobSrc} 570w, ${activeFloor.src} 840w`}
              sizes="(max-width: 900px) 90vw, 50vw"
              alt={activeFloor.alt}
              width="840"
              height="560"
              fetchpriority="high"
              loading="eager"
              decoding="async"
            />
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pt-3 px-1">
            <div className="min-w-0">
              <span className="block text-[11px] font-black uppercase tracking-widest text-[#D7FF36]">
                {activeFloor.badge}
              </span>
              <span className="block text-xs sm:text-sm font-semibold text-white/85 truncate">
                {activeFloor.caption}
              </span>
            </div>

            <button
              type="button"
              onClick={() => onScrollTo('facilities')}
              className="min-h-10 px-4 py-2 rounded-full bg-white/10 hover:bg-[#D7FF36] text-white hover:text-[#080808] border border-white/15 text-xs font-black uppercase tracking-wider transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>All 4 Zones</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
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
              src="/images/hero/hero-deadlift.webp"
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
              src="/images/hero/hero-boxjump.webp"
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
