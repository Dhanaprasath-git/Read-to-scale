import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play, Rotate3d } from 'lucide-react';
import { Product } from '../types/store';
import { getColorFinishStyle } from '../utils/colorFinish';

interface Interactive3DViewerProps {
  product: Product;
  variantName: string;
  variantHex: string;
  className?: string;
}

interface SlideDef {
  id: string;
  label: string;
  badge: string;
  kind: 'photo' | 'iso' | 'macro' | 'pedestal';
}

export const Interactive3DViewer: React.FC<Interactive3DViewerProps> = ({
  product,
  variantName,
  variantHex,
  className = '',
}) => {
  const slides: SlideDef[] = [
    {
      id: 'front',
      label: '01 / Studio View',
      badge: 'Travertine Stage',
      kind: 'photo',
    },
    {
      id: 'angle-3d',
      label: '02 / 3D Perspective',
      badge: 'Sculpted Chassis',
      kind: 'iso',
    },
    {
      id: 'macro',
      label: '03 / Finish Detail',
      badge: variantName,
      kind: 'macro',
    },
    {
      id: 'pedestal',
      label: '04 / Surface Grain',
      badge: 'Craft Closeup',
      kind: 'pedestal',
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const [autoSpin, setAutoSpin] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [isSwiping, setIsSwiping] = useState(false);
  const [swipeAxis, setSwipeAxis] = useState<'x' | 'y'>('x');
  const [dragPct, setDragPct] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, px: 0, py: 0, gx: 50, gy: 50 });

  const stageRef = useRef<HTMLDivElement | null>(null);
  const pointerStart = useRef<{ x: number; y: number } | null>(null);
  const activeAxisRef = useRef<'x' | 'y' | null>(null);
  const wheelCooldown = useRef<number>(0);

  useEffect(() => {
    setActiveIndex(0);
    setDragPct(0);
    setTilt({ rx: 0, ry: 0, px: 0, py: 0, gx: 50, gy: 50 });
  }, [product.id]);

  // Smooth auto-swipe when not hovered or swiping
  useEffect(() => {
    if (!autoSpin || isHovered || isSwiping) return;
    const timer = window.setInterval(() => {
      setSwipeAxis('x');
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [autoSpin, isHovered, isSwiping, slides.length]);

  const selectSlide = (idx: number, axis: 'x' | 'y' = 'x') => {
    setSwipeAxis(axis);
    setActiveIndex((idx + slides.length) % slides.length);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (
      (e.target as HTMLElement).closest('button') ||
      (e.target as HTMLElement).closest('[data-thumb-strip]')
    ) {
      return;
    }
    setAutoSpin(false);
    setIsSwiping(true);
    activeAxisRef.current = null;
    pointerStart.current = { x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;

    setTilt({
      rx: Number((-ny * 10).toFixed(2)),
      ry: Number((nx * 14).toFixed(2)),
      px: Number((-nx * 8).toFixed(2)),
      py: Number((-ny * 6).toFixed(2)),
      gx: Math.round(((e.clientX - rect.left) / rect.width) * 100),
      gy: Math.round(((e.clientY - rect.top) / rect.height) * 100),
    });

    if (!isSwiping || !pointerStart.current) return;
    const dx = e.clientX - pointerStart.current.x;
    const dy = e.clientY - pointerStart.current.y;

    if (!activeAxisRef.current && (Math.abs(dx) > 6 || Math.abs(dy) > 6)) {
      const axis = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y';
      activeAxisRef.current = axis;
      setSwipeAxis(axis);
    }

    if (activeAxisRef.current === 'x') {
      const pct = (dx / Math.max(180, rect.width)) * 100;
      setDragPct(Math.max(-95, Math.min(95, pct)));
    } else if (activeAxisRef.current === 'y') {
      const pct = (dy / Math.max(180, rect.height)) * 100;
      setDragPct(Math.max(-95, Math.min(95, pct)));
    }
  };

  const finishSwipe = (endX: number, endY: number) => {
    if (!isSwiping) return;
    const start = pointerStart.current;
    const axis = activeAxisRef.current ?? 'x';

    setIsSwiping(false);
    pointerStart.current = null;
    activeAxisRef.current = null;
    setDragPct(0);

    if (!start) return;
    const dx = endX - start.x;
    const dy = endY - start.y;
    const delta = axis === 'x' ? dx : dy;

    if (delta < -24) {
      selectSlide(activeIndex + 1, axis);
    } else if (delta > 24) {
      selectSlide(activeIndex - 1, axis);
    } else if (Math.abs(dx) < 8 && Math.abs(dy) < 8) {
      selectSlide(activeIndex + 1, 'x');
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    finishSwipe(e.clientX, e.clientY);
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    if (isSwiping) {
      setIsSwiping(false);
      pointerStart.current = null;
      activeAxisRef.current = null;
      setDragPct(0);
    }
    setTilt({ rx: 0, ry: 0, px: 0, py: 0, gx: 50, gy: 50 });
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    // Support horizontal trackpad two-finger swipe without blocking page scroll
    if (Math.abs(e.deltaX) > 20 && Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
      const now = Date.now();
      if (now - wheelCooldown.current < 420) return;
      wheelCooldown.current = now;
      setAutoSpin(false);
      selectSlide(e.deltaX > 0 ? activeIndex + 1 : activeIndex - 1, 'x');
    }
  };

  const getSlideTransform = (kind: SlideDef['kind']) => {
    if (kind === 'iso') return `scale(1.08) translate3d(${tilt.px}px, ${tilt.py}px, 0) rotate(-2deg)`;
    if (kind === 'macro') return `scale(1.22) translate3d(${tilt.px}px, ${tilt.py}px, 0) rotate(2deg)`;
    if (kind === 'pedestal') return `scale(1.15) translate3d(${tilt.px}px, ${tilt.py - 10}px, 0)`;
    return `scale(1.03) translate3d(${tilt.px}px, ${tilt.py}px, 0)`;
  };

  const displayAngle = activeIndex * 90;
  const isDefaultColor = variantName === product.variants[0]?.name;
  const finishStyle = getColorFinishStyle(variantHex);

  return (
    <div
      ref={stageRef}
      onPointerEnter={() => setIsHovered(true)}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerLeave}
      onPointerLeave={handlePointerLeave}
      onWheel={handleWheel}
      style={{ perspective: '1200px' }}
      className={`relative flex min-h-[440px] touch-none select-none flex-col justify-between overflow-hidden bg-gradient-to-br from-white/45 via-alabaster/30 to-champagne/35 p-4 sm:p-5 cursor-grab active:cursor-grabbing ${className}`}
    >
      {/* Top 360° & Angle Status Bar */}
      <div className="relative z-20 flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/90 bg-white/80 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-espresso backdrop-blur-md">
          <Rotate3d className="h-3.5 w-3.5 text-antique" />
          360° • {displayAngle}°
        </span>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setAutoSpin((prev) => !prev)}
            className="inline-flex items-center gap-1 rounded-full border border-white/90 bg-white/80 px-2.5 py-1 font-mono text-xs font-semibold text-espresso backdrop-blur-md hover:border-antique"
          >
            {autoSpin ? (
              <>
                <Pause className="h-3 w-3 text-antique" />
                Auto Swipe
              </>
            ) : (
              <>
                <Play className="h-3 w-3 text-antique" />
                Auto Swipe
              </>
            )}
          </button>
          <span className="rounded-full border border-goldBorder bg-champagne/85 px-2.5 py-1 font-mono text-xs font-semibold text-espresso backdrop-blur-sm">
            {slides[activeIndex].badge}
          </span>
        </div>
      </div>

      {/* Live 4-Direction Touch-Swipe 3D Stage */}
      <div className="relative my-3 flex min-h-[270px] flex-1 items-center justify-center overflow-hidden rounded-2xl sm:min-h-[330px]">
        {slides.map((slide, idx) => {
          let rel = idx - activeIndex;
          if (rel > 2) rel -= slides.length;
          if (rel < -1) rel += slides.length;

          const isVisibleNeighbor = Math.abs(rel) <= 1;
          const isCurrent = rel === 0;

          const tx = swipeAxis === 'x' ? rel * 100 + dragPct : 0;
          const ty = swipeAxis === 'y' ? rel * 100 + dragPct : 0;
          const tz = isCurrent ? 0 : -110;
          const rx = isCurrent
            ? tilt.rx - (swipeAxis === 'y' ? dragPct * 0.16 : 0)
            : swipeAxis === 'y'
              ? rel * -16
              : 0;
          const ry = isCurrent
            ? tilt.ry + (swipeAxis === 'x' ? dragPct * 0.18 : 0)
            : swipeAxis === 'x'
              ? rel * -18
              : 0;
          const scale = isCurrent ? 1 : 0.9;

          return (
            <div
              key={slide.id}
              style={{
                zIndex: isCurrent ? 20 : isVisibleNeighbor ? 10 : 1,
                opacity: isVisibleNeighbor ? 1 : 0,
                transformStyle: 'preserve-3d',
                transform: `translate3d(${tx}%, ${ty}%, ${tz}px) rotateX(${rx}deg) rotateY(${ry}deg) scale(${scale})`,
                transition: isSwiping
                  ? 'none'
                  : 'transform 440ms cubic-bezier(0.22, 1, 0.36, 1), opacity 280ms ease',
              }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <div className="relative h-full w-full overflow-hidden rounded-2xl border border-white/90 bg-white/60 shadow-warmLg">
                <img
                  src={product.imageUrl}
                  alt={`${product.name} — ${slide.label} (${variantName})`}
                  draggable={false}
                  className="h-full w-full object-cover transition-all duration-300 ease-out"
                  style={{
                    transform: getSlideTransform(slide.kind),
                    filter: isDefaultColor ? 'none' : finishStyle.imgFilter,
                  }}
                />

                {!isDefaultColor && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 transition-all duration-300"
                    style={{
                      backgroundColor: finishStyle.overlayColor,
                      opacity: finishStyle.overlayOpacity,
                      mixBlendMode: finishStyle.blendMode,
                    }}
                  />
                )}

                {isCurrent && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,253,249,0.38) 0%, transparent 55%)`,
                    }}
                  />
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Horizontal Scrollable Image Strip + Hint */}
      <div data-thumb-strip="true" className="relative z-20 space-y-2.5">
        <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
          {slides.map((slide, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => selectSlide(idx, 'x')}
                className={`group relative h-16 w-20 shrink-0 overflow-hidden rounded-xl border transition-all ${
                  active
                    ? 'border-antique ring-2 ring-coral/35'
                    : 'border-white/90 opacity-75 hover:opacity-100'
                }`}
              >
                <img
                  src={product.imageUrl}
                  alt={`${product.name} thumbnail ${idx + 1}`}
                  className="h-full w-full object-cover transition-all duration-300"
                  style={{
                    filter: isDefaultColor ? 'none' : finishStyle.imgFilter,
                    transform:
                      slide.kind === 'iso'
                        ? 'scale(1.08) rotate(-2deg)'
                        : slide.kind === 'macro'
                          ? 'scale(1.22) rotate(2deg)'
                          : slide.kind === 'pedestal'
                            ? 'scale(1.15) translateY(-4%)'
                            : 'scale(1)',
                  }}
                />
                <span className="absolute bottom-1 left-1 rounded bg-white/85 px-1.5 py-0.5 font-mono text-[10px] font-bold text-espresso">
                  {idx * 90}°
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between rounded-full border border-white/90 bg-white/75 px-3.5 py-1.5 font-mono text-xs text-taupe backdrop-blur-md">
          <span>{slides[activeIndex].label}</span>
          <span className="font-semibold text-espresso">
            Touch &amp; Swipe ← → ↑ ↓
          </span>
        </div>
      </div>
    </div>
  );
};
