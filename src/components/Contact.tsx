import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${name.trim() || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );
    return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const handleCopyDraft = async () => {
    const draft = `To: ${PROFILE.email}\nFrom: ${name.trim()} (${email.trim()})\n\n${message.trim()}`;
    try {
      await navigator.clipboard.writeText(draft);
      setCopiedMessage(true);
      window.setTimeout(() => setCopiedMessage(false), 2000);
    } catch {
      setCopiedMessage(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError('Please complete your name, email address, and message.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setMessage('');
    setError('');
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-28 border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left column: Contact details */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-medium tracking-wide text-violet-300 mb-3">
              07. Contact
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-white leading-[1.15]">
              Let’s build something meaningful.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-zinc-400">
              Open to software engineering internships, research collaborations,
              technical talks, and conversations about scalable AI systems.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-center justify-between gap-3 py-3 border-b border-white/[0.07]">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center gap-3 text-sm text-zinc-200 hover:text-violet-300 transition-colors min-w-0"
                >
                  <Mail className="w-4 h-4 text-violet-300 shrink-0" />
                  <span className="truncate">{PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white transition-colors shrink-0"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-violet-300" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 py-3 border-b border-white/[0.07] text-sm text-zinc-200 hover:text-violet-300 transition-colors"
              >
                <span className="flex items-center gap-3">
                  <Linkedin className="w-4 h-4 text-violet-300 shrink-0" />
                  linkedin.com/in/dhanasri-rajkumar-790062329
                </span>
                <ArrowUpRight className="w-4 h-4 text-zinc-500 shrink-0" />
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 py-3 border-b border-white/[0.07] text-sm text-zinc-200 hover:text-violet-300 transition-colors"
              >
                <span className="flex items-center gap-3">
                  <Github className="w-4 h-4 text-violet-300 shrink-0" />
                  github.com/rajdhanasri248-cpu
                </span>
                <ArrowUpRight className="w-4 h-4 text-zinc-500 shrink-0" />
              </a>

              <div className="flex items-center gap-3 py-3 text-sm text-zinc-400">
                <MapPin className="w-4 h-4 text-violet-300 shrink-0" />
                <span>{PROFILE.location}</span>
              </div>
            </div>
          </motion.div>

          {/* Right column: Working contact form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 rounded-2xl bg-[#0B0B0F] border border-white/[0.09] p-6 sm:p-8"
          >
            {!submitted ? (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-zinc-300 mb-2"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-lg bg-[#050507] border border-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-violet-400 focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-zinc-300 mb-2"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      placeholder="you@company.com"
                      className="w-full rounded-lg bg-[#050507] border border-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-violet-400 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-zinc-300 mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    placeholder="Share a brief note about the role, project, or collaboration..."
                    className="w-full rounded-lg bg-[#050507] border border-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-violet-400 focus:outline-none transition-colors resize-none"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs text-rose-300">
                    {error}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <p className="text-xs text-zinc-500">
                    Prepares a direct message to {PROFILE.email}
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#050505] bg-white rounded-md hover:bg-violet-100 transition-colors whitespace-nowrap"
                  >
                    <Send className="w-4 h-4" />
                    Prepare Message
                  </button>
                </div>
              </form>
            ) : (
              <div className="py-4 space-y-5">
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-violet-500/15 text-violet-300 border border-violet-400/30">
                  <Check className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold text-white">
                    Message ready to send
                  </h3>
                  <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
                    Thank you, <span className="text-zinc-200">{name}</span>. Your note
                    has been formatted for{' '}
                    <span className="text-zinc-200">{PROFILE.email}</span>. Open your
                    email app to send it directly, or copy the draft below.
                  </p>
                </div>

                <div className="rounded-lg bg-[#050507] border border-white/[0.08] p-4 text-xs text-zinc-300 whitespace-pre-wrap leading-relaxed">
                  {message}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={buildMailtoHref()}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium text-[#050505] bg-white rounded-md hover:bg-violet-100 transition-colors whitespace-nowrap"
                  >
                    <Mail className="w-4 h-4" />
                    Open in Email App
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyDraft}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium text-zinc-200 bg-white/[0.04] border border-white/12 rounded-md hover:bg-white/[0.08] transition-colors whitespace-nowrap"
                  >
                    {copiedMessage ? (
                      <>
                        <Check className="w-4 h-4 text-violet-300" />
                        Copied Draft
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        Copy Draft
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="ml-auto text-xs text-zinc-400 hover:text-white transition-colors"
                  >
                    Write another message
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
