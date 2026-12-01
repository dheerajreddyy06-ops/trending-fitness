import React, { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { CLIENT_TRANSFORMATIONS } from '../../data/clubData';
import TransformationLightbox from '../modals/TransformationLightbox';
import TransformationCard from '../ui/TransformationCard';

export default function HomeTransformationsPreview({ onNavigate, onOpenTourModal }) {
  const [activeModalImage, setActiveModalImage] = useState(null);

  const featured = CLIENT_TRANSFORMATIONS.slice(0, 6);

  return (
    <section id="transformations" className="py-20 md:py-32 bg-[#080808] text-white relative border-b border-white/10 overflow-hidden">
      <TransformationLightbox
        item={activeModalImage}
        onClose={() => setActiveModalImage(null)}
        onStartJourney={() => {
          setActiveModalImage(null);
          if (onOpenTourModal) onOpenTourModal('Start Transformation');
        }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div className="space-y-3">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#D7FF36] text-[#080808] text-xs font-black uppercase tracking-widest">
              Member Results
            </span>
            <h2 className="font-display font-black text-4xl sm:text-5xl md:text-6xl text-white tracking-tight uppercase leading-[0.92]">
              REAL PEOPLE. LASTING PROGRESS.
            </h2>
            <p className="text-white/75 font-medium text-sm sm:text-base max-w-xl leading-relaxed">
              Side-by-side progress photos from Trending Fitness members coaching with Coach Akshay in Moinabad.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              if (onNavigate) onNavigate('transformations');
            }}
            className="px-8 py-4 rounded-full text-xs font-black uppercase tracking-wider transition-all flex items-center gap-2 bg-[#D7FF36] hover:bg-white text-[#080808] shadow-lg shrink-0"
          >
            <span>Explore All 14 Case Studies</span>
            <ChevronRight className="w-4 h-4 stroke-[3]" />
          </button>
        </div>

        {/* 6 Real Photo Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((client) => (
            <TransformationCard
              key={client.id}
              client={client}
              onSelect={setActiveModalImage}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
