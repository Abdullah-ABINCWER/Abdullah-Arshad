import { FormEvent, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Copy } from 'lucide-react';
import { BRAND } from '../data/siteContent';
import { ContactFormFields, validateContactForm } from '../utils/platformLogic';

const INITIAL_FIELDS: ContactFormFields = {
  name: '',
  email: '',
  topic: 'General Inquiry',
  message: '',
};

export function ContactPage() {
  const [fields, setFields] = useState<ContactFormFields>(INITIAL_FIELDS);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormFields, string>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const result = validateContactForm(fields);
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }
    setErrors({});
    setSubmitted(true);
    setCopied(false);
  };

  const formattedNote = `Topic: ${fields.topic}\nFrom: ${fields.name.trim()} (${fields.email.trim()})\n\n${fields.message.trim()}`;

  const handleCopyDraft = async () => {
    try {
      await navigator.clipboard.writeText(formattedNote);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="bg-[#151B22] text-[#F0F2F4]">
      <section className="bg-[#101923] pt-28 pb-16 sm:pb-20 border-b border-[#283542]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-4">
          <p className="font-mono text-xs tracking-wider uppercase text-[#72C9E8]">
            Notes & Collaboration
          </p>
          <h1 className="font-display text-4xl sm:text-6xl font-bold leading-[1.04] tracking-tight max-w-3xl">
            Draft a note or reach linked platforms.
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-[#A8B1BB] max-w-2xl">
            No fabricated personal contact addresses are displayed here. Use the local note composer below to structure a message cleanly or attach a direct contact channel in siteContent.ts later.
          </p>
        </div>
      </section>

      <section className="py-18 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3 border-b border-[#283542] pb-6">
              <p className="font-mono text-xs uppercase tracking-wider text-[#72C9E8]">
                Contact Slot Status
              </p>
              <p className="font-display text-2xl font-bold text-[#F0F2F4]">
                Direct Email Unconfigured
              </p>
              <p className="text-sm text-[#A8B1BB] leading-relaxed">
                This slot intentionally omits placeholder personal email addresses until Abdullah configures a preferred contact destination.
              </p>
            </div>

            <div className="space-y-4">
              <p className="font-mono text-xs uppercase tracking-wider text-[#72C9E8]">
                Platform Destinations
              </p>
              <div className="divide-y divide-[#283542] border-y border-[#283542]">
                {BRAND.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-4 flex items-center justify-between gap-4 text-sm text-[#F0F2F4] hover:text-[#72C9E8] transition-colors"
                  >
                    <span className="font-semibold">{social.label}</span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#A8B1BB]">
                      <span>{social.handle}</span>
                      <ArrowUpRight size={13} />
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#101923] border border-[#283542] p-6 sm:p-10">
            {submitted ? (
              <div className="bg-[#0B1118] border border-[#283542] p-7 sm:p-9 space-y-5">
                <div className="inline-flex items-center gap-2.5 text-[#72C9E8]">
                  <CheckCircle2 size={20} />
                  <span className="font-mono text-xs uppercase tracking-wider">
                    Draft Structured Locally
                  </span>
                </div>
                <h2 className="font-display text-3xl font-bold text-[#F0F2F4]">
                  Note formatted for {fields.name.trim()}.
                </h2>
                <pre className="p-4 bg-[#151B22] border border-[#283542] text-xs font-mono text-[#A8B1BB] whitespace-pre-wrap">
                  {formattedNote}
                </pre>
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="button"
                    onClick={handleCopyDraft}
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold bg-[#477DFF] text-[#F0F2F4] hover:bg-[#72C9E8] hover:text-[#101923] transition-colors whitespace-nowrap"
                  >
                    <Copy size={15} />
                    <span>{copied ? 'Copied to Clipboard' : 'Copy Formatted Note'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFields(INITIAL_FIELDS);
                    }}
                    className="px-5 py-3 text-sm font-semibold border border-[#283542] text-[#F0F2F4] hover:border-[#477DFF] transition-colors whitespace-nowrap"
                  >
                    Draft Another Note
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="space-y-1 border-b border-[#283542] pb-4">
                  <p className="font-mono text-xs uppercase tracking-wider text-[#72C9E8]">
                    Note Composer
                  </p>
                  <h2 className="font-display text-3xl font-bold">
                    Prepare Collaboration Note
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <label className="block space-y-1.5">
                    <span className="text-xs font-medium text-[#F0F2F4]">Name</span>
                    <input
                      type="text"
                      value={fields.name}
                      onChange={(e) => {
                        setFields((prev) => ({ ...prev, name: e.target.value }));
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="Your name"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#0B1118] border border-[#283542] text-[#F0F2F4] focus:border-[#477DFF]"
                    />
                    {errors.name && (
                      <span className="block text-xs text-[#E5A94C]">{errors.name}</span>
                    )}
                  </label>

                  <label className="block space-y-1.5">
                    <span className="text-xs font-medium text-[#F0F2F4]">Reply Email</span>
                    <input
                      type="email"
                      value={fields.email}
                      onChange={(e) => {
                        setFields((prev) => ({ ...prev, email: e.target.value }));
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      placeholder="you@domain.com"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#0B1118] border border-[#283542] text-[#F0F2F4] focus:border-[#477DFF]"
                    />
                    {errors.email && (
                      <span className="block text-xs text-[#E5A94C]">{errors.email}</span>
                    )}
                  </label>
                </div>

                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-[#F0F2F4]">Topic</span>
                  <select
                    value={fields.topic}
                    onChange={(e) => setFields((prev) => ({ ...prev, topic: e.target.value }))}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#0B1118] border border-[#283542] text-[#F0F2F4] focus:border-[#477DFF]"
                  >
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Roblox Development">Roblox Development</option>
                    <option value="Innovation & Physics">Innovation & Physics</option>
                    <option value="Creative Lab">Creative Lab</option>
                  </select>
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-[#F0F2F4]">Message</span>
                  <textarea
                    rows={5}
                    value={fields.message}
                    onChange={(e) => {
                      setFields((prev) => ({ ...prev, message: e.target.value }));
                      if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    placeholder="Share a note, feedback, or project idea..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#0B1118] border border-[#283542] text-[#F0F2F4] focus:border-[#477DFF] resize-y"
                  />
                  {errors.message && (
                    <span className="block text-xs text-[#E5A94C]">{errors.message}</span>
                  )}
                </label>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <span className="font-mono text-[11px] text-[#A8B1BB]">
                    Client-side validation · Zero server storage
                  </span>
                  <button
                    type="submit"
                    className="px-7 py-3 text-sm font-semibold bg-[#477DFF] text-[#F0F2F4] hover:bg-[#72C9E8] hover:text-[#101923] transition-colors whitespace-nowrap"
                  >
                    Format Note
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
