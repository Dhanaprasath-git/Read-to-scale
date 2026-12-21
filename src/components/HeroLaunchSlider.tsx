import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, CalendarClock, ChevronLeft, ChevronRight, Tag } from 'lucide-react';
import { Product } from '../types/store';
import { formatINR, PRODUCTS } from '../data/mockStoreData';
import { useCountdown } from '../hooks/useCountdown';

export const LAUNCH_DATE = '2027-01-15T10:00:00+05:30';

export interface LaunchDropItem {
  product: Product;
  launchDate: string;
  badgeText: string;
  dateLabel: string;
  timeLabel: string;
  offerText: string;
}

export const UPCOMING_LAUNCHES: LaunchDropItem[] = [
  {
    product: PRODUCTS[0],
    launchDate: LAUNCH_DATE,
    badgeText: 'Drop 01',
    dateLabel: '15 Jan 2027',
    timeLabel: '10:00 AM IST',
    offerText: 'Launch Offer: Extra 10% off with code SCALE10',
  },
  {
    product: PRODUCTS[1],
    launchDate: '2027-01-18T12:00:00+05:30',
    badgeText: 'Drop 02',
    dateLabel: '18 Jan 2027',
    timeLabel: '12:00 PM IST',
    offerText: 'Day-1 Deal: Free Metro Dispatch + SCALE10 10% off',
  },
  {
    product: PRODUCTS[3],
    launchDate: '2027-01-22T18:00:00+05:30',
    badgeText: 'Drop 03',
    dateLabel: '22 Jan 2027',
    timeLabel: '06:00 PM IST',
    offerText: 'Evening Drop: Flat ₹1,100 off + No-Cost UPI Offer',
  },
  {
    product: PRODUCTS[7],
    launchDate: '2027-01-25T10:00:00+05:30',
    badgeText: 'Drop 04',
    dateLabel: '25 Jan 2027',
    timeLabel: '10:00 AM IST',
    offerText: 'Atelier Exclusive: ₹1,000 off + Priority Shipping',
  },
];

interface HeroLaunchSliderProps {
  onInspectProduct: (product: Product) => void;
}

