import { useState } from 'react';
import { CheckCircle2, Clock, Coffee, Copy, ExternalLink, Send, AlertCircle } from 'lucide-react';
import Reveal from '../components/Reveal';
import { PROFILE } from '../data/portfolioData';
import { getPublicAssetUrl } from '../utils/assets';

const CONTACT_ENDPOINT = (import.meta.env.VITE_CONTACT_ENDPOINT || '').trim();
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(values) {
  const errors = {};
  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (values.message.trim().length < 10) {
    errors.message = 'Please include a short project or inquiry summary (at least 10 characters).';
  }
  return errors;
}

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    honeypot: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', text: '' });
  const [copied, setCopied] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleCopySummary = async () => {
    const payloadText = [
      `Name: ${formData.name.trim()}`,
      `Email: ${formData.email.trim()}`,
      formData.subject.trim() ? `Subject: ${formData.subject.trim()}` : null,
      '',
      formData.message.trim(),
    ]
      .filter(Boolean)
      .join('\n');

    try {
      await navigator.clipboard.writeText(payloadText);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      setStatus({
        type: 'error',
        text: 'Clipboard access was blocked by the browser. Please copy your message manually.',
      });
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    // Ignore automated honeypot submissions silently.
    if (formData.honeypot.trim()) {
      setStatus({
        type: 'success',
        text: 'Thank you. Your inquiry has been recorded.',
      });
      return;
    }

    const validationErrors = validateForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        type: 'error',
        text: 'Please review the highlighted fields before sending.',
      });
      return;
    }

    if (!CONTACT_ENDPOINT) {
      setStatus({
        type: 'unconfigured',
        text: 'Direct form delivery is awaiting an endpoint configuration (`VITE_CONTACT_ENDPOINT`). Use "Copy Message" below or reach out via GitHub in the meantime.',
      });
      return;
    }

    setStatus({ type: 'submitting', text: 'Sending message...' });

    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: formData.subject.trim() || 'Portfolio Inquiry',
          message: formData.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error(`Endpoint returned HTTP ${response.status}`);
      }

      setFormData({ name: '', email: '', subject: '', message: '', honeypot: '' });
      setErrors({});
      setStatus({
        type: 'success',
        text: 'Message sent successfully. I will respond during my next active shift.',
      });
    } catch {
      setStatus({
        type: 'error',
        text: 'Could not reach the configured contact endpoint right now. Please try again or copy your message to reach out on GitHub.',
      });
    }
  };

  return (
    <div className="space-y-12">
      <Reveal as="section" aria-labelledby="contact-heading">
        <h1 id="contact-heading" className="text-3xl font-extrabold text-cyan-300 sm:text-4xl">
          Contact &amp; Availability
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-300 sm:text-base">
          Interested in full-stack development, technical virtual assistance, or collaborative software work? Send your project details below.
        </p>

        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="glass-panel rounded-xl p-6 sm:p-8">
              <h2 className="text-xl font-bold text-white">Send a Message</h2>
              <p className="mt-1 text-sm text-slate-300">
                Share your goals, timeline, and preferred communication channel.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contact-honeypot">Leave this field empty</label>
                  <input
                    id="contact-honeypot"
                    type="text"
                    name="honeypot"
                    tabIndex={-1}
                    autoComplete="off"
                    value={formData.honeypot}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <label htmlFor="contact-name" className="block font-display text-xs font-semibold uppercase tracking-wider text-cyan-300">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    placeholder="Your full name"
                    className="mt-2 w-full rounded-lg border border-slate-600/60 bg-slate-950/70 px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-400 focus:border-cyan-400"
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="mt-1.5 text-xs font-medium text-rose-300">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block font-display text-xs font-semibold uppercase tracking-wider text-cyan-300">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    placeholder="you@example.com"
                    className="mt-2 w-full rounded-lg border border-slate-600/60 bg-slate-950/70 px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-400 focus:border-cyan-400"
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="mt-1.5 text-xs font-medium text-rose-300">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block font-display text-xs font-semibold uppercase tracking-wider text-cyan-300">
                    Project / Topic <span className="font-sans text-slate-400">(Optional)</span>
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Web portal build, virtual assistance, or consulting"
                    className="mt-2 w-full rounded-lg border border-slate-600/60 bg-slate-950/70 px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-400 focus:border-cyan-400"
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="block font-display text-xs font-semibold uppercase tracking-wider text-cyan-300">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    placeholder="Tell me about your project scope, stack, or support requirements..."
                    className="mt-2 w-full rounded-lg border border-slate-600/60 bg-slate-950/70 px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-400 focus:border-cyan-400"
                  />
                  {errors.message && (
                    <p id="contact-message-error" className="mt-1.5 text-xs font-medium text-rose-300">
                      {errors.message}
                    </p>
                  )}
                </div>

                {status.type !== 'idle' && (
                  <div
                    role="status"
                    aria-live="polite"
                    className={`flex items-start gap-2.5 rounded-lg border p-3.5 text-sm ${
                      status.type === 'success'
                        ? 'border-emerald-400/50 bg-emerald-500/10 text-emerald-200'
                        : status.type === 'error'
                          ? 'border-rose-400/50 bg-rose-500/10 text-rose-200'
                          : 'border-cyan-400/40 bg-cyan-500/10 text-cyan-100'
                    }`}
                  >
                    {status.type === 'success' ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    )}
                    <span>{status.text}</span>
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    disabled={status.type === 'submitting'}
                    className="cyber-btn-primary flex-1 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>{status.type === 'submitting' ? 'Sending...' : 'Send Message'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-500/50 bg-slate-900/70 px-4 py-3 text-xs font-semibold uppercase tracking-wider text-slate-200 transition-colors hover:border-cyan-400/60 hover:text-cyan-300"
                  >
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>{copied ? 'Copied' : 'Copy Message'}</span>
                  </button>
                </div>
              </form>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="glass-panel rounded-xl p-6 sm:p-8">
              <div className="flex items-center gap-2.5 text-purple-300">
                <Clock className="h-5 w-5" aria-hidden="true" />
                <h2 className="text-xl font-bold text-purple-300">Availability</h2>
              </div>

              <ul className="mt-5 space-y-4">
                {PROFILE.shifts.map((shift) => (
                  <li
                    key={shift.label}
                    className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-700/70 pb-3 text-sm"
                  >
                    <span className="font-medium text-slate-200">{shift.label}</span>
                    <span className="font-semibold text-cyan-300">{shift.hours}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-4 text-sm text-slate-300">
                I maintain flexible early-morning and overnight schedules (Philippine Time, UTC+8) to overlap cleanly with North American, European, and APAC teams. Asynchronous non-voice collaboration via GitHub, Slack, or email is welcome.
              </p>
            </div>

            <div className="glass-panel rounded-xl p-6 sm:p-8">
              <div className="flex items-center gap-2.5 text-cyan-300">
                <Coffee className="h-5 w-5" aria-hidden="true" />
                <h2 className="text-xl font-bold text-cyan-300">Support My Work</h2>
              </div>
              <p className="mt-2 text-sm text-slate-300">
                If my open-source tools, hand-tracking experiments, or community hackathons helped you, you can support future builds via Buy Me a Coffee.
              </p>

              <div className="mt-5 flex flex-col items-center gap-4 sm:flex-row">
                <img
                  src={getPublicAssetUrl('buy-me-a-coffe-qr-code.png')}
                  alt="Buy Me a Coffee QR code for Jhon Paul Baonil"
                  width={3000}
                  height={3000}
                  loading="lazy"
                  className="h-36 w-36 rounded-lg border border-slate-600/60 bg-white p-2 object-contain"
                />
                <div className="space-y-3 text-center sm:text-left">
                  <p className="text-xs text-slate-300">
                    Scan the QR code or open the direct support page in a new tab.
                  </p>
                  <a
                    href={PROFILE.buyMeACoffeeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cyber-btn-secondary text-xs"
                  >
                    <span>Buy Me a Coffee</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
