import React, { useState } from 'react';
import { Sparkles, ArrowUpRight, CheckCircle2, Shield, Activity, Target, ArrowRight, UserCheck, Maximize2 } from 'lucide-react';
import { CLIENT_TRANSFORMATIONS, OFFICIAL_PRICING_POSTER } from '../../data/clubData';
import TransformationLightbox from '../modals/TransformationLightbox';
import TransformationCard from '../ui/TransformationCard';

export default function TransformationsPage({ onOpenTourModal, onNavigate }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedImageModal, setSelectedImageModal] = useState(null);

  const categories = ['All', 'Weight Loss & Toning', 'Strength & Posture', 'Body Recomposition'];

  const filteredClients = CLIENT_TRANSFORMATIONS.filter((client) => {
    return selectedCategory === 'All' || client.category === selectedCategory;
  });

  return (
    <div className="pt-28 pb-20 bg-[#080808] text-white min-h-screen">
      <TransformationLightbox
        item={selectedImageModal}
        onClose={() => setSelectedImageModal(null)}
        subtitleSuffix={selectedImageModal ? `${selectedImageModal.category} • Trending Fitness` : ''}
        milestoneLabel="Documented Outcome"
        ctaLabel="Start Your Transformation"
        onStartJourney={() => {
          setSelectedImageModal(null);
          onOpenTourModal('Start Fitness Journey Inquiry');
        }}
      />

      {/* SECTION 1: HERO */}
      <section className="relative pt-4 pb-16 md:pt-8 md:pb-24 overflow-hidden bg-[#080808] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <div className="max-w-4xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D7FF36] text-[#080808] text-xs font-black uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>14 Authentic Client Journeys • Trending Fitness</span>
            </div>

            <h1 className="font-display font-black text-4xl sm:text-5xl md:text-6xl text-white tracking-tight uppercase leading-[0.92]">
              Real People. Real Progress. <br />
              <span className="text-[#D7FF36]">
                Every Journey Matters.
              </span>
            </h1>

            <p className="text-white/75 text-base sm:text-lg font-medium leading-relaxed max-w-3xl">
              Every meaningful fitness journey begins with a decision to invest in yourself. At Trending Fitness, progress is not measured by extreme quick-fixes or temporary vanity metrics; it is defined by building lasting physical capability, developing daily movement consistency, and feeling energized in your everyday life.
            </p>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenTourModal('Start Fitness Journey')}
                className="px-7 py-3.5 rounded-full bg-[#D7FF36] text-[#080808] font-black text-xs uppercase tracking-[0.2em] shadow-md transition-all flex items-center gap-2 hover:bg-white"
              >
                <span>Start Your Fitness Journey</span>
                <ArrowUpRight className="w-4 h-4 text-[#080808]" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('about-trainer')}
                className="px-7 py-3.5 rounded-full bg-white/10 border border-white/20 text-white hover:bg-white/20 font-black text-xs uppercase tracking-[0.2em] transition-all flex items-center gap-2 shadow-sm"
              >
                <span>Meet Coach Akshay</span>
                <ArrowRight className="w-4 h-4 text-[#D7FF36]" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: TRANSFORMATION GALLERY */}
      <section className="py-20 md:py-28 bg-[#080808] border-b border-white/10 text-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          {/* Header & Filter Controls */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div className="space-y-3">
              <span className="text-xs uppercase tracking-[0.3em] text-[#D7FF36] font-black flex items-center gap-2">
                <span className="w-8 h-[2px] bg-[#D7FF36]" />
                Visual Evidence of Dedication ({filteredClients.length} Case Studies)
              </span>
              <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-white tracking-tight uppercase leading-[0.92]">
                PROGRESS WORTH <span className="text-[#D7FF36]">CELEBRATING.</span>
              </h2>
              <p className="text-white/70 text-sm sm:text-base max-w-xl font-medium">
                Authentic side-by-side progression photographs from real Trending Fitness members under Coach Akshay and our team.
              </p>
            </div>

            {/* Category Filter Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none" role="group" aria-label="Filter transformations by category">
              {categories.map((cat) => (
                <button
                  type="button"
                  key={cat}
                  aria-pressed={selectedCategory === cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-black uppercase tracking-wider transition-all whitespace-nowrap ${
                    selectedCategory === cat
                      ? 'bg-[#D7FF36] text-[#080808] shadow-md'
                      : 'bg-[#141518] text-white/75 hover:text-white border border-white/15'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Repeatable Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredClients.map((client) => (
              <TransformationCard
                key={client.id}
                client={client}
                showStory
                animate
                onSelect={setSelectedImageModal}
              />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: OFFICIAL MEMBERSHIP & PRICING POSTER SHOWCASE */}
      <section className="py-20 md:py-28 bg-[#0C0D0F] border-b border-white/10 text-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs uppercase tracking-[0.3em] text-[#D7FF36] font-black flex items-center gap-2">
                <span className="w-8 h-[2px] bg-[#D7FF36]" />
                Official Club Tariff
              </span>
              <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-white tracking-tight uppercase leading-[0.92]">
                TRANSPARENT, <span className="text-[#D7FF36]">DIRECT MEMBERSHIPS.</span>
              </h2>
              <p className="text-white/70 text-sm sm:text-base leading-relaxed font-medium">
                Whether you are establishing your initial consistency or committing to a full year of physical transformation, Trending Fitness provides clear, direct pricing with zero hidden initiation fees.
              </p>

              <div className="space-y-3 text-xs text-white font-medium">
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-[#141518] border border-white/10 shadow-sm">
                  <CheckCircle2 className="w-4 h-4 text-[#D7FF36] shrink-0 stroke-[3]" />
                  <span><strong>1 Month:</strong> ₹2,000 — Build the habit. Start your journey.</span>
                </div>
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-[#141518] border border-white/10 shadow-sm">
                  <CheckCircle2 className="w-4 h-4 text-[#D7FF36] shrink-0 stroke-[3]" />
                  <span><strong>3 Months:</strong> ₹4,500 — Stay consistent. See the change.</span>
                </div>
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-[#141518] border border-white/10 shadow-sm">
                  <CheckCircle2 className="w-4 h-4 text-[#D7FF36] shrink-0 stroke-[3]" />
                  <span><strong>6 Months:</strong> ₹7,200 — Signature tier. Most popular.</span>
                </div>
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-[#141518] border border-white/10 shadow-sm">
                  <CheckCircle2 className="w-4 h-4 text-[#D7FF36] shrink-0 stroke-[3]" />
                  <span><strong>12 Months:</strong> ₹14,000 — Year-long dedicated access.</span>
                </div>
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-[#141518] border border-[#D7FF36] text-white shadow-sm">
                  <Sparkles className="w-4 h-4 text-[#D7FF36] shrink-0" />
                  <span><strong className="text-[#D7FF36]">Personal Training:</strong> ₹7,000 / month (Includes Custom Workout + Nutrition &amp; Diet)</span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => onOpenTourModal('Membership Inquiry')}
                  className="px-7 py-3.5 rounded-full font-black text-xs uppercase tracking-[0.2em] shadow-md flex items-center gap-2 bg-[#D7FF36] text-[#080808] hover:scale-105 transition-all"
                >
                  <span>Join Trending Fitness Today</span>
                  <ArrowUpRight className="w-4 h-4 text-[#080808]" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <button
                type="button"
                className="w-full rounded-3xl overflow-hidden border border-white/15 shadow-2xl bg-black p-2 cursor-pointer group relative block text-left"
                onClick={() => setSelectedImageModal({
                  image: OFFICIAL_PRICING_POSTER,
                  displayLabel: 'Official Trending Fitness Membership Plans',
                  category: 'Official Tariff',
                  verifiedProgress: '1 Month ₹2,000 | 3 Months ₹4,500 | 6 Months ₹7,200 | 12 Months ₹14,000 | PT ₹7,000/mo'
                })}
                aria-label="Zoom Official Trending Fitness Membership Plans poster"
              >
                <img
                  src={OFFICIAL_PRICING_POSTER}
                  alt="Official Trending Fitness Membership and Personal Training Poster"
                  width="733"
                  height="1100"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto rounded-2xl group-hover:scale-[1.01] transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="px-5 py-2.5 rounded-full bg-[#D7FF36] text-[#080808] text-xs font-black uppercase tracking-wider shadow-md flex items-center gap-2">
                    <Maximize2 className="w-4 h-4" />
                    <span>Click to Zoom Official Poster</span>
                  </span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: THE COACHING APPROACH */}
      <section className="py-20 md:py-28 bg-[#080808] border-b border-white/10 text-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-3xl mx-auto text-center space-y-3 mb-16">
            <span className="text-xs uppercase tracking-[0.3em] text-[#D7FF36] font-black flex items-center justify-center gap-2">
              <span className="w-8 h-[2px] bg-[#D7FF36]" />
              The Framework of Consistency
              <span className="w-8 h-[2px] bg-[#D7FF36]" />
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-white tracking-tight uppercase leading-[0.92]">
              A MEASURED APPROACH TO <span className="text-[#D7FF36]">PROGRESS.</span>
            </h2>
            <p className="text-white/70 text-sm sm:text-base font-medium">
              Lasting fitness habits are built through consistency, realistic goals, and a training approach that respects the individual.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-2xl bg-[#141518] border border-white/10 space-y-3 shadow-xl">
              <div className="w-10 h-10 rounded-xl bg-[#D7FF36] flex items-center justify-center text-[#080808] shadow-sm">
                <Target className="w-5 h-5 stroke-[2.5]" />
              </div>
              <h3 className="font-display font-black text-xl text-white uppercase tracking-tight">Biomechanical Calibration</h3>
              <p className="text-sm text-white/75 leading-relaxed font-normal">
                Initial movement analysis to identify kinetic imbalances, protect joints, and build safe lifting mechanics.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#141518] border border-white/10 space-y-3 shadow-xl">
              <div className="w-10 h-10 rounded-xl bg-[#D7FF36] flex items-center justify-center text-[#080808] shadow-sm">
                <Activity className="w-5 h-5 stroke-[2.5]" />
              </div>
              <h3 className="font-display font-black text-xl text-white uppercase tracking-tight">Calibrated Progression</h3>
              <p className="text-sm text-white/75 leading-relaxed font-normal">
                Workouts systematically tracked by load, tempo, and recovery metrics to guarantee steady adaptation.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#141518] border border-white/10 space-y-3 shadow-xl">
              <div className="w-10 h-10 rounded-xl bg-[#D7FF36] flex items-center justify-center text-[#080808] shadow-sm">
                <Shield className="w-5 h-5 stroke-[2.5]" />
              </div>
              <h3 className="font-display font-black text-xl text-white uppercase tracking-tight">Practical Habit Support</h3>
              <p className="text-sm text-white/75 leading-relaxed font-normal">
                Sustainable nutritional and lifestyle guidance integrated naturally around your professional routine.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#141518] border border-white/10 space-y-3 shadow-xl">
              <div className="w-10 h-10 rounded-xl bg-[#D7FF36] flex items-center justify-center text-[#080808] shadow-sm">
                <UserCheck className="w-5 h-5 stroke-[2.5]" />
              </div>
              <h3 className="font-display font-black text-xl text-white uppercase tracking-tight">1:1 Direct Accountability</h3>
              <p className="text-sm text-white/75 leading-relaxed font-normal">
                Continuous feedback and personal motivation directly from Coach Akshay throughout your journey.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: FINAL CTA */}
      <section className="py-20 md:py-28 bg-[#0C0D0F] text-center text-white">
        <div className="max-w-4xl mx-auto px-6 md:px-12 space-y-6">
          <h2 className="font-display font-black text-4xl sm:text-5xl md:text-6xl text-white tracking-tight uppercase leading-[0.92]">
            YOUR JOURNEY STARTS WITH <span className="text-[#D7FF36]">ONE CONVERSATION.</span>
          </h2>
          <p className="text-white/70 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed font-medium">
            Your goals are personal, and your training should reflect that. Whether beginning a new routine or working towards a specific athletic milestone, take the first step towards a healthier, more capable lifestyle.
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => onOpenTourModal('Enquire About Training')}
              className="px-8 py-4 rounded-full font-black text-xs uppercase tracking-[0.2em] shadow-md transition-all hover:scale-105 flex items-center gap-2 bg-[#D7FF36] text-[#080808]"
            >
              <span>Enquire About Training</span>
              <ArrowUpRight className="w-4 h-4 text-[#080808]" />
            </button>

            <button
              onClick={() => onNavigate('about-trainer')}
              className="px-8 py-4 rounded-full bg-white/10 border border-white/20 text-white hover:bg-white/20 font-black text-xs uppercase tracking-[0.2em] transition-all flex items-center gap-2 shadow-sm"
            >
              Meet Your Trainer
              <ArrowRight className="w-4 h-4 text-[#D7FF36]" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
