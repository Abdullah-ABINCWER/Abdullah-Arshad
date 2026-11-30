import { FormEvent, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { AlertCircle, ArrowUpRight, CheckCircle2, Loader2 } from 'lucide-react';
import { BRAND } from '../data/siteContent';
import {
  ContactFormFields,
  MAX_CONTACT_MESSAGE_LENGTH,
  MAX_CONTACT_NAME_LENGTH,
  MIN_CONTACT_MESSAGE_LENGTH,
  validateContactForm,
} from '../utils/platformLogic';
import { MOTION_TOKENS, SectionEyebrow } from '../components/MotionPrimitives';
import { DropdownOption, InteractiveDropdown } from '../components/InteractiveUI';

const INITIAL_FIELDS: ContactFormFields = {
  name: '',
  email: '',
  topic: 'General Inquiry',
  message: '',
};

const TOPIC_OPTIONS: DropdownOption[] = [
  { value: 'General Inquiry', label: 'General Inquiry', hint: 'Feedback, questions, or platform overview' },
  { value: 'Roblox Development', label: 'Roblox Development', hint: 'Systems, Studio & Rojo architecture' },
  { value: 'Innovation & Physics', label: 'Innovation & Physics', hint: 'Particle dynamics & cyclotron modeling' },
  { value: 'Creative Lab', label: 'Creative Lab', hint: 'Motion curves, VFX & branding' },
];

const SUCCESS_CONFIRMATION =
  'Your note has been submitted successfully. Thank you for reaching out.';
const FAILURE_NOTICE = 'Your note could not be submitted. Please try again later.';

export function ContactPage() {
  const prefersReduced = useReducedMotion();
  const [fields, setFields] = useState<ContactFormFields>(INITIAL_FIELDS);
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormFields, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [liveStatus, setLiveStatus] = useState('');

  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const emailInputRef = useRef<HTMLInputElement | null>(null);
  const messageInputRef = useRef<HTMLTextAreaElement | null>(null);

  const trimmedLength = fields.message.trim().length;
  const nearCharCap = trimmedLength >= Math.floor(MAX_CONTACT_MESSAGE_LENGTH * 0.9);
  const meetsMinLength = trimmedLength >= MIN_CONTACT_MESSAGE_LENGTH;

  const focusFirstError = (nextErrors: Partial<Record<keyof ContactFormFields, string>>) => {
    if (nextErrors.name) {
      nameInputRef.current?.focus();
    } else if (nextErrors.email) {
      emailInputRef.current?.focus();
    } else if (nextErrors.message) {
      messageInputRef.current?.focus();
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    setSubmitError(null);
    const result = validateContactForm(fields);
    if (!result.valid) {
      setErrors(result.errors);
      setLiveStatus('Please review the highlighted fields before sending feedback.');
      focusFirstError(result.errors);
      return;
    }

    setErrors({});
    setSubmitting(true);
    setLiveStatus('Sending feedback...');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: fields.name.trim(),
          email: fields.email.trim(),
          topic: fields.topic,
          message: fields.message.trim(),
          website: honeypot,
        }),
      });

      const payload = (await response.json().catch(() => null)) as {
        ok?: boolean;
        errors?: Partial<Record<keyof ContactFormFields, string>>;
      } | null;

      if (response.ok && payload?.ok === true) {
        setFields(INITIAL_FIELDS);
        setHoneypot('');
        setErrors({});
        setSubmitted(true);
        setLiveStatus(SUCCESS_CONFIRMATION);
        return;
      }

      if (payload?.errors) {
        setErrors(payload.errors);
        focusFirstError(payload.errors);
      }
      setSubmitError(FAILURE_NOTICE);
      setLiveStatus(FAILURE_NOTICE);
    } catch {
      setSubmitError(FAILURE_NOTICE);
      setLiveStatus(FAILURE_NOTICE);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#151B22] text-[#F0F2F4]">
      <div className="sr-only" aria-live="polite" role="status">
        {liveStatus}
      </div>

      <section className="bg-[#101923] bg-blueprint-grid pt-28 pb-16 sm:pb-20 border-b border-[#354452]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-4">
          <SectionEyebrow>Feedback &amp; Contact</SectionEyebrow>
          <h1 className="font-display text-4xl sm:text-6xl font-bold leading-[1.04] tracking-tight max-w-3xl">
            Send feedback or reach linked platforms.
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-[#A8B1BB] max-w-2xl">
            Share feedback, suggestions, project ideas, or general inquiries directly through the private form below without exposing personal contact addresses.
          </p>
        </div>
      </section>

      <section className="py-18 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3 border-b border-[#354452] pb-6">
              <p className="font-mono text-xs uppercase tracking-wider text-[#72C9E8]">
                Private Feedback Channel
              </p>
              <p className="font-display text-2xl font-bold text-[#F0F2F4]">
                Direct Inbox Delivery
              </p>
              <p className="text-sm text-[#A8B1BB] leading-relaxed">
                Submitted notes are validated and routed privately to Abdullah&apos;s inbox with your reply email attached so responses can be sent directly.
              </p>
            </div>

            <div className="space-y-4">
              <p className="font-mono text-xs uppercase tracking-wider text-[#72C9E8]">
                Platform Destinations
              </p>
              <div className="divide-y divide-[#354452] border-y border-[#354452]">
                {BRAND.socials.map((social) => {
                  const isRoblox = social.label === 'Roblox Creator';
                  const href = isRoblox
                    ? 'https://www.roblox.com/users/8327708510/profile'
                    : social.href;
                  const handle = isRoblox ? 'ABINCWER' : social.handle;
                  return (
                    <motion.a
                      key={social.label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileTap={prefersReduced ? undefined : { scale: 0.99 }}
                      className="group py-4 px-2 sm:-mx-2 flex items-center justify-between gap-4 text-sm text-[#F0F2F4] hover:bg-[#101923]/60 hover:text-[#72C9E8] transition-colors"
                    >
                      <span className="link-underline font-semibold">{social.label}</span>
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#A8B1BB] group-hover:text-[#72C9E8] transition-colors">
                        <span>{handle}</span>
                        <ArrowUpRight
                          size={13}
                          className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </span>
                    </motion.a>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="surface-architect lg:col-span-7 bg-[#101923] border border-[#354452] p-6 sm:p-10">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="submitted-card"
                  initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: MOTION_TOKENS.duration.ui, ease: MOTION_TOKENS.ease }}
                  className="surface-architect bg-[#0B1118] border border-[#354452] p-7 sm:p-9 space-y-5"
                >
                  <div className="inline-flex items-center gap-2.5 text-[#72C9E8]">
                    <CheckCircle2 size={20} />
                    <span className="font-mono text-xs uppercase tracking-wider">
                      Feedback Delivered
                    </span>
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#F0F2F4]">
                    {SUCCESS_CONFIRMATION}
                  </h2>
                  <p className="text-sm text-[#A8B1BB] leading-relaxed">
                    Your message and reply address have been forwarded privately.
                  </p>
                  <div className="pt-2">
                    <motion.button
                      type="button"
                      whileHover={prefersReduced ? undefined : { y: -1 }}
                      whileTap={prefersReduced ? undefined : { scale: 0.98, y: 1 }}
                      transition={{ duration: MOTION_TOKENS.duration.press }}
                      onClick={() => {
                        setSubmitted(false);
                        setSubmitError(null);
                        setLiveStatus('');
                      }}
                      className="interactive-press min-h-[44px] px-5 py-3 text-sm font-semibold border border-[#354452] bg-[#151B22] text-[#F0F2F4] hover:border-[#477DFF] hover:bg-[#202B36] hover:text-[#72C9E8] transition-colors whitespace-nowrap"
                    >
                      Send Another Feedback Note
                    </motion.button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="note-form"
                  onSubmit={handleSubmit}
                  noValidate
                  initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: MOTION_TOKENS.duration.ui, ease: MOTION_TOKENS.ease }}
                  className="space-y-6"
                >
                  <div className="space-y-1 border-b border-[#354452] pb-4">
                    <p className="font-mono text-xs uppercase tracking-wider text-[#72C9E8]">
                      Feedback Note
                    </p>
                    <h2 className="font-display text-3xl font-bold">
                      Send Feedback
                    </h2>
                  </div>

                  {/* Invisible spam honeypot field */}
                  <div className="sr-only" aria-hidden="true">
                    <label>
                      Website
                      <input
                        type="text"
                        name="website"
                        tabIndex={-1}
                        autoComplete="off"
                        value={honeypot}
                        onChange={(e) => setHoneypot(e.target.value)}
                      />
                    </label>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <label className="block space-y-1.5">
                      <span className="text-xs font-medium text-[#F0F2F4]">Name</span>
                      <input
                        ref={nameInputRef}
                        type="text"
                        autoComplete="name"
                        maxLength={MAX_CONTACT_NAME_LENGTH}
                        value={fields.name}
                        disabled={submitting}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-err' : 'contact-name-hint'}
                        onChange={(e) => {
                          setFields((prev) => ({ ...prev, name: e.target.value }));
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                          if (submitError) setSubmitError(null);
                        }}
                        placeholder="Your name"
                        className={`w-full px-3.5 py-2.5 text-sm bg-[#0B1118] border text-[#F0F2F4] transition-colors disabled:opacity-60 ${
                          errors.name
                            ? 'border-[#E5A94C] focus:border-[#E5A94C]'
                            : 'border-[#354452] hover:border-[#72C9E8]/60 focus:border-[#477DFF]'
                        }`}
                      />
                      <AnimatePresence mode="wait">
                        {errors.name ? (
                          <motion.span
                            key="name-error"
                            id="contact-name-err"
                            initial={prefersReduced ? false : { opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: MOTION_TOKENS.duration.fast }}
                            className="block text-xs text-[#E5A94C]"
                          >
                            {errors.name}
                          </motion.span>
                        ) : (
                          <span id="contact-name-hint" className="block text-[11px] text-[#A8B1BB]">
                            Minimum 2 characters.
                          </span>
                        )}
                      </AnimatePresence>
                    </label>

                    <label className="block space-y-1.5">
                      <span className="text-xs font-medium text-[#F0F2F4]">Reply Email</span>
                      <input
                        ref={emailInputRef}
                        type="email"
                        autoComplete="email"
                        maxLength={254}
                        value={fields.email}
                        disabled={submitting}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-err' : 'contact-email-hint'}
                        onChange={(e) => {
                          setFields((prev) => ({ ...prev, email: e.target.value }));
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                          if (submitError) setSubmitError(null);
                        }}
                        placeholder="you@domain.com"
                        className={`w-full px-3.5 py-2.5 text-sm bg-[#0B1118] border text-[#F0F2F4] transition-colors disabled:opacity-60 ${
                          errors.email
                            ? 'border-[#E5A94C] focus:border-[#E5A94C]'
                            : 'border-[#354452] hover:border-[#72C9E8]/60 focus:border-[#477DFF]'
                        }`}
                      />
                      <AnimatePresence mode="wait">
                        {errors.email ? (
                          <motion.span
                            key="email-error"
                            id="contact-email-err"
                            initial={prefersReduced ? false : { opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: MOTION_TOKENS.duration.fast }}
                            className="block text-xs text-[#E5A94C]"
                          >
                            {errors.email}
                          </motion.span>
                        ) : (
                          <span id="contact-email-hint" className="block text-[11px] text-[#A8B1BB]">
                            Used only so Abdullah can reply to your note.
                          </span>
                        )}
                      </AnimatePresence>
                    </label>
                  </div>

                  <InteractiveDropdown
                    label="Topic"
                    options={TOPIC_OPTIONS}
                    value={fields.topic}
                    disabled={submitting}
                    onChange={(nextTopic) => {
                      setFields((prev) => ({ ...prev, topic: nextTopic }));
                      if (submitError) setSubmitError(null);
                    }}
                  />

                  <label className="block space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-medium text-[#F0F2F4]">Message</span>
                      <span
                        className={`font-mono text-[11px] tabular-nums transition-colors ${
                          nearCharCap
                            ? 'text-[#E5A94C]'
                            : meetsMinLength
                              ? 'text-[#72C9E8]'
                              : 'text-[#A8B1BB]'
                        }`}
                      >
                        {trimmedLength} / {MAX_CONTACT_MESSAGE_LENGTH} ·{' '}
                        {meetsMinLength ? 'Ready' : `${MIN_CONTACT_MESSAGE_LENGTH} min`}
                      </span>
                    </div>
                    <textarea
                      ref={messageInputRef}
                      rows={5}
                      maxLength={MAX_CONTACT_MESSAGE_LENGTH}
                      value={fields.message}
                      disabled={submitting}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-err' : 'contact-message-hint'}
                      onChange={(e) => {
                        setFields((prev) => ({ ...prev, message: e.target.value }));
                        if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                        if (submitError) setSubmitError(null);
                      }}
                      placeholder="Share feedback, suggestions, project ideas, or a general inquiry..."
                      className={`w-full px-3.5 py-2.5 text-sm bg-[#0B1118] border text-[#F0F2F4] resize-y transition-colors disabled:opacity-60 ${
                        errors.message
                          ? 'border-[#E5A94C] focus:border-[#E5A94C]'
                          : 'border-[#354452] hover:border-[#72C9E8]/60 focus:border-[#477DFF]'
                      }`}
                    />
                    <div className="h-[2px] w-full bg-[#151B22] overflow-hidden">
                      <div
                        className={`h-full transition-all duration-200 origin-left ${
                          nearCharCap
                            ? 'bg-[#E5A94C]'
                            : meetsMinLength
                              ? 'bg-[#72C9E8]'
                              : 'bg-[#477DFF]'
                        }`}
                        style={{
                          transform: `scaleX(${Math.min(1, trimmedLength / MIN_CONTACT_MESSAGE_LENGTH)})`,
                        }}
                      />
                    </div>
                    <AnimatePresence mode="wait">
                      {errors.message ? (
                        <motion.span
                          key="message-error"
                          id="contact-message-err"
                          initial={prefersReduced ? false : { opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: MOTION_TOKENS.duration.fast }}
                          className="block text-xs text-[#E5A94C]"
                        >
                          {errors.message}
                        </motion.span>
                      ) : (
                        <span id="contact-message-hint" className="block text-[11px] text-[#A8B1BB]">
                          Between {MIN_CONTACT_MESSAGE_LENGTH} and {MAX_CONTACT_MESSAGE_LENGTH} characters.
                        </span>
                      )}
                    </AnimatePresence>
                  </label>

                  <AnimatePresence>
                    {submitError && (
                      <motion.div
                        role="alert"
                        initial={prefersReduced ? false : { opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: MOTION_TOKENS.duration.fast }}
                        className="flex items-start justify-between gap-3 p-3.5 border border-[#E5A94C]/70 bg-[#0B1118] text-xs text-[#E5A94C]"
                      >
                        <div className="flex items-start gap-2.5">
                          <AlertCircle size={15} className="shrink-0 mt-0.5" />
                          <div className="space-y-0.5">
                            <p className="font-medium">{submitError}</p>
                            <p className="text-[11px] text-[#A8B1BB]">
                              Your entered details are preserved so you can retry immediately.
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <span className="font-mono text-[11px] text-[#A8B1BB]">
                      Validated submission · Private delivery
                    </span>
                    <motion.button
                      type="submit"
                      disabled={submitting}
                      whileHover={prefersReduced || submitting ? undefined : { y: -1 }}
                      whileTap={prefersReduced || submitting ? undefined : { scale: 0.98, y: 1 }}
                      transition={{ duration: MOTION_TOKENS.duration.press }}
                      className="interactive-press inline-flex items-center justify-center gap-2 min-h-[44px] px-7 py-3 text-sm font-semibold bg-[#477DFF] text-[#F0F2F4] hover:bg-[#72C9E8] hover:text-[#101923] disabled:opacity-55 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
                    >
                      {submitting && (
                        <Loader2
                          size={15}
                          className={prefersReduced ? '' : 'animate-spin'}
                          aria-hidden="true"
                        />
                      )}
                      <span>{submitting ? 'Sending Feedback...' : 'Send Feedback'}</span>
                    </motion.button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </div>
  );
}
