import { FormEvent, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Mail } from 'lucide-react';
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

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const result = validateContactForm(fields);
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const mailtoHref = `mailto:${BRAND.email}?subject=${encodeURIComponent(
    `[${fields.topic}] Inquiry from ${fields.name.trim() || 'Website Visitor'}`
  )}&body=${encodeURIComponent(
    `${fields.message.trim()}\n\nReply-To: ${fields.email.trim()}`
  )}`;

  return (
    <div className="bg-[#F3F0E7] text-[#222822]">
      {/* ==================================================================== */}
      {/* HERO                                                                 */}
      {/* ==================================================================== */}
      <section className="bg-[#102B23] text-[#F3F0E7] pt-28 pb-16 sm:pb-20 border-b border-[#244B3D]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-4">
          <p className="font-mono text-xs tracking-wider uppercase text-[#D5B477]">
            07 · Contact
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl font-medium leading-[1.04] tracking-tight max-w-3xl">
            Let’s connect on ideas, systems, or creative builds.
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-[#DCD8CB] max-w-2xl">
            Open to thoughtful conversations around Roblox development, physics exploration, creative collaboration, and future interactive projects.
          </p>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* ASYMMETRIC CONTACT WORKSPACE                                         */}
      {/* ==================================================================== */}
      <section className="py-18 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Email & Socials */}
          <div className="lg:col-span-5 space-y-10">
            <div className="space-y-3 border-b border-[#C9C4B4] pb-8">
              <p className="font-mono text-xs uppercase tracking-wider text-[#193C30]">
                Direct Email
              </p>
              <a
                href={`mailto:${BRAND.email}`}
                className="font-serif text-2xl sm:text-3xl font-medium text-[#102B23] hover:text-[#193C30] hover:underline break-all inline-block"
              >
                {BRAND.email}
              </a>
              <p className="text-xs text-[#4A5349]">
                Editable address placeholder defined in src/data/siteContent.ts.
              </p>
            </div>

            <div className="space-y-4">
              <p className="font-mono text-xs uppercase tracking-wider text-[#193C30]">
                Profiles & Links
              </p>
              <div className="divide-y divide-[#C9C4B4] border-y border-[#C9C4B4]">
                {BRAND.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-4 flex items-center justify-between gap-4 text-sm text-[#102B23] hover:text-[#193C30] transition-colors"
                  >
                    <span className="font-medium">{social.label}</span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#4A5349]">
                      <span>{social.handle}</span>
                      <ArrowUpRight size={13} />
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Validated Inquiry Form */}
          <div className="lg:col-span-7 bg-[#DCD8CB] border border-[#B9B3A1] p-6 sm:p-10">
            {submitted ? (
              <div className="bg-[#F3F0E7] border border-[#C9C4B4] p-7 sm:p-9 space-y-5">
                <div className="inline-flex items-center gap-2.5 text-[#193C30]">
                  <CheckCircle2 size={20} />
                  <span className="font-mono text-xs uppercase tracking-wider">
                    Draft Validated Locally
                  </span>
                </div>
                <h2 className="font-serif text-3xl font-medium text-[#102B23]">
                  Ready to send from your email client, {fields.name.trim()}.
                </h2>
                <p className="text-sm leading-relaxed text-[#4A5349]">
                  This static platform validates inquiries directly in your browser without storing form entries on an external server. Click below to open your pre-filled draft addressed to{' '}
                  <span className="font-mono text-[#102B23]">{BRAND.email}</span>.
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium bg-[#102B23] text-[#F3F0E7] hover:bg-[#193C30] transition-colors whitespace-nowrap"
                  >
                    <Mail size={15} />
                    <span>Open Email Draft</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFields(INITIAL_FIELDS);
                    }}
                    className="px-5 py-3 text-sm font-medium border border-[#B9B3A1] text-[#222822] hover:border-[#102B23] transition-colors whitespace-nowrap"
                  >
                    Compose Another Note
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="space-y-1 border-b border-[#B9B3A1] pb-4">
                  <p className="font-mono text-xs uppercase tracking-wider text-[#193C30]">
                    Send a Note
                  </p>
                  <h2 className="font-serif text-3xl font-medium text-[#102B23]">
                    Direct Message Composer
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <label className="block space-y-1.5">
                    <span className="text-xs font-medium text-[#222822]">Name</span>
                    <input
                      type="text"
                      value={fields.name}
                      onChange={(e) => {
                        setFields((prev) => ({ ...prev, name: e.target.value }));
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="Your name"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F3F0E7] border border-[#B9B3A1] text-[#222822] focus:border-[#102B23]"
                    />
                    {errors.name && (
                      <span className="block text-xs text-[#8B261D]">{errors.name}</span>
                    )}
                  </label>

                  <label className="block space-y-1.5">
                    <span className="text-xs font-medium text-[#222822]">Email</span>
                    <input
                      type="email"
                      value={fields.email}
                      onChange={(e) => {
                        setFields((prev) => ({ ...prev, email: e.target.value }));
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F3F0E7] border border-[#B9B3A1] text-[#222822] focus:border-[#102B23]"
                    />
                    {errors.email && (
                      <span className="block text-xs text-[#8B261D]">{errors.email}</span>
                    )}
                  </label>
                </div>

                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-[#222822]">Topic</span>
                  <select
                    value={fields.topic}
                    onChange={(e) => setFields((prev) => ({ ...prev, topic: e.target.value }))}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F3F0E7] border border-[#B9B3A1] text-[#222822] focus:border-[#102B23]"
                  >
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Roblox Development">Roblox Development</option>
                    <option value="Science & Cyclotron Study">Science & Cyclotron Study</option>
                    <option value="Creative Collaboration">Creative Collaboration</option>
                  </select>
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-[#222822]">Message</span>
                  <textarea
                    rows={5}
                    value={fields.message}
                    onChange={(e) => {
                      setFields((prev) => ({ ...prev, message: e.target.value }));
                      if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    placeholder="Share a question, feedback, or collaboration idea..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F3F0E7] border border-[#B9B3A1] text-[#222822] focus:border-[#102B23] resize-y"
                  />
                  {errors.message && (
                    <span className="block text-xs text-[#8B261D]">{errors.message}</span>
                  )}
                </label>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <span className="font-mono text-[11px] text-[#4A5349]">
                    Validated client-side · Prepares clean email draft
                  </span>
                  <button
                    type="submit"
                    className="px-7 py-3 text-sm font-medium bg-[#102B23] text-[#F3F0E7] hover:bg-[#193C30] transition-colors whitespace-nowrap"
                  >
                    Prepare Message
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
