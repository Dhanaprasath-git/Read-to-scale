import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { AppView } from '../types/store';
import { RevealLine } from './RevealLine';

interface FooterProps {
  onNavigate: (view: AppView) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="border-t border-goldBorder bg-silk">
      <div className="mx-auto grid w-full gap-10 px-4 py-14 sm:px-8 lg:grid-cols-12 lg:px-12 xl:px-16">
        <div className="lg:col-span-5">
          <RevealLine delayMs={0}>
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-extrabold tracking-tight text-espresso">
                ReadyToScale
              </span>
              <span className="font-serif text-base italic text-antique">Atelier</span>
            </div>
          </RevealLine>
          <RevealLine delayMs={90} className="mt-3">
            <p className="max-w-sm text-sm leading-relaxed text-taupe">
              Editorial direct-to-consumer storefront built for tactile hardware, verified
              UPI &amp; card checkout, and transparent delivery telemetry.
            </p>
          </RevealLine>
        </div>

        <div className="grid grid-cols-2 gap-6 text-xs lg:col-span-3">
          <div>
            <RevealLine delayMs={60}>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-antique">
                Navigation
              </p>
            </RevealLine>
            <ul className="mt-3 space-y-2.5 font-semibold text-espresso">
              <li>
                <RevealLine delayMs={120}>
                  <button
                    type="button"
                    onClick={() => onNavigate('storefront')}
                    className="hover:text-antique"
                  >
                    Catalog
                  </button>
                </RevealLine>
              </li>
              <li>
                <RevealLine delayMs={180}>
                  <button
                    type="button"
                    onClick={() => onNavigate('track')}
                    className="hover:text-antique"
                  >
                    Track Order
                  </button>
                </RevealLine>
              </li>
              <li>
                <RevealLine delayMs={240}>
                  <button
                    type="button"
                    onClick={() => onNavigate('account')}
                    className="hover:text-antique"
                  >
                    My Account
                  </button>
                </RevealLine>
              </li>
            </ul>
          </div>
          <div>
            <RevealLine delayMs={100}>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-antique">
                Standards
              </p>
            </RevealLine>
            <ul className="mt-3 space-y-2.5 text-taupe">
              <li>
                <RevealLine delayMs={160}>
                  <span>Priority Dispatch</span>
                </RevealLine>
              </li>
              <li>
                <RevealLine delayMs={220}>
                  <span>7-Day Circular Care</span>
                </RevealLine>
              </li>
              <li>
                <RevealLine delayMs={280}>
                  <span>Modular Spare Parts</span>
                </RevealLine>
              </li>
            </ul>
          </div>
        </div>

        <div className="lg:col-span-4">
          <RevealLine delayMs={120}>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-antique">
              Atelier Dispatches
            </p>
          </RevealLine>
          <RevealLine delayMs={180} className="mt-1.5">
            <p className="text-xs text-taupe">
              Receive restock alerts and early access to limited hardware runs.
            </p>
          </RevealLine>
          <RevealLine mode="fade" delayMs={240}>
            {subscribed ? (
              <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-goldBorder bg-champagne px-4 py-2 font-mono text-xs font-semibold text-espresso">
                <Check className="h-3.5 w-3.5 text-antique" />
                Subscribed to dispatches.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-3 flex gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@domain.in"
                  className="flex-1 rounded-full border border-goldBorder bg-alabaster px-4 py-2 text-xs text-espresso focus:border-antique focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="btn-gold inline-flex items-center gap-1 rounded-full border border-goldDeep/35 px-4 py-2 text-xs font-semibold"
                >
                  Join
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </form>
            )}
          </RevealLine>
        </div>
      </div>

      <div className="border-t border-goldBorder px-4 py-4 text-center font-mono text-xs text-taupe">
        © 2026 READYTOSCALE ATELIER • REACT + TYPESCRIPT + TAILWIND CSS
      </div>
    </footer>
  );
};
