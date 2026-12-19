import { useEffect, useState, type MouseEvent } from 'react';
import { FileText, Menu, Moon, Sun, X } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';

interface HeaderProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onNavigateSection?: (targetId: string) => void;
}

const NAV_LINKS = [
  { label: 'About', id: 'about', href: '#about' },
  { label: 'Skills', id: 'skills', href: '#skills' },
  { label: 'Projects', id: 'projects', href: '#projects' },
  { label: 'Internship', id: 'internship', href: '#internship' },
  { label: 'Contact', id: 'contact', href: '#contact' },
];

export function Header({ theme, onToggleTheme, onNavigateSection }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const handleLinkClick = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    if (!onNavigateSection) return;
    event.preventDefault();
    setMenuOpen(false);
    onNavigateSection(id);
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#0F021C]/72 backdrop-blur-md border-b border-[#F5D5E0]/12'
          : 'bg-[#0F021C]/38 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          onClick={(e) => handleLinkClick(e, 'top')}
          className="font-display text-lg font-bold tracking-tight text-[#F5D5E0] hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D5E0] rounded-sm"
        >
          {PORTFOLIO_PROFILE.brandName}
        </a>

        {/* Zone 2: Desktop Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.id)}
              className="relative py-1 text-sm font-medium text-[#E5D2E8] hover:text-white transition-colors whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#F5D5E0] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D5E0] rounded-sm"
            >
              {link.label}
            </a>
          ))}
          <a
            href={PORTFOLIO_PROFILE.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="relative inline-flex items-center gap-1.5 py-1 text-sm font-semibold text-[#F5D5E0] hover:text-white transition-colors whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#F5D5E0] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D5E0] rounded-sm"
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Resume</span>
          </a>
        </nav>

        {/* Zone 3: Single Primary Action (Theme Toggle) + Mobile Drawer Trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
            className="inline-flex h-10 items-center gap-2 rounded-full border border-[#F5D5E0]/30 bg-[#1B0530]/60 px-4 text-xs font-semibold text-[#F5D5E0] hover:border-[#F5D5E0] hover:bg-[#420D4B]/70 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D5E0]"
          >
            {theme === 'light' ? (
              <>
                <Moon className="h-3.5 w-3.5 text-[#F5D5E0]" aria-hidden="true" />
                <span>Dark</span>
              </>
            ) : (
              <>
                <Sun className="h-3.5 w-3.5 text-[#F5D5E0]" aria-hidden="true" />
                <span>Light</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-full border border-[#F5D5E0]/30 bg-[#1B0530]/60 text-[#F5D5E0] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D5E0]"
          >
            {menuOpen ? <X className="h-4 w-4" aria-hidden="true" /> : <Menu className="h-4 w-4" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#F5D5E0]/12 bg-[#0F021C]/92 backdrop-blur-md px-5 py-4"
        >
          <div className="flex flex-col divide-y divide-[#F5D5E0]/12">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  if (onNavigateSection) {
                    handleLinkClick(e, link.id);
                  } else {
                    setMenuOpen(false);
                  }
                }}
                className="flex min-h-[44px] items-center justify-between py-2.5 text-base font-medium text-[#F5D5E0] transition-colors hover:text-white"
              >
                <span>{link.label}</span>
                <span className="text-xs text-[#C4AECF]" aria-hidden="true">
                  →
                </span>
              </a>
            ))}
            <a
              href={PORTFOLIO_PROFILE.resumeUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => setMenuOpen(false)}
              className="flex min-h-[44px] items-center justify-between py-2.5 text-base font-semibold text-[#F5D5E0] transition-colors hover:text-white"
            >
              <span className="inline-flex items-center gap-2">
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>Resume</span>
              </span>
              <span className="text-xs text-[#C4AECF]" aria-hidden="true">
                ↗
              </span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
