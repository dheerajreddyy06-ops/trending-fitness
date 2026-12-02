import React from 'react';
import { Sparkles, ArrowUpRight, Award, Check, Compass, MapPin } from 'lucide-react';
import { CLUB_INFO, COACH_AKSHAY_PROFILE } from '../../data/clubData';

export default function AboutTrainerPage({ onOpenTourModal, onNavigate }) {
  const coach = COACH_AKSHAY_PROFILE;

  return (
    <div className="pt-28 pb-20 bg-[#080808] text-white min-h-screen">
      {/* SECTION 1: TRAINER HERO */}
      <section className="relative pt-4 pb-16 md:pt-8 md:pb-24 overflow-hidden bg-[#080808] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Column: Trainer Narrative */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D7FF36] text-[#080808] text-xs font-black uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Founder &amp; Head Coach • Trending Fitness</span>
              </div>

              <h1 className="font-display font-black text-4xl sm:text-5xl md:text-6xl text-white tracking-tight uppercase leading-[0.92]">
                Meet Coach Akshay.<br />
                <span className="text-[#D7FF36]">
                  Precision Biomechanics.
                </span>
              </h1>

              <div className="space-y-1 text-sm font-semibold text-white/90">
                <div>{coach.title}</div>
                <div className="text-xs text-white/75 flex flex-wrap items-center gap-2 font-normal">
                  <MapPin className="w-3.5 h-3.5 text-[#D7FF36] shrink-0" />
                  <span>{coach.location}</span>
                  <a
                    href={CLUB_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#D7FF36] font-bold hover:underline inline-flex items-center gap-0.5 min-h-8 py-1.5 px-1.5"
                  >
                    <span>Directions</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                </div>
              </div>

              <p className="text-white/80 text-base sm:text-lg font-normal leading-relaxed">
                Fitness is not about following someone else's path. It is about understanding where you are starting today, understanding your distinct biomechanics, and designing an intelligent path forward. Coach Akshay is committed to helping individuals build unshakeable capability, develop lifelong movement habits, and make steady progress through structured training and attentive guidance.
              </p>

              {/* Quick Pills */}
              <div className="flex flex-wrap items-center gap-2 pt-2">
                <span className="px-3.5 py-1 rounded-full bg-[#141518] border border-white/10 text-xs font-black text-[#D7FF36] uppercase tracking-wider shadow-sm">
                  10+ Years Coaching
                </span>
                <span className="px-3.5 py-1 rounded-full bg-[#141518] border border-white/10 text-xs font-black text-white uppercase tracking-wider shadow-sm">
                  NSCA CSCS Focus
                </span>
                <span className="px-3.5 py-1 rounded-full bg-[#141518] border border-white/10 text-xs font-black text-white uppercase tracking-wider shadow-sm">
                  Master Biomechanics
                </span>
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onOpenTourModal('1:1 Consultation with Coach Akshay')}
                  className="px-7 py-3.5 rounded-full font-black text-xs uppercase tracking-[0.2em] shadow-md transition-all flex items-center gap-2 hover:bg-white bg-[#D7FF36] text-[#080808]"
                >
                  <span>Start Training with Akshay</span>
                  <ArrowUpRight className="w-4 h-4 text-[#080808]" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('transformations')}
                  className="px-7 py-3.5 rounded-full bg-white/10 border border-white/20 text-white hover:bg-white/20 font-black text-xs uppercase tracking-[0.2em] transition-all flex items-center gap-2 shadow-sm"
                >
                  <span>View Client Milestones</span>
                  <Compass className="w-4 h-4 text-[#D7FF36]" />
                </button>
              </div>
            </div>

            {/* Right Column: High-Res Coach Portrait */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl aspect-[4/5] bg-[#141518]">
                <img
                  src="/images/coaches/coach-akshay.webp"
                  alt="Portrait of Coach Akshay, Head Coach at Trending Fitness in Moinabad"
                  width="815"
                  height="1000"
                  decoding="async"
                  className="w-full h-full object-cover object-top filter contrast-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-70" />

                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-[#141518]/95 backdrop-blur-md border border-white/15 shadow-xl">
                  <div className="text-xs font-extrabold uppercase tracking-wider text-[#D7FF36]">
                    Founder &amp; Lead Coach
                  </div>
                  <div className="font-display font-black text-xl text-white uppercase tracking-tight">
                    Akshay • Head Coach
                  </div>
                  <div className="text-xs text-white/75 font-medium">
                    Trending Fitness • Rajput Haveli, Moinabad
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 2: TRAINER BIOGRAPHY */}
      <section className="py-20 md:py-28 bg-[#080808] border-b border-white/10 text-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            <div className="lg:col-span-5 space-y-4 lg:sticky lg:top-36">
              <span className="text-xs uppercase tracking-[0.3em] text-[#D7FF36] font-black flex items-center gap-2">
                <span className="w-8 h-[2px] bg-[#D7FF36]" />
                Background &amp; Story
              </span>
              <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-white tracking-tight uppercase leading-[0.92]">
                THE PERSON BEHIND <span className="text-[#D7FF36]">YOUR TRAINING.</span>
              </h2>
              <p className="text-white/70 text-sm sm:text-base leading-relaxed font-medium">
                Rather than relying on one-size-fits-all routines, Coach Akshay aims to make training purposeful, structured, and aligned with individual physiology.
              </p>

              <div className="p-6 rounded-2xl bg-[#141518] border border-white/10 space-y-3">
                <div className="font-display font-black text-4xl text-[#D7FF36] tracking-tight">10+ Years</div>
                <div className="text-xs font-black text-white uppercase tracking-wider">Active Floor Experience</div>
                <p className="text-xs text-white/60">
                  Guiding hundreds of professionals and beginners safely past plateaus and recurrent injuries.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6 text-sm sm:text-base text-white/80 leading-relaxed font-normal">
              <p>
                {coach.bioParagraph1}
              </p>
              <p>
                {coach.bioParagraph2}
              </p>

              <div className="pt-4 border-t border-white/10 space-y-3">
                <span className="text-xs uppercase tracking-widest text-[#D7FF36] font-black block">
                  Core Specializations
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {coach.specialties.map((spec, i) => (
                    <div key={i} className="flex items-center gap-2.5 p-3 rounded-xl bg-[#141518] border border-white/10 text-xs text-white font-bold">
                      <Check className="w-4 h-4 text-[#D7FF36] shrink-0 stroke-[3]" />
                      <span>{spec}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 3: QUALIFICATIONS & CERTIFICATIONS */}
      <section className="py-20 md:py-28 bg-[#0C0D0F] border-b border-white/10 text-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-3xl mx-auto text-center space-y-3 mb-16">
            <span className="text-xs uppercase tracking-[0.25em] text-[#D7FF36] font-black flex items-center justify-center gap-2">
              <span className="w-8 h-[2px] bg-[#D7FF36]" />
              Qualifications &amp; Background
              <span className="w-8 h-[2px] bg-[#D7FF36]" />
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-white tracking-tight uppercase leading-[0.92]">
              CREDENTIALS &amp; <span className="text-[#D7FF36]">TRAINING FOCUS.</span>
            </h2>
            <p className="text-white/75 text-sm sm:text-base font-medium leading-relaxed">
              Academic certifications and specializations listed below are maintained by Coach Akshay and available for review in person at Rajput Haveli.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {coach.credentials.map((cred, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl bg-[#141518] border border-white/10 shadow-xl space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="w-9 h-9 rounded-lg bg-[#D7FF36] flex items-center justify-center text-[#080808]">
                    <Award className="w-4 h-4 stroke-[2.5]" />
                  </div>
                  <span className="text-xs uppercase tracking-wider text-[#D7FF36] font-bold block">
                    {cred.type}
                  </span>
                  <h3 className="font-display font-black text-lg text-white leading-snug uppercase tracking-tight">
                    {cred.title}
                  </h3>
                </div>
                <div className="pt-3 border-t border-white/10 text-xs text-white/75 font-medium">
                  Focus Area: <strong className="text-white font-semibold">{cred.issuer}</strong>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: TRAINING PHILOSOPHY */}
      <section className="py-20 md:py-28 bg-[#080808] border-b border-white/10 text-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-3xl mx-auto text-center space-y-3 mb-16">
            <span className="text-xs uppercase tracking-[0.3em] text-[#D7FF36] font-black flex items-center justify-center gap-2">
              <span className="w-8 h-[2px] bg-[#D7FF36]" />
              How We Coach
              <span className="w-8 h-[2px] bg-[#D7FF36]" />
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-white tracking-tight uppercase leading-[0.92]">
              TRAINING BUILT <span className="text-[#D7FF36]">AROUND YOU.</span>
            </h2>
            <p className="text-white/70 text-sm sm:text-base font-medium">
              Good training should challenge you while remaining realistic and sustainable.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {coach.philosophyPillars.map((p, i) => (
              <div
                key={i}
                className="p-6 sm:p-8 rounded-2xl bg-[#141518] border border-white/10 space-y-3 shadow-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#D7FF36] text-[#080808] flex items-center justify-center font-display font-black text-base shadow-sm shrink-0">
                    0{i + 1}
                  </div>
                  <h3 className="font-display font-black text-2xl text-white uppercase tracking-tight">
                    {p.title}
                  </h3>
                </div>
                <p className="text-sm text-white/75 leading-relaxed font-medium sm:pl-12">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: FINAL CTA */}
      <section className="py-20 md:py-28 bg-[#0C0D0F] text-center text-white">
        <div className="max-w-4xl mx-auto px-6 md:px-12 space-y-6">
          <h2 className="font-display font-black text-4xl sm:text-5xl md:text-6xl text-white tracking-tight uppercase leading-[0.92]">
            READY TO WORK TOWARDS <span className="text-[#D7FF36]">YOUR GOALS?</span>
          </h2>
          <p className="text-white/70 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed font-medium">
            Taking the first step can feel challenging, but you do not have to figure everything out on your own. Get in touch with Coach Akshay to discuss your ambitions and explore a training approach tailored to you.
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => onOpenTourModal('1:1 Consultation with Coach Akshay')}
              className="px-8 py-4 rounded-full font-black text-xs uppercase tracking-[0.2em] shadow-md transition-all hover:scale-105 flex items-center gap-2 bg-[#D7FF36] text-[#080808]"
            >
              <span>Start Training with Akshay</span>
              <ArrowUpRight className="w-4 h-4 text-[#080808]" />
            </button>

            <button
              onClick={() => onNavigate('home')}
              className="px-8 py-4 rounded-full bg-white/10 border border-white/20 text-white hover:bg-white/20 font-black text-xs uppercase tracking-[0.2em] transition-all flex items-center gap-2 shadow-sm"
            >
              Explore Club Sanctuary
              <Compass className="w-4 h-4 text-[#D7FF36]" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
