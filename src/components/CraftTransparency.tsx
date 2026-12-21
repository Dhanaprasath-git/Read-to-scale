import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { RevealLine } from './RevealLine';

interface CraftTransparencyProps {
  onOpenTracker: () => void;
}

const PILLARS = [
  {
    code: '01',
    title: 'Material Honesty',
    summary: 'Anodized CNC aluminum, 900D recycled ballistic weave, and surgical-grade steel.',
    detail:
      'Inspired by Scandinavian circular design, every chassis is built with replaceable wear parts—ear cushions, USB-C cables, and modular seals—so gear ages gracefully instead of ending up in landfill.',
    metricLabel: 'Average Service Life',
    metricValue: '5+ Years',
  },
  {
    code: '02',
    title: 'Live Fulfillment Telemetry',
    summary: 'Real-time sync from warehouse pick to metro courier doorstep.',
    detail:
      'Every order generates a live checkpoint stream—confirmation, quality seal, courier handoff, and stop-level arrival estimates—visible in one clean portal without juggling third-party tracking links.',
    metricLabel: 'Metro Dispatch Window',
    metricValue: '< 4 Hours',
  },
  {
    code: '03',
    title: 'Precision Checkout & Care',
    summary: 'Instant UPI verification, encrypted cards, and 7-day circular returns.',
    detail:
      'Transparent pricing with zero hidden convenience fees. Apply promo codes directly in your bag and initiate doorstep pickup returns in two clicks from your account portal.',
    metricLabel: 'Verified Buyer Rating',
    metricValue: '4.8 / 5.0',
  },
];

export const CraftTransparency: React.FC<CraftTransparencyProps> = ({ onOpenTracker }) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = PILLARS[activeIdx];

  return (
    <section className="border-t border-goldBorder bg-ivory/75 text-espresso">
      <div className="mx-auto w-full px-4 py-14 sm:px-8 lg:px-12 lg:py-20 xl:px-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <RevealLine delayMs={0}>
              <span className="block font-mono text-xs font-semibold uppercase tracking-widest text-antique">
                Architecture &amp; Standards
              </span>
            </RevealLine>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-espresso sm:text-4xl">
              <RevealLine delayMs={90}>
                <span className="block">
                  Designed for{' '}
                  <span className="font-serif font-normal italic text-antique">
                    longevity
                  </span>
                  ,
                </span>
              </RevealLine>
              <RevealLine delayMs={180}>
                <span className="block">delivered with precision.</span>
              </RevealLine>
            </h2>
            <RevealLine delayMs={260} className="mt-4">
              <p className="text-sm leading-relaxed text-taupe">
                Every object in the ReadyToScale catalog is selected for tactile durability
                and backed by transparent fulfillment metrics.
              </p>
            </RevealLine>

            <RevealLine mode="fade" delayMs={340}>
              <button
                type="button"
                onClick={onOpenTracker}
                className="group mt-7 inline-flex items-center gap-2 rounded-full border border-goldBorder bg-silk px-5 py-2.5 text-xs font-semibold text-espresso shadow-warm transition-all hover:border-antique hover:bg-champagne/60"
              >
                Inspect Live Fulfillment Portal
                <ArrowRight className="h-3.5 w-3.5 text-antique transition-transform group-hover:translate-x-1" />
              </button>
            </RevealLine>
          </div>

          <RevealLine mode="fade" delayMs={180} className="lg:col-span-7">
            <div className="glass-card divide-y divide-white/75 rounded-3xl px-6">
              {PILLARS.map((pillar, idx) => {
                const isOpen = idx === activeIdx;
                return (
                  <button
                    key={pillar.code}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className="w-full py-5 text-left transition-colors"
                  >
                    <RevealLine delayMs={idx * 90}>
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-baseline gap-4">
                          <span className="font-mono text-xs font-semibold text-antique">
                            {pillar.code}
                          </span>
                          <span
                            className={`text-lg font-bold ${
                              isOpen ? 'text-espresso' : 'text-espresso/75 hover:text-espresso'
                            }`}
                          >
                            {pillar.title}
                          </span>
                        </div>
                        <span className="font-mono text-xs text-antique">
                          {isOpen ? '—' : '+'}
                        </span>
                      </div>
                    </RevealLine>

                    {isOpen && (
                      <div className="mt-3 grid gap-4 pl-8 sm:grid-cols-12 sm:items-end">
                        <p className="text-sm leading-relaxed text-taupe sm:col-span-8">
                          {current.detail}
                        </p>
                        <div className="rounded-2xl border border-goldBorder bg-champagne/60 p-3.5 sm:col-span-4">
                          <span className="block font-mono text-xs uppercase tracking-wider text-taupe">
                            {current.metricLabel}
                          </span>
                          <span className="mt-1 block font-mono text-lg font-bold text-antique">
                            {current.metricValue}
                          </span>
                        </div>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </RevealLine>
        </div>
      </div>
    </section>
  );
};
