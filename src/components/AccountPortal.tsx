import React, { useRef, useState } from 'react';
import {
  ArrowRight,
  Camera,
  Check,
  Edit3,
  Heart,
  Mail,
  MapPin,
  Package,
  Phone,
  Plus,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import { Order, Product, SavedAddress, UserProfile } from '../types/store';
import { formatINR } from '../data/mockStoreData';

export type AccountTab = 'orders' | 'wishlist' | 'addresses';

interface AccountPortalProps {
  profile: UserProfile;
  orders: Order[];
  wishlistProducts: Product[];
  addresses: SavedAddress[];
  activeTab: AccountTab;
  onChangeTab: (tab: AccountTab) => void;
  onUpdateProfile?: (updates: Partial<UserProfile>) => void;
  onTrackOrder: (orderId: string) => void;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (productId: string) => void;
  onAddAddress: (address: Omit<SavedAddress, 'id'>) => void;
}

const VIBE_OPTIONS = [
  'Desk Rituals',
  'Early Dropper',
  'Audio Enthusiast',
  'Minimalist Setup',
] as const;

const STAGE_STYLES: Record<Order['stage'], { label: string; dot: string; pill: string }> = {
  confirmed: {
    label: 'Confirmed',
    dot: 'bg-[#FF6B5B]',
    pill: 'border-[#FF6B5B]/30 bg-[#FF6B5B]/10 text-[#E45546]',
  },
  packed: {
    label: 'Packed',
    dot: 'bg-amber-500',
    pill: 'border-amber-500/30 bg-amber-500/10 text-amber-800',
  },
  out_for_delivery: {
    label: 'Out for Delivery',
    dot: 'bg-[#FF6B5B] animate-pulse',
    pill: 'border-[#FF6B5B]/35 bg-[#FF6B5B]/15 text-[#E45546]',
  },
  delivered: {
    label: 'Delivered',
    dot: 'bg-emerald-600',
    pill: 'border-emerald-600/25 bg-emerald-600/10 text-emerald-800',
  },
};

export const AccountPortal: React.FC<AccountPortalProps> = ({
  profile,
  orders,
  wishlistProducts,
  addresses,
  activeTab,
  onChangeTab,
  onUpdateProfile,
  onTrackOrder,
  onAddToCart,
  onToggleWishlist,
  onAddAddress,
}) => {
  // Local Partiful-style editable profile state
  const [displayName, setDisplayName] = useState(profile.name);
  const [bio, setBio] = useState(
    'Collecting tactile tools for focused mornings & calm workspaces.'
  );
  const [selectedVibe, setSelectedVibe] = useState<string>(VIBE_OPTIONS[0]);
  const [avatarSrc, setAvatarSrc] = useState<string | undefined>(profile.avatarUrl);
  const [avatarFailed, setAvatarFailed] = useState(false);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Address creation state
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [label, setLabel] = useState('');
  const [recipient, setRecipient] = useState(profile.name);
  const [phone, setPhone] = useState(profile.phone);
  const [line1, setLine1] = useState('');
  const [cityStatePin, setCityStatePin] = useState('');

  const initials = displayName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('') || 'AS';

  const handleHandle = `@${displayName
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '.')
    .replace(/^\.|\.$/g, '')}`;

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setAvatarSrc(reader.result);
        setAvatarFailed(false);
        onUpdateProfile?.({ avatarUrl: reader.result });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!label.trim() || !line1.trim() || !cityStatePin.trim()) return;
    onAddAddress({
      label: label.trim(),
      recipient: recipient.trim() || displayName,
      phone: phone.trim() || profile.phone,
      line1: line1.trim(),
      cityStatePin: cityStatePin.trim(),
    });
    setLabel('');
    setLine1('');
    setCityStatePin('');
    setShowAddressForm(false);
  };

  return (
    <section className="mx-auto w-full px-4 py-10 sm:px-8 lg:px-12 lg:py-12 xl:px-16">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
        {/* Left Column: Partiful-Style Expressive Profile Card */}
        <aside className="glass-card overflow-hidden rounded-3xl lg:sticky lg:top-28 lg:col-span-4">
          {/* Soft Editorial Cover Banner */}
          <div className="relative h-28 bg-gradient-to-br from-[#F1E6D6] via-[#FAF7F2] to-[#FF6B5B]/20 px-6 pt-4">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-goldBorder bg-white/85 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-espresso backdrop-blur-sm">
                <Sparkles className="h-3 w-3 text-antique" />
                Atelier Pass
              </span>
              <button
                type="button"
                onClick={() => setIsEditingProfile((prev) => !prev)}
                className="inline-flex items-center gap-1 rounded-full border border-goldBorder bg-white/90 px-3 py-1 font-mono text-[10px] font-semibold text-espresso transition-colors hover:border-antique hover:text-antique"
              >
                {isEditingProfile ? (
                  <>
                    <Check className="h-3 w-3 text-antique" />
                    Done
                  </>
                ) : (
                  <>
                    <Edit3 className="h-3 w-3 text-antique" />
                    Edit
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="px-6 pb-6">
            {/* Overlapping Squircle Profile Image Avatar */}
            <div className="relative z-10 -mt-10 flex items-end justify-between gap-3">
              <div className="relative">
                <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-3xl border-4 border-silk bg-gradient-to-br from-[#FF7D6F] to-[#FF6B5B] font-serif text-2xl font-bold text-white shadow-warm">
                  {avatarSrc && !avatarFailed ? (
                    <img
                      src={avatarSrc}
                      alt={`${displayName} profile`}
                      onError={() => setAvatarFailed(true)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    initials
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  aria-label="Change profile image"
                  title="Change profile image"
                  className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full border border-goldBorder bg-silk text-espresso shadow-sm transition-colors hover:border-antique hover:text-antique"
                >
                  <Camera className="h-3.5 w-3.5" />
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleAvatarUpload}
                  className="hidden"
                />
              </div>
              <span className="rounded-full border border-goldBorder bg-[#F1E6D6]/85 px-3 py-1 font-mono text-[10px] font-semibold text-espresso">
                {selectedVibe}
              </span>
            </div>

            {isEditingProfile ? (
              <div className="mt-4 space-y-3">
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-taupe">
                    Display Name
                  </label>
                  <input
                    type="text"
                    value={displayName}
                    onChange={(e) => {
                      setDisplayName(e.target.value);
                      onUpdateProfile?.({ name: e.target.value });
                    }}
                    className="mt-1 w-full rounded-xl border border-goldBorder bg-alabaster px-3 py-2 text-sm font-semibold text-espresso focus:border-antique focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-taupe">
                    Bio
                  </label>
                  <textarea
                    rows={2}
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    className="mt-1 w-full resize-none rounded-xl border border-goldBorder bg-alabaster px-3 py-2 text-xs text-espresso focus:border-antique focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-taupe">
                    Vibe Tag
                  </label>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {VIBE_OPTIONS.map((vibe) => (
                      <button
                        key={vibe}
                        type="button"
                        onClick={() => setSelectedVibe(vibe)}
                        className={`rounded-full border px-2.5 py-1 font-mono text-[10px] font-semibold transition-colors ${
                          selectedVibe === vibe
                            ? 'border-antique bg-antique text-white'
                            : 'border-goldBorder bg-silk text-taupe hover:border-antique'
                        }`}
                      >
                        {vibe}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="mt-4">
                <h1 className="text-2xl font-extrabold tracking-tight text-espresso">
                  {displayName}
                </h1>
                <p className="font-mono text-xs text-antique">{handleHandle}</p>
                <p className="mt-2.5 text-sm leading-relaxed text-taupe">{bio}</p>
              </div>
            )}

            {/* Partiful-Style Stat Pills */}
            <div className="mt-5 grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => onChangeTab('orders')}
                className={`rounded-2xl border p-2.5 text-center transition-colors ${
                  activeTab === 'orders'
                    ? 'border-antique/60 bg-[#F1E6D6]/90'
                    : 'border-goldBorder bg-silk hover:border-antique/40'
                }`}
              >
                <span className="block font-serif text-xl font-bold text-espresso">
                  {orders.length}
                </span>
                <span className="block font-mono text-[10px] uppercase tracking-wider text-taupe">
                  Orders
                </span>
              </button>
              <button
                type="button"
                onClick={() => onChangeTab('wishlist')}
                className={`rounded-2xl border p-2.5 text-center transition-colors ${
                  activeTab === 'wishlist'
                    ? 'border-antique/60 bg-[#F1E6D6]/90'
                    : 'border-goldBorder bg-silk hover:border-antique/40'
                }`}
              >
                <span className="block font-serif text-xl font-bold text-espresso">
                  {wishlistProducts.length}
                </span>
                <span className="block font-mono text-[10px] uppercase tracking-wider text-taupe">
                  Saved
                </span>
              </button>
              <button
                type="button"
                onClick={() => onChangeTab('addresses')}
                className={`rounded-2xl border p-2.5 text-center transition-colors ${
                  activeTab === 'addresses'
                    ? 'border-antique/60 bg-[#F1E6D6]/90'
                    : 'border-goldBorder bg-silk hover:border-antique/40'
                }`}
              >
                <span className="block font-serif text-xl font-bold text-espresso">
                  {addresses.length}
                </span>
                <span className="block font-mono text-[10px] uppercase tracking-wider text-taupe">
                  Spots
                </span>
              </button>
            </div>

            {/* Member Contact Details */}
            <div className="mt-5 space-y-2 border-t border-goldBorder/70 pt-4 font-mono text-[11px] text-taupe">
              <div className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 shrink-0 text-antique" />
                <span className="truncate">{profile.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 shrink-0 text-antique" />
                <span>{profile.phone}</span>
              </div>
              <p className="pt-1 text-[10px] uppercase tracking-wider text-taupe/80">
                Member since {profile.memberSince}
              </p>
            </div>
          </div>
        </aside>

        {/* Right Column: Activity Feed & Pass Cards */}
        <div className="lg:col-span-8">
          {/* Partiful Pill Tab Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-goldBorder pb-4">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => onChangeTab('orders')}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                  activeTab === 'orders'
                    ? 'btn-gold'
                    : 'border border-goldBorder bg-silk text-taupe hover:border-antique hover:text-espresso'
                }`}
              >
                <Package className="h-3.5 w-3.5" />
                Orders ({orders.length})
              </button>
              <button
                type="button"
                onClick={() => onChangeTab('wishlist')}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                  activeTab === 'wishlist'
                    ? 'btn-gold'
                    : 'border border-goldBorder bg-silk text-taupe hover:border-antique hover:text-espresso'
                }`}
              >
                <Heart className="h-3.5 w-3.5" />
                Saved ({wishlistProducts.length})
              </button>
              <button
                type="button"
                onClick={() => onChangeTab('addresses')}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                  activeTab === 'addresses'
                    ? 'btn-gold'
                    : 'border border-goldBorder bg-silk text-taupe hover:border-antique hover:text-espresso'
                }`}
              >
                <MapPin className="h-3.5 w-3.5" />
                Addresses ({addresses.length})
              </button>
            </div>

            <span className="font-mono text-[11px] uppercase tracking-wider text-taupe">
              {activeTab === 'orders'
                ? 'Live Order Passes'
                : activeTab === 'wishlist'
                  ? 'Bookmarked Objects'
                  : 'Delivery Locations'}
            </span>
          </div>

          {/* Tab Content */}
          <div className="mt-6">
            {activeTab === 'orders' && (
              <div className="space-y-4">
                {orders.map((order) => {
                  const stageInfo = STAGE_STYLES[order.stage] ?? STAGE_STYLES.confirmed;
                  const coverImage = order.items[0]?.imageUrl;
                  const firstItemName = order.items[0]?.name ?? 'Atelier Order';
                  const extraCount = Math.max(0, order.items.length - 1);

                  return (
                    <article
                      key={order.id}
                      className="glass-card glass-card-hover flex flex-col gap-4 overflow-hidden rounded-3xl p-4 transition-all sm:flex-row sm:items-center sm:p-5"
                    >
                      {/* Product Thumbnail Pass Cover */}
                      <div className="relative h-32 w-full shrink-0 overflow-hidden rounded-2xl border border-goldBorder bg-[#FAF7F2] sm:h-28 sm:w-28">
                        {coverImage ? (
                          <img
                            src={coverImage}
                            alt={firstItemName}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center bg-[#F1E6D6]">
                            <Package className="h-7 w-7 text-antique" />
                          </div>
                        )}
                        <span className="absolute left-2 top-2 rounded-full bg-white/90 px-2 py-0.5 font-mono text-[10px] font-bold text-espresso backdrop-blur-sm">
                          #{order.id}
                        </span>
                      </div>

                      {/* Order Details & Stacked Item Avatars */}
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${stageInfo.pill}`}
                          >
                            <span className={`h-1.5 w-1.5 rounded-full ${stageInfo.dot}`} />
                            {stageInfo.label}
                          </span>
                          <span className="font-mono text-[11px] text-taupe">
                            {order.placedAt}
                          </span>
                        </div>

                        <h3 className="mt-2 truncate text-base font-bold text-espresso">
                          {firstItemName}
                          {extraCount > 0 ? ` + ${extraCount} more` : ''}
                        </h3>

                        <p className="mt-0.5 text-xs font-medium text-antique">
                          {order.eta}
                        </p>

                        {/* Partiful-style Mutual/Item Thumbnail Stack + Payment */}
                        <div className="mt-3 flex flex-wrap items-center gap-3">
                          <div className="flex -space-x-2">
                            {order.items.slice(0, 3).map((item, idx) => (
                              <div
                                key={`${item.productId}-${idx}`}
                                title={item.name}
                                className="h-7 w-7 overflow-hidden rounded-full border-2 border-silk bg-[#F1E6D6]"
                              >
                                {item.imageUrl ? (
                                  <img
                                    src={item.imageUrl}
                                    alt={item.name}
                                    className="h-full w-full object-cover"
                                  />
                                ) : (
                                  <span className="flex h-full w-full items-center justify-center font-mono text-[9px] font-bold text-espresso">
                                    {item.quantity}
                                  </span>
                                )}
                              </div>
                            ))}
                          </div>
                          <span className="font-mono text-[11px] text-taupe">
                            {order.items.length}{' '}
                            {order.items.length === 1 ? 'item' : 'items'} •{' '}
                            {order.paymentMethod}
                          </span>
                        </div>
                      </div>

                      {/* Price & Action */}
                      <div className="flex items-center justify-between gap-3 border-t border-goldBorder/60 pt-3 sm:flex-col sm:items-end sm:border-t-0 sm:pt-0">
                        <span className="font-serif text-xl font-bold text-espresso">
                          {formatINR(order.total)}
                        </span>
                        <button
                          type="button"
                          onClick={() => onTrackOrder(order.id)}
                          className="btn-gold inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all"
                        >
                          Track Live
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}

            {activeTab === 'wishlist' && (
              <div>
                {wishlistProducts.length === 0 ? (
                  <div className="rounded-3xl border border-goldBorder bg-silk p-10 text-center shadow-warm">
                    <Heart className="mx-auto h-9 w-9 text-antique/40" />
                    <p className="mt-3 text-base font-bold text-espresso">
                      No saved objects yet
                    </p>
                    <p className="mt-1 text-xs text-taupe">
                      Tap the heart icon on any product in the catalog to bookmark it.
                    </p>
                  </div>
                ) : (
                  <div className="grid gap-4 sm:grid-cols-2">
                    {wishlistProducts.map((product) => (
                      <div
                        key={product.id}
                        className="glass-card glass-card-hover overflow-hidden rounded-3xl transition-all"
                      >
                        <div className="relative h-44 w-full overflow-hidden border-b border-goldBorder">
                          <img
                            src={product.imageUrl}
                            alt={product.name}
                            className="h-full w-full object-cover"
                          />
                          <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-espresso backdrop-blur-sm">
                            {product.category}
                          </span>
                        </div>
                        <div className="p-4">
                          <div className="flex items-baseline justify-between gap-2">
                            <h3 className="truncate text-sm font-bold text-espresso">
                              {product.name}
                            </h3>
                            <span className="shrink-0 font-serif text-base font-bold text-espresso">
                              {formatINR(product.price)}
                            </span>
                          </div>
                          <p className="mt-0.5 truncate text-xs text-taupe">
                            {product.subtitle}
                          </p>
                          <div className="mt-3 flex gap-2">
                            <button
                              type="button"
                              onClick={() => onAddToCart(product)}
                              className="btn-gold inline-flex flex-1 items-center justify-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold"
                            >
                              <ShoppingBag className="h-3.5 w-3.5" />
                              Move to Bag
                            </button>
                            <button
                              type="button"
                              onClick={() => onToggleWishlist(product.id)}
                              className="rounded-full border border-goldBorder bg-alabaster px-3.5 py-2 text-xs font-semibold text-taupe hover:border-antique hover:text-espresso"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'addresses' && (
              <div className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  {addresses.map((addr) => (
                    <div
                      key={addr.id}
                      className="glass-card rounded-3xl p-5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-goldBorder bg-[#F1E6D6] px-3 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-espresso">
                          <MapPin className="h-3 w-3 text-antique" />
                          {addr.label}
                        </span>
                        {addr.isDefault && (
                          <span className="rounded-full bg-[#FF6B5B]/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-antique">
                            Default
                          </span>
                        )}
                      </div>
                      <p className="mt-3 text-sm font-bold text-espresso">
                        {addr.recipient}
                      </p>
                      <p className="mt-1 text-xs text-taupe">{addr.line1}</p>
                      <p className="text-xs text-taupe">{addr.cityStatePin}</p>
                      <p className="mt-2 font-mono text-xs text-taupe/75">{addr.phone}</p>
                    </div>
                  ))}
                </div>

                {!showAddressForm ? (
                  <button
                    type="button"
                    onClick={() => setShowAddressForm(true)}
                    className="inline-flex items-center gap-2 rounded-full border border-dashed border-goldDeep/50 bg-silk px-5 py-2.5 text-xs font-semibold text-espresso hover:border-antique hover:bg-champagne/40"
                  >
                    <Plus className="h-3.5 w-3.5 text-antique" />
                    Add Delivery Address
                  </button>
                ) : (
                  <form
                    onSubmit={handleSaveAddress}
                    className="space-y-3 rounded-3xl border border-goldBorder bg-silk p-5 shadow-warm"
                  >
                    <h3 className="text-sm font-bold text-espresso">New Address</h3>
                    <div className="grid gap-3 sm:grid-cols-3">
                      <input
                        type="text"
                        required
                        value={label}
                        onChange={(e) => setLabel(e.target.value)}
                        placeholder="Label (e.g. Office)"
                        className="rounded-full border border-goldBorder bg-alabaster px-4 py-2 text-xs text-espresso focus:border-antique focus:outline-none"
                      />
                      <input
                        type="text"
                        required
                        value={recipient}
                        onChange={(e) => setRecipient(e.target.value)}
                        placeholder="Recipient name"
                        className="rounded-full border border-goldBorder bg-alabaster px-4 py-2 text-xs text-espresso focus:border-antique focus:outline-none"
                      />
                      <input
                        type="text"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Phone"
                        className="rounded-full border border-goldBorder bg-alabaster px-4 py-2 text-xs text-espresso focus:border-antique focus:outline-none"
                      />
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <input
                        type="text"
                        required
                        value={line1}
                        onChange={(e) => setLine1(e.target.value)}
                        placeholder="Street / Apartment / Area"
                        className="rounded-full border border-goldBorder bg-alabaster px-4 py-2 text-xs text-espresso focus:border-antique focus:outline-none"
                      />
                      <input
                        type="text"
                        required
                        value={cityStatePin}
                        onChange={(e) => setCityStatePin(e.target.value)}
                        placeholder="City, State & PIN"
                        className="rounded-full border border-goldBorder bg-alabaster px-4 py-2 text-xs text-espresso focus:border-antique focus:outline-none"
                      />
                    </div>
                    <div className="flex gap-2">
                      <button
                        type="submit"
                        className="btn-gold rounded-full px-5 py-2 text-xs font-semibold"
                      >
                        Save Address
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowAddressForm(false)}
                        className="rounded-full border border-goldBorder bg-alabaster px-5 py-2 text-xs font-semibold text-espresso hover:bg-champagne/40"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
