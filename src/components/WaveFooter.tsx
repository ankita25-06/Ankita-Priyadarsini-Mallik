import type { MouseEvent } from 'react';
import { ArrowUp, Download, FileText } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';

const FOOTER_LINKS = [
  { label: 'About', id: 'about', href: '#about' },
  { label: 'Skills', id: 'skills', href: '#skills' },
  { label: 'Projects', id: 'projects', href: '#projects' },
  { label: 'Internship', id: 'internship', href: '#internship' },
  { label: 'Contact', id: 'contact', href: '#contact' },
];

interface WaveFooterProps {
  onNavigateSection?: (targetId: string) => void;
}

export function WaveFooter({ onNavigateSection }: WaveFooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFooterLink = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    if (!onNavigateSection) return;
    event.preventDefault();
    onNavigateSection(id);
  };

  return (
    <footer className="relative mt-16 overflow-x-clip">
      {/* Continuously Flowing Gradient Line Waves */}
      <div
        aria-hidden="true"
        className="relative h-[88px] sm:h-[104px] md:h-[120px] w-full overflow-hidden"
      >
        {/* Wave Line 1 (back, slow) */}
        <div className="wave-flow-slow absolute inset-0 flex h-full w-[200%]">
          {[0, 1].map((dup) => (
            <svg
              key={dup}
              className="h-full w-1/2 shrink-0"
              viewBox="0 0 1440 120"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id={`waveLineGrad1-${dup}`} x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#F5D5E0" stopOpacity="0.85" />
                  <stop offset="35%" stopColor="#6667AB" stopOpacity="0.9" />
                  <stop offset="70%" stopColor="#7B337E" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#F5D5E0" stopOpacity="0.85" />
                </linearGradient>
              </defs>
              <path
                fill="none"
                stroke={`url(#waveLineGrad1-${dup})`}
                strokeWidth="2"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                d="M0,58 C240,14 480,102 720,58 C960,14 1200,102 1440,58"
              />
            </svg>
          ))}
        </div>

        {/* Wave Line 2 (middle, reverse) */}
        <div className="wave-flow-mid absolute inset-0 flex h-full w-[200%]">
          {[0, 1].map((dup) => (
            <svg
              key={dup}
              className="h-full w-1/2 shrink-0"
              viewBox="0 0 1440 120"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id={`waveLineGrad2-${dup}`} x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#6667AB" stopOpacity="0.95" />
                  <stop offset="50%" stopColor="#F5D5E0" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#6667AB" stopOpacity="0.95" />
                </linearGradient>
              </defs>
              <path
                fill="none"
                stroke={`url(#waveLineGrad2-${dup})`}
                strokeWidth="2.2"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                d="M0,66 C240,108 480,22 720,66 C960,108 1200,22 1440,66"
              />
            </svg>
          ))}
        </div>

        {/* Wave Line 3 (front, faster) */}
        <div className="wave-flow-front absolute inset-0 flex h-full w-[200%]">
          {[0, 1].map((dup) => (
            <svg
              key={dup}
              className="h-full w-1/2 shrink-0"
              viewBox="0 0 1440 120"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id={`waveLineGrad3-${dup}`} x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#7B337E" />
                  <stop offset="50%" stopColor="#6667AB" />
                  <stop offset="100%" stopColor="#7B337E" />
                </linearGradient>
              </defs>
              <path
                fill="none"
                stroke={`url(#waveLineGrad3-${dup})`}
                strokeWidth="2"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                d="M0,78 C240,40 480,112 720,78 C960,40 1200,112 1440,78"
              />
            </svg>
          ))}
        </div>
      </div>

      {/* Footer Content Surface */}
      <div className="bg-[#210635] dark:bg-[#150324] text-[#F5D5E0]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-8 pb-28 lg:pb-14">
          <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between border-b border-[#420D4B] pb-10">
            <div>
              <p className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F5D5E0]">
                {PORTFOLIO_PROFILE.brandName}
              </p>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-[#D8C1DF]">
                {PORTFOLIO_PROFILE.roleLine}.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-semibold text-[#C4AECF]">
                {PORTFOLIO_PROFILE.socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#F5D5E0] transition-colors underline-offset-4 hover:underline"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            </div>

            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center gap-x-7 gap-y-3"
            >
              {FOOTER_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleFooterLink(e, link.id)}
                  className="text-sm font-medium text-[#E5D2E8] hover:text-[#F5D5E0] transition-colors whitespace-nowrap shrink-0 underline-offset-4 hover:underline"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={PORTFOLIO_PROFILE.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F5D5E0] hover:text-white transition-colors whitespace-nowrap shrink-0 underline-offset-4 hover:underline"
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Resume</span>
              </a>
            </nav>
          </div>

          <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#C4AECF]">
              <span>© 2026 {PORTFOLIO_PROFILE.displayFull}</span>
              <span aria-hidden="true">·</span>
              <a
                href={`mailto:${PORTFOLIO_PROFILE.email}`}
                className="hover:text-[#F5D5E0] transition-colors"
              >
                {PORTFOLIO_PROFILE.email}
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={PORTFOLIO_PROFILE.resumeUrl}
                download={PORTFOLIO_PROFILE.resumeFileName}
                className="inline-flex h-10 w-fit items-center gap-2 rounded-full border border-[#7B337E] bg-[#420D4B]/70 px-4 text-xs font-semibold text-[#F5D5E0] hover:bg-[#7B337E] hover:border-[#F5D5E0]/70 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D5E0]"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download Resume</span>
              </a>

              <button
                type="button"
                onClick={scrollToTop}
                className="inline-flex h-10 w-fit items-center gap-2 rounded-full border border-[#5D2E78] px-4 text-xs font-semibold text-[#F5D5E0] hover:bg-[#420D4B] hover:border-[#F5D5E0]/70 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D5E0]"
              >
                <span>Back to Top</span>
                <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
