import { useEffect, useRef, useState, type ReactNode } from 'react';

interface CatPullRevealProps {
  children: ReactNode;
  replayTrigger?: number;
  className?: string;
}

export function CatPullReveal({ children, replayTrigger = 0, className = '' }: CatPullRevealProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [hasEntered, setHasEntered] = useState(false);
  const [animCycle, setAnimCycle] = useState(0);

  useEffect(() => {
    const node = wrapperRef.current;
    if (!node) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setHasEntered(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setHasEntered(true);
            setAnimCycle((prev) => prev + 1);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (replayTrigger === 0) return;
    setHasEntered(true);
    setAnimCycle((prev) => prev + 1);
  }, [replayTrigger]);

  return (
    <div ref={wrapperRef} className={`relative overflow-x-clip ${className}`}>
      <div
        key={animCycle}
        className={`relative w-full ${
          hasEntered ? 'page-pull-enter' : 'opacity-0 translate-x-[88%]'
        }`}
      >
        {children}
      </div>
    </div>
  );
}
