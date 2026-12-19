import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';

export function Hero() {
  const [imageError, setImageError] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isOverControl, setIsOverControl] = useState(false);
  const [canHoverPointer, setCanHoverPointer] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const desktopPortraitRef = useRef<HTMLDivElement>(null);
  const desktopHaloRef = useRef<HTMLDivElement>(null);
  const mobilePortraitRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const syncPointerCapability = () => setCanHoverPointer(mq.matches);
    syncPointerCapability();
    mq.addEventListener('change', syncPointerCapability);
    return () => mq.removeEventListener('change', syncPointerCapability);
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;

    const updatePortrait = () => {
      rafId = 0;
      const hero = heroRef.current;
      if (!hero) return;

      const heroHeight = hero.offsetHeight || window.innerHeight;
      const progress = Math.min(1, Math.max(0, window.scrollY / (heroHeight * 0.85)));
      const eased = progress * progress * (3 - 2 * progress);
      const opacity = Math.max(0, Math.min(1, 1 - progress * 1.38));

      if (desktopPortraitRef.current) {
        desktopPortraitRef.current.style.transform = `translate3d(0, ${eased * 140}px, 0) scale(${1 - eased * 0.14})`;
        desktopPortraitRef.current.style.opacity = `${opacity}`;
      }

      if (desktopHaloRef.current) {
        desktopHaloRef.current.style.transform = `translate3d(0, ${eased * 85}px, 0) scale(${1 - eased * 0.08})`;
        desktopHaloRef.current.style.opacity = `${opacity}`;
      }

      if (mobilePortraitRef.current) {
        mobilePortraitRef.current.style.transform = `translate3d(0, ${eased * 80}px, 0) scale(${1 - eased * 0.1})`;
        mobilePortraitRef.current.style.opacity = `${opacity}`;
      }
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updatePortrait);
      }
    };

    updatePortrait();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    const el = heroRef.current;
    if (!el || !canHoverPointer) return;
    const rect = el.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    el.style.setProperty('--mx', `${x}px`);
    el.style.setProperty('--my', `${y}px`);
    if (!isHovering) {
      setIsHovering(true);
    }
  };

  const handleMouseEnter = (event: MouseEvent<HTMLElement>) => {
    if (!canHoverPointer) return;
    handleMouseMove(event);
    setIsHovering(true);
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
    setIsOverControl(false);
  };

  return (
    <section
      id="top"
      ref={heroRef}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative overflow-hidden bg-gradient-to-br from-[#0B0116] via-[#1C052E] to-[#110220] pt-24 pb-14 sm:pt-28 sm:pb-16 md:pt-28 md:pb-20 text-[#F5D5E0] border-b border-[#3D1557]/70 ${
        canHoverPointer && isHovering ? 'md:cursor-none [&_a]:md:cursor-none [&_button]:md:cursor-none' : ''
      }`}
    >
      {/* Deep Nocturnal Moon Ambient Depth (Hero Only) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-[460px] w-[460px] rounded-full bg-[#420D4B]/38 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -right-24 h-[500px] w-[500px] rounded-full bg-[#2B0C49]/55 blur-[130px]"
      />

      {/* Subtle Hover-Revealed Grid (Hero Background Only) */}
      <div
        aria-hidden="true"
        className={`hero-hover-grid pointer-events-none absolute inset-0 z-[3] hidden md:block transition-opacity duration-200 ${
          canHoverPointer && isHovering ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Glowing Moon-Theme Orb Cursor (Hero Only, Fine Pointers) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute left-0 top-0 z-30 hidden md:block transition-opacity duration-150 ${
          canHoverPointer && isHovering ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          transform: 'translate3d(var(--mx, -120px), var(--my, -120px), 0)',
        }}
      >
        <div className="relative -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
          <div
            className={`hero-cursor-aura absolute h-28 w-28 rounded-full transition-transform duration-200 ${
              isOverControl ? 'scale-125' : 'scale-100'
            }`}
          />
          <div
            className={`hero-cursor-orb h-3.5 w-3.5 rounded-full transition-transform duration-150 ${
              isOverControl ? 'scale-125' : 'scale-100'
            }`}
          />
        </div>
      </div>

      {/* ================================================================
          DESKTOP EDITORIAL POSTER HERO (md and up)
          Playful tilted "PORTfolio" display lettering in chunky poster
          font matching the reference, with enlarged portrait cutout.
         ================================================================ */}
      <div className="relative z-10 hidden md:block mx-auto max-w-6xl px-8">
        <div className="relative mx-auto w-full max-w-[1080px] @container">
          {/* Playful poster canvas */}
          <div className="relative aspect-[1080/560] w-full select-none">
            {/* Year Stamp ’26 */}
            <div
              className="absolute right-[13%] top-[8%] z-10 font-poster font-normal tracking-tight text-[#F5D5E0]/85 leading-none"
              style={{ fontSize: 'clamp(1.6rem, 3.8cqw, 2.7rem)' }}
              aria-hidden="true"
            >
              {PORTFOLIO_PROFILE.heroStamp}
            </div>

            {/* Expressive Staggered "PORTfolio" Typography (behind larger portrait) */}
            <h1 className="sr-only">
              {PORTFOLIO_PROFILE.displayFull} Portfolio {PORTFOLIO_PROFILE.heroStamp}
            </h1>

            <div
  aria-hidden="true"
  className="pointer-events-none absolute inset-0 z-10 font-poster font-black leading-none text-[#F5D5E0]"
>
  {/* P */}
  <span className="absolute left-[3%] top-[6%] -rotate-[4deg] tracking-tighter"
        style={{ fontSize: 'clamp(7rem, 19cqw, 13.5rem)' }}>P</span>

  {/* o – small, tucked under the P bowl */}
  <span className="absolute left-[16%] top-[41%] rotate-[6deg] tracking-tighter"
        style={{ fontSize: 'clamp(4.5rem, 11.5cqw, 8.2rem)' }}>o</span>

  {/* r */}
  <span className="absolute left-[25.5%] top-[17%] -rotate-[7deg] tracking-tighter"
        style={{ fontSize: 'clamp(5.5rem, 14.5cqw, 10.3rem)' }}>r</span>

  {/* t – tallest letter */}
  <span className="absolute left-[36.5%] -top-[3%] rotate-[3deg] tracking-tighter"
        style={{ fontSize: 'clamp(8rem, 21cqw, 15rem)' }}>t</span>

  {/* f */}
  <span className="absolute left-[60%] top-[9%] rotate-[9deg] tracking-tighter"
        style={{ fontSize: 'clamp(6rem, 16cqw, 11.4rem)' }}>f</span>

  {/* o */}
  <span className="absolute left-[64%] top-[38%] -rotate-[6deg] tracking-tighter"
        style={{ fontSize: 'clamp(4.5rem, 11.5cqw, 8.2rem)' }}>o</span>

  {/* l */}
  <span className="absolute left-[74%] top-[20%] -rotate-[9deg] tracking-tighter"
        style={{ fontSize: 'clamp(6rem, 16cqw, 11.4rem)' }}>l</span>

  {/* i */}
  <span className="absolute left-[82.5%] top-[14%] rotate-[6deg] tracking-tighter"
        style={{ fontSize: 'clamp(5.5rem, 14.5cqw, 10.3rem)' }}>i</span>

  {/* o */}
  <span className="absolute left-[87%] top-[36%] rotate-[12deg] tracking-tighter"
        style={{ fontSize: 'clamp(4.5rem, 11.5cqw, 8.2rem)' }}>o</span>

  {/* Name, under the P / o */}
  <span
    className="absolute left-[4.5%] top-[66%] z-20 font-sans font-semibold tracking-[0.13em] uppercase text-[#C9B3DC] leading-snug"
    style={{ fontSize: 'clamp(0.62rem, 0.96cqw, 0.8rem)' }}
  >
    Ankita Priyadarsini<br />Mallik
  </span>


              {/* R */}
              <span
                className="absolute left-[20.5%] top-[12.5%] origin-center rotate-[11deg] tracking-tighter"
                style={{ fontSize: 'clamp(5.6rem, 14.5cqw, 10.4rem)' }}
              >
                R
              </span>

              {/* Tall central t */}
              <span
                className="absolute left-[37%] top-[0%] origin-center -rotate-[3deg] tracking-tighter"
                style={{ fontSize: 'clamp(7.5rem, 19.5cqw, 14rem)' }}
              >
                t
              </span>

              {/* Playful f */}
              <span
                className="absolute left-[57.5%] top-[12%] origin-center rotate-[14deg] tracking-tighter"
                style={{ fontSize: 'clamp(5.5rem, 14.2cqw, 10rem)' }}
              >
                f
              </span>

              {/* Center-right o */}
              <span
                className="absolute left-[61.5%] top-[34%] origin-center -rotate-[6deg] tracking-tighter"
                style={{ fontSize: 'clamp(4.4rem, 11.6cqw, 8.3rem)' }}
              >
                o
              </span>

              {/* L */}
              <span
                className="absolute left-[71.5%] top-[23%] origin-center -rotate-[9deg] tracking-tighter"
                style={{ fontSize: 'clamp(5rem, 13.2cqw, 9.4rem)' }}
              >
                L
              </span>

              {/* i */}
              <span
                className="absolute left-[80%] top-[13.5%] origin-center rotate-[5deg] tracking-tighter"
                style={{ fontSize: 'clamp(5.5rem, 14cqw, 9.8rem)' }}
              >
                i
              </span>

              {/* Trailing o */}
              <span
                className="absolute left-[84%] top-[30%] origin-center rotate-[13deg] tracking-tighter"
                style={{ fontSize: 'clamp(4.4rem, 11.4cqw, 8.1rem)' }}
              >
                o
              </span>
            </div>

            {/* Subtle luminous Moon-blush halo disc directly behind portrait */}
            <div
              ref={desktopHaloRef}
              aria-hidden="true"
              style={{ willChange: 'transform, opacity' }}
              className="pointer-events-none absolute left-1/2 bottom-0 z-10 h-[72%] w-[42%] -translate-x-1/2 rounded-t-full bg-gradient-to-t from-[#7B337E]/50 via-[#6667AB]/25 to-transparent"
            />

            {/* LARGER Foreground Cutout Portrait */}
            <div
              ref={desktopPortraitRef}
              style={{ willChange: 'transform, opacity' }}
              className="absolute left-1/2 bottom-0 z-20 flex h-[97%] w-[56%] -translate-x-1/2 items-end justify-center pointer-events-none origin-bottom"
            >
              {!imageError ? (
                <img
                  src={PORTFOLIO_PROFILE.portraitSrc}
                  alt={PORTFOLIO_PROFILE.portraitAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-auto object-contain object-bottom drop-shadow-[0_20px_50px_rgba(245,213,224,0.18)]"
                />
              ) : (
                <div className="flex h-[82%] w-[72%] items-center justify-center rounded-t-full border border-[#6667AB]/60 bg-[#420D4B]/80">
                  <span className="font-display text-6xl font-bold text-[#F5D5E0]">
                    AM
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Crisp Horizon Rule + Desktop Intro Caption Bar */}
          <div className="border-t border-[#F5D5E0]/20 pt-7">
            <div className="flex items-end justify-between gap-10">
              <div className="max-w-xl">
                <p className="font-serif italic text-xl text-[#F5D5E0]">
                  {PORTFOLIO_PROFILE.roleLine}
                </p>
                <p className="mt-2 text-base leading-relaxed text-[#E5D2E8]">
                  {PORTFOLIO_PROFILE.tagline}
                </p>
              </div>

              <div className="flex items-center gap-4 shrink-0">
                <a
                  href="#projects"
                  onMouseEnter={() => setIsOverControl(true)}
                  onMouseLeave={() => setIsOverControl(false)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#F5D5E0] hover:bg-white px-6 py-3 text-sm font-semibold text-[#160324] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D5E0]"
                >
                  <span>Explore Projects</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#contact"
                  onMouseEnter={() => setIsOverControl(true)}
                  onMouseLeave={() => setIsOverControl(false)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#F5D5E0]/40 px-5 py-3 text-sm font-semibold text-[#F5D5E0] hover:border-[#F5D5E0] hover:bg-[#F5D5E0]/12 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D5E0]"
                >
                  <span>Get in Touch</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================================================================
          MOBILE HERO (below md)
          Dedicated phone-first editorial layout over dark Moon gradient
          with enlarged portrait framing.
         ================================================================ */}
      <div className="relative z-10 md:hidden mx-auto max-w-md px-5">
        <div className="flex flex-col items-center text-center">
          <div className="flex items-baseline justify-center gap-2">
            <span className="font-poster text-[2.75rem] font-normal leading-none tracking-tight text-[#F5D5E0]">
              PORTfolio
            </span>
            <span className="font-poster text-lg font-normal text-[#C9B3DC]">
              {PORTFOLIO_PROFILE.heroStamp}
            </span>
          </div>

          <p className="mt-2 font-sans text-xs font-semibold tracking-[0.14em] uppercase text-[#C9B3DC]">
            {PORTFOLIO_PROFILE.displayFull}
          </p>

          {/* Enlarged Arched Mobile Portrait Frame */}
          <div
            ref={mobilePortraitRef}
            style={{ willChange: 'transform, opacity' }}
            className="relative mt-6 flex aspect-[4/4.8] w-full max-w-[360px] items-end justify-center overflow-hidden rounded-t-full rounded-b-3xl border border-[#F5D5E0]/20 bg-gradient-to-b from-[#6667AB]/35 via-[#420D4B]/70 to-[#210635] pt-2 origin-bottom"
          >
            {!imageError ? (
              <img
                src={PORTFOLIO_PROFILE.portraitSrc}
                alt={PORTFOLIO_PROFILE.portraitAlt}
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="h-[104%] w-auto object-contain object-bottom drop-shadow-[0_14px_30px_rgba(245,213,224,0.16)]"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center">
                <span className="font-display text-5xl font-bold text-[#F5D5E0]">
                  AM
                </span>
              </div>
            )}
          </div>

          <p className="mt-6 font-serif italic text-xl text-[#F5D5E0]">
            {PORTFOLIO_PROFILE.roleLine}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-[#E5D2E8]">
            {PORTFOLIO_PROFILE.tagline}
          </p>

          <div className="mt-6 flex w-full flex-col gap-3">
            <a
              href="#projects"
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#F5D5E0] px-6 py-3 text-sm font-semibold text-[#210635] transition-colors"
            >
              <span>Explore Projects</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-1.5 rounded-full border border-[#F5D5E0]/40 px-6 py-3 text-sm font-semibold text-[#F5D5E0] transition-colors"
            >
              <span>Get in Touch</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
