import React, { useState, useId } from 'react';
import { X, Check, Clock, User, MapPin, Flame, ArrowUpRight, Mail } from 'lucide-react';
import NativeDialog from '../ui/NativeDialog';
import { submitInquiry, hasInquiryWebhook, buildWhatsappUrl, buildMailtoUrl } from '../../utils/inquiryTransport';

export default function ClassBookingModal({ isOpen, onClose, session }) {
  const titleId = useId();
  const nameId = useId();
  const phoneId = useId();

  const [athleteName, setAthleteName] = useState('');
  const [athletePhone, setAthletePhone] = useState('');
  const [isReady, setIsReady] = useState(false);
  const [submissionMode, setSubmissionMode] = useState('whatsapp');
  const [submitError, setSubmitError] = useState('');
  const [isSending, setIsSending] = useState(false);

  const buildSessionMessage = () => {
    if (!session) return '';
    return [
      '*Class Session Availability Inquiry - Trending Fitness*',
      '',
      `*Session:* ${session.name} (${session.type})`,
      `*Schedule:* ${session.day} at ${session.time}`,
      `*Coach:* ${session.instructor}`,
      `*Zone:* ${session.room}`,
      '',
      `*Name:* ${athleteName.trim()}`,
      `*Mobile:* ${athletePhone.trim()}`,
      '',
      '_Please let me know if a spot is available for this training block._',
    ].join('\n');
  };

  const emailSubject = session ? `Session Spot Inquiry: ${session.name} (${session.day} ${session.time})` : 'Session Spot Inquiry';
  const getEmailBody = () => buildSessionMessage().replace(/\*/g, '').replace(/_/g, '');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    setIsSending(true);
    try {
      const result = await submitInquiry({
        type: 'class_inquiry',
        fields: {
          sessionId: session?.id,
          sessionName: session?.name,
          day: session?.day,
          time: session?.time,
          athleteName: athleteName.trim(),
          athletePhone: athletePhone.trim(),
        },
        whatsappMessage: buildSessionMessage(),
        emailSubject,
        emailBody: getEmailBody(),
      });
      setSubmissionMode(result.mode);
      setIsReady(true);
    } catch {
      setSubmitError('Direct submission could not reach the webhook. Use WhatsApp or Email below.');
    } finally {
      setIsSending(false);
    }
  };

  const handleClose = () => {
    setIsReady(false);
    setSubmitError('');
    setAthleteName('');
    setAthletePhone('');
    onClose();
  };

  return (
    <NativeDialog
      isOpen={Boolean(isOpen && session)}
      onClose={handleClose}
      labelledBy={titleId}
      className="max-w-lg w-full bg-[#080808] text-white border-2 border-white/15 rounded-[32px] p-6 sm:p-10 shadow-2xl"
    >
      {session && (
        <>
          <button
            type="button"
            onClick={handleClose}
            className="absolute top-5 right-5 w-11 h-11 rounded-full border border-white/20 text-white hover:bg-white/10 transition-colors flex items-center justify-center"
            aria-label="Close session inquiry dialog"
          >
            <X className="w-5 h-5" />
          </button>

          {!isReady ? (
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
                  <span className="inline-block px-3 py-1 rounded-full bg-[#D7FF36] text-[#080808] text-[10px] sm:text-xs font-extrabold uppercase tracking-wider whitespace-nowrap">
                    WhatsApp Session Inquiry
                  </span>
                </div>
                <h2
                  id={titleId}
                  className="font-display font-black text-3xl uppercase tracking-tight text-white mt-2 pr-10"
                >
                  CHECK SPOT <span className="text-[#D7FF36]">AVAILABILITY.</span>
                </h2>
              </div>

              <div className="p-5 rounded-2xl bg-[#141518] border border-white/15 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display font-bold text-xl text-white uppercase tracking-tight">
                    {session.name}
                  </h3>
                  <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#080808] text-[#D7FF36] border border-white/15 shrink-0">
                    {session.type}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-white/80 font-medium">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#D7FF36] shrink-0" />
                    <span>{session.day} • {session.time}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-[#D7FF36] shrink-0" />
                    <span>{session.instructor}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#D7FF36] shrink-0" />
                    <span>{session.room}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Flame className="w-4 h-4 text-[#D7FF36] shrink-0" />
                    <span>{session.intensity} Intensity</span>
                  </div>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label htmlFor={nameId} className="text-xs font-bold uppercase tracking-wider text-white/90 block">
                    Athlete Name *
                  </label>
                  <input
                    id={nameId}
                    name="athleteName"
                    type="text"
                    required
                    autoComplete="name"
                    value={athleteName}
                    onChange={(e) => setAthleteName(e.target.value)}
                    placeholder="e.g. Rahul Mehta"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white placeholder:text-white/50 text-base sm:text-sm transition-colors font-medium"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor={phoneId} className="text-xs font-bold uppercase tracking-wider text-white/90 block">
                    Mobile / WhatsApp Contact *
                  </label>
                  <input
                    id={phoneId}
                    name="athletePhone"
                    type="tel"
                    required
                    autoComplete="tel"
                    inputMode="tel"
                    value={athletePhone}
                    onChange={(e) => setAthletePhone(e.target.value)}
                    placeholder="e.g. +91 98765 43210"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white placeholder:text-white/50 text-base sm:text-sm transition-colors font-medium"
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
                    className="w-full py-4 rounded-full font-black text-sm uppercase tracking-wider transition-all flex items-center justify-center gap-2 bg-[#D7FF36] hover:bg-white text-[#080808] disabled:opacity-60"
                  >
                    <span>
                      {isSending
                        ? 'Sending Request...'
                        : hasInquiryWebhook()
                          ? 'Submit Spot Request'
                          : 'Send Inquiry via WhatsApp'}
                    </span>
                    <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                  </button>
                  <div className="mt-2 flex justify-center">
                    <a
                      href={buildMailtoUrl(emailSubject, getEmailBody())}
                      className="inline-flex items-center gap-1.5 min-h-8 py-1.5 px-2 text-xs font-bold text-[#D7FF36] hover:underline"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Or send inquiry via Email App</span>
                    </a>
                  </div>
                  <p className="text-xs text-white/65 text-center mt-2 font-normal leading-relaxed">
                    {hasInquiryWebhook()
                      ? 'Sends your availability inquiry directly to Coach Akshay.'
                      : 'Opens a pre-filled WhatsApp message to Coach Akshay for manual review and spot confirmation.'}
                  </p>
                </div>
              </form>
            </div>
          ) : (
            <div className="text-center py-6 space-y-5">
              <div className="w-14 h-14 rounded-full bg-[#D7FF36] flex items-center justify-center mx-auto text-[#080808] shadow-lg">
                <Check className="w-7 h-7 stroke-[3]" />
              </div>

              <div className="space-y-2">
                <h2 id={titleId} className="font-display font-black text-2xl sm:text-3xl text-white uppercase tracking-tight">
                  {submissionMode === 'webhook' ? 'INQUIRY RECEIVED.' : 'INQUIRY READY TO SEND.'}
                </h2>
                <p className="text-sm text-white/80 font-normal max-w-sm mx-auto leading-relaxed">
                  Your availability request for <strong className="text-[#D7FF36]">{session.name}</strong> ({session.day}, {session.time}){' '}
                  {submissionMode === 'webhook'
                    ? 'was received. Coach Akshay will confirm your spot shortly.'
                    : 'has been opened in WhatsApp. Please send the message so Coach Akshay can confirm your spot.'}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white/5 border border-white/15 text-sm text-white max-w-sm mx-auto space-y-3">
                <p className="font-semibold text-white">Direct options:</p>
                <div className="flex flex-wrap items-center justify-center gap-2">
                  <a
                    href={buildWhatsappUrl(buildSessionMessage())}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full font-black text-xs uppercase tracking-wider bg-[#D7FF36] hover:bg-white text-[#080808] transition-colors"
                  >
                    <span>Open WhatsApp Chat</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <a
                    href={buildMailtoUrl(emailSubject, getEmailBody())}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full font-bold text-xs uppercase tracking-wider border border-white/20 text-white hover:bg-white/10 transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Email App</span>
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={handleClose}
                className="px-6 py-3 rounded-full bg-white/5 border border-white/20 text-xs uppercase tracking-wider text-white hover:bg-white/10 font-bold"
              >
                Back to Schedule
              </button>
            </div>
          )}
        </>
      )}
    </NativeDialog>
  );
}
