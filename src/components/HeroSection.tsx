import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Order, Product } from '../types/store';
import { HeroLaunchSlider } from './HeroLaunchSlider';
import { RevealLine } from './RevealLine';

interface HeroSectionProps {
  featuredProduct: Product;
  featuredOrder: Order | undefined;
  onExploreCatalog: () => void;
  onInspectFeatured: () => void;
  onInspectProduct?: (product: Product) => void;
  onTrackLatestOrder: () => void;
}

const MARQUEE_ITEMS = [
  '01 / SAME-DAY METRO DISPATCH',
  '02 / ARCHITECTURAL BUILD QUALITY',
  '03 / LIVE FULFILLMENT TELEMETRY',
  '04 / SECURE UPI & CARD CHECKOUT',
  '05 / 7-DAY CIRCULAR CARE',
  '06 / CODE SCALE10 — 10% OFF',
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  featuredProduct,
  featuredOrder,
  onExploreCatalog,
  onInspectFeatured,
  onInspectProduct,
  onTrackLatestOrder,
}) => {
  return (
    <section className="hero-paper-grain border-b border-goldBorder bg-transparent">
      <div className="mx-auto w-full px-4 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid items-stretch gap-6 py-8 lg:grid-cols-12 lg:gap-10 lg:py-10">
          {/* Left: Editorial Copy & Aligned Bottom Spec Bar */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-7">
            <div className="pt-2">
              <RevealLine immediate delayMs={40}>
                <div className="inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-antique" />
                  <span className="font-mono text-[11px] font-medium uppercase tracking-widest text-taupe">
                    Collection 01 — Direct Storefront
                  </span>
                </div>
              </RevealLine>

              <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-espresso sm:text-5xl xl:text-6xl xl:leading-[1.06]">
                <RevealLine immediate delayMs={120}>
                  <span className="block">
                    Thoughtful gear{' '}
                    <span className="font-serif font-normal italic text-antique">
                      crafted
                    </span>
                  </span>
                </RevealLine>
                <RevealLine immediate delayMs={210}>
                  <span className="block">for modern focus.</span>
                </RevealLine>
              </h1>

              <RevealLine immediate delayMs={300} className="mt-5">
                <p className="max-w-lg text-sm leading-relaxed text-taupe sm:text-base">
                  Tactile tools for work, transit, and quiet rituals—paired with instant
                  UPI &amp; card checkout and transparent warehouse-to-door tracking.
                </p>
              </RevealLine>

              <RevealLine immediate mode="fade" delayMs={390}>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={onExploreCatalog}
                    className="btn-gold group inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-semibold transition-all sm:text-sm"
                  >
                    Explore Catalog
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </button>
                  <button
                    type="button"
                    onClick={onTrackLatestOrder}
                    className="group inline-flex items-center gap-2 rounded-full border border-goldBorder bg-silk/90 px-5 py-3 text-xs font-semibold text-espresso transition-all hover:border-espresso/40 hover:bg-silk sm:text-sm"
                  >
                    Track Live Order
                    <ArrowUpRight className="h-4 w-4 text-antique transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </button>
                </div>
              </RevealLine>
            </div>

            {/* Minimalist Hairline Spec Strip */}
            <RevealLine immediate mode="fade" delayMs={470}>
              <div className="grid grid-cols-3 items-center divide-x divide-goldBorder/80 border-t border-goldBorder pt-4">
              <div className="pr-3">
                <span className="block font-mono text-[10px] uppercase tracking-widest text-taupe">
                  01 / Dispatch
                </span>
                <span className="mt-0.5 block text-xs font-semibold text-espresso sm:text-sm">
                  Same-Day Metro
                </span>
              </div>
              <div className="px-3 sm:px-5">
                <span className="block font-mono text-[10px] uppercase tracking-widest text-taupe">
                  02 / Checkout
                </span>
                <span className="mt-0.5 block text-xs font-semibold text-espresso sm:text-sm">
                  Verified UPI &amp; Card
                </span>
              </div>
              <div className="pl-3 sm:pl-5">
                <span className="block font-mono text-[10px] uppercase tracking-widest text-taupe">
                  03 / Guarantee
                </span>
                <span className="mt-0.5 block text-xs font-semibold text-espresso sm:text-sm">
                  7-Day Easy Return
                </span>
              </div>
              </div>
            </RevealLine>
          </div>

          {/* Right: Swipeable Release Product Card + Launch Date/Time + Live Pulse Strip */}
          <RevealLine immediate mode="fade" delayMs={200} className="flex lg:col-span-5">
            <div className="glass-card flex w-full flex-col justify-between overflow-hidden rounded-3xl">
            {/* Top Bar */}
            <div className="flex items-center justify-between border-b border-white/75 bg-white/40 px-5 py-3">
              <span className="font-mono text-xs font-medium uppercase tracking-wider text-antique">
                Release Schedule • Swipe Drops
              </span>
              <span className="rounded-full border border-goldBorder bg-champagne px-3 py-0.5 font-mono text-xs font-semibold text-espresso">
                JAN 2027 IST
              </span>
            </div>

            {/* Single Swipeable Product Card with Separate Image & Launch Date/Time */}
            <HeroLaunchSlider
              onInspectProduct={(product) => {
                if (onInspectProduct) {
                  onInspectProduct(product);
                } else if (product.id === featuredProduct.id) {
                  onInspectFeatured();
                } else {
                  onExploreCatalog();
                }
              }}
            />

            {/* Integrated Live Fulfillment Bar matching Left Spec Bar height */}
            {featuredOrder && (
              <button
                type="button"
                onClick={onTrackLatestOrder}
                className="flex min-h-[68px] items-center justify-between gap-3 border-t border-goldBorder bg-champagne/75 px-5 py-3 text-left text-espresso transition-colors hover:bg-champagne"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-antique" />
                    <span className="font-mono text-xs font-semibold text-antique">
                      #{featuredOrder.id} • {featuredOrder.eta}
                    </span>
                  </div>
                  <p className="mt-0.5 truncate text-xs text-taupe">
                    {featuredOrder.timeline[0]?.detail}
                  </p>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-antique" />
              </button>
            )}
            </div>
          </RevealLine>
        </div>
      </div>

      {/* Boxed Uniform-Cell Minimalist Marquee Ticker */}
      <div className="mx-auto w-full px-4 pb-6 sm:px-8 lg:px-12 xl:px-16">
        <div className="overflow-hidden rounded-2xl border border-goldBorder bg-silk/80 text-taupe">
          <div className="flex w-max animate-marquee items-stretch whitespace-nowrap font-mono text-[11px] tracking-wider">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <div
                key={`${item}-${idx}`}
                className="flex h-11 w-[320px] shrink-0 items-center justify-center gap-2.5 border-r border-goldBorder/70 px-5"
              >
                <span className="text-antique">•</span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
