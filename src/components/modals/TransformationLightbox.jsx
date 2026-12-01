import React, { useState, useEffect, useId, useRef } from 'react';
import { X, ArrowUpRight } from 'lucide-react';
import NativeDialog from '../ui/NativeDialog';

/**
 * Shared accessible lightbox for side-by-side transformation images
 * featuring a native <input type="range"> spotlight comparison slider.
 */
export default function TransformationLightbox({
  item,
  onClose,
  onStartJourney,
  subtitleSuffix = 'Trending Fitness • Rajput Haveli, Moinabad',
  milestoneLabel = 'Milestone',
  ctaLabel = 'Start Your Journey',
}) {
  const titleId = useId();
  const sliderId = useId();
  const sliderRef = useRef(null);

  const [spotlightMode, setSpotlightMode] = useState(false);
  const [splitPercent, setSplitPercent] = useState(50);

  useEffect(() => {
    setSpotlightMode(false);
    setSplitPercent(50);
  }, [item]);

  useEffect(() => {
    const el = sliderRef.current;
    if (!el) return;
    el.style.setProperty('--attr-min', '0');
    el.style.setProperty('--attr-max', '100');
    el.style.setProperty('--control-value', String(splitPercent));
  }, [splitPercent, spotlightMode, item]);

  return (
    <NativeDialog
      isOpen={Boolean(item)}
      onClose={onClose}
      labelledBy={titleId}
      className="max-w-4xl w-full bg-[#141518] border border-white/15 rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh] p-0 text-white"
    >
      {item && (
        <>
          <div className="flex items-center justify-between p-4 px-6 border-b border-white/10 bg-[#0E0F12] gap-4">
            <div>
              <h2 id={titleId} className="font-display font-black text-xl text-white uppercase tracking-tight">
                {item.displayLabel}
              </h2>
              <span className="text-xs text-[#D7FF36] font-bold uppercase tracking-wider">
                {subtitleSuffix}
              </span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setSpotlightMode((prev) => !prev)}
                aria-pressed={spotlightMode}
                className={`px-3.5 py-2 rounded-full text-xs font-extrabold uppercase tracking-wider border transition-colors ${
                  spotlightMode
                    ? 'bg-[#D7FF36] text-[#080808] border-[#D7FF36]'
                    : 'bg-white/5 text-white/85 border-white/20 hover:bg-white/10'
                }`}
              >
                {spotlightMode ? 'Full View' : 'Focus Slider'}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="w-10 h-10 rounded-full hover:bg-white/10 text-white transition-colors border border-white/15 flex items-center justify-center shrink-0"
                aria-label="Close transformation photo preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="p-4 bg-[#080808] flex flex-col items-center justify-center overflow-auto flex-1 gap-4">
            <div className="relative inline-block rounded-xl overflow-hidden shadow-lg max-h-[64vh]">
              <img
                src={item.image}
                alt={item.alt || item.displayLabel}
                className="max-h-[64vh] w-auto object-contain block"
              />

              {spotlightMode && (
                <>
                  {/* Dim overlay before divider to isolate progression comparison */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 bg-black/55 transition-[width] duration-75"
                    style={{ width: `${splitPercent}%` }}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 w-0.5 bg-[#D7FF36] shadow-[0_0_12px_rgba(215,255,54,0.9)]"
                    style={{ left: `${splitPercent}%` }}
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/80 text-white/90 text-[11px] font-bold uppercase tracking-wider border border-white/15"
                  >
                    Before
                  </span>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#D7FF36] text-[#080808] text-[11px] font-black uppercase tracking-wider"
                  >
                    After
                  </span>
                </>
              )}
            </div>

            {spotlightMode && (
              <div className="w-full max-w-md px-2 space-y-1">
                <div className="flex items-center justify-between text-xs text-white/80 font-semibold">
                  <label htmlFor={sliderId}>Comparison Focus Position</label>
                  <span className="text-[#D7FF36] tabular-nums">
                    {splitPercent}% After Focus
                  </span>
                </div>
                <input
                  ref={sliderRef}
                  id={sliderId}
                  type="range"
                  min="0"
                  max="100"
                  step="1"
                  value={splitPercent}
                  aria-valuetext={`${splitPercent}% comparison split`}
                  onChange={(e) => setSplitPercent(Number(e.target.value))}
                  className="tf-slider"
                />
              </div>
            )}
          </div>

          <div className="p-4 px-6 bg-[#141518] border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-sm text-white/80">
              <span className="font-bold text-white">{milestoneLabel}: </span>
              {item.verifiedProgress}
            </div>
            <button
              type="button"
              onClick={onStartJourney}
              className="px-5 py-2.5 rounded-full font-black text-xs uppercase tracking-wider transition-all flex items-center gap-1.5 shrink-0 bg-[#D7FF36] hover:bg-white text-[#080808] shadow-md"
            >
              <span>{ctaLabel}</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </>
      )}
    </NativeDialog>
  );
}
