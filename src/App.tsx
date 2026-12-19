/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { Layers, LayoutGrid } from 'lucide-react';
import { AnimatedShowcase, BENTO_SECTION_IDS, type BentoSectionId } from './components/AnimatedShowcase';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MobileFolderPortfolio, type MobileTabId } from './components/MobileFolderPortfolio';
import { WaveFooter } from './components/WaveFooter';

type ThemeMode = 'light' | 'dark';
type ViewMode = 'animated' | 'normal';

const THEME_STORAGE_KEY = 'ankita_portfolio_theme';
const VIEW_MODE_STORAGE_KEY = 'ankita_portfolio_view_mode';

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') {
    return 'light';
  }
  const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
  return saved === 'dark' ? 'dark' : 'light';
}

function getInitialViewMode(): ViewMode {
  if (typeof window === 'undefined') {
    return 'animated';
  }
  const saved = window.localStorage.getItem(VIEW_MODE_STORAGE_KEY);
  return saved === 'normal' ? 'normal' : 'animated';
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [viewMode, setViewMode] = useState<ViewMode>(getInitialViewMode);
  const [mobileTab, setMobileTab] = useState<MobileTabId>('about');
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  useEffect(() => {
    window.localStorage.setItem(VIEW_MODE_STORAGE_KEY, viewMode);
  }, [viewMode]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleNavigateSection = useCallback(
    (targetId: string) => {
      if (targetId === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      if (window.innerWidth < 1024) {
        const mobileTabs: MobileTabId[] = ['about', 'skills', 'projects', 'internship', 'contact', 'resume'];
        if (mobileTabs.includes(targetId as MobileTabId)) {
          setMobileTab(targetId as MobileTabId);
          document.getElementById('mobile-folder-tabs')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
      }

      const sectionIdx = BENTO_SECTION_IDS.indexOf(targetId as BentoSectionId);
      const isDesktop = window.innerWidth >= 1024;
      const track = trackRef.current;

      if (viewMode === 'animated' && isDesktop && track && sectionIdx !== -1) {
        const trackTop = track.getBoundingClientRect().top + window.scrollY;
        const maxScroll = Math.max(track.offsetHeight - window.innerHeight, 0);
        const targetY = trackTop + (sectionIdx / (BENTO_SECTION_IDS.length - 1)) * maxScroll;
        window.scrollTo({ top: targetY, behavior: 'smooth' });
        return;
      }

      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    [viewMode]
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#FCF9FC] dark:bg-[#120320] text-[#210635] dark:text-[#F5D5E0] transition-colors duration-200">
      {/* Desktop Header (phone & tablet use integrated folder-app header) */}
      <div className="hidden lg:block">
        <Header
          theme={theme}
          onToggleTheme={handleToggleTheme}
          onNavigateSection={handleNavigateSection}
        />
      </div>

      <main className="flex-1 overflow-x-clip">
        {/* Phone & Tablet Stacked Folder-Tab Journal Portfolio (< lg) */}
        <MobileFolderPortfolio
          theme={theme}
          onToggleTheme={handleToggleTheme}
          activeTab={mobileTab}
          onSelectTab={setMobileTab}
        />

        {/* Desktop Portfolio Experience (lg and up) */}
        <div className="hidden lg:block">
          <Hero />

          {/* View Style Switcher: Animated (scroll-linked horizontal slide) vs Normal (static Bento) */}
          <div className="border-b border-[#E8DCE9] dark:border-[#3F1A58] bg-[#F7F1F8]/70 dark:bg-[#170426]">
            <div className="mx-auto flex max-w-[1380px] flex-wrap items-center justify-between gap-3 px-5 sm:px-8 lg:px-10 py-4">
              <p className="text-xs sm:text-sm font-medium text-[#4B385C] dark:text-[#D8C1DF]">
                {viewMode === 'animated'
                  ? 'Scroll down to slide pages from the right (scroll up to reverse) — click any page to open full screen and read properly.'
                  : 'Showing all pages stacked in normal scrolling view.'}
              </p>

              <div
                role="group"
                aria-label="Choose portfolio layout mode"
                className="inline-flex items-center gap-1 rounded-xl border border-[#DFCEE1] dark:border-[#4F2168] bg-white/85 dark:bg-[#24073B] p-1"
              >
                <button
                  type="button"
                  aria-pressed={viewMode === 'animated'}
                  onClick={() => setViewMode('animated')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    viewMode === 'animated'
                      ? 'bg-[#420D4B] text-white dark:bg-[#F5D5E0] dark:text-[#210635]'
                      : 'text-[#4B385C] hover:text-[#210635] dark:text-[#D8C1DF] dark:hover:text-[#F5D5E0]'
                  }`}
                >
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Animated</span>
                </button>
                <button
                  type="button"
                  aria-pressed={viewMode === 'normal'}
                  onClick={() => setViewMode('normal')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    viewMode === 'normal'
                      ? 'bg-[#420D4B] text-white dark:bg-[#F5D5E0] dark:text-[#210635]'
                      : 'text-[#4B385C] hover:text-[#210635] dark:text-[#D8C1DF] dark:hover:text-[#F5D5E0]'
                  }`}
                >
                  <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Normal</span>
                </button>
              </div>
            </div>
          </div>

          <AnimatedShowcase
            mode={viewMode}
            trackRef={trackRef}
            onNavigateSection={handleNavigateSection}
          />
        </div>
      </main>

      <WaveFooter onNavigateSection={handleNavigateSection} />
    </div>
  );
}
