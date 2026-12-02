import React, { useState, useId } from 'react';
import { ArrowUpRight, MapPin, Phone, Mail, Clock, Check, X, Shield, Instagram } from 'lucide-react';
import { CLUB_INFO } from '../../data/clubData';
import NativeDialog from '../ui/NativeDialog';
import { submitInquiry, hasInquiryWebhook, buildMailtoUrl } from '../../utils/inquiryTransport';

const POLICY_DOCS = {
  privacy: {
    title: 'Privacy Policy',
    subtitle: 'Data & Inquiry Handling • Trending Fitness Moinabad',
    paragraphs: [
      'This website does not store personal form submissions in a website database or sell visitor contact data to third parties.',
      'When you submit a Tour, Session, or Club Dispatch inquiry, the details you type (such as name, phone number, or email) are formatted locally in your browser into an explicit message link for WhatsApp or email so you can review and choose whether to send it directly to Coach Akshay.',
      'For questions regarding any message sent to the club, contact angallaakshay@gmail.com or +91 7032939819.',
    ],
  },
  terms: {
    title: 'Member Terms of Charter',
    subtitle: 'Club Access & Membership Rules • Rajput Haveli',
    paragraphs: [
      'Membership fees paid across 1-Month, 3-Month, 6-Month, 12-Month, or 1:1 Personal Training plans are non-refundable and non-transferable.',
      'All members are expected to use proper lifting hygiene, re-rack free weights after sets, wear clean athletic footwear on the floor, and follow safety instructions given by Coach Akshay and coaching staff.',
      'Access hours run Monday–Saturday 05:00–22:30 and Sunday 06:30–21:00 at 2nd Floor, Rajput Haveli, Moinabad.',
    ],
  },
  medical: {
    title: 'Health & Medical Disclaimer',
    subtitle: 'Safe Strength & Conditioning Guidelines',
    paragraphs: [
      'Resistance training, Olympic lifting, and high-intensity metabolic conditioning involve physical exertion. Participants should consult a qualified physician before beginning any new exercise or dietary protocol, particularly if managing cardiovascular, metabolic, joint, or spinal conditions.',
      'All workouts, loads, and regressions at Trending Fitness are adapted to your readiness during floor screening; stop exercising immediately and notify Coach Akshay if you experience dizziness, sharp pain, or shortness of breath.',
      'General nutrition templates and diet discussions on the floor support training recovery and do not replace medical advice.',
    ],
  },
};

