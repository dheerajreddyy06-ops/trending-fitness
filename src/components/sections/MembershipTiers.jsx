import React, { useState, useId } from 'react';
import { Check, Sparkles, ArrowUpRight, Maximize2, X } from 'lucide-react';
import { MEMBERSHIP_TIERS, PERSONAL_TRAINING_INFO, OFFICIAL_PRICING_POSTER } from '../../data/clubData';
import NativeDialog from '../ui/NativeDialog';

export default function MembershipTiers({ onApplyMembership }) {
  const [posterModalOpen, setPosterModalOpen] = useState(false);
  const posterTitleId = useId();

  return (
    <section id="membership" className="py-20 md:py-32 bg-[#080808] text-white relative border-b border-white/10">
      <NativeDialog
        isOpen={posterModalOpen}
        onClose={() => setPosterModalOpen(false)}
        labelledBy={posterTitleId}
        className="max-w-2xl w-full bg-[#141518] border border-white/20 rounded-3xl overflow-hidden p-3 shadow-2xl text-white"
      >
        <div className="flex items-center justify-between p-3 border-b border-white/10 bg-[#0E0F12] rounded-t-2xl">
          <h2 id={posterTitleId} className="font-display font-black text-lg text-white uppercase tracking-tight">
            Trending Fitness Official Tariff
          </h2>
          <button
            type="button"
            onClick={() => setPosterModalOpen(false)}
            className="w-10 h-10 rounded-full hover:bg-white/10 text-white border border-white/15 flex items-center justify-center transition-colors"
            aria-label="Close tariff poster"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-3 bg-[#080808] flex items-center justify-center rounded-b-2xl">
          <img
            src={OFFICIAL_PRICING_POSTER}
            alt="Official Tariff Poster"
            width="733"
            height="1100"
            loading="lazy"
            decoding="async"
            className="max-h-[75vh] w-auto object-contain rounded-xl"
          />
        </div>
      </NativeDialog>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#D7FF36] text-[#080808] text-[11px] font-black uppercase tracking-widest">
            Official Club Tariff
          </span>
          <h2 className="font-display font-black text-4xl sm:text-5xl md:text-6xl text-white tracking-tight uppercase leading-[0.92]">
            MEMBERSHIP PRIVILEGES.
          </h2>
          <p className="text-white/70 font-medium text-sm sm:text-base max-w-2xl mx-auto">
            Transparent club charters with unrestricted access to Olympic lifting bays, functional conditioning deck, and attentive floor guidance.
          </p>
        </div>

        {/* 4 Official Tier Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch mb-16">
          {MEMBERSHIP_TIERS.map((tier) => {
            const isPopular = tier.popular;
            return (
              <div
                key={tier.id}
                className={`relative rounded-[32px] p-7 flex flex-col justify-between transition-all duration-300 ${
                  isPopular
                    ? 'bg-[#141518] text-white border-[3px] border-[#D7FF36] shadow-[0_0_35px_rgba(215,255,54,0.18)] lg:-translate-y-3'
                    : 'bg-[#141518] text-white border border-white/10 hover:border-white/30 shadow-xl'
                }`}
              >
                {/* Popular / Best Value Badge */}
                {tier.badge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-[#080808] text-[10px] font-black uppercase tracking-widest shadow-md bg-[#D7FF36]">
                    {tier.badge}
                  </div>
                )}

                <div>
                  <div className="space-y-1 mb-4">
                    <div className={`text-xs font-extrabold uppercase tracking-wider ${isPopular ? 'text-[#D7FF36]' : 'text-white/65'}`}>
                      {tier.tagline}
                    </div>
                    <h3 className="font-display font-black text-2xl tracking-tight uppercase text-white">
                      {tier.name}
                    </h3>
                  </div>

                  {/* Price */}
                  <div className="py-4 border-y border-white/10 my-4">
                    <div className="flex items-baseline gap-1">
                      <span className="text-base font-bold text-[#D7FF36]">₹</span>
                      <span className="font-display font-black text-5xl tracking-tight text-white tabular-nums">
                        {(tier.priceTotal || tier.priceMonthly).toLocaleString('en-IN')}
                      </span>
                    </div>
                    <p className="text-xs mt-1.5 font-semibold text-white/70">
                      {tier.priceTotal ? `Effective ₹${tier.priceMonthly.toLocaleString('en-IN')}/month` : 'Single month commitment'}
                    </p>
                  </div>

                  <p className="text-sm leading-relaxed font-normal mb-5 text-white/75">
                    {tier.description}
                  </p>

                  {/* Features List */}
                  <div className="space-y-2.5 mb-6">
                    {tier.features.map((feature, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2.5 text-sm">
                        <div className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-1 ${
                          isPopular ? 'bg-[#D7FF36] text-[#080808]' : 'bg-white/20 text-[#D7FF36]'
                        }`}>
                          <Check className="w-2.5 h-2.5 stroke-[3]" />
                        </div>
                        <span className="font-medium text-xs text-white/90">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => onApplyMembership(tier)}
                  className={`w-full py-3.5 rounded-full font-black text-xs uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-1.5 shadow-md ${
                    isPopular
                      ? 'bg-[#D7FF36] hover:bg-white text-[#080808] hover:scale-[1.02]'
                      : 'bg-white/10 hover:bg-[#D7FF36] text-white hover:text-[#080808] border border-white/15'
                  }`}
                >
                  <span>{tier.buttonText}</span>
                  <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Dedicated Personal Training Banner with Official Flyer */}
        <div className="p-8 sm:p-12 rounded-[36px] bg-[#141518] text-white border border-white/15 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D7FF36] text-[#080808] text-xs font-black uppercase tracking-wider shadow-sm">
                <Sparkles className="w-3.5 h-3.5" />
                <span>1-on-1 Personal Training • ₹7,000 / month</span>
              </div>

              <h3 className="font-display font-black text-3xl sm:text-4xl md:text-5xl uppercase tracking-tight text-white leading-none">
                PERSONAL TRAINING (WITH NUTRITION &amp; DIET)
              </h3>
              <p className="text-white/80 text-sm sm:text-base font-medium">
                Your Goals. Attentive Biomechanical Guidance.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {PERSONAL_TRAINING_INFO.features.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs text-white font-bold p-3 rounded-2xl bg-white/5 border border-white/10">
                    <Check className="w-4 h-4 text-[#D7FF36] shrink-0 mt-0.5 stroke-[3]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-3 flex flex-wrap items-center gap-4">
                <button
                  onClick={() => onApplyMembership({ name: 'Personal Training (₹7,000/mo)' })}
                  className="px-8 py-4 rounded-full font-black text-xs uppercase tracking-wider shadow-lg hover:scale-105 transition-all flex items-center gap-2 bg-[#D7FF36] text-[#080808] hover:bg-white"
                >
                  <span>Enroll in Personal Training</span>
                  <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                </button>
                <button
                  onClick={() => setPosterModalOpen(true)}
                  className="px-6 py-4 rounded-full bg-white/10 border border-white/20 text-white font-black text-xs uppercase tracking-wider shadow-sm hover:bg-white/20 transition-all flex items-center gap-2"
                >
                  <Maximize2 className="w-4 h-4 text-[#D7FF36]" />
                  <span>View Official Pricing Flyer</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-4 flex justify-center">
              <button
                type="button"
                className="relative rounded-3xl overflow-hidden border-2 border-white/20 shadow-2xl max-w-xs w-full cursor-pointer group bg-black block"
                onClick={() => setPosterModalOpen(true)}
                aria-label="Zoom official Trending Fitness membership flyer"
              >
                <img
                  src={OFFICIAL_PRICING_POSTER}
                  alt="Official Trending Fitness Membership Flyer"
                  width="733"
                  height="1100"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="px-5 py-2.5 rounded-full bg-[#D7FF36] text-[#080808] text-xs font-black uppercase tracking-wider shadow-lg flex items-center gap-1.5">
                    <Maximize2 className="w-4 h-4" />
                    <span>Zoom Poster</span>
                  </span>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Note */}
        <div className="mt-12 text-center text-xs text-white/50 font-normal space-y-1">
          <p>
            * Fee once paid is not refundable. Includes clean &amp; safe environment and supportive trainers at Rajput Haveli, Moinabad.
          </p>
        </div>
      </div>
    </section>
  );
}
