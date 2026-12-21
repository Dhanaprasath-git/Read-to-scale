import React, { useEffect, useRef, useState } from 'react';

interface RevealLineProps {
  children: React.ReactNode;
  delayMs?: number;
  mode?: 'mask' | 'fade';
  immediate?: boolean;
  className?: string;
}

/**
 * Editorial line-by-line reveal wrapper.
 * Uses masked slide-up for typography lines and unclipped fade-up for shadowed cards/buttons.
 */
export const RevealLine: React.FC<RevealLineProps> = ({
  children,
  delayMs = 0,
  mode = 'mask',
  immediate = false,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(() => {
    if (immediate) return true;
    if (typeof window === 'undefined') return true;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true;
    return typeof IntersectionObserver === 'undefined';
  });

  useEffect(() => {
    if (isVisible) return;

    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -24px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [isVisible]);

  if (immediate) {
    if (mode === 'fade') {
      return (
        <div
          style={{ animationDelay: `${delayMs}ms` }}
          className={`mount-reveal-fade ${className}`}
        >
          {children}
        </div>
      );
    }

    return (
      <div className={`overflow-hidden pb-[0.12em] -mb-[0.12em] ${className}`}>
        <div
          style={{ animationDelay: `${delayMs}ms` }}
          className="mount-reveal-line"
        >
          {children}
        </div>
      </div>
    );
  }

  if (mode === 'fade') {
    return (
      <div
        ref={ref}
        style={{ transitionDelay: `${delayMs}ms` }}
        className={`reveal-fade ${isVisible ? 'reveal-visible' : ''} ${className}`}
      >
        {children}
      </div>
    );
  }

  return (
    <div ref={ref} className={`overflow-hidden pb-[0.12em] -mb-[0.12em] ${className}`}>
      <div
        style={{ transitionDelay: `${delayMs}ms` }}
        className={`reveal-mask ${isVisible ? 'reveal-visible' : ''}`}
      >
        {children}
      </div>
    </div>
  );
};
