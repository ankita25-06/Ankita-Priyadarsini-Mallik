import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Briefcase,
  Check,
  Code2,
  Copy,
  Download,
  FileText,
  FolderKanban,
  Mail,
  Moon,
  Phone,
  Send,
  Sun,
  User,
} from 'lucide-react';
import {
  ABOUT_DATA,
  CODING_PROFILES,
  INTERNSHIP_ITEMS,
  PORTFOLIO_PROFILE,
  PROJECT_ITEMS,
  SKILL_GROUPS,
  type ProjectItem,
} from '../data/portfolioData';

export type MobileTabId = 'about' | 'skills' | 'projects' | 'internship' | 'contact' | 'resume';

interface TabMeta {
  id: MobileTabId;
  label: string;
  shortLabel: string;
  displayTitle: string;
  subtitle: string;
  icon: typeof User;
  lightTabBg: string;
  darkTabBg: string;
  lightText: string;
  darkText: string;
}

const ALL_TABS: TabMeta[] = [
  {
    id: 'about',
    label: 'About',
    shortLabel: 'About',
    displayTitle: 'ABOUT',
    subtitle: 'Profile · Story',
    icon: User,
    lightTabBg: 'bg-[#FCF7FB]',
    darkTabBg: 'dark:bg-[#1E0632]',
    lightText: 'text-[#210635]',
    darkText: 'dark:text-[#F5D5E0]',
  },
  {
    id: 'skills',
    label: 'Skills',
    shortLabel: 'Skills',
    displayTitle: 'SKILLS',
    subtitle: 'Stack · Profiles',
    icon: Code2,
    lightTabBg: 'bg-[#F5D5E0]',
    darkTabBg: 'dark:bg-[#3A1058]',
    lightText: 'text-[#210635]',
    darkText: 'dark:text-[#F5D5E0]',
  },
  {
    id: 'projects',
    label: 'Projects',
    shortLabel: 'Projects',
    displayTitle: 'PROJECTS',
    subtitle: 'Selected Builds',
    icon: FolderKanban,
    lightTabBg: 'bg-[#E5D3EC]',
    darkTabBg: 'dark:bg-[#49196B]',
    lightText: 'text-[#210635]',
    darkText: 'dark:text-[#F5D5E0]',
  },
  {
    id: 'internship',
    label: 'Internship',
    shortLabel: 'Intern',
    displayTitle: 'INTERNSHIP',
    subtitle: 'Jul 2026 – Present',
    icon: Briefcase,
    lightTabBg: 'bg-[#D7C4E4]',
    darkTabBg: 'dark:bg-[#57227B]',
    lightText: 'text-[#210635]',
    darkText: 'dark:text-[#F5D5E0]',
  },
  {
    id: 'contact',
    label: 'Contact',
    shortLabel: 'Contact',
    displayTitle: 'CONTACT',
    subtitle: 'Say Hello',
    icon: Mail,
    lightTabBg: 'bg-[#C9CBEB]',
    darkTabBg: 'dark:bg-[#3B3C7A]',
    lightText: 'text-[#210635]',
    darkText: 'dark:text-[#F5D5E0]',
  },
  {
    id: 'resume',
    label: 'Resume',
    shortLabel: 'Resume',
    displayTitle: 'RESUME',
    subtitle: 'Curriculum Vitae',
    icon: FileText,
    lightTabBg: 'bg-[#EFE2F2]',
    darkTabBg: 'dark:bg-[#2F0D4A]',
    lightText: 'text-[#210635]',
    darkText: 'dark:text-[#F5D5E0]',
  },
];

const BOTTOM_NAV_IDS: MobileTabId[] = ['about', 'skills', 'projects', 'contact', 'resume'];

