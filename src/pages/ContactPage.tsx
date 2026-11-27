import { FormEvent, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { BRAND } from '../data/siteContent';
import { Reveal } from '../components/MotionPrimitives';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Collaboration');
  const [message, setMessage] = useState('');

  const [errors, setErrors] = useState<FormErrors>({});
  const [validatedDraft, setValidatedDraft] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (message.trim().length < 10) {
      next.message = 'Please include a brief message (at least 10 characters).';
    }
    return next;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setValidatedDraft(null);
      return;
    }

    const formatted = [
      `To: ${BRAND.email}`,
      `Subject: [${topic}] Message from ${name.trim()}`,
      `Reply-To: ${email.trim()}`,
      '',
      message.trim(),
    ].join('\n');

    setValidatedDraft(formatted);
  };

  const handleOpenMailto = () => {
    const subject = encodeURIComponent(`[${topic}] Message from ${name.trim()}`);
    const body = encodeURIComponent(
      `From: ${name.trim()} (${email.trim()})\n\n${message.trim()}`
    );
    window.location.href = `mailto:${BRAND.email}?subject=${subject}&body=${body}`;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(BRAND.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      window.location.href = `mailto:${BRAND.email}`;
    }
  };

  const handleCopyDraft = async () => {
    if (!validatedDraft) return;
    try {
      await navigator.clipboard.writeText(validatedDraft);
      setCopiedDraft(true);
      window.setTimeout(() => setCopiedDraft(false), 2500);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  return (
    <div className="pt-28 pb-24 bg-[#F4F1E8] text-[#242923]">
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        <Reveal className="pb-12 border-b border-[#DEDCCF] max-w-3xl space-y-4">
          <p className="text-xs font-medium text-[#486B56]">
            Correspondence
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-[#102820]">
            Get in Touch
          </h1>
          <p className="text-base leading-relaxed text-[#3F463D]">
            Whether you want to discuss a project, share a thought on technology and craft, or explore a collaboration, feel free to write directly or prepare a message below.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Direct Channels */}
          <Reveal className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <p className="text-xs font-medium text-[#486B56]">Direct Email</p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${BRAND.email}`}
                  className="inline-flex items-center gap-2 text-base font-medium text-[#102820] hover:text-[#173D32] transition-colors"
                >
                  <Mail size={17} className="text-[#486B56]" />
                  <span>{BRAND.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#242923] bg-[#EAE6DA] border border-[#DEDCCF] rounded-md hover:border-[#173D32] transition-colors whitespace-nowrap shrink-0"
                >
                  {copiedEmail ? (
                    <>
                      <Check size={13} className="text-[#173D32]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={13} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <p className="text-xs text-[#525A4E]">
                Editable email placeholder — update in src/data/siteContent.ts.
              </p>
            </div>

            <div className="pt-6 border-t border-[#DEDCCF] space-y-3">
              <p className="text-xs font-medium text-[#486B56]">Profiles</p>
              <div className="divide-y divide-[#DEDCCF]">
                {BRAND.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3 flex items-center justify-between text-sm text-[#242923] hover:text-[#173D32] transition-colors"
                  >
                    <span className="font-medium">{social.label}</span>
                    <span className="inline-flex items-center gap-1.5 text-xs text-[#525A4E]">
                      <span>{social.handle}</span>
                      <ArrowUpRight size={14} />
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Validated Static-Honest Contact Composer */}
          <Reveal delay={0.08} className="lg:col-span-7 bg-[#EAE6DA] border border-[#DEDCCF] rounded-lg p-6 sm:p-9">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-[#242923] mb-2"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.name)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F4F1E8] text-[#242923] border border-[#CECBB9] rounded-md placeholder:text-[#788074] focus:border-[#173D32] focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-[#8C2D19]" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-[#242923] mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="you@domain.com"
                    aria-invalid={Boolean(errors.email)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F4F1E8] text-[#242923] border border-[#CECBB9] rounded-md placeholder:text-[#788074] focus:border-[#173D32] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-[#8C2D19]" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-topic"
                  className="block text-xs font-medium text-[#242923] mb-2"
                >
                  Topic
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F4F1E8] text-[#242923] border border-[#CECBB9] rounded-md focus:border-[#173D32] focus:outline-none"
                >
                  <option value="Collaboration">Project Collaboration</option>
                  <option value="Engineering Inquiry">Engineering & Architecture</option>
                  <option value="Creative Experiment">Experiments & Interactive Work</option>
                  <option value="General Note">General Correspondence</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-[#242923] mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  placeholder="Share a bit about what you are working on or would like to discuss."
                  aria-invalid={Boolean(errors.message)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F4F1E8] text-[#242923] border border-[#CECBB9] rounded-md placeholder:text-[#788074] focus:border-[#173D32] focus:outline-none resize-y"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-[#8C2D19]" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-[#525A4E] max-w-xs">
                  Static site notice: this form validates locally and prepares your email draft without a server backend.
                </p>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-6 py-2.5 text-sm font-medium bg-[#173D32] text-[#F4F1E8] rounded-md hover:bg-[#102820] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Prepare Message</span>
                  <ArrowRight size={15} />
                </button>
              </div>
            </form>

            {validatedDraft && (
              <div
                role="status"
                className="mt-6 pt-6 border-t border-[#DEDCCF] space-y-4"
              >
                <p className="text-sm font-medium text-[#173D32]">
                  Your message is validated and ready to send via your email application:
                </p>
                <pre className="p-4 text-xs font-mono bg-[#F4F1E8] border border-[#DEDCCF] rounded-md overflow-x-auto text-[#242923] whitespace-pre-wrap">
                  {validatedDraft}
                </pre>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleOpenMailto}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium bg-[#173D32] text-[#F4F1E8] rounded-md hover:bg-[#102820] transition-colors whitespace-nowrap shrink-0"
                  >
                    <Mail size={14} />
                    <span>Open in Email App</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyDraft}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-[#242923] bg-[#F4F1E8] border border-[#CECBB9] rounded-md hover:border-[#173D32] transition-colors whitespace-nowrap shrink-0"
                  >
                    {copiedDraft ? <Check size={14} /> : <Copy size={14} />}
                    <span>{copiedDraft ? 'Draft Copied' : 'Copy Message'}</span>
                  </button>
                </div>
              </div>
            )}
          </Reveal>
        </div>
      </div>
    </div>
  );
}
