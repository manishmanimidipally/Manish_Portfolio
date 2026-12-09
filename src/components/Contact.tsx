import { FormEvent, useState } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { GitHubIcon, LeetCodeIcon, LinkedInIcon } from './Icons';
import { Reveal, SectionHeader } from './MotionPrimitives';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedMailto, setPreparedMailto] = useState<string | null>(null);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [copiedMessage, setCopiedMessage] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!values.name.trim() || values.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    if (!values.email.trim() || !EMAIL_REGEX.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!values.subject.trim() || values.subject.trim().length < 3) {
      next.subject = 'Please provide a brief subject.';
    }
    if (!values.message.trim() || values.message.trim().length < 10) {
      next.message = 'Please enter a message of at least 10 characters.';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setPreparedMailto(null);
      return;
    }

    const bodyText = [
      `Name: ${values.name.trim()}`,
      `Email: ${values.email.trim()}`,
      '',
      values.message.trim(),
    ].join('\n');

    const mailtoHref = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
      values.subject.trim()
    )}&body=${encodeURIComponent(bodyText)}`;

    setPreparedMailto(mailtoHref);
    setCopiedMessage(false);
  };

  const handleCopyField = async (field: 'email' | 'phone', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2500);
    } catch {
      // Clipboard API unavailable; mailto/tel links remain available
    }
  };

  const handleCopyPreparedMessage = async () => {
    const formatted = `To: ${PERSONAL_INFO.email}\nSubject: ${values.subject.trim()}\nFrom: ${values.name.trim()} <${values.email.trim()}>\n\n${values.message.trim()}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopiedMessage(true);
      window.setTimeout(() => setCopiedMessage(false), 2500);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section id="contact" className="scroll-mt-16 bg-sanddark py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="07"
          eyebrow="Contact"
          title="Let's Build Something Together."
          description="I'm currently looking for opportunities where I can apply my Java development skills, learn from experienced engineers, and contribute to meaningful software projects."
          tone="espresso"
        />

        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Direct Contact Details */}
          <Reveal className="lg:col-span-5">
            <div className="space-y-5">
              <div className="rounded-2xl border border-brown-border bg-card p-6 shadow-card">
                <div className="font-mono text-xs font-semibold uppercase tracking-wider text-brown">
                  Direct Contact
                </div>

                <div className="mt-3 space-y-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="inline-flex items-center gap-2 break-all text-sm font-semibold text-espresso hover:text-brown-dark sm:text-base"
                    >
                      <Mail className="h-4 w-4 shrink-0 text-brown-dark" aria-hidden="true" />
                      <span>{PERSONAL_INFO.email}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopyField('email', PERSONAL_INFO.email)}
                      aria-label="Copy email address"
                      className="inline-flex items-center gap-1.5 rounded-lg border-[1.5px] border-[#6E5843] bg-[#EFE2D0] px-3 py-1.5 font-mono text-xs font-semibold text-[#172033] transition-colors hover:border-[#4A3222] hover:bg-[#DFC6A6]"
                    >
                      {copiedField === 'email' ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#172033]" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-[#172033]" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-hairline pt-3.5">
                    <a
                      href={`tel:${PERSONAL_INFO.phone.replace(/[^+\d]/g, '')}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-espresso hover:text-brown-dark sm:text-base"
                    >
                      <Phone className="h-4 w-4 shrink-0 text-brown-dark" aria-hidden="true" />
                      <span>{PERSONAL_INFO.phone}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopyField('phone', '9948493388')}
                      aria-label="Copy phone number"
                      className="inline-flex items-center gap-1.5 rounded-lg border-[1.5px] border-[#6E5843] bg-[#EFE2D0] px-3 py-1.5 font-mono text-xs font-semibold text-[#172033] transition-colors hover:border-[#4A3222] hover:bg-[#DFC6A6]"
                    >
                      {copiedField === 'phone' ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#172033]" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-[#172033]" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-2 border-t border-hairline pt-4 text-xs font-medium text-espresso-subtle">
                  <MapPin className="h-3.5 w-3.5 text-brown" aria-hidden="true" />
                  <span>{PERSONAL_INFO.location}</span>
                </div>
              </div>

              <div className="rounded-2xl border border-brown-border bg-card p-6 shadow-card">
                <div className="font-mono text-xs font-semibold uppercase tracking-wider text-brown">
                  Connect Online
                </div>
                <div className="mt-4 space-y-2.5">
                  <a
                    href={PERSONAL_INFO.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl border-[1.5px] border-[#6E5843] bg-[#EFE2D0] px-4 py-3 text-sm font-semibold text-[#172033] shadow-sm transition-all hover:border-[#4A3222] hover:bg-[#DFC6A6]"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <LinkedInIcon className="h-4 w-4 text-[#172033]" />
                      <span>LinkedIn</span>
                    </span>
                    <ExternalLink className="h-3.5 w-3.5 text-[#172033]" aria-hidden="true" />
                  </a>

                  <a
                    href={PERSONAL_INFO.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl border-[1.5px] border-[#4D5D51] bg-[#D4E0D7] px-4 py-3 text-sm font-semibold text-[#172033] shadow-sm transition-all hover:border-[#39473D] hover:bg-[#C2D3C6]"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <GitHubIcon className="h-4 w-4 text-[#172033]" />
                      <span>GitHub</span>
                    </span>
                    <ExternalLink className="h-3.5 w-3.5 text-[#172033]" aria-hidden="true" />
                  </a>

                  <a
                    href={PERSONAL_INFO.leetcodeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl border-[1.5px] border-[#8B5E3C] bg-[#E8C59E] px-4 py-3 text-sm font-semibold text-[#172033] shadow-sm transition-all hover:border-[#6B4427] hover:bg-[#DDB282]"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <LeetCodeIcon className="h-4 w-4 text-[#172033]" />
                      <span>LeetCode</span>
                    </span>
                    <ExternalLink className="h-3.5 w-3.5 text-[#172033]" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Validated Contact Form */}
          <Reveal className="lg:col-span-7" delay={0.08}>
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-brown-border bg-card p-6 shadow-card sm:p-7"
            >
              <div className="mb-6 flex items-center justify-between border-b border-hairline pb-4">
                <div>
                  <h3 className="font-display text-lg font-bold text-ink">Compose Inquiry</h3>
                  <p className="mt-0.5 text-xs text-ink-subtle">
                    Validate your message below to open a pre-filled email or copy it directly.
                  </p>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs font-medium uppercase tracking-wide text-ink-muted"
                  >
                    Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={values.name}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, name: e.target.value }));
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className={`mt-1.5 w-full rounded-lg border bg-cream px-3.5 py-2.5 text-sm text-espresso placeholder:text-espresso-subtle/70 focus:outline-none focus:ring-2 focus:ring-brown/25 ${
                      errors.name ? 'border-red-600' : 'border-brown-border focus:border-brown-dark'
                    }`}
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      className="mt-1 flex items-start gap-1 text-xs text-red-600"
                    >
                      <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-xs font-medium uppercase tracking-wide text-ink-muted"
                  >
                    Email <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={values.email}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, email: e.target.value }));
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="you@company.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className={`mt-1.5 w-full rounded-lg border bg-cream px-3.5 py-2.5 text-sm text-espresso placeholder:text-espresso-subtle/70 focus:outline-none focus:ring-2 focus:ring-brown/25 ${
                      errors.email ? 'border-red-600' : 'border-brown-border focus:border-brown-dark'
                    }`}
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      className="mt-1 flex items-start gap-1 text-xs text-red-600"
                    >
                      <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="block font-mono text-xs font-medium uppercase tracking-wide text-ink-muted"
                >
                  Subject <span className="text-red-600">*</span>
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={values.subject}
                  onChange={(e) => {
                    setValues((prev) => ({ ...prev, subject: e.target.value }));
                    if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }));
                  }}
                  placeholder="e.g., Java Developer Fresher Opportunity"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  className={`mt-1.5 w-full rounded-lg border bg-cream px-3.5 py-2.5 text-sm text-espresso placeholder:text-espresso-subtle/70 focus:outline-none focus:ring-2 focus:ring-brown/25 ${
                    errors.subject ? 'border-red-600' : 'border-brown-border focus:border-brown-dark'
                  }`}
                />
                {errors.subject && (
                  <p
                    id="contact-subject-error"
                    className="mt-1 flex items-start gap-1 text-xs text-red-600"
                  >
                    <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.subject}</span>
                  </p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs font-medium uppercase tracking-wide text-ink-muted"
                >
                  Message <span className="text-red-600">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={values.message}
                  onChange={(e) => {
                    setValues((prev) => ({ ...prev, message: e.target.value }));
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  placeholder="Share details about the role, team, or project..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className={`mt-1.5 w-full resize-y rounded-lg border bg-cream px-3.5 py-2.5 text-sm text-espresso placeholder:text-espresso-subtle/70 focus:outline-none focus:ring-2 focus:ring-brown/25 ${
                    errors.message ? 'border-red-600' : 'border-brown-border focus:border-brown-dark'
                  }`}
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    className="mt-1 flex items-start gap-1 text-xs text-red-600"
                  >
                    <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg border-[1.5px] border-[#8B5E3C] bg-[#E8C59E] px-5 py-2.5 text-sm font-semibold text-[#172033] shadow-sm transition-all duration-150 hover:border-[#6B4427] hover:bg-[#DDB282] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#172033] focus-visible:ring-offset-2 active:scale-[0.98]"
                >
                  <Send className="h-4 w-4 text-[#172033]" aria-hidden="true" />
                  <span>Prepare Email</span>
                </button>
                <span className="text-xs text-espresso-subtle">
                  Static site — no backend email server configured.
                </span>
              </div>

              {preparedMailto && (
                <div
                  role="status"
                  className="mt-5 rounded-xl border border-sage-border bg-sage-soft p-4"
                >
                  <p className="text-xs font-medium leading-relaxed text-espresso sm:text-sm">
                    Your inquiry is validated and ready. Because this static portfolio has no
                    backend mail server attached, send it via your default email client or copy the
                    message below:
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2.5">
                    <a
                      href={preparedMailto}
                      className="inline-flex items-center gap-2 rounded-lg border-[1.5px] border-[#8B5E3C] bg-[#E8C59E] px-4 py-2 text-xs font-semibold text-[#172033] shadow-sm transition-colors hover:border-[#6B4427] hover:bg-[#DDB282]"
                    >
                      <Mail className="h-3.5 w-3.5 text-[#172033]" aria-hidden="true" />
                      <span>Open in Email Client</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyPreparedMessage}
                      className="inline-flex items-center gap-2 rounded-lg border-[1.5px] border-[#6E5843] bg-[#FFF9F0] px-3.5 py-2 text-xs font-semibold text-[#172033] shadow-sm transition-colors hover:bg-[#EFE2D0]"
                    >
                      {copiedMessage ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#172033]" aria-hidden="true" />
                          <span>Message Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-[#172033]" aria-hidden="true" />
                          <span>Copy Formatted Message</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
