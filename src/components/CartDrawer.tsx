import React, { useState } from 'react';
import {
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
  X,
} from 'lucide-react';
import { CartItem } from '../types/store';
import { formatINR } from '../data/mockStoreData';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  promoCode: string;
  onApplyPromo: (code: string) => void;
  onClose: () => void;
  onUpdateQty: (
    productId: string,
    variantName: string,
    sizeName: string,
    delta: number
  ) => void;
  onRemoveItem: (productId: string, variantName: string, sizeName: string) => void;
  onProceedToCheckout: () => void;
}

const FREE_SHIPPING_THRESHOLD = 1999;

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  promoCode,
  onApplyPromo,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onProceedToCheckout,
}) => {
  const [promoInput, setPromoInput] = useState(promoCode);
  const [promoFeedback, setPromoFeedback] = useState('');

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const isPromoValid = promoCode.trim().toUpperCase() === 'SCALE10';
  const discount = isPromoValid ? Math.round(subtotal * 0.1) : 0;
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : 99;
  const total = Math.max(0, subtotal - discount + shipping);
  const remainingForFreeShip = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progressPct = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  const handlePromoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = promoInput.trim().toUpperCase();
    if (!cleaned) {
      onApplyPromo('');
      setPromoFeedback('');
      return;
    }
    if (cleaned === 'SCALE10') {
      onApplyPromo(cleaned);
      setPromoFeedback('SCALE10 applied — 10% off.');
    } else {
      setPromoFeedback('Invalid code. Try SCALE10.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-alabaster/30 backdrop-blur-md">
      <div
        className="glass-modal flex h-full w-full max-w-md flex-col rounded-none border-l border-white/90"
        role="dialog"
        aria-modal="true"
        aria-label="Shopping bag"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-goldBorder bg-silk px-5 py-4">
          <div className="flex items-center gap-2.5">
            <h2 className="text-lg font-extrabold tracking-tight text-espresso">
              Your Bag
            </h2>
            <span className="rounded-full border border-goldBorder bg-champagne px-2.5 py-0.5 font-mono text-xs font-semibold text-espresso">
              {items.reduce((sum, i) => sum + i.quantity, 0)}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close bag"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-goldBorder text-espresso hover:bg-champagne/60"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Free Shipping Bar */}
        {items.length > 0 && (
          <div className="border-b border-goldBorder bg-champagne/55 px-5 py-3">
            <div className="flex items-center justify-between font-mono text-xs text-espresso">
              {remainingForFreeShip === 0 ? (
                <span className="font-semibold text-antique">
                  ✓ FREE PRIORITY DISPATCH UNLOCKED
                </span>
              ) : (
                <span>
                  ADD <strong>{formatINR(remainingForFreeShip)}</strong> FOR FREE DISPATCH
                </span>
              )}
              <span>{Math.round(progressPct)}%</span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-goldBorder/60">
              <div
                className="h-full rounded-full bg-gradient-to-r from-goldLight to-goldDeep transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        )}

        {/* Items List */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full border border-goldBorder bg-silk text-antique">
                <ShoppingBag className="h-7 w-7" />
              </div>
              <p className="mt-4 text-base font-bold text-espresso">Your bag is empty</p>
              <p className="mt-1 max-w-xs text-xs text-taupe">
                Explore the catalog to add acoustic, workspace, or carry essentials.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="btn-gold mt-5 rounded-full border border-goldDeep/35 px-5 py-2.5 text-xs font-semibold"
              >
                Return to Catalog
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-goldBorder">
              {items.map((item) => (
                <li
                  key={`${item.product.id}-${item.variantName}-${item.sizeName}`}
                  className="flex gap-3.5 py-4 first:pt-1"
                >
                  <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-goldBorder">
                    <img
                      src={item.product.imageUrl}
                      alt={item.product.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-bold text-espresso">
                          {item.product.name}
                        </h3>
                        <p className="font-mono text-xs text-taupe">
                          {item.variantName} • {item.sizeName}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          onRemoveItem(item.product.id, item.variantName, item.sizeName)
                        }
                        aria-label={`Remove ${item.product.name}`}
                        className="text-taupe/60 hover:text-espresso"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-goldBorder bg-silk p-0.5">
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQty(
                              item.product.id,
                              item.variantName,
                              item.sizeName,
                              -1
                            )
                          }
                          aria-label="Decrease quantity"
                          className="flex h-6 w-6 items-center justify-center rounded-full text-espresso hover:bg-champagne"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="min-w-[22px] text-center font-mono text-xs font-bold text-espresso">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQty(
                              item.product.id,
                              item.variantName,
                              item.sizeName,
                              1
                            )
                          }
                          aria-label="Increase quantity"
                          className="flex h-6 w-6 items-center justify-center rounded-full text-espresso hover:bg-champagne"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      <span className="font-mono text-sm font-bold text-espresso">
                        {formatINR(item.product.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer Totals & Promo */}
        {items.length > 0 && (
          <div className="border-t border-goldBorder bg-silk p-5">
            <form onSubmit={handlePromoSubmit} className="flex gap-2">
              <div className="relative flex-1">
                <Tag className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-antique" />
                <input
                  type="text"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder="Promo code (SCALE10)"
                  className="w-full rounded-full border border-goldBorder bg-alabaster py-2 pl-9 pr-3 font-mono text-xs text-espresso placeholder:text-taupe/60 focus:border-antique focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="rounded-full border border-goldBorder bg-ivory px-4 py-2 text-xs font-semibold text-espresso hover:border-antique hover:bg-champagne/60"
              >
                Apply
              </button>
            </form>
            {promoFeedback && (
              <p className="mt-1.5 font-mono text-xs text-antique">
                {promoFeedback}
              </p>
            )}

            <div className="mt-4 space-y-1.5 text-xs">
              <div className="flex justify-between text-taupe">
                <span>Subtotal</span>
                <span className="font-mono">{formatINR(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between font-medium text-antique">
                  <span>Promo (SCALE10)</span>
                  <span className="font-mono">-{formatINR(discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-taupe">
                <span>Shipping</span>
                <span className="font-mono">
                  {shipping === 0 ? 'FREE' : formatINR(shipping)}
                </span>
              </div>
              <div className="flex justify-between border-t border-goldBorder pt-2.5 text-base font-extrabold text-espresso">
                <span>Total</span>
                <span className="font-mono">{formatINR(total)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={onProceedToCheckout}
              className="btn-gold group mt-4 flex w-full items-center justify-center gap-2 rounded-full border border-goldDeep/35 px-5 py-3.5 text-xs font-semibold transition-all"
            >
              Proceed to Checkout
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