export const HeroLaunchSlider: React.FC<HeroLaunchSliderProps> = ({
  onInspectProduct,
}) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isSwiping, setIsSwiping] = useState(false);
  const [dragOffsetPx, setDragOffsetPx] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });

  const dragStartX = useRef<number | null>(null);
  const didDrag = useRef(false);

  const activeDrop = UPCOMING_LAUNCHES[activeIdx] ?? UPCOMING_LAUNCHES[0];
  const { padded, isLive, ariaLabel } = useCountdown(activeDrop.launchDate);
  const originalPrice = activeDrop.product.originalPrice;
  const savings =
    originalPrice && originalPrice > activeDrop.product.price
      ? originalPrice - activeDrop.product.price
      : 0;
  const discountPct =
    originalPrice && originalPrice > activeDrop.product.price
      ? Math.round((savings / originalPrice) * 100)
      : 0;

  const units = [
    { key: 'days', label: 'DAYS', value: padded.days },
    { key: 'hours', label: 'HOURS', value: padded.hours },
    { key: 'minutes', label: 'MIN', value: padded.minutes },
    { key: 'seconds', label: 'SEC', value: padded.seconds },
  ] as const;

  const goToSlide = (nextIdx: number) => {
    const total = UPCOMING_LAUNCHES.length;
    setActiveIdx(((nextIdx % total) + total) % total);
  };

  useEffect(() => {
    if (isHovered || isSwiping) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timerId = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % UPCOMING_LAUNCHES.length);
    }, 5000);

    return () => window.clearInterval(timerId);
  }, [isHovered, isSwiping]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    setIsSwiping(true);
    dragStartX.current = e.clientX;
    didDrag.current = false;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;

    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTilt({
        rx: Number((-ny * 6).toFixed(2)),
        ry: Number((nx * 8).toFixed(2)),
        gx: Math.round(((e.clientX - rect.left) / Math.max(1, rect.width)) * 100),
        gy: Math.round(((e.clientY - rect.top) / Math.max(1, rect.height)) * 100),
      });
    }

    if (!isSwiping || dragStartX.current === null) return;
    const dx = e.clientX - dragStartX.current;
    if (Math.abs(dx) > 6) {
      didDrag.current = true;
    }
    setDragOffsetPx(Math.max(-140, Math.min(140, dx)));
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isSwiping) return;
    const startX = dragStartX.current;
    const rect = e.currentTarget.getBoundingClientRect();
    setIsSwiping(false);
    dragStartX.current = null;
    setDragOffsetPx(0);

    if (startX === null) return;
    const dx = e.clientX - startX;
    if (dx < -24) {
      goToSlide(activeIdx + 1);
    } else if (dx > 24) {
      goToSlide(activeIdx - 1);
    } else if (!didDrag.current) {
      // Clicking on the image swipes to prev (left edge) or next image
      const clickRatio = (e.clientX - rect.left) / Math.max(1, rect.width);
      if (clickRatio < 0.28) {
        goToSlide(activeIdx - 1);
      } else {
        goToSlide(activeIdx + 1);
      }
    }
  };

  const handlePointerCancel = () => {
    setIsSwiping(false);
    dragStartX.current = null;
    setDragOffsetPx(0);
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
  };

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        handlePointerCancel();
      }}
      className="flex flex-1 flex-col justify-between bg-gradient-to-b from-alabaster to-ivory/70 p-3.5 sm:p-4"
    >
      {/* Swipeable Single Product Image Stage (Large) */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        onPointerLeave={handlePointerCancel}
        style={{ perspective: '1000px' }}
        className="group relative h-64 w-full touch-pan-y select-none overflow-hidden rounded-2xl border border-goldBorder bg-silk shadow-warm cursor-pointer active:cursor-grabbing sm:h-72 lg:h-80"
      >
        {/* Sliding Track of Separate Product Images */}
        <div
          className="flex h-full w-full"
          style={{
            transform: `translate3d(calc(-${activeIdx * 100}% + ${dragOffsetPx}px), 0, 0)`,
            transition: isSwiping
              ? 'none'
              : 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          {UPCOMING_LAUNCHES.map((drop, idx) => (
            <div key={drop.product.id} className="relative h-full w-full shrink-0">
              <img
                src={drop.product.imageUrl}
                alt={drop.product.name}
                draggable={false}
                className="h-full w-full object-cover transition-transform duration-300 ease-out"
                style={{
                  transform:
                    idx === activeIdx && isHovered
                      ? `scale(1.04) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`
                      : 'scale(1)',
                }}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2B2118]/35 via-transparent to-transparent" />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                style={{
                  background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,253,249,0.28) 0%, transparent 55%)`,
                }}
              />
            </div>
          ))}
        </div>

        {/* Minimal Top-left Drop & Discount Tag */}
        <div className="pointer-events-none absolute left-3 top-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#2B2118] backdrop-blur-sm">
          <span>{activeDrop.badgeText}</span>
          {discountPct > 0 && (
            <span className="text-[#E45546]">• {discountPct}% OFF</span>
          )}
        </div>

        {/* Minimal Top-right Counter + Arrows */}
        <div className="absolute right-3 top-3 z-10 flex items-center gap-1">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goToSlide(activeIdx - 1);
            }}
            aria-label="Previous launch product"
            className="flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-[#2B2118] backdrop-blur-sm transition-colors hover:text-[#FF6F61]"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          <span className="rounded-full bg-white/90 px-2 py-1 font-mono text-[10px] font-semibold text-[#2B2118] backdrop-blur-sm">
            {activeIdx + 1}/{UPCOMING_LAUNCHES.length}
          </span>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goToSlide(activeIdx + 1);
            }}
            aria-label="Next launch product"
            className="flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-[#2B2118] backdrop-blur-sm transition-colors hover:text-[#FF6F61]"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Clean Minimal Launch Info Below Photo (unobstructed image) */}
      <div className="mt-3 px-0.5 text-[#2B2118]">
        <div className="flex items-start justify-between gap-2">
          <button
            type="button"
            onClick={() => onInspectProduct(activeDrop.product)}
            className="group/title min-w-0 text-left"
          >
            <p className="inline-flex items-center gap-1 truncate text-sm font-bold text-[#1C1915] transition-colors group-hover/title:text-[#FF6B5B]">
              <span className="truncate">{activeDrop.product.name}</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#FF6B5B]" />
            </p>
            <p className="truncate text-xs text-[#6E6559]">
              {activeDrop.product.subtitle}
            </p>
          </button>

          <div className="shrink-0 text-right">
            <div className="flex items-baseline justify-end gap-1.5">
              <span className="font-serif text-base font-bold leading-none text-[#1C1915]">
                {formatINR(activeDrop.product.price)}
              </span>
              {originalPrice && (
                <span className="font-mono text-[11px] text-[#6E6559] line-through">
                  {formatINR(originalPrice)}
                </span>
              )}
            </div>
            {savings > 0 && (
              <span className="font-mono text-[10px] font-semibold text-[#E45546]">
                Save {formatINR(savings)}
              </span>
            )}
          </div>
        </div>

        {/* Minimal Launch Date, Offer & Compact Timer Strip */}
        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#DFD0B4] bg-[#F1E6D6]/75 px-3 py-2">
          <div className="min-w-0 space-y-0.5">
            <div className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold text-[#2B2118]">
              <CalendarClock className="h-3 w-3 text-[#FF6F61]" />
              <span>
                {activeDrop.dateLabel} • {activeDrop.timeLabel}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <Tag className="h-3 w-3 shrink-0 text-[#FF6F61]" />
              <span className="truncate font-mono text-[10px] text-[#6E6559]">
                {activeDrop.offerText}
              </span>
            </div>
          </div>

          {isLive ? (
            <div className="flex shrink-0 items-center gap-2">
              <span className="font-serif text-xs font-bold text-[#2B2118]">
                We are live
              </span>
              <button
                type="button"
                onClick={() => onInspectProduct(activeDrop.product)}
                className="rounded-full bg-[#FF6F61] px-3 py-1 text-[10px] font-semibold text-white transition-colors hover:bg-[#e45546]"
              >
                Shop now
              </button>
            </div>
          ) : (
            <div
              role="timer"
              aria-live="off"
              aria-label={`${activeDrop.product.name}: ${ariaLabel}`}
              className="flex shrink-0 flex-nowrap items-center gap-1"
            >
              <span
                aria-hidden="true"
                className="mr-0.5 h-1.5 w-1.5 animate-pulse rounded-full bg-[#FF6F61] motion-reduce:animate-none"
              />
              {units.map((unit, idx) => (
                <React.Fragment key={unit.key}>
                  <span className="inline-flex items-baseline gap-0.5 rounded-md border border-[#DFD0B4] bg-white px-1.5 py-0.5">
                    <span
                      key={unit.key === 'seconds' ? `${activeDrop.product.id}-${unit.value}` : unit.key}
                      className={`font-serif text-xs font-bold tabular-nums leading-none text-[#2B2118] ${
                        unit.key === 'seconds' ? 'countdown-tick inline-block' : ''
                      }`}
                    >
                      {unit.value}
                    </span>
                    <span className="font-mono text-[8px] uppercase text-[#6E6559]">
                      {unit.label.charAt(0)}
                    </span>
                  </span>
                  {idx < units.length - 1 && (
                    <span aria-hidden="true" className="font-mono text-[10px] font-bold text-[#FF6F61]">
                      :
                    </span>
                  )}
                </React.Fragment>
              ))}
            </div>
          )}
        </div>

        {/* Pagination Dots */}
        <div className="mt-2 flex items-center justify-center gap-1.5">
          {UPCOMING_LAUNCHES.map((drop, idx) => (
            <button
              key={drop.product.id}
              type="button"
              onClick={() => goToSlide(idx)}
              aria-label={`Show ${drop.product.name} (${drop.dateLabel})`}
              className={`h-1 rounded-full transition-all ${
                idx === activeIdx
                  ? 'w-5 bg-[#FF6F61]'
                  : 'w-1.5 bg-[#DFD0B4] hover:bg-[#FF6F61]/60'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
