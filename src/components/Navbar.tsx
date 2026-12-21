import React from 'react';
import { Heart, Search, ShoppingBag, X } from 'lucide-react';
import { AppView, UserProfile } from '../types/store';

interface NavbarProps {
  activeView: AppView;
  profile: UserProfile;
  onChangeView: (view: AppView) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onJumpToWishlist: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeView,
  profile,
  onChangeView,
  searchQuery,
  onSearchChange,
  cartCount,
  wishlistCount,
  onOpenCart,
  onJumpToWishlist,
}) => {
  const firstName = profile.name.trim().split(/\s+/)[0] || 'Account';
  const initials =
    profile.name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase() ?? '')
      .join('') || 'AS';
  return (
    <header className="sticky top-0 z-40 border-b border-goldBorder/80 bg-[#FAF7F2]/90 backdrop-blur-md">
      {/* Quiet Top Utility Bar */}
      <div className="border-b border-goldBorder/60 bg-[#F1E6D6]/70 px-4 py-1.5 text-center font-mono text-[11px] tracking-wider text-taupe">
        <span>
          PRIORITY DISPATCH OVER ₹1,999 &nbsp;•&nbsp; CODE{' '}
          <span className="font-semibold text-espresso">SCALE10</span> FOR 10% OFF FIRST ORDER
        </span>
      </div>

      {/* Main Navigation Row */}
      <div className="mx-auto flex w-full flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-8 lg:px-12 xl:px-16">
        {/* Brand Wordmark */}
        <button
          type="button"
          onClick={() => onChangeView('storefront')}
          className="group flex items-baseline gap-2 text-left"
        >
          <span className="text-lg font-bold tracking-tight text-espresso">
            ReadyToScale
          </span>
          <span className="font-serif text-base italic text-antique transition-colors group-hover:text-espresso">
            Atelier
          </span>
        </button>

        {/* Minimal Navigation Links */}
        <nav
          aria-label="Primary"
          className="order-3 flex w-full items-center justify-center gap-6 sm:order-2 sm:w-auto"
        >
          {(
            [
              { id: 'storefront', label: 'Catalog' },
              { id: 'track', label: 'Track Order' },
              { id: 'account', label: 'Account' },
            ] as const
          ).map((item) => {
            const active =
              item.id === 'storefront'
                ? activeView === 'storefront' || activeView === 'product'
                : activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onChangeView(item.id)}
                className={`relative py-1 text-xs font-semibold tracking-tight transition-colors ${
                  active
                    ? 'text-espresso'
                    : 'text-taupe hover:text-espresso'
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute inset-x-0 -bottom-0.5 h-[1.5px] rounded-full bg-antique" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Controls: Search always shown to eliminate blank gap */}
        <div className="order-2 flex items-center gap-2.5 sm:order-3">
          <div className="relative hidden md:block">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-antique" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search gear..."
              aria-label="Search products"
              className="w-56 rounded-full border border-goldBorder bg-alabaster py-2 pl-9 pr-8 text-xs font-medium text-espresso placeholder:text-taupe/70 focus:border-antique focus:bg-white focus:outline-none lg:w-72 xl:w-80"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-taupe hover:text-espresso"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={onJumpToWishlist}
            aria-label="Wishlist"
            className="relative flex h-9 w-9 items-center justify-center rounded-full border border-goldBorder bg-silk text-espresso transition-colors hover:border-antique hover:bg-champagne/40"
          >
            <Heart className="h-4 w-4 text-espresso" />
            {wishlistCount > 0 && (
              <span className="btn-gold absolute -right-0.5 -top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full border border-silk px-1 font-mono text-[9px] font-bold">
                {wishlistCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => onChangeView('account')}
            aria-label="Account profile"
            className={`inline-flex h-9 items-center gap-2 rounded-full border bg-silk pl-1 pr-3 text-xs font-semibold text-espresso transition-colors hover:border-antique ${
              activeView === 'account' ? 'border-antique' : 'border-goldBorder'
            }`}
          >
            <span className="flex h-7 w-7 items-center justify-center overflow-hidden rounded-full bg-[#FF6B5B] font-serif text-[11px] font-bold text-white">
              {profile.avatarUrl ? (
                <img
                  src={profile.avatarUrl}
                  alt={profile.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                initials
              )}
            </span>
            <span className="hidden sm:inline">{firstName}</span>
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            className="btn-gold inline-flex h-9 items-center gap-2 rounded-full border border-goldDeep/30 px-4 text-xs font-semibold transition-all"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Bag</span>
            <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-silk/90 px-1.5 font-mono text-[10px] font-bold text-espresso">
              {cartCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
