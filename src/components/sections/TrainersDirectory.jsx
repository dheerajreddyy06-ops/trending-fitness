import React from 'react';
import { Sparkles, ArrowUpRight } from 'lucide-react';
import { TRAINERS } from '../../data/clubData';

export default function TrainersDirectory({ onSelectCoach }) {
  const trainer = TRAINERS[0];

  return (
    <section id="trainers" className="py-20 md:py-32 bg-[#080808] text-white relative border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-3">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#D7FF36] text-[#080808] text-[11px] font-black uppercase tracking-widest">
              Head Coach &amp; Founder
            </span>
            <h2 className="font-display font-black text-4xl sm:text-5xl md:text-6xl text-white tracking-tight uppercase leading-[0.92]">
              COACH AKSHAY.
            </h2>
          </div>
          <p className="text-white/70 font-medium text-sm sm:text-base max-w-md leading-relaxed">
            Pioneering the movement standard at Trending Fitness. Blending competitive powerlifting fundamentals with surgical biomechanics.
          </p>
        </div>

        {/* Featured Coach Spotlight Showcase */}
        {trainer && (
          <div className="max-w-4xl mx-auto">
            <div
              className="group rounded-[36px] overflow-hidden bg-[#141518] border-2 border-[#D7FF36] shadow-[0_0_40px_rgba(215,255,54,0.18)] hover:border-white transition-all duration-300 grid grid-cols-1 md:grid-cols-12"
            >
              {/* Left Column: Coach Portrait */}
              <div className="md:col-span-5 relative aspect-[4/5] md:aspect-auto min-h-[360px] md:min-h-[460px] overflow-hidden bg-[#080808]">
                <img
                  src={trainer.image}
                  alt={trainer.name}
                  width="815"
                  height="1000"
                  decoding="async"
                  className="w-full h-full object-cover object-top filter contrast-105 group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141518] via-transparent to-transparent md:hidden" />

                <div className="absolute top-4 left-4 z-10 px-3.5 py-1.5 rounded-full text-[#080808] text-xs font-black uppercase tracking-wider shadow-md flex items-center gap-1.5 bg-[#D7FF36]">
                  <Sparkles className="w-3.5 h-3.5 text-[#080808]" />
                  <span>Head Coach &amp; Founder</span>
                </div>
              </div>

              {/* Right Column: Coach Details & Bio */}
              <div className="md:col-span-7 p-7 sm:p-10 flex flex-col justify-between space-y-6 bg-[#141518]">
                <div>
                  <div className="text-xs uppercase tracking-widest text-[#D7FF36] font-black mb-1">
                    {trainer.experience}
                  </div>
                  <h3 className="font-display font-black text-3xl sm:text-4xl uppercase tracking-tight text-white">
                    {trainer.name}
                  </h3>
                  <p className="text-sm text-white/75 font-semibold mb-4">
                    {trainer.role} • Trending Fitness Moinabad
                  </p>
                  <p className="text-sm text-white/85 font-normal leading-relaxed">
                    {trainer.bio}
                  </p>
                </div>

                <div className="space-y-3 pt-4 border-t border-white/10">
                  <span className="text-xs uppercase tracking-widest text-white/70 font-bold block">
                    Core Specializations
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {trainer.specialties.map((spec, sIdx) => (
                      <span
                        key={sIdx}
                        className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs font-bold text-white/90"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectCoach(trainer)}
                    className="w-full py-4 px-6 rounded-full text-xs font-black uppercase tracking-wider bg-[#D7FF36] hover:bg-white text-[#080808] shadow-md transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>View Full Coach Profile</span>
                    <ArrowUpRight className="w-4 h-4 text-[#080808]" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
