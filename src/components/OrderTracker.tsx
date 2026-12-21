import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  MapPin,
  Package,
  PackageCheck,
  Search,
  Truck,
} from 'lucide-react';
import { Order, OrderStage } from '../types/store';
import { formatINR } from '../data/mockStoreData';
import { ProductVisual } from './ProductVisual';

interface OrderTrackerProps {
  orders: Order[];
  selectedOrderId: string;
  onSelectOrder: (id: string) => void;
}

const STAGES: { key: OrderStage; code: string; label: string; icon: React.ElementType }[] = [
  { key: 'confirmed', code: '01', label: 'Confirmed', icon: CheckCircle2 },
  { key: 'packed', code: '02', label: 'Packed', icon: Package },
  { key: 'out_for_delivery', code: '03', label: 'In Transit', icon: Truck },
  { key: 'delivered', code: '04', label: 'Delivered', icon: PackageCheck },
];

export const OrderTracker: React.FC<OrderTrackerProps> = ({
  orders,
  selectedOrderId,
  onSelectOrder,
}) => {
  const [lookupInput, setLookupInput] = useState(selectedOrderId);

  useEffect(() => {
    setLookupInput(selectedOrderId);
  }, [selectedOrderId]);

  const activeOrder =
    orders.find((o) => o.id.toLowerCase() === selectedOrderId.toLowerCase()) ?? orders[0];

  const activeStageIndex = activeOrder
    ? STAGES.findIndex((s) => s.key === activeOrder.stage)
    : 0;

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = lookupInput.trim();
    if (cleaned) {
      onSelectOrder(cleaned);
    }
  };

  return (
    <section className="mx-auto w-full px-4 py-12 sm:px-8 lg:px-12 xl:px-16">
      {/* Header & Search */}
      <div className="flex flex-col justify-between gap-4 border-b border-goldBorder pb-6 sm:flex-row sm:items-end">
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-antique">
            Fulfillment Telemetry
          </span>
          <h1 className="mt-1.5 text-3xl font-extrabold tracking-tight text-espresso sm:text-4xl">
            Live Order{' '}
            <span className="font-serif font-normal italic text-antique">Tracking</span>
          </h1>
          <p className="mt-1 text-sm text-taupe">
            Real-time warehouse seal, courier handoff, and doorstep arrival progress.
          </p>
        </div>

        <form onSubmit={handleLookup} className="flex gap-2">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-antique" />
            <input
              type="text"
              value={lookupInput}
              onChange={(e) => setLookupInput(e.target.value)}
              placeholder="Order ID (RTS-8492)"
              className="w-48 rounded-full border border-goldBorder bg-silk py-2 pl-9 pr-3 font-mono text-xs text-espresso focus:border-antique focus:outline-none sm:w-56"
            />
          </div>
          <button
            type="submit"
            className="btn-gold rounded-full border border-goldDeep/35 px-5 py-2 text-xs font-semibold"
          >
            Track
          </button>
        </form>
      </div>

      {/* Quick Order Pills */}
      <div className="mt-5 flex flex-wrap items-center gap-2">
        <span className="font-mono text-xs uppercase tracking-wider text-taupe">
          Recent Orders:
        </span>
        {orders.map((order) => (
          <button
            key={order.id}
            type="button"
            onClick={() => {
              setLookupInput(order.id);
              onSelectOrder(order.id);
            }}
            className={`rounded-full px-3.5 py-1 font-mono text-xs font-semibold transition-all ${
              activeOrder?.id === order.id
                ? 'btn-gold border border-goldDeep/40'
                : 'border border-goldBorder bg-silk text-espresso hover:border-antique'
            }`}
          >
            #{order.id}
          </button>
        ))}
      </div>

      {!activeOrder ? (
        <div className="mt-8 rounded-3xl border border-goldBorder bg-silk p-10 text-center shadow-warm">
          <p className="text-base font-bold text-espresso">No orders found</p>
        </div>
      ) : (
        <div className="mt-6 space-y-6">
          {/* Status Stepper Card */}
          <div className="glass-card rounded-3xl p-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-goldBorder pb-5">
              <div>
                <div className="flex items-center gap-3">
                  <h2 className="font-mono text-xl font-bold text-espresso">
                    #{activeOrder.id}
                  </h2>
                  <span className="rounded-full border border-goldBorder bg-champagne px-3 py-0.5 font-mono text-xs font-semibold text-antique">
                    {STAGES[activeStageIndex]?.label.toUpperCase()}
                  </span>
                </div>
                <p className="mt-1.5 font-mono text-xs text-taupe">
                  Placed {activeOrder.placedAt} • {activeOrder.courier} ({activeOrder.trackingCode})
                </p>
              </div>
              <div className="rounded-2xl border border-goldBorder bg-champagne/60 px-4 py-2.5 text-right">
                <span className="block font-mono text-xs uppercase tracking-wider text-antique">
                  Estimated Arrival
                </span>
                <span className="text-sm font-bold text-espresso">{activeOrder.eta}</span>
              </div>
            </div>

            {/* 4-Step Progress Bar */}
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {STAGES.map((stage, index) => {
                const Icon = stage.icon;
                const completed = index <= activeStageIndex;
                const isCurrent = index === activeStageIndex;
                return (
                  <div
                    key={stage.key}
                    className={`rounded-2xl border p-4 transition-all ${
                      isCurrent
                        ? 'btn-gold border-goldDeep/40'
                        : completed
                          ? 'border-goldBorder bg-champagne/55 text-espresso'
                          : 'border-goldBorder/70 bg-alabaster text-taupe/60'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold opacity-80">
                        {stage.code}
                      </span>
                      <Icon
                        className={`h-4 w-4 ${isCurrent ? 'text-silk' : 'text-espresso'}`}
                      />
                    </div>
                    <p className="mt-3 text-xs font-bold">{stage.label}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Two Column Details */}
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Timeline */}
            <div className="glass-card rounded-3xl p-6 lg:col-span-7">
              <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-espresso">
                <Clock className="h-4 w-4 text-antique" />
                Dispatch Log
              </h3>
              <ol className="mt-5 space-y-5 border-l border-goldBorder pl-5">
                {activeOrder.timeline.map((event, idx) => (
                  <li key={`${event.title}-${idx}`} className="relative">
                    <span
                      className={`absolute -left-[25px] top-1 h-2.5 w-2.5 rounded-full ${
                        idx === 0 ? 'bg-antique ring-4 ring-goldLight/50' : 'bg-goldBorder'
                      }`}
                    />
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="text-sm font-bold text-espresso">{event.title}</p>
                      <span className="font-mono text-xs text-taupe">
                        {event.timestamp}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs leading-relaxed text-taupe">
                      {event.detail}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            {/* Order Items & Receipt */}
            <div className="glass-card rounded-3xl p-6 lg:col-span-5">
              <h3 className="text-sm font-bold uppercase tracking-wider text-espresso">
                Manifest Summary
              </h3>
              <div className="mt-2 flex items-center gap-1.5 text-xs text-taupe">
                <MapPin className="h-3.5 w-3.5 text-antique" />
                <span>{activeOrder.addressLabel}</span>
              </div>

              <ul className="mt-4 divide-y divide-goldBorder">
                {activeOrder.items.map((item) => (
                  <li
                    key={`${item.productId}-${item.variantName}`}
                    className="flex items-center gap-3 py-3"
                  >
                    <div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-goldBorder">
                      {item.imageUrl ? (
                        <img
                          src={item.imageUrl}
                          alt={item.name}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <ProductVisual
                          artwork={item.artwork}
                          accentBg={item.accentBg}
                          size="sm"
                          className="h-full w-full"
                        />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-bold text-espresso">{item.name}</p>
                      <p className="font-mono text-xs text-taupe">
                        {item.variantName}
                        {item.sizeName ? ` • ${item.sizeName}` : ''} × {item.quantity}
                      </p>
                    </div>
                    <span className="font-mono text-xs font-bold text-espresso">
                      {formatINR(item.unitPrice * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 space-y-1.5 border-t border-goldBorder pt-3 text-xs">
                <div className="flex justify-between text-taupe">
                  <span>Payment</span>
                  <span className="font-mono text-espresso">{activeOrder.paymentMethod}</span>
                </div>
                {activeOrder.discount > 0 && (
                  <div className="flex justify-between text-antique">
                    <span>Discount</span>
                    <span className="font-mono">-{formatINR(activeOrder.discount)}</span>
                  </div>
                )}
                <div className="flex justify-between pt-1.5 text-sm font-extrabold text-espresso">
                  <span>Total Paid</span>
                  <span className="font-mono">{formatINR(activeOrder.total)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
