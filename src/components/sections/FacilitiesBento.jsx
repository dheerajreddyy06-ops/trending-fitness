import React, { useState, useId } from 'react';
import { Maximize2, X, Sparkles, ArrowUpRight } from 'lucide-react';
import { FACILITIES } from '../../data/clubData';
import NativeDialog from '../ui/NativeDialog';

export default function FacilitiesBento({ onOpenTourModal }) {
  const [selectedFacility, setSelectedFacility] = useState(null);
  const dialogTitleId = useId();

  return (
    <section id="facilities" className="py-20 md:py-32 bg-[#080808] text-white relative border-b border-white/10">
      <NativeDialog
        isOpen={Boolean(selectedFacility)}
        onClose={() => setSelectedFacility(null)}
        labelledBy={dialogTitleId}
        className="max-w-4xl w-full bg-[#141518] border border-white/15 rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh] p-0 text-white"
      >
        {selectedFacility && (
          <>
            <div className="flex items-center justify-between p-4 px-6 border-b border-white/10 bg-[#0E0F12]">
              <div>
                <h2 id={dialogTitleId} className="font-display font-black text-xl text-white uppercase tracking-tight">
                  {selectedFacility.title}
                </h2>
                <span className="text-xs text-[#D7FF36] font-bold uppercase tracking-wider">
                  {selectedFacility.subtitle} • Trending Fitness Training Club
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedFacility(null)}
                className="w-10 h-10 rounded-full hover:bg-white/10 text-white transition-colors border border-white/15 flex items-center justify-center shrink-0"
                aria-label="Close facility preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 bg-[#080808] flex items-center justify-center overflow-auto flex-1">
              <img
                src={selectedFacility.image}
                alt={selectedFacility.title}
                className="max-h-[70vh] w-auto object-contain rounded-xl shadow-lg"
              />
            </div>

            <div className="p-4 px-6 bg-[#141518] border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-sm text-white/75 max-w-xl">
                {selectedFacility.description}
              </p>
              <button
                type="button"
                onClick={() => {
                  const title = selectedFacility.title;
                  setSelectedFacility(null);
                  if (onOpenTourModal) onOpenTourModal(`Walkthrough: ${title}`);
                }}
                className="px-5 py-2.5 rounded-full font-black text-xs uppercase tracking-wider transition-all flex items-center gap-1.5 shrink-0 bg-[#D7FF36] hover:bg-white text-[#080808] shadow-md"
              >
                <span>Book Walkthrough</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </>
        )}
      </NativeDialog>

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-3">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#D7FF36] text-[#080808] text-[11px] font-black uppercase tracking-widest">
              Architectural Spaces
            </span>
            <h2 className="font-display font-black text-4xl sm:text-5xl md:text-6xl text-white tracking-tight uppercase leading-[0.92]">
              SPACES DESIGNED FOR FOCUS.
            </h2>
          </div>
          <p className="text-white/70 font-medium text-sm sm:text-base max-w-md leading-relaxed">
            Four dedicated athletic zones, high-grade acoustic shock isolation, and focused recovery environments at Rajput Haveli, Moinabad.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-12 gap-6">
          {FACILITIES.map((facility) => (
            <button
              type="button"
              key={facility.id}
              className={`${facility.colSpan} group relative rounded-3xl overflow-hidden min-h-[380px] sm:min-h-[420px] md:min-h-[460px] border border-white/10 hover:border-[#D7FF36]/60 transition-all duration-500 shadow-lg flex flex-col justify-end p-8 md:p-10 text-left cursor-pointer`}
              onClick={() => setSelectedFacility(facility)}
              aria-label={`Inspect ${facility.title} zone photo`}
            >
              {/* Background Image with dark luxury gradients (no GPU filter/backdrop-blur passes on iOS scroll) */}
              <div className="absolute inset-0 z-0 overflow-hidden bg-[#080808]">
                <img
                  src={facility.image}
                  alt={facility.title}
                  width={facility.imageWidth || 1200}
                  height={facility.imageHeight || 800}
                  loading="lazy"
                  decoding="async"
                  className={`w-full h-full object-cover ${facility.imagePosition || 'object-center'} group-hover:scale-105 transition-transform duration-500 ease-out`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/95 via-[#080808]/70 to-[#080808]/25" />
              </div>

              {/* Floating Top Badge */}
              <div className="absolute top-6 left-6 z-10 flex items-center gap-2">
                <span className="px-3.5 py-1.5 rounded-full bg-[#D7FF36] text-[#080808] text-xs font-black tracking-wider uppercase shadow-md">
                  {facility.badge}
                </span>
                <span className="p-2 rounded-full bg-black/75 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Maximize2 className="w-3.5 h-3.5 text-white" />
                </span>
              </div>

              {/* Card Content Overlay */}
              <div className="relative z-10 space-y-2 w-full">
                <div className="text-xs uppercase tracking-widest text-[#D7FF36] font-black">
                  {facility.subtitle}
                </div>
                <h3 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tight text-white transition-colors duration-300">
                  {facility.title}
                </h3>
                <p className="text-white/75 font-normal text-sm line-clamp-2 leading-relaxed">
                  {facility.description}
                </p>

                {/* Specs chips */}
                <div className="pt-2 flex flex-wrap gap-2">
                  {facility.specs.map((spec, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-2.5 py-1 rounded-md bg-black/70 border border-white/25 text-xs text-white uppercase tracking-wider font-bold"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Bottom Banner Trigger */}
        <div className="mt-12 p-8 rounded-3xl bg-[#141518] border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#080808] border border-white/15 flex items-center justify-center text-[#D7FF36] shadow-sm">
              <Sparkles className="w-6 h-6 text-[#D7FF36]" />
            </div>
            <div>
              <h4 className="font-display font-black text-xl text-white uppercase tracking-tight">Experience the Club in Person</h4>
              <p className="text-xs text-white/60">Request a discrete, confidential walkthrough of the training floor with Coach Akshay.</p>
            </div>
          </div>
          <button
            onClick={() => onOpenTourModal('General Club Tour')}
            className="px-8 py-3.5 rounded-full font-black text-xs uppercase tracking-wider shadow-lg flex items-center gap-2 bg-[#D7FF36] hover:bg-white text-[#080808] shrink-0 hover:scale-105 transition-all"
          >
            <span>Book Walkthrough</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
