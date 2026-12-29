import { useEffect, useRef, useState, type FormEvent, type MouseEvent, type ReactNode } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Check,
  ChevronLeft,
  ChevronRight,
  Code2,
  Copy,
  Download,
  FileText,
  FolderKanban,
  Mail,
  Maximize2,
  Phone,
  Send,
  User,
  X,
} from 'lucide-react';
import {
  ABOUT_DATA,
  CODING_PROFILES,
  EXPERIENCE_ITEMS,
  INTERNSHIP_ITEMS,
  PORTFOLIO_PROFILE,
  PROJECT_ITEMS,
  SKILL_GROUPS,
  type ProjectItem,
} from '../data/portfolioData';

export type BentoSectionId = 'about' | 'skills' | 'projects' | 'internship' | 'contact';

export const BENTO_SECTION_IDS: BentoSectionId[] = [
  'about',
  'skills',
  'projects',
  'internship',
  'contact',
];

const RAIL_ITEMS: { id: BentoSectionId; label: string; icon: typeof User }[] = [
  { id: 'about', label: 'About', icon: User },
  { id: 'skills', label: 'Skills', icon: Code2 },
  { id: 'projects', label: 'Projects', icon: FolderKanban },
  { id: 'internship', label: 'Internship', icon: Briefcase },
  { id: 'contact', label: 'Contact', icon: Mail },
];

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function MiniProjectPlate({ motif, title }: { motif: ProjectItem['motif']; title: string }) {
  return (
    <div
      className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[#E6D6E8]/70 dark:border-[#5D2E78]"
      aria-label={`${title} visual`}
    >
      {motif === 'orbit' && (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#F5D5E0] via-[#6667AB] to-[#1C052E]">
          <svg viewBox="0 0 400 225" className="h-full w-full" aria-hidden="true">
            <circle cx="200" cy="112" r="80" fill="none" stroke="#F5D5E0" strokeOpacity="0.45" strokeWidth="1.5" />
            <circle cx="200" cy="112" r="48" fill="#420D4B" fillOpacity="0.7" stroke="#F5D5E0" strokeOpacity="0.65" strokeWidth="1.5" />
            <circle cx="200" cy="112" r="21" fill="#F5D5E0" />
            <circle cx="278" cy="96" r="9" fill="#F5D5E0" fillOpacity="0.9" />
          </svg>
        </div>
      )}
      {motif === 'waves' && (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-b from-[#F5D5E0] via-[#7B337E] to-[#1C052E]">
          <svg viewBox="0 0 400 225" className="h-full w-full" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0,108 C90,62 180,152 280,100 C340,70 375,92 400,82 L400,225 L0,225 Z" fill="#6667AB" fillOpacity="0.78" />
            <path d="M0,140 C110,98 210,174 315,126 C355,108 380,122 400,118 L400,225 L0,225 Z" fill="#420D4B" fillOpacity="0.9" />
            <path d="M0,176 C100,148 220,198 400,160 L400,225 L0,225 Z" fill="#1C052E" />
          </svg>
        </div>
      )}
      {motif === 'grid' && (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#6667AB] via-[#420D4B] to-[#1C052E] p-6">
          <div className="grid h-full w-full grid-cols-3 gap-3">
            <div className="rounded-xl bg-[#F5D5E0]/90" />
            <div className="col-span-2 rounded-xl bg-[#F5D5E0]/20 border border-[#F5D5E0]/35" />
            <div className="col-span-2 rounded-xl bg-[#7B337E]/85 border border-[#F5D5E0]/25" />
            <div className="rounded-xl bg-[#F5D5E0]/45" />
          </div>
        </div>
      )}
      {motif === 'arch' && (
        <div className="flex h-full w-full items-end justify-center bg-gradient-to-br from-[#F5D5E0] via-[#C4AECF] to-[#6667AB] px-8 pt-6">
          <svg viewBox="0 0 400 200" className="h-full w-full" aria-hidden="true">
            <path d="M75,200 L75,100 A125,125 0 0,1 325,100 L325,200 Z" fill="#210635" fillOpacity="0.88" />
            <path d="M130,200 L130,126 A70,70 0 0,1 270,126 L270,200 Z" fill="#7B337E" />
            <circle cx="200" cy="134" r="24" fill="#F5D5E0" />
          </svg>
        </div>
      )}
    </div>
  );
}

interface BentoShellProps {
  id: BentoSectionId;
  stepLabel: string;
  prevTarget: { label: string; id: string };
  nextTarget: { label: string; id: string };
  onNavigate: (targetId: string) => void;
  compactDesktop?: boolean;
  onExpand?: () => void;
  showExpandHint?: boolean;
  children: ReactNode;
}

function BentoShell({
  id,
  stepLabel,
  prevTarget,
  nextTarget,
  onNavigate,
  compactDesktop = false,
  onExpand,
  showExpandHint = false,
  children,
}: BentoShellProps) {
  const handleSurfaceClick = (event: MouseEvent<HTMLDivElement>) => {
    if (!onExpand) return;
    const target = event.target as HTMLElement;
    if (target.closest('a, button, input, textarea, select, label, form')) {
      return;
    }
    onExpand();
  };

  return (
    <div
      onClick={handleSurfaceClick}
      className={`rounded-[32px] border border-[#E0CEE2] dark:border-[#4F2168] bg-[#F4EAF6] dark:bg-[#1A042B] p-4 sm:p-5 md:p-6 shadow-[0_22px_56px_rgba(33,6,53,0.12)] dark:shadow-[0_24px_64px_rgba(0,0,0,0.52)] ${
        compactDesktop ? 'lg:max-h-[calc(100svh-96px)] lg:overflow-hidden' : ''
      } ${onExpand ? 'cursor-pointer transition-colors hover:border-[#7B337E] dark:hover:border-[#F5D5E0]/75' : ''}`}
    >
      <div className={`flex flex-col md:flex-row gap-4 sm:gap-5 ${compactDesktop ? 'lg:min-h-[540px]' : 'md:min-h-[560px]'}`}>
        {/* Vertical Left Sidebar Rail */}
        <aside
          aria-label="Page navigation rail"
          className="hidden md:flex w-[86px] shrink-0 flex-col items-center justify-between rounded-[24px] bg-[#E8D8EC] dark:bg-[#290942] py-6 border border-[#DFCCE3] dark:border-[#4A1E66]"
        >
          <div className="flex flex-col items-center gap-5">
            <button
              type="button"
              onClick={() => onNavigate('top')}
              title="Back to Hero"
              className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#420D4B] dark:bg-[#F5D5E0] font-display text-xl font-extrabold text-[#F5D5E0] dark:text-[#210635] cursor-pointer"
            >
              A
            </button>

            <img
              src={PORTFOLIO_PROFILE.aboutPortraitSrc}
              alt={PORTFOLIO_PROFILE.aboutPortraitAlt}
              referrerPolicy="no-referrer"
              className="h-12 w-12 rounded-full object-cover object-top border-2 border-[#7B337E]/50 dark:border-[#F5D5E0]/50"
            />
          </div>

          <nav className="flex flex-col items-center gap-3 my-6">
            {RAIL_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = item.id === id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  title={item.label}
                  aria-label={item.label}
                  className={`flex h-12 w-12 items-center justify-center rounded-xl transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#420D4B] text-[#F5D5E0] dark:bg-[#F5D5E0] dark:text-[#210635]'
                      : 'text-[#4B385C] hover:bg-[#DECBE3] dark:text-[#D8C1DF] dark:hover:bg-[#3F145E]'
                  }`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </button>
              );
            })}
          </nav>

          <span className="font-serif italic text-sm font-semibold text-[#7B337E] dark:text-[#C4AECF] tabular-nums">
            0{BENTO_SECTION_IDS.indexOf(id) + 1}
          </span>
        </aside>

        {/* Main Rounded Stage */}
        <div className="min-w-0 flex-1 flex flex-col gap-4 sm:gap-5">
          {/* Top Bar inside Bento Frame */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white/85 dark:bg-[#24073B] px-5 py-3.5 border border-[#E6D6E8] dark:border-[#4A1E66]">
            <button
              type="button"
              onClick={() => onNavigate(prevTarget.id)}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#420D4B] dark:text-[#F5D5E0] hover:text-[#7B337E] dark:hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>{prevTarget.label}</span>
            </button>

            <span className="font-serif italic text-base sm:text-lg text-[#7B337E] dark:text-[#C4AECF] truncate">
              {stepLabel}
            </span>

            <div className="flex items-center gap-3 shrink-0">
              {onExpand && (
                <button
                  type="button"
                  onClick={onExpand}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#420D4B] hover:bg-[#7B337E] dark:bg-[#F5D5E0] dark:hover:bg-white px-3.5 py-1.5 text-xs font-semibold text-white dark:text-[#210635] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Full Screen</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => onNavigate(nextTarget.id)}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#420D4B] dark:text-[#F5D5E0] hover:text-[#7B337E] dark:hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{nextTarget.label}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {showExpandHint && onExpand && (
            <button
              type="button"
              onClick={onExpand}
              className="flex w-full items-center justify-between gap-3 rounded-xl border border-[#DFCCE3] dark:border-[#5D2E78] bg-[#EFE2F2]/80 dark:bg-[#290942]/90 px-4 py-2 text-left text-xs font-medium text-[#420D4B] dark:text-[#E5D2E8] hover:border-[#7B337E] dark:hover:border-[#F5D5E0] transition-colors cursor-pointer"
            >
              <span>Click anywhere on this page to open it full screen if you want to read properly.</span>
              <span className="shrink-0 font-semibold text-[#7B337E] dark:text-[#F5D5E0] whitespace-nowrap">
                Open →
              </span>
            </button>
          )}

          <div className="flex-1 flex flex-col justify-center">{children}</div>
        </div>
      </div>
    </div>
  );
}

/* Mobile / tablet reversible scroll-scrubbed horizontal wrapper */
function ScrollLinkedSlide({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    const update = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when entering bottom, 1 once comfortably centered in viewport
      const raw = (vh - rect.top) / (vh * 0.62);
      const t = clamp(raw, 0, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      const offsetX = (1 - eased) * 58;
      el.style.transform = `translate3d(${offsetX}%, 0, 0)`;
      el.style.opacity = `${0.25 + eased * 0.75}`;
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div ref={ref} style={{ willChange: 'transform, opacity' }}>
      {children}
    </div>
  );
}

interface AnimatedShowcaseProps {
  mode: 'animated' | 'normal';
  trackRef?: React.RefObject<HTMLDivElement | null>;
  onNavigateSection: (targetId: string) => void;
}

export function AnimatedShowcase({
  mode,
  trackRef,
  onNavigateSection,
}: AnimatedShowcaseProps) {
  const [activeProfileIdx, setActiveProfileIdx] = useState(0);
  const [activeProjectIdx, setActiveProjectIdx] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [fullScreenId, setFullScreenId] = useState<BentoSectionId | null>(null);
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Lock body scroll and listen for ESC when full-screen reader modal is open
  useEffect(() => {
    if (!fullScreenId) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setFullScreenId(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [fullScreenId]);

  const activeSocial = PORTFOLIO_PROFILE.socialLinks[activeProfileIdx];
  const activeProject = PROJECT_ITEMS[activeProjectIdx];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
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
      setSubmitted(false);
      setError('Could not send right now. Please email me directly instead.');
    } finally {
      setSending(false);
    }
  };

  // True bidirectional scroll-scrubbed horizontal deck for desktop Animated mode
  useEffect(() => {
    if (mode !== 'animated') return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    const count = BENTO_SECTION_IDS.length;

    const updateCards = () => {
      const track = trackRef?.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const maxScroll = track.offsetHeight - window.innerHeight;
      if (maxScroll <= 0) return;

      const rawProgress = clamp(-rect.top / maxScroll, 0, 1);
      const progress = rawProgress * (count - 1);
      const nearest = Math.round(progress);
      setActiveIndex((prev) => (prev === nearest ? prev : nearest));

      cardRefs.current.forEach((card, i) => {
        if (!card) return;
        if (i === 0) {
          const under = clamp(progress, 0, 1);
          const scale = 1 - under * 0.04;
          const opacity = 1 - under * 0.32;
          card.style.transform = `translate3d(0, 0, 0) scale(${scale})`;
          card.style.opacity = `${opacity}`;
          card.style.pointerEvents = progress < 0.5 ? 'auto' : 'none';
          return;
        }

        const enter = clamp(progress - (i - 1), 0, 1);
        const under = clamp(progress - i, 0, 1);
        const translateX = (1 - enter) * 108;
        const scale = 1 - under * 0.04;
        const opacity = enter <= 0.001 ? 0 : 1 - under * 0.32;

        card.style.transform = `translate3d(${translateX}%, 0, 0) scale(${scale})`;
        card.style.opacity = `${opacity}`;
        card.style.pointerEvents = enter > 0.55 && under < 0.45 ? 'auto' : 'none';
      });
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateCards);
    };

    updateCards();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [mode, trackRef]);

  const renderPageContent = (id: BentoSectionId) => {
    if (id === 'about') {
      return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch">
          <div className="lg:col-span-8 flex flex-col justify-between rounded-[24px] border border-[#E6D6E8] dark:border-[#4A1E66] bg-white/90 dark:bg-[#24073B] p-6 sm:p-9 overflow-hidden">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-7 items-center h-full">
              <div className="sm:col-span-6 lg:col-span-7 flex flex-col justify-between h-full">
                <div>
                  <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#6667AB] dark:text-[#9C9DE0]">
                    Real Name · {PORTFOLIO_PROFILE.displayFull}
                  </p>
                  <h2 className="mt-3 font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#210635] dark:text-[#F5D5E0]">
                    {ABOUT_DATA.heading}
                  </h2>
                  <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#4B385C] dark:text-[#E5D2E8]">
                    {ABOUT_DATA.paragraphs[0]}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#4B385C] dark:text-[#D8C1DF]">
                    {ABOUT_DATA.paragraphs[1]}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#EDE2EE] dark:border-[#421C5C] pt-4 text-xs sm:text-sm font-medium text-[#645075] dark:text-[#C4AECF]">
                  {PORTFOLIO_PROFILE.roleLine}
                </div>
              </div>

              <div className="sm:col-span-6 lg:col-span-5 flex items-center justify-center">
                <div className="relative aspect-[3/4] w-full max-w-[320px] overflow-hidden rounded-[26px] border border-[#E6D6E8] dark:border-[#5D2E78] bg-[#2D2B2A] shadow-[0_14px_34px_rgba(33,6,53,0.16)]">
                  <img
                    src={PORTFOLIO_PROFILE.aboutPortraitSrc}
                    alt={PORTFOLIO_PROFILE.aboutPortraitAlt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-4 sm:gap-5">
            <div className="rounded-[22px] border border-[#E6D6E8] dark:border-[#4A1E66] bg-white/90 dark:bg-[#24073B] p-5">
              <p className="text-xs font-semibold text-[#645075] dark:text-[#C4AECF]">
                Based In
              </p>
              <p className="mt-1 font-display text-xl font-bold text-[#210635] dark:text-[#F5D5E0]">
                {PORTFOLIO_PROFILE.location}
              </p>
              <p className="mt-2 text-xs font-medium text-[#7B337E] dark:text-[#D5B7DE]">
                Full-Stack · AI Agents · QA Automation
              </p>
            </div>

            <div className="rounded-[22px] border border-[#7B337E]/30 dark:border-[#6667AB]/50 bg-gradient-to-br from-[#420D4B] to-[#210635] p-5 text-[#F5D5E0]">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold text-[#C9B3DC]">
                  Profile Switcher
                </p>
                <span className="text-xs font-semibold tabular-nums text-[#F5D5E0]/80">
                  {activeProfileIdx + 1} / {PORTFOLIO_PROFILE.socialLinks.length}
                </span>
              </div>

              <a
                href={activeSocial.href}
                target="_blank"
                rel="noreferrer"
                className="mt-3 flex items-center justify-between rounded-xl bg-[#F5D5E0] px-4 py-3 text-[#210635] hover:bg-white transition-colors"
              >
                <div>
                  <p className="font-display text-lg font-bold leading-tight">
                    {activeSocial.label}
                  </p>
                  <p className="text-xs font-medium text-[#420D4B]">
                    {activeSocial.handle}
                  </p>
                </div>
                <ArrowUpRight className="h-5 w-5 shrink-0" aria-hidden="true" />
              </a>

              <div className="mt-3 flex items-center justify-center gap-3">
                <button
                  type="button"
                  aria-label="Previous profile"
                  onClick={() =>
                    setActiveProfileIdx((prev) =>
                      prev === 0 ? PORTFOLIO_PROFILE.socialLinks.length - 1 : prev - 1
                    )
                  }
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#F5D5E0]/15 hover:bg-[#F5D5E0]/30 text-[#F5D5E0] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="Next profile"
                  onClick={() =>
                    setActiveProfileIdx((prev) =>
                      prev === PORTFOLIO_PROFILE.socialLinks.length - 1 ? 0 : prev + 1
                    )
                  }
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#F5D5E0]/15 hover:bg-[#F5D5E0]/30 text-[#F5D5E0] transition-colors cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 rounded-[22px] border border-[#E6D6E8] dark:border-[#4A1E66] bg-white/90 dark:bg-[#24073B] p-5">
              <div>
                <p className="text-xs font-semibold text-[#645075] dark:text-[#C4AECF]">
                  Active
                </p>
                <p className="mt-1 font-display text-2xl font-bold text-[#210635] dark:text-[#F5D5E0] tabular-nums">
                  2026
                </p>
                <p className="text-xs font-medium text-[#7B337E] dark:text-[#C4AECF]">
                  Present · Intern
                </p>
              </div>
              <img
                src={PORTFOLIO_PROFILE.aboutPortraitSrc}
                alt={PORTFOLIO_PROFILE.aboutPortraitAlt}
                referrerPolicy="no-referrer"
                className="h-16 w-16 rounded-full object-cover object-top border-2 border-[#7B337E]/40 dark:border-[#F5D5E0]/45"
              />
            </div>
          </div>
        </div>
      );
    }

    if (id === 'skills') {
      return (
        <div className="grid grid-cols-1 gap-4 sm:gap-5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.id}
                className="flex flex-col justify-between rounded-[22px] border border-[#E6D6E8] dark:border-[#4A1E66] bg-white/90 dark:bg-[#24073B] p-6 sm:p-7"
              >
                <div>
                  <p className="font-serif italic text-base text-[#6667AB] dark:text-[#9C9DE0] tabular-nums">
                    {group.index}
                  </p>
                  <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold text-[#210635] dark:text-[#F5D5E0]">
                    {group.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#4B385C] dark:text-[#E5D2E8]">
                    {group.description}
                  </p>
                </div>
                <p className="mt-5 border-t border-[#EDE2EE] dark:border-[#421C5C] pt-3.5 text-sm font-medium text-[#420D4B] dark:text-[#F5D5E0]">
                  {group.items.join(' · ')}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5">
            {CODING_PROFILES.map((profile) => (
              <a
                key={profile.id}
                href={profile.href}
                target="_blank"
                rel="noreferrer"
                className="group md:col-span-3 flex flex-col justify-between rounded-[22px] border border-[#7B337E]/30 dark:border-[#5D2E78] bg-gradient-to-br from-[#420D4B] to-[#210635] p-6 text-[#F5D5E0] hover:border-[#F5D5E0] transition-colors"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-xs font-medium text-[#C9B3DC]">{profile.handle}</p>
                    <h4 className="mt-1 font-display text-xl font-bold">{profile.platform}</h4>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[#E5D2E8]">
                  {profile.description}
                </p>
              </a>
            ))}

            {EXPERIENCE_ITEMS.map((exp) => (
              <div
                key={exp.id}
                className="md:col-span-6 rounded-[22px] border border-[#E6D6E8] dark:border-[#4A1E66] bg-white/90 dark:bg-[#24073B] p-6"
              >
                <p className="text-xs font-semibold text-[#6667AB] dark:text-[#9C9DE0] tabular-nums">
                  {exp.period} · {exp.location}
                </p>
                <h4 className="mt-1 font-display text-xl font-bold text-[#210635] dark:text-[#F5D5E0]">
                  {exp.role}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#4B385C] dark:text-[#E5D2E8]">
                  {exp.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (id === 'projects') {
      return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch">
          <div className="lg:col-span-8 flex flex-col justify-between rounded-[22px] border border-[#E6D6E8] dark:border-[#4A1E66] bg-white/90 dark:bg-[#24073B] p-5 sm:p-6">
            <MiniProjectPlate motif={activeProject.motif} title={activeProject.title} />

            <div className="mt-5">
              <p className="text-xs font-semibold text-[#6667AB] dark:text-[#9C9DE0] tabular-nums">
                {activeProject.index} · {activeProject.category} · {activeProject.year}
              </p>
              <h3 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#210635] dark:text-[#F5D5E0]">
                {activeProject.title}
              </h3>
              <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#4B385C] dark:text-[#E5D2E8]">
                {activeProject.details}
              </p>
              <p className="mt-4 pt-3 border-t border-[#EDE2EE] dark:border-[#421C5C] text-xs font-medium text-[#645075] dark:text-[#C4AECF]">
                {activeProject.tools.join(' · ')}
              </p>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous project"
                  onClick={() =>
                    setActiveProjectIdx((prev) =>
                      prev === 0 ? PROJECT_ITEMS.length - 1 : prev - 1
                    )
                  }
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DECFE0] dark:border-[#5D2E78] text-[#210635] dark:text-[#F5D5E0] hover:bg-[#420D4B] hover:text-white dark:hover:bg-[#F5D5E0] dark:hover:text-[#210635] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="Next project"
                  onClick={() =>
                    setActiveProjectIdx((prev) =>
                      prev === PROJECT_ITEMS.length - 1 ? 0 : prev + 1
                    )
                  }
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DECFE0] dark:border-[#5D2E78] text-[#210635] dark:text-[#F5D5E0] hover:bg-[#420D4B] hover:text-white dark:hover:bg-[#F5D5E0] dark:hover:text-[#210635] transition-colors cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <a
                href={activeProject.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#420D4B] hover:bg-[#7B337E] dark:bg-[#F5D5E0] dark:hover:bg-white px-5 py-2.5 text-xs font-semibold text-white dark:text-[#210635] transition-colors"
              >
                <span>View on GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-3">
            {PROJECT_ITEMS.map((project, idx) => {
              const isActive = idx === activeProjectIdx;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setActiveProjectIdx(idx)}
                  className={`flex-1 rounded-[20px] border p-5 text-left transition-colors cursor-pointer ${
                    isActive
                      ? 'border-[#420D4B] bg-[#420D4B] text-[#F5D5E0] dark:border-[#F5D5E0] dark:bg-[#F5D5E0] dark:text-[#210635]'
                      : 'border-[#E6D6E8] dark:border-[#4A1E66] bg-white/90 dark:bg-[#24073B] text-[#210635] dark:text-[#F5D5E0] hover:border-[#7B337E]'
                  }`}
                >
                  <p
                    className={`text-xs font-semibold tabular-nums ${
                      isActive ? 'text-[#E5D2E8] dark:text-[#420D4B]' : 'text-[#6667AB] dark:text-[#9C9DE0]'
                    }`}
                  >
                    {project.index} · {project.category}
                  </p>
                  <p className="mt-1 font-display text-lg font-bold leading-snug">
                    {project.title.split(' — ')[0]}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      );
    }

    if (id === 'internship') {
      return (
        <>
          {INTERNSHIP_ITEMS.map((item) => (
            <div key={item.id} className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch">
              <div className="lg:col-span-5 flex flex-col justify-between rounded-[22px] border border-[#7B337E]/30 dark:border-[#5D2E78] bg-gradient-to-br from-[#420D4B] to-[#210635] p-7 sm:p-8 text-[#F5D5E0]">
                <div>
                  <p className="text-xs font-semibold text-[#C9B3DC] tabular-nums">
                    {item.period} · {item.location}
                  </p>
                  <h3 className="mt-2 font-display text-2xl sm:text-4xl font-bold tracking-tight">
                    {item.role}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-[#D5B7DE]">
                    {item.company}
                  </p>
                </div>
                <p className="mt-6 text-sm sm:text-base leading-relaxed text-[#E5D2E8]">
                  {item.summary}
                </p>
              </div>

              <div className="lg:col-span-7 flex flex-col justify-between rounded-[22px] border border-[#E6D6E8] dark:border-[#4A1E66] bg-white/90 dark:bg-[#24073B] p-7 sm:p-8">
                <ul className="space-y-4 text-sm sm:text-base leading-relaxed text-[#420D4B] dark:text-[#F5D5E0]/92">
                  {item.outcomes.map((outcome) => (
                    <li key={outcome} className="flex items-start gap-3">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7B337E] dark:bg-[#F5D5E0]"
                        aria-hidden="true"
                      />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 border-t border-[#EDE2EE] dark:border-[#421C5C] pt-4">
                  <p className="text-xs font-semibold text-[#645075] dark:text-[#C4AECF]">
                    Production Client Sites
                  </p>
                  <p className="mt-1.5 text-sm sm:text-base font-medium text-[#210635] dark:text-[#F5D5E0]">
                    {item.clients.join(' · ')}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </>
      );
    }

    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch">
        <div className="lg:col-span-5 flex flex-col justify-between rounded-[22px] border border-[#E6D6E8] dark:border-[#4A1E66] bg-white/90 dark:bg-[#24073B] p-7 sm:p-8">
          <div>
            <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#210635] dark:text-[#F5D5E0]">
              Let’s build something together.
            </h3>
            <div className="mt-6 space-y-5">
              <div>
                <p className="text-xs font-semibold text-[#645075] dark:text-[#C4AECF]">Email</p>
                <a
                  href={`mailto:${PORTFOLIO_PROFILE.email}`}
                  className="mt-1 inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-[#210635] hover:text-[#7B337E] dark:text-[#F5D5E0] break-all"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#7B337E] dark:text-[#C4AECF]" aria-hidden="true" />
                  <span>{PORTFOLIO_PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="mt-2.5 inline-flex h-9 items-center gap-1.5 rounded-full border border-[#DECFE0] dark:border-[#5D2E78] px-3.5 text-xs font-semibold text-[#210635] dark:text-[#F5D5E0] cursor-pointer"
                >
                  {copied ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
                  <span>{copied ? 'Copied' : 'Copy Email'}</span>
                </button>
              </div>

              <div>
                <p className="text-xs font-semibold text-[#645075] dark:text-[#C4AECF]">Phone</p>
                <a
                  href={`tel:${PORTFOLIO_PROFILE.phone.replace(/-/g, '')}`}
                  className="mt-1 inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-[#210635] hover:text-[#7B337E] dark:text-[#F5D5E0] tabular-nums"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#7B337E] dark:text-[#C4AECF]" aria-hidden="true" />
                  <span>{PORTFOLIO_PROFILE.phone}</span>
                </a>
              </div>

              <div>
                <p className="text-xs font-semibold text-[#645075] dark:text-[#C4AECF]">Resume</p>
                <div className="mt-2 flex flex-wrap items-center gap-2.5">
                  <a
                    href={PORTFOLIO_PROFILE.resumeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#420D4B] hover:bg-[#7B337E] dark:bg-[#F5D5E0] dark:hover:bg-white px-4 text-xs font-semibold text-white dark:text-[#210635] transition-colors whitespace-nowrap shrink-0"
                  >
                    <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>View Resume</span>
                  </a>
                  <a
                    href={PORTFOLIO_PROFILE.resumeUrl}
                    download={PORTFOLIO_PROFILE.resumeFileName}
                    className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#DECFE0] dark:border-[#5D2E78] px-3.5 text-xs font-semibold text-[#210635] dark:text-[#F5D5E0] hover:border-[#7B337E] dark:hover:border-[#F5D5E0] transition-colors whitespace-nowrap shrink-0"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Download PDF</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-7 border-t border-[#EDE2EE] dark:border-[#421C5C] pt-4 grid grid-cols-2 gap-3">
            {PORTFOLIO_PROFILE.socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-between text-sm font-semibold text-[#210635] hover:text-[#7B337E] dark:text-[#F5D5E0]"
              >
                <span>{social.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#6667AB] dark:text-[#C4AECF]" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-7 flex flex-col justify-between rounded-[22px] border border-[#E6D6E8] dark:border-[#4A1E66] bg-white/90 dark:bg-[#24073B] p-7 sm:p-8 space-y-5"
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

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="text"
              aria-label="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="h-12 rounded-xl border border-[#DECFE0] dark:border-[#5D2E78] bg-[#FCF9FC] dark:bg-[#19042A] px-4 text-sm text-[#210635] dark:text-[#F5D5E0] placeholder:text-[#8A7696]"
            />
            <input
              type="email"
              aria-label="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              className="h-12 rounded-xl border border-[#DECFE0] dark:border-[#5D2E78] bg-[#FCF9FC] dark:bg-[#19042A] px-4 text-sm text-[#210635] dark:text-[#F5D5E0] placeholder:text-[#8A7696]"
            />
          </div>

          <textarea
            rows={5}
            aria-label="Message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Write your message..."
            className="w-full rounded-xl border border-[#DECFE0] dark:border-[#5D2E78] bg-[#FCF9FC] dark:bg-[#19042A] px-4 py-3.5 text-sm text-[#210635] dark:text-[#F5D5E0] placeholder:text-[#8A7696] resize-y"
          />

          <button
            type="submit"
            disabled={sending}
                        className="inline-flex h-12 w-full sm:w-fit items-center justify-center gap-2 rounded-full bg-[#420D4B] hover:bg-[#7B337E] dark:bg-[#F5D5E0] dark:hover:bg-white px-7 text-sm font-semibold text-white dark:text-[#210635] transition-colors cursor-pointer"
          >
            <span>{sending ? 'Sending…' : 'Send Message'}</span>
            <Send className="h-4 w-4" aria-hidden="true" />
          </button>
        </form>
      </div>
    );
  };

  const pageMeta: { id: BentoSectionId; stepLabel: string; prev: { label: string; id: string }; next: { label: string; id: string } }[] = [
    { id: 'about', stepLabel: '01. About Me', prev: { label: 'Hero', id: 'top' }, next: { label: 'Skills', id: 'skills' } },
    { id: 'skills', stepLabel: '02. Skills & Experience', prev: { label: 'About', id: 'about' }, next: { label: 'Projects', id: 'projects' } },
    { id: 'projects', stepLabel: '03. Projects', prev: { label: 'Skills', id: 'skills' }, next: { label: 'Internship', id: 'internship' } },
    { id: 'internship', stepLabel: '04. Internship', prev: { label: 'Projects', id: 'projects' }, next: { label: 'Contact', id: 'contact' } },
    { id: 'contact', stepLabel: '05. Contact', prev: { label: 'Internship', id: 'internship' }, next: { label: 'Top', id: 'top' } },
  ];

  // NORMAL MODE: exact same big Bento pages stacked statically in clean vertical flow
  if (mode === 'normal') {
    return (
      <div className="py-6 sm:py-8">
        {pageMeta.map((page) => (
          <section key={page.id} id={page.id} className="scroll-mt-24 py-8 sm:py-12 md:py-14">
            <div className="mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-10">
              <BentoShell
                id={page.id}
                stepLabel={page.stepLabel}
                prevTarget={page.prev}
                nextTarget={page.next}
                onNavigate={onNavigateSection}
              >
                {renderPageContent(page.id)}
              </BentoShell>
            </div>
          </section>
        ))}
      </div>
    );
  }

  const fullScreenMeta = fullScreenId
    ? pageMeta.find((page) => page.id === fullScreenId) ?? null
    : null;

  const fullScreenIdx = fullScreenId ? BENTO_SECTION_IDS.indexOf(fullScreenId) : -1;

  // ANIMATED MODE: bidirectional scroll-scrubbed slide-from-right stack (desktop)
  // + reversible scroll-linked horizontal slide (tablet/mobile)
  // Clicking any page opens it full screen for comfortable reading.
  return (
    <>
      {/* Desktop Sticky Scroll-Scrubbed Horizontal Deck */}
      <div
        ref={trackRef}
        className="hidden lg:block relative h-[460vh]"
        aria-label="Scroll-animated portfolio deck"
      >
        {/* Accessible anchor markers synced to scroll stops */}
        {pageMeta.map((page, idx) => (
          <div
            key={`anchor-${page.id}`}
            id={page.id}
            aria-hidden="true"
            className="pointer-events-none absolute left-0 h-px w-px"
            style={{ top: `${(idx / (pageMeta.length - 1)) * 78}%` }}
          />
        ))}

        <div className="sticky top-0 flex h-screen items-center overflow-hidden pt-16">
          <div className="relative mx-auto w-full max-w-[1380px] px-8 lg:px-10 h-[calc(100svh-96px)] flex items-center">
            {pageMeta.map((page, idx) => (
              <div
                key={page.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                style={{
                  zIndex: idx + 1,
                  transform: idx === 0 ? 'translate3d(0, 0, 0)' : 'translate3d(108%, 0, 0)',
                  opacity: idx === 0 ? 1 : 0,
                  pointerEvents: idx === activeIndex ? 'auto' : 'none',
                  willChange: 'transform, opacity',
                }}
                className="absolute inset-x-8 lg:inset-x-10"
              >
                <BentoShell
                  id={page.id}
                  stepLabel={page.stepLabel}
                  prevTarget={page.prev}
                  nextTarget={page.next}
                  onNavigate={onNavigateSection}
                  onExpand={() => setFullScreenId(page.id)}
                  showExpandHint
                  compactDesktop
                >
                  {renderPageContent(page.id)}
                </BentoShell>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tablet / Mobile Reversible Scroll-Linked Bento Stack */}
      <div className="lg:hidden py-6 sm:py-8 overflow-x-clip">
        {pageMeta.map((page) => (
          <section key={`mob-${page.id}`} className="scroll-mt-24 py-7 sm:py-10">
            <div className="mx-auto max-w-[1380px] px-4 sm:px-8">
              <ScrollLinkedSlide>
                <BentoShell
                  id={page.id}
                  stepLabel={page.stepLabel}
                  prevTarget={page.prev}
                  nextTarget={page.next}
                  onNavigate={onNavigateSection}
                  onExpand={() => setFullScreenId(page.id)}
                  showExpandHint
                >
                  {renderPageContent(page.id)}
                </BentoShell>
              </ScrollLinkedSlide>
            </div>
          </section>
        ))}
      </div>

      {/* Full-Screen Reading Overlay for Animated Pages */}
      {fullScreenMeta && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={fullScreenMeta.stepLabel}
          className="fixed inset-0 z-50 flex flex-col bg-[#FCF9FC] dark:bg-[#120320] overflow-y-auto"
        >
          {/* Sticky Top Reader Bar */}
          <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-[#E6D6E8] dark:border-[#4F2168] bg-[#FCF9FC]/95 dark:bg-[#170426]/95 backdrop-blur-md px-5 sm:px-8 py-4">
            <div className="flex items-center gap-3 min-w-0">
              <span className="font-serif italic text-lg sm:text-xl font-semibold text-[#7B337E] dark:text-[#C4AECF] truncate">
                {fullScreenMeta.stepLabel}
              </span>
            </div>

            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <button
                type="button"
                aria-label="Previous page"
                disabled={fullScreenIdx <= 0}
                onClick={() => {
                  if (fullScreenIdx > 0) {
                    setFullScreenId(BENTO_SECTION_IDS[fullScreenIdx - 1]);
                  }
                }}
                className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[#DECFE0] dark:border-[#5D2E78] px-3.5 text-xs font-semibold text-[#210635] dark:text-[#F5D5E0] hover:border-[#7B337E] dark:hover:border-[#F5D5E0] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">Prev</span>
              </button>

              <button
                type="button"
                aria-label="Next page"
                disabled={fullScreenIdx >= BENTO_SECTION_IDS.length - 1}
                onClick={() => {
                  if (fullScreenIdx < BENTO_SECTION_IDS.length - 1) {
                    setFullScreenId(BENTO_SECTION_IDS[fullScreenIdx + 1]);
                  }
                }}
                className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[#DECFE0] dark:border-[#5D2E78] px-3.5 text-xs font-semibold text-[#210635] dark:text-[#F5D5E0] hover:border-[#7B337E] dark:hover:border-[#F5D5E0] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <span className="hidden sm:inline">Next</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => setFullScreenId(null)}
                aria-label="Close full screen view"
                className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#420D4B] hover:bg-[#7B337E] dark:bg-[#F5D5E0] dark:hover:bg-white px-4 text-xs font-semibold text-white dark:text-[#210635] transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
                <span>Close</span>
              </button>
            </div>
          </div>

          {/* Spacious Full-Screen Bento Body */}
          <div className="flex-1 mx-auto w-full max-w-[1400px] px-4 sm:px-8 lg:px-10 py-8 sm:py-10">
            {renderPageContent(fullScreenMeta.id)}
          </div>
        </div>
      )}
    </>
  );
}
