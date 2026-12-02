import React, { useState, useEffect, useId } from 'react';
import { X, Check, ArrowUpRight, Mail } from 'lucide-react';
import NativeDialog from '../ui/NativeDialog';
import { submitInquiry, hasInquiryWebhook, buildWhatsappUrl, buildMailtoUrl } from '../../utils/inquiryTransport';

const PRESET_INTEREST_OPTIONS = [
  { value: 'Private Tour & Walkthrough', label: 'Private Tour & Floor Walkthrough' },
  { value: '1:1 Consultation with Coach Akshay', label: '1:1 Consultation with Coach Akshay' },
  { value: 'Annual Membership (₹14,000)', label: 'Annual Membership Privilege (₹14,000)' },
  { value: '6-Month Signature Membership (₹7,200)', label: '6-Month Signature Membership (₹7,200)' },
  { value: 'Personal Training Roster (₹7,000/mo)', label: 'Personal Training Roster (₹7,000/mo)' },
  { value: 'Corporate Executive Package', label: 'Corporate Executive Roster' },
];

export default function TourBookingModal({
  isOpen,
  onClose,
  defaultInterest = 'Private Tour & Walkthrough',
  defaultCoach = null,
}) {
  const titleId = useId();
  const nameId = useId();
  const phoneId = useId();
  const emailId = useId();
  const interestId = useId();
  const timeId = useId();
  const notesId = useId();

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    interest: defaultInterest,
    preferredTime: 'Early Morning (06:00 - 08:30)',
    notes: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submissionMode, setSubmissionMode] = useState('whatsapp');
  const [submitError, setSubmitError] = useState('');
  const [isSending, setIsSending] = useState(false);

  useEffect(() => {
    if (defaultCoach) {
      setFormData((prev) => ({
        ...prev,
        interest: `1:1 Consultation with ${defaultCoach.name}`,
      }));
    } else if (defaultInterest) {
      setFormData((prev) => ({
        ...prev,
        interest: defaultInterest,
      }));
    }
  }, [defaultInterest, defaultCoach]);

  const buildMessage = () =>
    [
      '*New Tour & Consultation Inquiry - Trending Fitness*',
      '',
      `*Name:* ${formData.name.trim()}`,
      `*Mobile:* ${formData.phone.trim()}`,
      `*Email:* ${formData.email.trim()}`,
      `*Primary Objective:* ${formData.interest}`,
      `*Preferred Time:* ${formData.preferredTime}`,
      formData.notes.trim() ? `*Notes:* ${formData.notes.trim()}` : null,
      '',
      '_I would like to schedule a private walkthrough and consultation with Coach Akshay at Rajput Haveli, Moinabad._',
    ]
      .filter(Boolean)
      .join('\n');

  const emailSubject = `Trending Fitness Tour Inquiry — ${formData.interest}`;
  const getEmailBody = () => buildMessage().replace(/\*/g, '').replace(/_/g, '');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    setIsSending(true);
    try {
      const result = await submitInquiry({
        type: 'tour_consultation',
        fields: formData,
        whatsappMessage: buildMessage(),
        emailSubject,
        emailBody: getEmailBody(),
      });
      setSubmissionMode(result.mode);
      setIsSubmitted(true);
    } catch (err) {
      setSubmitError('Direct submission could not reach the webhook. Use WhatsApp or Email below.');
    } finally {
      setIsSending(false);
    }
  };

  const handleResetAndClose = () => {
    setIsSubmitted(false);
    setSubmitError('');
    onClose();
  };

  return (
    <NativeDialog
      isOpen={isOpen}
      onClose={handleResetAndClose}
      labelledBy={titleId}
      className="max-w-xl w-full bg-[#080808] text-white border-2 border-white/15 rounded-[32px] p-6 sm:p-10 shadow-2xl"
    >
      <button
        type="button"
        onClick={handleResetAndClose}
        className="absolute top-5 right-5 w-11 h-11 rounded-full border border-white/20 text-white hover:bg-white/10 transition-colors flex items-center justify-center"
        aria-label="Close booking dialog"
      >
        <X className="w-5 h-5" />
      </button>

      {!isSubmitted ? (
        <div className="space-y-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 pr-12">
              <img
                src="/images/brand/trending-fitness-crest.webp"
                alt=""
                aria-hidden="true"
                width="595"
                height="404"
                decoding="async"
                className="h-6 sm:h-7 w-auto shrink-0"
              />
              <span className="inline-block px-3 py-1 rounded-full bg-[#D7FF36] text-[#080808] text-[10px] sm:text-xs font-extrabold uppercase tracking-wider border border-black/10 whitespace-nowrap">
                Private Consultation Inquiry
              </span>
            </div>
            <h2
              id={titleId}
              className="font-display font-black text-3xl sm:text-4xl text-white uppercase tracking-tight mt-2 pr-10"
            >
              SCHEDULE PRIVATE ACCESS.
            </h2>
            <p className="text-sm text-white/75 font-medium mt-1.5 leading-relaxed">
              Tour the facilities, consult with Coach Akshay, and explore our training floor at Rajput Haveli.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor={nameId} className="text-xs font-bold uppercase tracking-wider text-white/90 block">
                Full Name *
              </label>
              <input
                id={nameId}
                name="name"
                type="text"
                required
                autoComplete="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. Vikramaditya Sharma"
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white placeholder:text-white/50 text-base sm:text-sm transition-colors font-medium"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor={phoneId} className="text-xs font-bold uppercase tracking-wider text-white/90 block">
                  Phone Number *
                </label>
                <input
                  id={phoneId}
                  name="phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  inputMode="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="e.g. +91 98765 43210"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white placeholder:text-white/50 text-base sm:text-sm transition-colors font-medium"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor={emailId} className="text-xs font-bold uppercase tracking-wider text-white/90 block">
                  Email Address *
                </label>
                <input
                  id={emailId}
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  inputMode="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="e.g. vikram@domain.com"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white placeholder:text-white/50 text-base sm:text-sm transition-colors font-medium"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor={interestId} className="text-xs font-bold uppercase tracking-wider text-white/90 block">
                Primary Objective or Inquiry
              </label>
              <select
                id={interestId}
                name="interest"
                value={formData.interest}
                onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-[#141518] border border-white/15 text-white text-base sm:text-sm transition-colors font-medium"
              >
                {formData.interest &&
                  !PRESET_INTEREST_OPTIONS.some((opt) => opt.value === formData.interest) && (
                    <option value={formData.interest}>{formData.interest}</option>
                  )}
                {PRESET_INTEREST_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor={timeId} className="text-xs font-bold uppercase tracking-wider text-white/90 block">
                Preferred Time of Day
              </label>
              <select
                id={timeId}
                name="preferredTime"
                value={formData.preferredTime}
                onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-[#141518] border border-white/15 text-white text-base sm:text-sm transition-colors font-medium"
              >
                <option value="Early Morning (06:00 - 08:30)">Early Morning (06:00 - 08:30)</option>
                <option value="Mid Morning (08:30 - 11:30)">Mid Morning (08:30 - 11:30)</option>
                <option value="Afternoon (12:00 - 16:00)">Afternoon (12:00 - 16:00)</option>
                <option value="Evening (17:00 - 21:00)">Evening (17:00 - 21:00)</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor={notesId} className="text-xs font-bold uppercase tracking-wider text-white/90 block">
                Training Goals (Optional)
              </label>
              <textarea
                id={notesId}
                name="notes"
                rows={2}
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="Share current training background or goals..."
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white placeholder:text-white/50 text-base sm:text-sm transition-colors font-medium resize-y"
              />
            </div>

            <div className="pt-2">
              {submitError && (
                <p role="alert" className="text-xs text-amber-300 font-semibold mb-3 text-center">
                  {submitError}
                </p>
              )}
              <button
                type="submit"
                disabled={isSending}
                className="w-full py-4 rounded-full font-black text-sm uppercase tracking-wider shadow-xl transition-all flex items-center justify-center gap-2 bg-[#D7FF36] hover:bg-white text-[#080808] disabled:opacity-60"
              >
                <span>
                  {isSending
                    ? 'Sending Inquiry...'
                    : hasInquiryWebhook()
                      ? 'Submit Inquiry'
                      : 'Open WhatsApp Inquiry'}
                </span>
                <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
              </button>
              <div className="mt-2 flex justify-center">
                <a
                  href={buildMailtoUrl(emailSubject, getEmailBody())}
                  className="inline-flex items-center gap-1.5 min-h-8 py-1.5 px-2 text-xs font-bold text-[#D7FF36] hover:underline"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Prefer email? Send via Email App</span>
                </a>
              </div>
              <p className="text-xs text-white/65 text-center mt-2 font-normal leading-relaxed">
                {hasInquiryWebhook()
                  ? 'Submits your inquiry directly to Coach Akshay.'
                  : 'Opens WhatsApp with your details pre-filled in a message to Coach Akshay for you to review and send. No data is stored on this website.'}
              </p>
            </div>
          </form>
        </div>
      ) : (
        <div className="text-center py-8 space-y-6">
          <div className="w-16 h-16 rounded-full bg-[#D7FF36] flex items-center justify-center mx-auto text-[#080808] shadow-lg">
            <Check className="w-8 h-8 stroke-[3]" />
          </div>

          <div className="space-y-2">
            <h2 id={titleId} className="font-display font-black text-3xl uppercase tracking-tight text-white">
              {submissionMode === 'webhook' ? 'INQUIRY RECEIVED.' : 'WHATSAPP MESSAGE PREPARED.'}
            </h2>
            <p className="text-sm text-white/80 font-medium max-w-sm mx-auto leading-relaxed">
              Thank you, <strong className="text-[#D7FF36]">{formData.name}</strong>. Your inquiry for{' '}
              <span className="text-white font-bold">{formData.interest}</span>{' '}
              {submissionMode === 'webhook'
                ? 'has been sent to Coach Akshay.'
                : 'has been pre-filled in WhatsApp for you to review and send.'}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-white/5 border border-white/15 text-sm text-white max-w-sm mx-auto space-y-3">
            <p className="font-semibold text-white">Prefer to follow up directly?</p>
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <a
                href={buildWhatsappUrl(buildMessage())}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full font-black text-xs uppercase tracking-wider bg-[#D7FF36] hover:bg-white text-[#080808] transition-colors"
              >
                <span>Open WhatsApp Chat</span>
                <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
              </a>
              <a
                href={buildMailtoUrl(emailSubject, getEmailBody())}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full font-bold text-xs uppercase tracking-wider border border-white/20 text-white hover:bg-white/10 transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Send Email</span>
              </a>
            </div>
          </div>

          <button
            type="button"
            onClick={handleResetAndClose}
            className="px-6 py-3 rounded-full border border-white/20 text-xs uppercase font-bold tracking-wider text-white/80 hover:text-white hover:bg-white/10 transition-colors"
          >
            Close Window
          </button>
        </div>
      )}
    </NativeDialog>
  );
}