/* Tactile offset contour emblem echoing the reference stamp graphic in Moon tones */
function MoonContourEmblem() {
  return (
    <svg
      viewBox="0 0 110 74"
      className="h-14 w-20 shrink-0"
      aria-hidden="true"
    >
      <path
        d="M12,56 C10,36 28,12 56,12 C84,12 100,34 98,56 C96,65 82,66 56,66 C30,66 14,64 12,56 Z"
        fill="none"
        stroke="#7B337E"
        strokeOpacity="0.65"
        strokeWidth="1.6"
        className="dark:stroke-[#F5D5E0]"
      />
      <path
        d="M22,53 C21,38 35,20 56,20 C77,20 89,37 88,53 C86,59 75,60 56,60 C37,60 23,59 22,53 Z"
        fill="none"
        stroke="#6667AB"
        strokeOpacity="0.75"
        strokeWidth="1.6"
        className="dark:stroke-[#C8B2E6]"
      />
      <path
        d="M34,50 C34,39 43,29 56,29 C69,29 77,39 76,50 C75,54 68,54 56,54 C44,54 34,54 34,50 Z"
        fill="none"
        stroke="#7B337E"
        strokeOpacity="0.85"
        strokeWidth="1.6"
        className="dark:stroke-[#F5D5E0]"
      />
      <circle cx="56" cy="44" r="5" fill="#420D4B" className="dark:fill-[#F5D5E0]" />
    </svg>
  );
}

