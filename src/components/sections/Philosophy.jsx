import React from 'react';
import { Shield, Target, Activity } from 'lucide-react';
import { PHILOSOPHY_PILLARS } from '../../data/clubData';

export default function Philosophy() {
  return (
    <section id="philosophy" className="py-20 md:py-32 bg-[#080808] text-white relative border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Editorial Headline & Manifesto */}
          <div className="lg:col-span-5 space-y-8 lg:sticky lg:top-32">
            <div className="space-y-3">
              <span className="inline-block px-3.5 py-1 rounded-full bg-[#D7FF36] text-[#080808] text-[11px] font-black uppercase tracking-widest">
                Coaching Philosophy
              </span>
              <h2 className="font-display font-black text-4xl sm:text-5xl md:text-6xl text-white uppercase tracking-tight leading-[0.92]">
                TRAIN WITH INTENTION.<br />
                <span className="text-[#D7FF36]">
                  LIVE WITH STRENGTH.
                </span>
              </h2>
            </div>

            <p className="text-white/70 text-base md:text-lg font-medium leading-relaxed">
              Mainstream commercial gyms sell overcrowding and superficial routines. Trending Fitness was engineered as an antithesis: an uncompromising private athletic sanctuary combining competitive powerlifting fundamentals, precision biomechanics, and attentive personal coaching under Coach Akshay.
            </p>

            <blockquote className="p-7 rounded-[28px] bg-[#141518] border border-white/10 space-y-3 shadow-lg">
              <p className="font-sans italic text-white/90 text-lg sm:text-xl font-medium leading-relaxed">
                "We do not promise shortcuts or miracle pills. We calibrate your movement, fortify your joints, and build an athletic engine that stands the test of decades."
              </p>
              <footer className="text-xs font-black tracking-widest uppercase text-[#D7FF36] pt-1 border-t border-white/10">
                — Coach Akshay, Founder &amp; Head Coach
              </footer>
            </blockquote>

            <div className="pt-2 flex items-center gap-6 text-xs text-white/80 font-bold uppercase tracking-wider">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-[#D7FF36]" />
                <span>Zero Commercial Hype</span>
              </div>
              <div className="flex items-center gap-2">
                <Target className="w-4 h-4 text-[#D7FF36]" />
                <span>Strict Member Caps</span>
              </div>
            </div>
          </div>

          {/* Right Column: Pillars of Performance */}
          <div className="lg:col-span-7 space-y-6">
            {PHILOSOPHY_PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="p-8 md:p-10 rounded-[28px] bg-[#141518] border border-white/10 hover:border-[#D7FF36]/60 transition-all shadow-lg group"
              >
                <div className="flex items-baseline justify-between mb-4">
                  <span className="font-display font-black text-4xl sm:text-5xl text-white/40 group-hover:text-[#D7FF36] transition-colors">
                    {pillar.number}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#080808] font-black px-3.5 py-1 rounded-full bg-[#D7FF36]">
                    Standard {pillar.number}
                  </span>
                </div>

                <h3 className="font-display font-black text-2xl sm:text-3xl text-white uppercase tracking-tight mb-3">
                  {pillar.title}
                </h3>

                <p className="text-white/70 font-medium text-sm sm:text-base leading-relaxed mb-4">
                  {pillar.description}
                </p>

                <div className="pt-4 border-t border-white/10 text-xs font-bold text-white/90 flex items-center gap-2">
                  <Activity className="w-4 h-4 text-[#D7FF36]" />
                  <span>{pillar.detail}</span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
