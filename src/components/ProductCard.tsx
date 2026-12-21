import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Heart,
  Minus,
  Plus,
  Rotate3d,
  ShoppingBag,
} from 'lucide-react';
import { Product } from '../types/store';
import { formatINR } from '../data/mockStoreData';

interface ProductCardProps {
  index: number;
  product: Product;
  cartQuantity: number;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onQuickView: (product: Product, variantName?: string, sizeName?: string) => void;
  onAddToCart: (product: Product, variantName: string, sizeName: string) => void;
  onBuyNow: (product: Product, variantName: string, sizeName: string) => void;
  onUpdateQuantity: (product: Product, delta: number) => void;
}

const CARD_SLIDES = [
  { id: 'front', label: '0° Studio' },
  { id: 'angle', label: '90° Angle' },
  { id: 'reverse', label: '180° Side' },
  { id: 'macro', label: '270° Finish' },
] as const;

export const ProductCard: React.FC<ProductCardProps> = ({
  index,
  product,
  cartQuantity,
  isWishlisted,
  onToggleWishlist,
  onQuickView,
  onAddToCart,
  onBuyNow,
  onUpdateQuantity,
}) => {
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [selectedSizeIdx, setSelectedSizeIdx] = useState(0);
  const [slideIdx, setSlideIdx] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isSwiping, setIsSwiping] = useState(false);
  const [swipeAxis, setSwipeAxis] = useState<'x' | 'y'>('x');
  const [dragPct, setDragPct] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, px: 0, py: 0, gx: 50, gy: 50 });

  const dragStart = useRef<{ x: number; y: number } | null>(null);
  const activeAxisRef = useRef<'x' | 'y' | null>(null);
  const didDrag = useRef(false);

  const activeVariant = product.variants[selectedVariantIdx] ?? product.variants[0];
  const activeSize = product.sizes[selectedSizeIdx] ?? product.sizes[0] ?? 'Standard';

  const discountPercent = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  // Staggered auto-swipe when not hovered or swiping
  useEffect(() => {
    if (isHovered || isSwiping) return;
    const delayMs = 3400 + (index % 4) * 500;
    const timer = window.setInterval(() => {
      setSwipeAxis('x');
      setSlideIdx((prev) => (prev + 1) % CARD_SLIDES.length);
    }, delayMs);
    return () => window.clearInterval(timer);
  }, [isHovered, isSwiping, index]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    setIsSwiping(true);
    dragStart.current = { x: e.clientX, y: e.clientY };
    activeAxisRef.current = null;
    didDrag.current = false;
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

    if (!isSwiping || !dragStart.current) return;
    const dx = e.clientX - dragStart.current.x;
    const dy = e.clientY - dragStart.current.y;
    if (Math.abs(dx) > 5 || Math.abs(dy) > 5) {
      didDrag.current = true;
    }

    if (!activeAxisRef.current && (Math.abs(dx) > 6 || Math.abs(dy) > 6)) {
      const axis = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y';
      activeAxisRef.current = axis;
      setSwipeAxis(axis);
    }

    if (activeAxisRef.current === 'x') {
      setDragPct(Math.max(-95, Math.min(95, (dx / Math.max(160, rect.width)) * 100)));
    } else if (activeAxisRef.current === 'y') {
      setDragPct(Math.max(-95, Math.min(95, (dy / Math.max(160, rect.height)) * 100)));
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isSwiping) return;
    const start = dragStart.current;
    const axis = activeAxisRef.current ?? 'x';

    setIsSwiping(false);
    dragStart.current = null;
    activeAxisRef.current = null;
    setDragPct(0);

    if (!start) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    const delta = axis === 'x' ? dx : dy;

    if (delta < -22) {
      setSwipeAxis(axis);
      setSlideIdx((prev) => (prev + 1) % CARD_SLIDES.length);
    } else if (delta > 22) {
      setSwipeAxis(axis);
      setSlideIdx((prev) => (prev - 1 + CARD_SLIDES.length) % CARD_SLIDES.length);
    } else if (!didDrag.current && Math.abs(dx) < 6 && Math.abs(dy) < 6) {
      onQuickView(product, activeVariant?.name, activeSize);
    }
  };

  const handleStageLeave = () => {
    setIsSwiping(false);
    dragStart.current = null;
    activeAxisRef.current = null;
    setDragPct(0);
    setTilt({ rx: 0, ry: 0, px: 0, py: 0, gx: 50, gy: 50 });
  };

  const getVisualStyle = (id: (typeof CARD_SLIDES)[number]['id']) => {
    if (id === 'angle') return `scale(1.08) translate3d(${tilt.px}px, ${tilt.py}px, 0) rotate(-2deg)`;
    if (id === 'reverse') return `scale(1.14) translate3d(${tilt.px}px, ${tilt.py - 6}px, 0)`;
    if (id === 'macro') return `scale(1.22) translate3d(${tilt.px}px, ${tilt.py}px, 0) rotate(2deg)`;
    return `scale(1.03) translate3d(${tilt.px}px, ${tilt.py}px, 0)`;
  };

  const displayDeg = slideIdx * 90;

  return (
    <article
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        handleStageLeave();
      }}
      className="glass-card glass-card-hover group flex h-full flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-0.5"
    >
      {/* Top Architectural Header Strip */}
      <div className="flex items-center justify-between border-b border-goldBorder/50 px-4 py-2.5">
        <span className="font-mono text-[11px] font-medium text-taupe">
          {String(index + 1).padStart(2, '0')} / {product.category.toUpperCase()}
        </span>
        <div className="flex items-center gap-1.5">
          {discountPercent > 0 && (
            <span className="font-mono text-[11px] font-semibold text-antique">
              -{discountPercent}%
            </span>
          )}
          <button
            type="button"
            onClick={() => onToggleWishlist(product.id)}
            aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            className={`flex h-7 w-7 items-center justify-center rounded-full transition-colors ${
              isWishlisted
                ? 'bg-champagne/70 text-antique'
                : 'text-taupe hover:bg-champagne/40 hover:text-espresso'
            }`}
          >
            <Heart className={`h-3.5 w-3.5 ${isWishlisted ? 'fill-current' : ''}`} />
          </button>
        </div>
      </div>

      {/* Real-Time Touch-Swipe & Mouse-Follow 3D Image Stage (No Arrows) */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handleStageLeave}
        onPointerLeave={handleStageLeave}
        style={{ perspective: '1000px' }}
        className="relative h-56 w-full touch-none select-none overflow-hidden border-b border-goldBorder/50 bg-transparent cursor-grab active:cursor-grabbing"
      >
        {/* Top-left 360° Angle Badge (shown on hover) & Top-right Hover Details Pill */}
        <span className="pointer-events-none absolute left-2.5 top-2.5 z-20 inline-flex items-center gap-1 rounded-full bg-white/85 px-2 py-0.5 font-mono text-[11px] font-semibold text-espresso opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100">
          <Rotate3d className="h-3 w-3 text-antique" />
          {displayDeg}°
        </span>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onQuickView(product, activeVariant?.name, activeSize);
          }}
          className="absolute right-2.5 top-2.5 z-20 rounded-full border border-white/90 bg-white/85 px-2.5 py-0.5 font-mono text-xs font-semibold uppercase tracking-wider text-espresso opacity-0 shadow-warm backdrop-blur-md transition-all duration-200 hover:border-antique group-hover:opacity-100"
        >
          Details
        </button>

        {CARD_SLIDES.map((slide, idx) => {
          let rel = idx - slideIdx;
          if (rel > 2) rel -= CARD_SLIDES.length;
          if (rel < -1) rel += CARD_SLIDES.length;

          const isVisibleNeighbor = Math.abs(rel) <= 1;
          const isCurrent = rel === 0;

          const tx = swipeAxis === 'x' ? rel * 100 + dragPct : 0;
          const ty = swipeAxis === 'y' ? rel * 100 + dragPct : 0;
          const tz = isCurrent ? 0 : -90;
          const rx = isCurrent
            ? tilt.rx - (swipeAxis === 'y' ? dragPct * 0.14 : 0)
            : swipeAxis === 'y'
              ? rel * -14
              : 0;
          const ry = isCurrent
            ? tilt.ry + (swipeAxis === 'x' ? dragPct * 0.16 : 0)
            : swipeAxis === 'x'
              ? rel * -16
              : 0;

          return (
            <div
              key={slide.id}
              style={{
                zIndex: isCurrent ? 15 : isVisibleNeighbor ? 8 : 1,
                opacity: isVisibleNeighbor ? 1 : 0,
                transformStyle: 'preserve-3d',
                transform: `translate3d(${tx}%, ${ty}%, ${tz}px) rotateX(${rx}deg) rotateY(${ry}deg) scale(${isCurrent ? 1 : 0.9})`,
                transition: isSwiping
                  ? 'none'
                  : 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1), opacity 260ms ease',
              }}
              className="absolute inset-0 overflow-hidden"
            >
              <img
                src={product.imageUrl}
                alt={`${product.name} — ${slide.label}`}
                draggable={false}
                className="h-full w-full object-cover transition-transform duration-300 ease-out"
                style={{ transform: getVisualStyle(slide.id) }}
              />
              {isCurrent && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,253,249,0.34) 0%, transparent 55%)`,
                  }}
                />
              )}
            </div>
          );
        })}

        {/* Bottom-left Indicator Dots & Swipe Hint */}
        <div className="pointer-events-none absolute inset-x-2.5 bottom-2.5 z-20 flex items-center justify-between">
          <div className="pointer-events-auto flex items-center gap-1 rounded-full border border-white/85 bg-white/70 px-2 py-1 backdrop-blur-md">
            {CARD_SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSwipeAxis('x');
                  setSlideIdx(idx);
                }}
                aria-label={`Show ${s.label} view`}
                className={`h-1.5 rounded-full transition-all ${
                  idx === slideIdx
                    ? 'w-4 bg-antique'
                    : 'w-1.5 bg-goldBorder hover:bg-antique/60'
                }`}
              />
            ))}
          </div>

          <span className="rounded-full border border-white/85 bg-white/75 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-espresso opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100">
            Touch &amp; Swipe
          </span>
        </div>
      </div>

      {/* Editorial Body */}
      <div className="flex flex-1 flex-col bg-white/15 p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => onQuickView(product, activeVariant?.name, activeSize)}
            className="truncate text-left text-base font-bold leading-snug text-espresso transition-colors hover:text-antique"
          >
            {product.name}
          </button>
          <span className="shrink-0 font-mono text-xs font-medium text-antique">
            ★ {product.rating}
          </span>
        </div>

        <p className="mt-1 truncate text-xs text-taupe">{product.subtitle}</p>

        {/* Interactive Color & Size Selectors */}
        <div className="mt-4 min-h-[64px] space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              {product.variants.map((variant, vIdx) => {
                const isSelected = vIdx === selectedVariantIdx;
                return (
                  <button
                    key={variant.name}
                    type="button"
                    onClick={() => setSelectedVariantIdx(vIdx)}
                    title={variant.name}
                    aria-label={`Select ${variant.name} color`}
                    className={`flex h-5 w-5 items-center justify-center rounded-full border transition-all ${
                      isSelected
                        ? 'scale-110 border-antique ring-1 ring-goldLight/60'
                        : 'border-transparent hover:border-goldBorder'
                    }`}
                  >
                    <span
                      className="h-3.5 w-3.5 rounded-full border border-espresso/15"
                      style={{ backgroundColor: variant.hex }}
                    />
                  </button>
                );
              })}
            </div>
            <span className="truncate font-mono text-xs text-taupe">
              {activeVariant?.name}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {product.sizes.map((size, sIdx) => {
              const active = sIdx === selectedSizeIdx;
              return (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSizeIdx(sIdx)}
                  className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold transition-all ${
                    active
                      ? 'border-antique bg-champagne/80 text-espresso'
                      : 'border-white/85 bg-white/60 text-taupe hover:border-goldBorder hover:text-espresso'
                  }`}
                >
                  {size}
                </button>
              );
            })}
          </div>
        </div>

        {/* Footer Price & Actions */}
        <div className="mt-auto space-y-3 border-t border-white/75 pt-4">
          <div className="flex items-baseline justify-between gap-2">
            <div className="flex items-baseline gap-2">
              <span className="font-mono text-base font-bold text-espresso">
                {formatINR(product.price)}
              </span>
              {product.originalPrice && (
                <span className="font-mono text-xs text-taupe/60 line-through">
                  {formatINR(product.originalPrice)}
                </span>
              )}
            </div>
            <span className="font-mono text-xs font-medium text-antique">
              {product.stock <= 7 ? `LOW STOCK (${product.stock})` : 'READY TO SHIP'}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {cartQuantity === 0 ? (
              <button
                type="button"
                onClick={() =>
                  onAddToCart(product, activeVariant?.name ?? 'Default', activeSize)
                }
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-goldBorder bg-white/80 px-3 py-2 text-xs font-semibold text-espresso shadow-warm transition-all hover:border-antique hover:bg-white"
              >
                <ShoppingBag className="h-3.5 w-3.5 text-antique" />
                Add to Cart
              </button>
            ) : (
              <div className="inline-flex items-center justify-between rounded-full border border-goldBorder bg-champagne/65 px-1.5 py-1">
                <button
                  type="button"
                  onClick={() => onUpdateQuantity(product, -1)}
                  aria-label="Decrease quantity"
                  className="flex h-6 w-6 items-center justify-center rounded-full text-espresso hover:bg-silk"
                >
                  <Minus className="h-3 w-3" />
                </button>
                <span className="font-mono text-xs font-bold text-espresso">
                  {cartQuantity} in Cart
                </span>
                <button
                  type="button"
                  onClick={() => onUpdateQuantity(product, 1)}
                  aria-label="Increase quantity"
                  className="flex h-6 w-6 items-center justify-center rounded-full text-espresso hover:bg-silk"
                >
                  <Plus className="h-3 w-3" />
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={() =>
                onBuyNow(product, activeVariant?.name ?? 'Default', activeSize)
              }
              className="btn-gold group/btn inline-flex items-center justify-center gap-1.5 rounded-full border border-goldDeep/35 px-3 py-2 text-xs font-semibold transition-all"
            >
              Buy Now
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};