function MobileProjectPlate({ motif, title }: { motif: ProjectItem['motif']; title: string }) {
  return (
    <div
      className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[#DFCCE3] dark:border-[#5D2E78]"
      aria-label={`${title} preview`}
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
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#6667AB] via-[#420D4B] to-[#1C052E] p-5">
          <div className="grid h-full w-full grid-cols-3 gap-2.5">
            <div className="rounded-lg bg-[#F5D5E0]/90" />
            <div className="col-span-2 rounded-lg bg-[#F5D5E0]/20 border border-[#F5D5E0]/35" />
            <div className="col-span-2 rounded-lg bg-[#7B337E]/85 border border-[#F5D5E0]/25" />
            <div className="rounded-lg bg-[#F5D5E0]/45" />
          </div>
        </div>
      )}
      {motif === 'arch' && (
        <div className="flex h-full w-full items-end justify-center bg-gradient-to-br from-[#F5D5E0] via-[#C4AECF] to-[#6667AB] px-6 pt-5">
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

interface MobileFolderPortfolioProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  activeTab?: MobileTabId;
  onSelectTab?: (tab: MobileTabId) => void;
}

export function MobileFolderPortfolio({
  theme,
  onToggleTheme,
  activeTab: controlledTab,
  onSelectTab,
}: MobileFolderPortfolioProps) {
  const [internalTab, setInternalTab] = useState<MobileTabId>('about');
  const activeTab = controlledTab ?? internalTab;
  const [activeProjectIdx, setActiveProjectIdx] = useState(0);
  const [imageError, setImageError] = useState(false);
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const heroHeaderRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const tabsAnchorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const hero = heroHeaderRef.current;
      const portrait = portraitRef.current;
      if (!hero || !portrait) return;

      const h = hero.offsetHeight || 280;
      const progress = Math.min(1, Math.max(0, window.scrollY / (h * 0.9)));
      const eased = progress * progress * (3 - 2 * progress);
      const opacity = Math.max(0, Math.min(1, 1 - progress * 1.4));

      portrait.style.transform = `translate3d(0, ${eased * 56}px, 0) scale(${1 - eased * 0.1})`;
      portrait.style.opacity = `${opacity}`;
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const activeMeta = ALL_TABS.find((t) => t.id === activeTab) ?? ALL_TABS[0];
  const activeProject = PROJECT_ITEMS[activeProjectIdx];

  // Staggered 2-row folder tabs like the reference (back row + front row overlapping)
  const backRowTabs: TabMeta[] = [ALL_TABS[3], ALL_TABS[4], ALL_TABS[5]]; // Internship, Contact, Resume
  const frontRowTabs: TabMeta[] = [ALL_TABS[0], ALL_TABS[1], ALL_TABS[2]]; // About, Skills, Projects

  const selectTab = (id: MobileTabId, scrollToCard = false) => {
    if (onSelectTab) {
      onSelectTab(id);
    } else {
      setInternalTab(id);
    }
    if (scrollToCard && tabsAnchorRef.current) {
      tabsAnchorRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please fill in your name, email, and message.');
      setSubmitted(false);
      return;
    }
    if (!email.includes('@')) {
      setError('Please enter a valid email address.');
      setSubmitted(false);
      return;
    }
    setError('');
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="lg:hidden relative flex flex-col bg-[#FCF9FC] dark:bg-[#120320] text-[#210635] dark:text-[#F5D5E0]">
      {/* =================================================================
          TOP HERO AREA (Replaces "bloom" & mountains with Hero Portrait!)
         ================================================================= */}
      <div
        ref={heroHeaderRef}
        className="relative overflow-hidden bg-gradient-to-br from-[#0B0116] via-[#1C052E] to-[#110220] px-4 sm:px-8 pt-5 sm:pt-7 pb-12 sm:pb-14 text-[#F5D5E0]"
      >
        <div className="relative z-10 mx-auto max-w-2xl">
        {/* Subtle ambient moon glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 top-6 h-48 w-48 rounded-full bg-[#7B337E]/38 blur-[65px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-16 bottom-0 h-40 w-40 rounded-full bg-[#6667AB]/30 blur-[60px]"
        />

        {/* Compact Top Bar: Wordmark + Theme Toggle */}
        <div className="relative z-20 flex items-center justify-between gap-3">
          <div>
            <p className="font-poster text-[2rem] leading-none tracking-tight text-[#F5D5E0] drop-shadow-[2px_2px_0px_#7B337E]">
              PORTfolio
              <span className="ml-1.5 text-sm font-poster text-[#C9B3DC] drop-shadow-none">
                {PORTFOLIO_PROFILE.heroStamp}
              </span>
            </p>
            <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C9B3DC]">
              {PORTFOLIO_PROFILE.brandName}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F5D5E0]/35 bg-[#1B0530]/75 text-[#F5D5E0] cursor-pointer"
            >
              {theme === 'light' ? <Moon className="h-4 w-4" aria-hidden="true" /> : <Sun className="h-4 w-4" aria-hidden="true" />}
            </button>

            <div
              aria-hidden="true"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-dashed border-[#F5D5E0]/60 bg-[#210635]/60 font-display text-sm font-extrabold text-[#F5D5E0]"
            >
              AM
            </div>
          </div>
        </div>

        {/* Tagline left + Enlarged Hero Cutout Portrait right (in place of mountains) */}
        <div className="relative z-10 mt-3 grid grid-cols-12 items-end min-h-[210px]">
          <div className="col-span-5 pb-4">
            <p className="font-serif italic text-lg leading-snug text-[#F5D5E0] -rotate-2">
              Code.
              <br />
              Build.
              <br />
              Better Days
            </p>
            <div className="mt-2 h-[2px] w-14 rounded-full bg-gradient-to-r from-[#F5D5E0] to-[#7B337E]" />
            <p className="mt-3 text-[11px] leading-snug text-[#D8C1DF]">
              Full-Stack · AI Agents · QA Testing
            </p>
          </div>

          <div
            ref={portraitRef}
            style={{ willChange: 'transform, opacity' }}
            className="col-span-7 relative -mb-12 flex h-[238px] items-end justify-end origin-bottom pointer-events-none"
          >
            <div
              aria-hidden="true"
              className="absolute right-2 bottom-0 h-[82%] w-[86%] rounded-t-full bg-gradient-to-t from-[#7B337E]/50 via-[#6667AB]/25 to-transparent"
            />
            {!imageError ? (
              <img
                src={PORTFOLIO_PROFILE.portraitSrc}
                alt={PORTFOLIO_PROFILE.portraitAlt}
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="relative z-10 h-full w-auto max-w-none object-contain object-bottom drop-shadow-[0_12px_28px_rgba(245,213,224,0.2)]"
              />
            ) : (
              <div className="relative z-10 flex h-44 w-36 items-center justify-center rounded-t-full bg-[#420D4B] font-display text-4xl font-bold text-[#F5D5E0]">
                AM
              </div>
            )}
          </div>
        </div>
        </div>
      </div>

      {/* =================================================================
          STACKED LAYERED FOLDER TABS (Guji / Nyeri / Huila Style!)
         ================================================================= */}
      <div
        id="mobile-folder-tabs"
        ref={tabsAnchorRef}
        className="relative z-20 mx-auto w-full max-w-2xl -mt-9 px-2.5 sm:px-6 scroll-mt-2"
      >
        {/* Back Row Folder Tabs: Internship, Contact, Resume */}
        <div className="flex items-end gap-1 px-2 -mb-2.5" role="tablist" aria-label="Portfolio sections row 1">
          {backRowTabs.map((tab, idx) => {
            const isActive = tab.id === activeTab;
            const nudge = idx === 0 ? 'translate-y-0.5' : idx === 1 ? 'translate-y-1' : 'translate-y-0';
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => selectTab(tab.id)}
                className={`relative flex-1 rounded-t-[16px] border border-b-0 px-2 pt-2.5 pb-4 text-[11px] font-bold uppercase tracking-[0.08em] transition-all cursor-pointer whitespace-nowrap ${nudge} ${
                  isActive
                    ? 'z-30 border-[#C89EC4] dark:border-[#F5D5E0]/75 bg-[#FCF7FB] dark:bg-[#1E0632] text-[#210635] dark:text-[#F5D5E0] shadow-[0_-4px_14px_rgba(33,6,53,0.12)]'
                    : `${tab.lightTabBg} ${tab.darkTabBg} ${tab.lightText} ${tab.darkText} border-[#D4BCD8] dark:border-[#5D2E78] opacity-95 hover:opacity-100`
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Back Folder Lip Strip */}
        <div
          aria-hidden="true"
          className="h-3 rounded-t-[16px] border-t border-x border-[#CEB6D2] dark:border-[#5D2E78] bg-[#E8D8EC] dark:bg-[#2F0D4A] mx-0.5"
        />

        {/* Front Row Folder Tabs: About, Skills, Projects */}
        <div className="flex items-end gap-1 -mt-2.5 px-1" role="tablist" aria-label="Portfolio sections row 2">
          {frontRowTabs.map((tab, idx) => {
            const isActive = tab.id === activeTab;
            const lift = isActive ? 'z-30 translate-y-[1px]' : idx === 1 ? 'z-20' : 'z-10';
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => selectTab(tab.id)}
                className={`relative flex-1 rounded-t-[18px] border border-b-0 px-2 py-2.5 text-[11px] font-extrabold uppercase tracking-[0.08em] transition-all cursor-pointer whitespace-nowrap ${lift} ${
                  isActive
                    ? 'border-[#C89EC4] dark:border-[#F5D5E0]/75 bg-[#FCF7FB] dark:bg-[#1E0632] text-[#210635] dark:text-[#F5D5E0] shadow-[0_-6px_16px_rgba(33,6,53,0.1)]'
                    : `${tab.lightTabBg} ${tab.darkTabBg} ${tab.lightText} ${tab.darkText} border-[#D4BCD8] dark:border-[#5D2E78] shadow-[inset_0_-3px_6px_rgba(33,6,53,0.06)]`
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* ===============================================================
            ACTIVE FOLDER SHEET (Seamless paper card beneath the tabs!)
           =============================================================== */}
        <section
          role="tabpanel"
          aria-label={activeMeta.label}
          className="relative z-20 -mt-px rounded-b-[28px] rounded-t-[14px] border border-[#C89EC4] dark:border-[#5D2E78] bg-[#FCF7FB] dark:bg-[#1E0632] px-5 pt-6 pb-8 shadow-[0_18px_40px_rgba(33,6,53,0.12)] dark:shadow-[0_20px_48px_rgba(0,0,0,0.48)]"
        >
          {/* Sheet Heading Row (matches bold GUJI + pink contour icon!) */}
          <div className="flex items-center justify-between gap-3 border-b border-[#E7D8EA] dark:border-[#4A1E66] pb-4">
            <div className="min-w-0">
              <h2
                className="font-poster text-[2.15rem] sm:text-[2.45rem] leading-none tracking-tight text-[#210635] dark:text-[#F5D5E0]"
                style={{
                  textShadow:
                    theme === 'light'
                      ? '2.5px 2.5px 0px #F5D5E0, 3.5px 3.5px 0px rgba(123,51,126,0.45)'
                      : '2.5px 2.5px 0px #7B337E',
                }}
              >
                {activeMeta.displayTitle}
              </h2>
              <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#7B337E] dark:text-[#C8B2E6]">
                {activeMeta.subtitle}
              </p>
            </div>

            <MoonContourEmblem />
          </div>

          {/* ================= TAB 1: ABOUT ================= */}
          {activeTab === 'about' && (
            <div className="mt-5 space-y-5">
              <div className="flex items-center gap-4">
                <img
                  src={PORTFOLIO_PROFILE.aboutPortraitSrc}
                  alt={PORTFOLIO_PROFILE.aboutPortraitAlt}
                  referrerPolicy="no-referrer"
                  className="h-24 w-20 shrink-0 rounded-2xl object-cover object-top border-2 border-[#E6D6E8] dark:border-[#5D2E78]"
                />
                <div className="min-w-0">
                  <p className="font-serif italic text-xl leading-snug text-[#420D4B] dark:text-[#F5D5E0]">
                    {PORTFOLIO_PROFILE.displayFull}
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#645075] dark:text-[#C4AECF]">
                    {PORTFOLIO_PROFILE.roleLine}
                  </p>
                </div>
              </div>

              {/* Hairline ledger rows matching Natural / Light roast / Rested 16 days */}
              <div className="divide-y divide-[#E7D8EA] dark:divide-[#4A1E66] border-y border-[#E7D8EA] dark:border-[#4A1E66] text-sm">
                {ABOUT_DATA.details.map((row) => (
                  <div key={row.label} className="flex items-start justify-between gap-4 py-2.5">
                    <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#7B337E] dark:text-[#C4AECF] shrink-0">
                      {row.label}
                    </span>
                    <span className="text-right text-xs font-semibold text-[#210635] dark:text-[#F5D5E0] break-words min-w-0">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-3 text-sm leading-relaxed text-[#420D4B] dark:text-[#E5D2E8]">
                {ABOUT_DATA.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              {/* Bottom quick links echoing "TASTES LIKE" capsules */}
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#645075] dark:text-[#C4AECF]">
                  Focus Areas
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {['Full-Stack Web', 'AI Agents', 'QA Testing', 'Automation'].map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-[#D4BCD8] dark:border-[#5D2E78] bg-[#F5EAF7] dark:bg-[#2F0D4A] px-3.5 py-1 text-xs font-semibold text-[#210635] dark:text-[#F5D5E0]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ================= TAB 2: SKILLS ================= */}
          {activeTab === 'skills' && (
            <div className="mt-5 space-y-5">
              <div className="divide-y divide-[#E7D8EA] dark:divide-[#4A1E66]">
                {SKILL_GROUPS.map((group) => (
                  <div key={group.id} className="py-4 first:pt-0">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-display text-lg font-bold text-[#210635] dark:text-[#F5D5E0]">
                        {group.title}
                      </h3>
                      <span className="font-serif italic text-sm font-semibold text-[#7B337E] dark:text-[#C4AECF] tabular-nums">
                        {group.index}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#5C496B] dark:text-[#D8C1DF]">
                      {group.description}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {group.items.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full border border-[#DFCCE3] dark:border-[#5D2E78] bg-white dark:bg-[#2A0942] px-3 py-1 text-xs font-semibold text-[#420D4B] dark:text-[#F5D5E0]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* LeetCode & Codeforces */}
              <div className="border-t border-[#E7D8EA] dark:border-[#4A1E66] pt-4">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#645075] dark:text-[#C4AECF]">
                  Coding Profiles
                </p>
                <div className="mt-3 grid grid-cols-1 gap-2.5">
                  {CODING_PROFILES.map((profile) => (
                    <a
                      key={profile.id}
                      href={profile.href}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between gap-3 rounded-2xl border border-[#DFCCE3] dark:border-[#5D2E78] bg-[#F5EAF7]/70 dark:bg-[#2A0942] px-4 py-3 text-left transition-colors"
                    >
                      <div className="min-w-0">
                        <p className="font-display text-base font-bold text-[#210635] dark:text-[#F5D5E0]">
                          {profile.platform}{' '}
                          <span className="text-xs font-semibold text-[#7B337E] dark:text-[#C4AECF]">
                            {profile.handle}
                          </span>
                        </p>
                        <p className="mt-0.5 text-xs text-[#5C496B] dark:text-[#D8C1DF]">
                          {profile.description}
                        </p>
                      </div>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-[#7B337E] dark:text-[#F5D5E0]" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ================= TAB 3: PROJECTS ================= */}
          {activeTab === 'projects' && (
            <div className="mt-5 space-y-5">
              {/* Compact Project Selector Pills */}
              <div className="grid grid-cols-2 gap-2">
                {PROJECT_ITEMS.map((proj, idx) => {
                  const selected = idx === activeProjectIdx;
                  return (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={() => setActiveProjectIdx(idx)}
                      className={`rounded-xl border px-3 py-2 text-left transition-colors cursor-pointer ${
                        selected
                          ? 'border-[#420D4B] bg-[#420D4B] text-[#F5D5E0] dark:border-[#F5D5E0] dark:bg-[#F5D5E0] dark:text-[#210635]'
                          : 'border-[#DFCCE3] dark:border-[#5D2E78] bg-white dark:bg-[#2A0942] text-[#210635] dark:text-[#F5D5E0]'
                      }`}
                    >
                      <span className="block text-[10px] font-semibold opacity-80 tabular-nums">
                        {proj.index} · {proj.year}
                      </span>
                      <span className="block truncate font-display text-sm font-bold">
                        {proj.title.split(' — ')[0]}
                      </span>
                    </button>
                  );
                })}
              </div>

              <MobileProjectPlate motif={activeProject.motif} title={activeProject.title} />

              <div>
                <h3 className="font-display text-xl font-bold leading-snug text-[#210635] dark:text-[#F5D5E0]">
                  {activeProject.title}
                </h3>

                <div className="mt-3 divide-y divide-[#E7D8EA] dark:divide-[#4A1E66] border-y border-[#E7D8EA] dark:border-[#4A1E66] text-xs">
                  <div className="flex justify-between gap-4 py-2">
                    <span className="font-bold uppercase tracking-[0.1em] text-[#7B337E] dark:text-[#C4AECF]">Category</span>
                    <span className="font-semibold text-[#210635] dark:text-[#F5D5E0]">{activeProject.category}</span>
                  </div>
                  <div className="flex justify-between gap-4 py-2">
                    <span className="font-bold uppercase tracking-[0.1em] text-[#7B337E] dark:text-[#C4AECF]">Role</span>
                    <span className="font-semibold text-[#210635] dark:text-[#F5D5E0]">{activeProject.role}</span>
                  </div>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#420D4B] dark:text-[#E5D2E8]">
                  {activeProject.details}
                </p>

                <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#420D4B] dark:text-[#E5D2E8]">
                  {activeProject.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7B337E] dark:bg-[#F5D5E0]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {activeProject.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full border border-[#DFCCE3] dark:border-[#5D2E78] bg-[#F5EAF7] dark:bg-[#2F0D4A] px-2.5 py-1 text-[11px] font-semibold text-[#210635] dark:text-[#F5D5E0]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                <a
                  href={activeProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#420D4B] dark:bg-[#F5D5E0] px-5 text-sm font-semibold text-white dark:text-[#210635]"
                >
                  <span>View on GitHub</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          )}

          {/* ================= TAB 4: INTERNSHIP ================= */}
          {activeTab === 'internship' && (
            <div className="mt-5 space-y-5">
              {INTERNSHIP_ITEMS.map((item) => (
                <div key={item.id} className="space-y-4">
                  <div className="rounded-2xl bg-gradient-to-br from-[#420D4B] to-[#210635] p-5 text-[#F5D5E0]">
                    <p className="text-[11px] font-semibold text-[#C9B3DC] tabular-nums">
                      {item.period} · {item.location}
                    </p>
                    <h3 className="mt-1.5 font-display text-2xl font-bold leading-tight">
                      {item.role}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[#D5B7DE]">
                      {item.company}
                    </p>
                  </div>

                  <p className="text-sm leading-relaxed text-[#420D4B] dark:text-[#E5D2E8]">
                    {item.summary}
                  </p>

                  <ul className="divide-y divide-[#E7D8EA] dark:divide-[#4A1E66] border-y border-[#E7D8EA] dark:border-[#4A1E66]">
                    {item.outcomes.map((outcome) => (
                      <li key={outcome} className="flex items-start gap-2.5 py-3 text-xs leading-relaxed text-[#420D4B] dark:text-[#E5D2E8]">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7B337E] dark:bg-[#F5D5E0]" aria-hidden="true" />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>

                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#645075] dark:text-[#C4AECF]">
                      7+ Production Client Sites
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {item.clients.map((client) => (
                        <span
                          key={client}
                          className="rounded-full border border-[#DFCCE3] dark:border-[#5D2E78] bg-[#F5EAF7] dark:bg-[#2F0D4A] px-3 py-1 text-xs font-semibold text-[#210635] dark:text-[#F5D5E0]"
                        >
                          {client}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* ================= TAB 5: CONTACT ================= */}
          {activeTab === 'contact' && (
            <div className="mt-5 space-y-5">
              <div className="divide-y divide-[#E7D8EA] dark:divide-[#4A1E66] border-y border-[#E7D8EA] dark:border-[#4A1E66]">
                <div className="py-3">
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#7B337E] dark:text-[#C4AECF]">Email</p>
                  <a
                    href={`mailto:${PORTFOLIO_PROFILE.email}`}
                    className="mt-1 flex items-center gap-2 text-xs font-semibold text-[#210635] dark:text-[#F5D5E0] break-all"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#7B337E] dark:text-[#C4AECF]" aria-hidden="true" />
                    <span>{PORTFOLIO_PROFILE.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="mt-2 inline-flex h-8 items-center gap-1.5 rounded-full border border-[#DECFE0] dark:border-[#5D2E78] px-3 text-xs font-semibold text-[#210635] dark:text-[#F5D5E0] cursor-pointer"
                  >
                    {copied ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
                    <span>{copied ? 'Copied' : 'Copy Email'}</span>
                  </button>
                </div>

                <div className="py-3">
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#7B337E] dark:text-[#C4AECF]">Phone</p>
                  <a
                    href={`tel:${PORTFOLIO_PROFILE.phone.replace(/-/g, '')}`}
                    className="mt-1 inline-flex items-center gap-2 text-sm font-semibold text-[#210635] dark:text-[#F5D5E0] tabular-nums"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[#7B337E] dark:text-[#C4AECF]" aria-hidden="true" />
                    <span>{PORTFOLIO_PROFILE.phone}</span>
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {PORTFOLIO_PROFILE.socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-between rounded-xl border border-[#DFCCE3] dark:border-[#5D2E78] bg-[#F5EAF7]/70 dark:bg-[#2A0942] px-3.5 py-2.5 text-xs font-semibold text-[#210635] dark:text-[#F5D5E0]"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#7B337E] dark:text-[#C4AECF]" aria-hidden="true" />
                  </a>
                ))}
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-3 pt-1">
                {submitted && (
                  <div
                    role="status"
                    className="rounded-xl border border-[#D8B6CE] dark:border-[#6667AB] bg-[#F5D5E0]/45 dark:bg-[#420D4B] px-3.5 py-2.5 text-xs font-medium text-[#210635] dark:text-[#F5D5E0]"
                  >
                    Message noted locally for this preview. Thank you!
                  </div>
                )}
                {error && (
                  <div
                    role="alert"
                    className="rounded-xl border border-[#7B337E]/50 bg-[#F5D5E0]/35 dark:bg-[#420D4B] px-3.5 py-2.5 text-xs font-medium text-[#420D4B] dark:text-[#F5D5E0]"
                  >
                    {error}
                  </div>
                )}

                <input
                  type="text"
                  aria-label="Your Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="h-11 w-full rounded-xl border border-[#DECFE0] dark:border-[#5D2E78] bg-white dark:bg-[#19042A] px-3.5 text-sm text-[#210635] dark:text-[#F5D5E0] placeholder:text-[#8A7696]"
                />
                <input
                  type="email"
                  aria-label="Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  className="h-11 w-full rounded-xl border border-[#DECFE0] dark:border-[#5D2E78] bg-white dark:bg-[#19042A] px-3.5 text-sm text-[#210635] dark:text-[#F5D5E0] placeholder:text-[#8A7696]"
                />
                <textarea
                  rows={4}
                  aria-label="Message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message..."
                  className="w-full rounded-xl border border-[#DECFE0] dark:border-[#5D2E78] bg-white dark:bg-[#19042A] px-3.5 py-3 text-sm text-[#210635] dark:text-[#F5D5E0] placeholder:text-[#8A7696]"
                />
                <button
                  type="submit"
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#420D4B] dark:bg-[#F5D5E0] px-6 text-sm font-semibold text-white dark:text-[#210635] cursor-pointer"
                >
                  <span>Send Message</span>
                  <Send className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>
            </div>
          )}

          {/* ================= TAB 6: RESUME ================= */}
          {activeTab === 'resume' && (
            <div className="mt-5 space-y-5">
              <div className="rounded-2xl border border-[#DFCCE3] dark:border-[#5D2E78] bg-gradient-to-br from-[#F5D5E0]/55 via-white to-[#E5D3EC]/60 dark:from-[#3A1058] dark:via-[#24073B] dark:to-[#18042A] p-5">
                <div className="flex items-start gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#420D4B] dark:bg-[#F5D5E0] text-[#F5D5E0] dark:text-[#210635]">
                    <FileText className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-lg font-bold text-[#210635] dark:text-[#F5D5E0]">
                      {PORTFOLIO_PROFILE.displayFull}
                    </p>
                    <p className="mt-0.5 text-xs text-[#645075] dark:text-[#C4AECF]">
                      PDF · {PORTFOLIO_PROFILE.resumeFileName}
                    </p>
                  </div>
                </div>

                <div className="mt-4 divide-y divide-[#E7D8EA] dark:divide-[#4A1E66] border-y border-[#E7D8EA] dark:border-[#4A1E66] text-xs">
                  <div className="flex justify-between gap-4 py-2">
                    <span className="font-bold uppercase tracking-[0.08em] text-[#7B337E] dark:text-[#C4AECF]">Role</span>
                    <span className="text-right font-semibold text-[#210635] dark:text-[#F5D5E0]">SWE & QA Testing Intern</span>
                  </div>
                  <div className="flex justify-between gap-4 py-2">
                    <span className="font-bold uppercase tracking-[0.08em] text-[#7B337E] dark:text-[#C4AECF]">Projects</span>
                    <span className="text-right font-semibold text-[#210635] dark:text-[#F5D5E0]">4 Featured Builds</span>
                  </div>
                  <div className="flex justify-between gap-4 py-2">
                    <span className="font-bold uppercase tracking-[0.08em] text-[#7B337E] dark:text-[#C4AECF]">Profiles</span>
                    <span className="text-right font-semibold text-[#210635] dark:text-[#F5D5E0]">GitHub · LeetCode · Codeforces</span>
                  </div>
                </div>

                <div className="mt-5 flex flex-col gap-2.5">
                  <a
                    href={PORTFOLIO_PROFILE.resumeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#420D4B] dark:bg-[#F5D5E0] px-5 text-sm font-semibold text-white dark:text-[#210635]"
                  >
                    <FileText className="h-4 w-4" aria-hidden="true" />
                    <span>View Resume</span>
                  </a>
                  <a
                    href={PORTFOLIO_PROFILE.resumeUrl}
                    download={PORTFOLIO_PROFILE.resumeFileName}
                    className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border border-[#C89EC4] dark:border-[#5D2E78] px-5 text-sm font-semibold text-[#210635] dark:text-[#F5D5E0]"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Download PDF</span>
                  </a>
                </div>
              </div>
            </div>
          )}
        </section>
      </div>

      {/* =================================================================
          FIXED MOBILE BOTTOM NAV BAR (echoing Beans / Brew / Notes / Me)
         ================================================================= */}
      <nav
        aria-label="Mobile portfolio tabs"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-[#E6D6E8] dark:border-[#4F2168] bg-[#FCF7FB]/95 dark:bg-[#170426]/95 backdrop-blur-md px-2 pt-2 pb-[max(0.6rem,env(safe-area-inset-bottom))]"
      >
        <div className="mx-auto grid max-w-xl grid-cols-5 gap-1">
          {BOTTOM_NAV_IDS.map((id) => {
            const tab = ALL_TABS.find((t) => t.id === id)!;
            const Icon = tab.icon;
            const isActive = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => selectTab(id, true)}
                className={`flex flex-col items-center justify-center gap-1 rounded-xl py-1.5 text-[10px] font-bold transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#7B337E] dark:text-[#F5D5E0]'
                    : 'text-[#6D5B7D] dark:text-[#B8A1C7]'
                }`}
              >
                <span
                  className={`flex h-7 w-7 items-center justify-center rounded-full transition-colors ${
                    isActive
                      ? 'bg-[#F5D5E0] text-[#420D4B] dark:bg-[#F5D5E0] dark:text-[#210635]'
                      : ''
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span>{tab.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
