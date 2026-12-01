import React from 'react';
import { Eye, ArrowUpRight } from 'lucide-react';

/**
 * Shared transformation card implementing the 4-tier layout:
 * 1. 1:1 photo stage with blurred ambient fill (zero black pillarbox bars)
 * 2. Persistent bottom-right Compare cue
 * 3. Clean metadata row (Category • Track/Timeframe) + readable title
 * 4. Editorial left-accent outcome bar
 */
export default function TransformationCard({ client, onSelect, showStory = false, animate = false }) {
  return (
    <article
      className={`${animate ? 'tf-fade-item ' : ''}bg-[#141518] border border-white/10 rounded-3xl overflow-hidden shadow-xl hover:border-[#D7FF36]/60 hover:-translate-y-1 transition-all duration-200 flex flex-col group`}
    >
      {/* 1. Photo Stage (1:1 Frame with Soft Blurred Ambient Fill) */}
      <button
        type="button"
        onClick={() => onSelect(client)}
        aria-label={`Open comparison view for ${client.displayLabel}`}
        className="relative w-full aspect-square bg-[#0C0D0F] overflow-hidden cursor-pointer block text-left"
      >
        <img
          src={client.image}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover blur-xl scale-110 brightness-[0.28] saturate-125 pointer-events-none"
        />

        <img
          src={client.image}
          alt={client.alt || client.displayLabel}
          loading="lazy"
          decoding="async"
          className="relative z-[1] w-full h-full object-contain filter brightness-[0.96] contrast-[1.03] group-hover:scale-[1.03] transition-transform duration-300"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 z-[2] bg-gradient-to-t from-[#080808]/65 to-transparent"
        />

        <span className="absolute bottom-3 right-3 z-[3] px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/20 text-white group-hover:bg-[#D7FF36] group-hover:text-[#080808] group-hover:border-[#D7FF36] transition-colors text-xs font-extrabold uppercase tracking-wider inline-flex items-center gap-1.5 shadow-md">
          <Eye className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Compare</span>
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </span>
      </button>

      {/* 2–4. Structured Content Tiers */}
      <div className="p-6 flex-1 flex flex-col gap-3 bg-[#141518]">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
          <span className="font-extrabold uppercase tracking-wider text-[#D7FF36]">
            {client.category}
          </span>
          <span className="text-white/40" aria-hidden="true">•</span>
          <span className="font-semibold text-white/75">
            {client.timeframe}
          </span>
        </div>

        <h3 className="tf-card-title font-bold text-lg sm:text-xl text-white leading-snug">
          {client.displayLabel}
        </h3>

        {showStory && client.story && (
          <p className="text-sm text-white/75 leading-relaxed font-normal">
            {client.story}
          </p>
        )}

        <div className="mt-auto pt-3 border-t border-white/10">
          <p className="border-l-2 border-[#D7FF36] pl-3 text-sm text-white/85 leading-relaxed font-medium">
            {client.verifiedProgress}
          </p>
        </div>
      </div>
    </article>
  );
}