export default function Footer({ onOpenTourModal, onNavigate, onScrollTo }) {
  const [email, setEmail] = useState('');
  const [dispatchPrepared, setDispatchPrepared] = useState(false);
  const [dispatchMode, setDispatchMode] = useState('whatsapp');
  const [dispatchError, setDispatchError] = useState('');
  const [activePolicyKey, setActivePolicyKey] = useState(null);

  const dispatchInputId = useId();
  const policyTitleId = useId();

  const buildDispatchMessage = (userEmail) =>
    `*Club Dispatch Request - Trending Fitness*\n\n*Email:* ${userEmail}\n\n_Please add me to club updates, class schedule announcements, and event clinics._`;

  const handleDispatchSubmit = async (e) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned) return;
    setDispatchError('');
    try {
      const msg = buildDispatchMessage(cleaned);
      const res = await submitInquiry({
        type: 'club_dispatch',
        fields: { email: cleaned },
        whatsappMessage: msg,
        emailSubject: 'Trending Fitness Club Dispatch Updates Request',
        emailBody: `Please add ${cleaned} to Trending Fitness club updates and clinic schedules.`,
      });
      setDispatchMode(res.mode);
      setDispatchPrepared(true);
      setTimeout(() => setDispatchPrepared(false), 8000);
    } catch {
      setDispatchError('Could not reach dispatch webhook. Please use WhatsApp or Email below.');
    }
  };

  const handleNavClick = (pageId) => {
    if (onNavigate) onNavigate(pageId);
  };

  const handleSectionClick = (sectionId) => {
    if (onScrollTo) {
      onScrollTo(sectionId);
    } else if (onNavigate) {
      onNavigate('home');
    }
  };

  const activePolicy = activePolicyKey ? POLICY_DOCS[activePolicyKey] : null;

  return (
    <footer className="bg-[#080808] text-white/80 text-sm font-normal pt-20 pb-12 relative overflow-hidden border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 pb-16 border-b border-white/15">

          {/* Brand & Narrative */}
          <div className="lg:col-span-4 space-y-6">
            <button
              type="button"
              onClick={() => handleNavClick('home')}
              aria-label="Trending Fitness Home"
              className="inline-flex items-center gap-3 text-left group min-h-11 py-1"
            >
              <img
                src="/images/brand/trending-fitness-crest.webp"
                alt=""
                aria-hidden="true"
                width="595"
                height="404"
                loading="lazy"
                decoding="async"
                className="h-11 sm:h-12 w-auto shrink-0"
              />
              <img
                src="/images/brand/trending-fitness-wordmark.webp"
                alt="Trending Fitness — Stronger Today, Better Tomorrow"
                width="972"
                height="208"
                loading="lazy"
                decoding="async"
                className="h-10 sm:h-12 w-auto max-w-[230px] sm:max-w-[260px] object-contain"
              />
            </button>

            <p className="font-normal text-sm leading-relaxed max-w-sm text-white/75">
              An uncompromising athletic training club combining competitive strength biomechanics, dedicated coaching under Coach Akshay, and structured conditioning.
            </p>

            <div className="space-y-2 pt-2 text-xs">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-[#D7FF36]" aria-hidden="true" />
                <div className="space-y-0.5">
                  <span className="font-medium text-white/90 leading-snug block">{CLUB_INFO.address}</span>
                  <a
                    href={CLUB_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 min-h-8 py-1.5 text-xs font-bold text-[#D7FF36] hover:underline"
                  >
                    <span>Open in Google Maps</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 shrink-0 text-[#D7FF36]" aria-hidden="true" />
                <a
                  href={`https://wa.me/${CLUB_INFO.whatsappRaw}?text=${encodeURIComponent('Hello Coach Akshay, I would like to enquire about membership at Trending Fitness.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-white hover:text-[#D7FF36] transition-colors inline-flex flex-wrap items-center gap-2 min-h-8 py-1"
                >
                  <span>Coach Mobile: {CLUB_INFO.phone}</span>
                  <span className="text-[11px] uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#D7FF36]/15 text-[#D7FF36] border border-[#D7FF36]/35 font-extrabold">
                    WhatsApp Direct
                  </span>
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 shrink-0 text-[#D7FF36]" aria-hidden="true" />
                <a
                  href={`mailto:${CLUB_INFO.email}?subject=${encodeURIComponent('Trending Fitness Inquiry')}`}
                  className="font-medium text-white/85 hover:text-[#D7FF36] transition-colors inline-flex items-center min-h-8 py-1.5"
                >
                  Coach Email: {CLUB_INFO.email}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Instagram className="w-4 h-4 shrink-0 text-[#D7FF36]" aria-hidden="true" />
                <a
                  href={CLUB_INFO.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-white/90 hover:text-[#D7FF36] transition-colors inline-flex items-center gap-1.5 min-h-8 py-1.5"
                  aria-label="Follow Trending Fitness on Instagram (@akshay_trending_fitness)"
                >
                  <span>Instagram: {CLUB_INFO.instagramHandle}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#D7FF36]" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Quick Pages & Showcase */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-display font-black text-sm uppercase tracking-widest text-white">
              Special Pages
            </h2>
            <ul className="space-y-1 font-medium text-xs text-white/75">
              <li>
                <button
                  type="button"
                  onClick={() => handleNavClick('transformations')}
                  className="hover:text-white transition-colors text-left font-bold inline-flex items-center gap-1.5 text-[#D7FF36] min-h-8 py-1.5"
                >
                  <span>Client Transformations</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNavClick('about-trainer')}
                  className="hover:text-white transition-colors text-left font-bold inline-flex items-center gap-1.5 text-[#D7FF36] min-h-8 py-1.5"
                >
                  <span>Meet Coach Akshay</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </li>
              <li>
                <button type="button" onClick={() => handleSectionClick('facilities')} className="hover:text-white transition-colors text-left inline-flex items-center min-h-8 py-1.5">
                  Strength Floor
                </button>
              </li>
              <li>
                <button type="button" onClick={() => handleSectionClick('facilities')} className="hover:text-white transition-colors text-left inline-flex items-center min-h-8 py-1.5">
                  Conditioning Deck
                </button>
              </li>
              <li>
                <button type="button" onClick={() => handleSectionClick('schedule')} className="hover:text-white transition-colors text-left inline-flex items-center min-h-8 py-1.5">
                  Small-Group Clinics
                </button>
              </li>
            </ul>
          </div>

          {/* Memberships */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-display font-black text-sm uppercase tracking-widest text-white">
              Privileges
            </h2>
            <ul className="space-y-1 font-medium text-xs text-white/75">
              <li>
                <button type="button" onClick={() => handleSectionClick('membership')} className="hover:text-white transition-colors text-left inline-flex items-center min-h-8 py-1.5">
                  Club Access (from ₹2,000)
                </button>
              </li>
              <li>
                <button type="button" onClick={() => handleSectionClick('membership')} className="hover:text-white transition-colors text-left inline-flex items-center min-h-8 py-1.5">
                  Personal Training (₹7,000)
                </button>
              </li>
              <li>
                <button type="button" onClick={() => handleSectionClick('membership')} className="hover:text-white transition-colors text-left inline-flex items-center min-h-8 py-1.5">
                  Quarterly &amp; Semi-Annual
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onOpenTourModal('Schedule Private Tour')} className="hover:text-white transition-colors text-left inline-flex items-center min-h-8 py-1.5">
                  Schedule Private Tour
                </button>
              </li>
              <li>
                <a
                  href={`https://wa.me/${CLUB_INFO.whatsappRaw}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors font-bold inline-flex items-center gap-1 text-[#D7FF36] min-h-8 py-1.5"
                >
                  <span>Direct WhatsApp Desk</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
            </ul>
          </div>

          {/* Club Dispatch Request */}
          <div className="lg:col-span-4 space-y-4">
            <h2 className="font-display font-black text-sm uppercase tracking-widest text-white">
              Club Dispatch
            </h2>
            <p className="text-xs font-normal text-white/75 leading-relaxed">
              Request masterclass schedules, coaching clinic announcements, and open training slots directly via WhatsApp.
            </p>

            <form onSubmit={handleDispatchSubmit} className="space-y-2.5">
              <label htmlFor={dispatchInputId} className="sr-only">
                Email address for Club Dispatch request
              </label>
              <div className="flex gap-2">
                <input
                  id={dispatchInputId}
                  name="dispatchEmail"
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address..."
                  required
                  className="w-full px-4 py-2.5 rounded-full text-base sm:text-sm transition-colors font-medium bg-[#141518] border border-white/20 text-white placeholder-white/50 focus:border-[#D7FF36]"
                />
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-full font-black text-xs uppercase tracking-wider transition-all shrink-0 flex items-center gap-1.5 bg-[#D7FF36] hover:bg-white text-[#080808] shadow-md"
                >
                  <span>Request</span>
                  <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                </button>
              </div>
              <p className="text-xs text-white/65 leading-relaxed">
                {hasInquiryWebhook()
                  ? 'Submits your email request directly to Coach Akshay.'
                  : 'Opens WhatsApp with your email pre-filled so Coach Akshay can include you in clinic updates.'}{' '}
                <a
                  href={buildMailtoUrl(
                    'Trending Fitness Club Dispatch Updates',
                    `Please add ${email.trim() || 'my email'} to Trending Fitness updates.`
                  )}
                  className="text-[#D7FF36] font-semibold hover:underline"
                >
                  Send via Email instead
                </a>
              </p>

              {dispatchError && (
                <p role="alert" className="text-xs text-amber-300 font-semibold">
                  {dispatchError}
                </p>
              )}

              {dispatchPrepared && (
                <div className="text-xs font-bold flex items-center gap-1.5 text-[#D7FF36]" role="status">
                  <Check className="w-4 h-4 shrink-0" />
                  <span>
                    {dispatchMode === 'webhook'
                      ? 'Request received — Coach Akshay will include you in club updates.'
                      : 'WhatsApp request opened — send the message to finish requesting updates.'}
                  </span>
                </div>
              )}
            </form>

            <div className="pt-2">
              <div className="flex items-center gap-2 text-xs text-white/80">
                <Clock className="w-4 h-4 text-[#D7FF36] shrink-0" aria-hidden="true" />
                <span>{CLUB_INFO.hours.weekdays} | {CLUB_INFO.hours.weekends}</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Legal */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/70">
          <div className="font-normal">
            &copy; {new Date().getFullYear()} {CLUB_INFO.name}. All Rights Reserved.
          </div>
          <div className="flex flex-wrap items-center justify-center gap-6 font-medium">
            <button
              type="button"
              onClick={() => setActivePolicyKey('privacy')}
              className="hover:text-[#D7FF36] underline-offset-4 hover:underline transition-colors min-h-8 py-1.5 inline-flex items-center"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setActivePolicyKey('terms')}
              className="hover:text-[#D7FF36] underline-offset-4 hover:underline transition-colors min-h-8 py-1.5 inline-flex items-center"
            >
              Member Terms of Charter
            </button>
            <button
              type="button"
              onClick={() => setActivePolicyKey('medical')}
              className="hover:text-[#D7FF36] underline-offset-4 hover:underline transition-colors min-h-8 py-1.5 inline-flex items-center"
            >
              Health &amp; Medical Disclaimer
            </button>
          </div>
        </div>
      </div>

      {/* Club Policy Modal */}
      <NativeDialog
        isOpen={Boolean(activePolicy)}
        onClose={() => setActivePolicyKey(null)}
        labelledBy={policyTitleId}
        className="max-w-lg w-full bg-[#141518] border border-white/20 rounded-3xl p-6 sm:p-8 shadow-2xl text-white"
      >
        {activePolicy && (
          <div className="space-y-5">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/15">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#D7FF36]">
                  <Shield className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{activePolicy.subtitle}</span>
                </div>
                <h2 id={policyTitleId} className="font-display font-black text-2xl sm:text-3xl text-white uppercase tracking-tight">
                  {activePolicy.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActivePolicyKey(null)}
                className="w-10 h-10 rounded-full border border-white/20 text-white hover:bg-white/10 flex items-center justify-center shrink-0"
                aria-label="Close policy dialog"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-sm text-white/80 leading-relaxed font-normal">
              {activePolicy.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setActivePolicyKey(null)}
                className="px-6 py-2.5 rounded-full bg-[#D7FF36] hover:bg-white text-[#080808] font-black text-xs uppercase tracking-wider transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </NativeDialog>
    </footer>
  );
}
