import React, { useState, useEffect } from 'react';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { TESTIMONIALS } from '../../data/clubData';

export default function Testimonials({ onNavigate }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prev = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? TESTIMONIALS.length - 1 : prevIndex - 1));
  };

  const next = () => {
    setCurrentIndex((prevIndex) => (prevIndex === TESTIMONIALS.length - 1 ? 0 : prevIndex + 1));
  };

  useEffect(() => {
    const timer = setInterval(next, 9000);
    return () => clearInterval(timer);
  }, []);

  const current = TESTIMONIALS[currentIndex];

  const handleGoToTransformations = () => {
    if (onNavigate) onNavigate('transformations');
  };

  return (
    <section className="py-20 md:py-32 bg-[#080808] text-white relative border-b border-white/10 overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 md:px-12 relative z-10 text-center">
        {/* Header */}
        <div className="space-y-3 mb-14">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#D7FF36] text-[#080808] text-[11px] font-black uppercase tracking-widest">
            Verified Case Studies
          </span>
          <h2 className="font-display font-black text-4xl sm:text-5xl md:text-6xl tracking-tight text-white uppercase leading-[0.92]">
            TESTED BY TIME. PROVEN BY DISCIPLINE.
          </h2>
          <p className="text-white/70 font-medium text-sm sm:text-base max-w-xl mx-auto">
            Real feedback from members who undertook serious bodily transformations under Coach Akshay at Trending Fitness, Moinabad.
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative min-h-[300px] flex items-center justify-center">
          <div
            key={currentIndex}
            className="tf-fade-item p-8 sm:p-12 rounded-3xl bg-[#141518] border border-white/10 shadow-2xl relative max-w-3xl mx-auto"
          >
            {/* Quote Icon */}
            <div className="w-12 h-12 rounded-2xl bg-[#080808] border border-white/10 flex items-center justify-center text-[#D7FF36] mx-auto mb-6 shadow-sm">
              <Quote className="w-5 h-5" />
            </div>

            {/* Quote */}
            <blockquote className="font-sans text-lg sm:text-2xl text-white font-medium leading-relaxed mb-6 italic">
              "{current.quote}"
            </blockquote>

            {/* Author & Verification */}
            <div className="space-y-1">
              <div className="font-display font-black text-xl text-white uppercase tracking-tight">
                {current.author}
              </div>
              <div className="text-xs text-[#D7FF36] font-bold uppercase tracking-wider">
                {current.result} • {current.membership}
              </div>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-4 mt-8">
          <button
            type="button"
            onClick={prev}
            className="w-11 h-11 rounded-full border border-white/15 bg-[#141518] hover:bg-white text-white hover:text-black transition-all shadow-md flex items-center justify-center"
            aria-label="Previous Testimonial"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-1.5">
            {TESTIMONIALS.map((_, idx) => (
              <button
                type="button"
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className="p-2 flex items-center justify-center rounded-full"
                aria-label={`Show testimonial slide ${idx + 1} of ${TESTIMONIALS.length}`}
                aria-pressed={currentIndex === idx}
              >
                <span
                  className={`block h-2.5 rounded-full transition-all duration-300 ${
                    currentIndex === idx ? 'w-8 bg-[#D7FF36]' : 'w-2.5 bg-white/30'
                  }`}
                />
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={next}
            className="w-11 h-11 rounded-full border border-white/15 bg-[#141518] hover:bg-white text-white hover:text-black transition-all shadow-md flex items-center justify-center"
            aria-label="Next Testimonial"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Direct Link to View Full Transformations Gallery */}
        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <span className="text-sm text-white/75 font-medium">
            Looking for authentic before &amp; after comparison photos?
          </span>
          <button
            type="button"
            onClick={handleGoToTransformations}
            className="px-8 py-4 rounded-full text-xs font-black uppercase tracking-wider shadow-lg transition-all flex items-center gap-2 bg-[#D7FF36] hover:bg-white text-[#080808]"
          >
            <span>View Before &amp; After Photo Gallery</span>
            <ChevronRight className="w-4 h-4 stroke-[3]" />
          </button>
        </div>
      </div>
    </section>
  );
}
