import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  CreditCard,
  Lock,
  MapPin,
  Smartphone,
  Wallet,
  X,
} from 'lucide-react';
import { CartItem, SavedAddress } from '../types/store';
import { formatINR } from '../data/mockStoreData';

interface CheckoutModalProps {
  isOpen: boolean;
  items: CartItem[];
  addresses: SavedAddress[];
  promoCode: string;
  onClose: () => void;
  onPlaceOrder: (payload: {
    addressLabel: string;
    paymentMethod: string;
  }) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  items,
  addresses,
  promoCode,
  onClose,
  onPlaceOrder,
}) => {
  const [selectedAddressId, setSelectedAddressId] = useState<string>(
    addresses[0]?.id ?? ''
  );
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'cod'>('upi');
  const [upiId, setUpiId] = useState('aarav@okicici');

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const isPromoValid = promoCode.trim().toUpperCase() === 'SCALE10';
  const discount = isPromoValid ? Math.round(subtotal * 0.1) : 0;
  const shipping = subtotal >= 1999 || subtotal === 0 ? 0 : 99;
  const total = Math.max(0, subtotal - discount + shipping);

  const selectedAddress =
    addresses.find((a) => a.id === selectedAddressId) ?? addresses[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const paymentLabel =
      paymentMethod === 'upi'
        ? `UPI (${upiId || 'Verified'})`
        : paymentMethod === 'card'
          ? 'Card •••• 4242'
          : 'Pay on Delivery';

    const addressLabel = selectedAddress
      ? `${selectedAddress.label} — ${selectedAddress.cityStatePin.split(',')[0]}`
      : 'Primary Delivery Address';

    onPlaceOrder({ addressLabel, paymentMethod: paymentLabel });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-alabaster/35 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Checkout"
    >
      <div className="glass-modal relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 sm:p-7">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close checkout"
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-goldBorder bg-silk text-espresso hover:bg-champagne"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-antique">
          <Lock className="h-3.5 w-3.5" />
          Encrypted Express Checkout
        </div>
        <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-espresso">
          Confirm Your Order
        </h2>

        <form onSubmit={handleSubmit} className="mt-6 space-y-6">
          {/* Delivery Address */}
          <div>
            <label className="flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-antique">
              <MapPin className="h-3.5 w-3.5" />
              Delivery Destination
            </label>
            <div className="mt-2.5 grid gap-3 sm:grid-cols-2">
              {addresses.map((addr) => {
                const active = addr.id === selectedAddress?.id;
                return (
                  <button
                    key={addr.id}
                    type="button"
                    onClick={() => setSelectedAddressId(addr.id)}
                    className={`rounded-2xl border p-4 text-left transition-all ${
                      active
                        ? 'border-antique bg-silk shadow-warm ring-1 ring-goldLight'
                        : 'border-goldBorder bg-silk/70 hover:border-antique/60'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold uppercase tracking-wider text-antique">
                        {addr.label}
                      </span>
                      {active && <CheckCircle2 className="h-4 w-4 text-antique" />}
                    </div>
                    <p className="mt-1.5 text-sm font-bold text-espresso">
                      {addr.recipient}
                    </p>
                    <p className="mt-0.5 text-xs text-taupe">{addr.line1}</p>
                    <p className="text-xs text-taupe">{addr.cityStatePin}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Payment Method */}
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-antique">
              Payment Method
            </span>
            <div className="mt-2.5 grid grid-cols-3 gap-2.5">
              <button
                type="button"
                onClick={() => setPaymentMethod('upi')}
                className={`flex flex-col items-center gap-1.5 rounded-2xl border p-3.5 text-xs font-semibold transition-all ${
                  paymentMethod === 'upi'
                    ? 'btn-gold border-goldDeep/40'
                    : 'border-goldBorder bg-silk text-espresso hover:border-antique'
                }`}
              >
                <Smartphone className="h-4 w-4" />
                UPI Instant
              </button>
              <button
                type="button"
                onClick={() => setPaymentMethod('card')}
                className={`flex flex-col items-center gap-1.5 rounded-2xl border p-3.5 text-xs font-semibold transition-all ${
                  paymentMethod === 'card'
                    ? 'btn-gold border-goldDeep/40'
                    : 'border-goldBorder bg-silk text-espresso hover:border-antique'
                }`}
              >
                <CreditCard className="h-4 w-4" />
                Card
              </button>
              <button
                type="button"
                onClick={() => setPaymentMethod('cod')}
                className={`flex flex-col items-center gap-1.5 rounded-2xl border p-3.5 text-xs font-semibold transition-all ${
                  paymentMethod === 'cod'
                    ? 'btn-gold border-goldDeep/40'
                    : 'border-goldBorder bg-silk text-espresso hover:border-antique'
                }`}
              >
                <Wallet className="h-4 w-4" />
                Pay on Delivery
              </button>
            </div>

            {paymentMethod === 'upi' && (
              <div className="mt-3">
                <label className="block font-mono text-xs uppercase tracking-wider text-taupe">
                  UPI ID
                </label>
                <input
                  type="text"
                  required
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  placeholder="name@upi"
                  className="mt-1 w-full rounded-full border border-goldBorder bg-silk px-4 py-2 font-mono text-xs text-espresso focus:border-antique focus:outline-none"
                />
              </div>
            )}
          </div>

          {/* Summary Box */}
          <div className="rounded-2xl border border-goldBorder bg-silk p-4 text-xs shadow-warm">
            <div className="flex justify-between text-taupe">
              <span>Items ({items.reduce((s, i) => s + i.quantity, 0)})</span>
              <span className="font-mono">{formatINR(subtotal)}</span>
            </div>
            {discount > 0 && (
              <div className="mt-1.5 flex justify-between font-medium text-antique">
                <span>Discount (SCALE10)</span>
                <span className="font-mono">-{formatINR(discount)}</span>
              </div>
            )}
            <div className="mt-1.5 flex justify-between text-taupe">
              <span>Priority Shipping</span>
              <span className="font-mono">
                {shipping === 0 ? 'FREE' : formatINR(shipping)}
              </span>
            </div>
            <div className="mt-3 flex justify-between border-t border-goldBorder pt-3 text-base font-extrabold text-espresso">
              <span>Payable Amount</span>
              <span className="font-mono">{formatINR(total)}</span>
            </div>
          </div>

          <button
            type="submit"
            className="btn-gold group flex w-full items-center justify-center gap-2 rounded-full border border-goldDeep/35 px-5 py-3.5 text-sm font-semibold transition-all"
          >
            Place Order • {formatINR(total)}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        </form>
      </div>
    </div>
  );
};
