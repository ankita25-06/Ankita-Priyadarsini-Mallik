import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Phone, Send } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please fill out your name, email, and message.');
      return;
    }
    setError('');
    setSending(true);
    try {
      const res = await fetch('https://formspree.io/f/mrpkjylk', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name, email, message }),
      });
      if (!res.ok) throw new Error('failed');
      setSubmitted(true);
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setError('Could not send right now. Please email me directly instead.');
    } finally {
      setSending(false);
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-[#E8DCE9] dark:border-[#3F1A58] py-16 sm:py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
          {/* Left: Direct Contact Details */}
          <div className="lg:col-span-5">
            <p className="font-serif italic text-lg text-[#7B337E] dark:text-[#C4AECF]">
              05. Contact
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#210635] dark:text-[#F5D5E0]">
              Let’s build something together.
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-[#4B385C] dark:text-[#E5D2E8]">
              Whether you have a project idea, an internship opportunity, or simply want to connect, feel free to reach out.
            </p>

            {/* Email & Phone Block */}
            <div className="mt-8 border-t border-[#E8DCE9] dark:border-[#3F1A58] pt-6 space-y-5">
              <div>
                <p className="text-xs font-semibold text-[#645075] dark:text-[#C4AECF]">
                  Direct Email
                </p>
                <a
                  href={`mailto:${PORTFOLIO_PROFILE.email}`}
                  className="mt-1.5 inline-flex items-center gap-2 text-base font-semibold text-[#210635] hover:text-[#7B337E] dark:text-[#F5D5E0] dark:hover:text-white transition-colors break-all"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#7B337E] dark:text-[#C4AECF]" aria-hidden="true" />
                  <span>{PORTFOLIO_PROFILE.email}</span>
                </a>
                <div className="mt-3">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex h-10 items-center gap-2 rounded-full border border-[#DECFE0] dark:border-[#5D2E78] bg-white/80 dark:bg-[#2A0942] px-4 text-xs font-semibold text-[#210635] dark:text-[#F5D5E0] hover:border-[#7B337E] dark:hover:border-[#F5D5E0] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7B337E] dark:focus-visible:ring-[#F5D5E0]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#7B337E] dark:text-[#F5D5E0]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-[#7B337E] dark:text-[#C4AECF]" aria-hidden="true" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-[#645075] dark:text-[#C4AECF]">
                  Phone
                </p>
                <a
                  href={`tel:${PORTFOLIO_PROFILE.phone.replace(/-/g, '')}`}
                  className="mt-1.5 inline-flex items-center gap-2 text-base font-semibold text-[#210635] hover:text-[#7B337E] dark:text-[#F5D5E0] dark:hover:text-white transition-colors tabular-nums"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#7B337E] dark:text-[#C4AECF]" aria-hidden="true" />
                  <span>{PORTFOLIO_PROFILE.phone}</span>
                </a>
              </div>

              {/* Profiles (GitHub, LinkedIn, LeetCode, Codeforces) */}
              <div className="border-t border-[#E8DCE9] dark:border-[#3F1A58] pt-5">
                <p className="text-xs font-semibold text-[#645075] dark:text-[#C4AECF]">
                  Profiles
                </p>
                <div className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2.5">
                  {PORTFOLIO_PROFILE.socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-between gap-1 text-sm font-semibold text-[#210635] hover:text-[#7B337E] dark:text-[#F5D5E0] dark:hover:text-white transition-colors"
                    >
                      <span>{social.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#6667AB] dark:text-[#C4AECF]" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Clean Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-[#E6D6E8] dark:border-[#4F2168] bg-white/85 dark:bg-[#2A0942] p-6 sm:p-8 space-y-5"
            >
              {submitted && (
                <div
                  role="status"
                  className="rounded-xl border border-[#D8B6CE] dark:border-[#6667AB] bg-[#F5D5E0]/45 dark:bg-[#420D4B] px-4 py-3 text-sm font-medium text-[#210635] dark:text-[#F5D5E0]"
                >
                  Thank you for your message! I'll get back to you soon.
                </div>
              )}

              {error && (
                <div
                  role="alert"
                  className="rounded-xl border border-[#7B337E]/50 bg-[#F5D5E0]/35 dark:bg-[#420D4B] px-4 py-3 text-sm font-medium text-[#420D4B] dark:text-[#F5D5E0]"
                >
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-[#420D4B] dark:text-[#E5D2E8]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(event) => {
                      setName(event.target.value);
                      if (submitted) setSubmitted(false);
                    }}
                    placeholder="Jane Doe"
                    className="mt-2 h-11 w-full rounded-xl border border-[#DECFE0] dark:border-[#5D2E78] bg-[#FCF9FC] dark:bg-[#210635] px-4 text-sm text-[#210635] dark:text-[#F5D5E0] placeholder:text-[#8A7696] dark:placeholder:text-[#9C82AD] focus:border-[#7B337E] dark:focus:border-[#F5D5E0] focus:outline-none focus:ring-2 focus:ring-[#7B337E]/25 dark:focus:ring-[#F5D5E0]/25"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-[#420D4B] dark:text-[#E5D2E8]"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      if (submitted) setSubmitted(false);
                    }}
                    placeholder="you@example.com"
                    className="mt-2 h-11 w-full rounded-xl border border-[#DECFE0] dark:border-[#5D2E78] bg-[#FCF9FC] dark:bg-[#210635] px-4 text-sm text-[#210635] dark:text-[#F5D5E0] placeholder:text-[#8A7696] dark:placeholder:text-[#9C82AD] focus:border-[#7B337E] dark:focus:border-[#F5D5E0] focus:outline-none focus:ring-2 focus:ring-[#7B337E]/25 dark:focus:ring-[#F5D5E0]/25"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-[#420D4B] dark:text-[#E5D2E8]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(event) => {
                    setMessage(event.target.value);
                    if (submitted) setSubmitted(false);
                  }}
                  placeholder="Tell me about your project or opportunity..."
                  className="mt-2 w-full rounded-xl border border-[#DECFE0] dark:border-[#5D2E78] bg-[#FCF9FC] dark:bg-[#210635] px-4 py-3 text-sm text-[#210635] dark:text-[#F5D5E0] placeholder:text-[#8A7696] dark:placeholder:text-[#9C82AD] focus:border-[#7B337E] dark:focus:border-[#F5D5E0] focus:outline-none focus:ring-2 focus:ring-[#7B337E]/25 dark:focus:ring-[#F5D5E0]/25 resize-y"
                />
              </div>

              <button
                type="submit"
                disabled={sending}
                className="inline-flex h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#420D4B] hover:bg-[#7B337E] dark:bg-[#F5D5E0] dark:hover:bg-white px-7 text-sm font-semibold text-white dark:text-[#210635] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7B337E] dark:focus-visible:ring-[#F5D5E0]"
              >
                <span>{sending ? 'Sending…' : 'Send Message'}</span>
                <Send className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
