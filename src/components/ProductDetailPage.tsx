import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Heart,
  Minus,
  PackageCheck,
  Plus,
  ShieldCheck,
  Star,
  Truck,
  X,
} from 'lucide-react';
import { Product, ProductReview } from '../types/store';
import { formatINR, getReviewsForProduct } from '../data/mockStoreData';
import { Interactive3DViewer } from './Interactive3DViewer';
import { ProductCard } from './ProductCard';

interface ProductDetailPageProps {
  product: Product;
  allProducts: Product[];
  isWishlisted: boolean;
  expressReady?: boolean;
  initialVariant?: string;
  initialSize?: string;
  getCartQty: (productId: string) => number;
  isProductWishlisted: (productId: string) => boolean;
  onBackToCatalog: () => void;
  onSelectProduct: (
    product: Product,
    express?: boolean,
    variantName?: string,
    sizeName?: string
  ) => void;
  onAddToCart: (
    product: Product,
    variantName: string,
    quantity: number,
    sizeName?: string
  ) => void;
  onBuyNow: (
    product: Product,
    variantName: string,
    quantity: number,
    sizeName?: string
  ) => void;
  onOpenCheckout: () => void;
  onUpdateCardQty: (product: Product, delta: number) => void;
  onToggleWishlist: (productId: string) => void;
}

type DetailTab = 'overview' | 'specs' | 'delivery';

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  product,
  allProducts,
  isWishlisted,
  expressReady = false,
  initialVariant,
  initialSize,
  getCartQty,
  isProductWishlisted,
  onBackToCatalog,
  onSelectProduct,
  onAddToCart,
  onBuyNow,
  onOpenCheckout,
  onUpdateCardQty,
  onToggleWishlist,
}) => {
  const [selectedVariant, setSelectedVariant] = useState<string>(
    initialVariant ?? product.variants[0]?.name ?? 'Default'
  );
  const [selectedSize, setSelectedSize] = useState<string>(
    initialSize ?? product.sizes[0] ?? 'Standard'
  );
  const [quantity, setQuantity] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<DetailTab>('overview');
  const [reviews, setReviews] = useState<ProductReview[]>(() =>
    getReviewsForProduct(product)
  );
  const [previewPhoto, setPreviewPhoto] = useState<string | null>(null);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewAuthor, setReviewAuthor] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');

  useEffect(() => {
    setSelectedVariant(initialVariant ?? product.variants[0]?.name ?? 'Default');
    setSelectedSize(initialSize ?? product.sizes[0] ?? 'Standard');
    setQuantity(1);
    setActiveTab('overview');
    setReviews(getReviewsForProduct(product));
    setShowReviewForm(false);
  }, [product, initialVariant, initialSize]);

  const activeVariantObj =
    product.variants.find((v) => v.name === selectedVariant) ?? product.variants[0];

  const discountPercent = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const relatedProducts = allProducts
    .filter((p) => p.id !== product.id)
    .sort((a, b) => (a.category === product.category ? -1 : b.category === product.category ? 1 : 0))
    .slice(0, 4);

  const ratingBars = [
    { stars: 5, pct: 84 },
    { stars: 4, pct: 12 },
    { stars: 3, pct: 3 },
    { stars: 2, pct: 1 },
    { stars: 1, pct: 0 },
  ];

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewAuthor.trim() || !reviewComment.trim()) return;
    const newRev: ProductReview = {
      id: `user-rev-${Date.now()}`,
      author: reviewAuthor.trim(),
      location: 'Verified Customer',
      rating: reviewRating,
      date: 'Just now',
      title: `${reviewRating}-Star Customer Feedback`,
      comment: reviewComment.trim(),
      variant: `${selectedVariant} • ${selectedSize}`,
      photoUrl: product.imageUrl,
      verified: true,
    };
    setReviews((prev) => [newRev, ...prev]);
    setReviewAuthor('');
    setReviewComment('');
    setReviewRating(5);
    setShowReviewForm(false);
  };

  return (
    <div className="relative mx-auto w-full px-4 py-8 sm:px-8 lg:px-12 lg:py-12 xl:px-16">
      {/* Ambient Sand Beige & Coral Glow Behind Glass Cards */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-12 -z-10 mx-auto grid h-[600px] w-full grid-cols-2 gap-16 px-12 opacity-75 blur-3xl"
      >
        <div className="rounded-full bg-[#E8DCC4]/80" />
        <div className="mt-20 rounded-full bg-[#FF6B5B]/25" />
      </div>

      {/* Hero Product Split */}
      <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
        {/* Left: Interactive 3D Swipe & Scrollable Image Gallery */}
        <div className="glass-card overflow-hidden rounded-3xl lg:col-span-6">
          <Interactive3DViewer
            product={product}
            variantName={activeVariantObj?.name ?? selectedVariant}
            variantHex={activeVariantObj?.hex ?? '#FF6B5B'}
            className="h-full min-h-[440px] sm:min-h-[540px]"
          />
        </div>

        {/* Right: Complete Purchase & Specs Panel */}
        <div className="glass-card flex flex-col justify-between rounded-3xl p-6 sm:p-8 lg:col-span-6">
          <div>
            {expressReady && (
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-coral/35 bg-champagne/70 px-4 py-3">
                <div className="flex items-center gap-2 text-xs font-semibold text-espresso">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-antique" />
                  <span>Added to your bag — review specs &amp; complete order.</span>
                </div>
                <button
                  type="button"
                  onClick={onOpenCheckout}
                  className="btn-gold inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold"
                >
                  Proceed to Checkout
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="rounded-full border border-goldBorder bg-champagne/75 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-antique">
                  {product.category}
                </span>
                {product.badge && (
                  <span className="rounded-full border border-white/90 bg-white/70 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-espresso">
                    {product.badge}
                  </span>
                )}
              </div>

              <a
                href="#customer-feedback"
                className="font-mono text-xs font-semibold text-antique hover:underline"
              >
                ★ {product.rating} ({product.reviewsCount} verified reviews)
              </a>
            </div>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-espresso sm:text-4xl">
              {product.name}
            </h1>
            <p className="mt-1.5 text-sm font-medium text-taupe">{product.subtitle}</p>

            {/* Price & Stock Row */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-y border-white/80 py-4">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-3xl font-extrabold text-espresso">
                  {formatINR(product.price)}
                </span>
                {product.originalPrice && (
                  <span className="font-mono text-base text-taupe/60 line-through">
                    {formatINR(product.originalPrice)}
                  </span>
                )}
                {discountPercent > 0 && (
                  <span className="rounded-full border border-goldBorder bg-champagne px-2.5 py-0.5 font-mono text-xs font-semibold text-antique">
                    Save {discountPercent}%
                  </span>
                )}
              </div>

              <span className="font-mono text-xs font-semibold text-antique">
                {product.stock <= 7
                  ? `LOW STOCK — ${product.stock} LEFT`
                  : `IN STOCK (${product.stock} READY)`}
              </span>
            </div>

            {/* Full Summary Description */}
            <p className="mt-5 text-sm leading-relaxed text-taupe sm:text-base">
              {product.description}
            </p>

            {/* Color & Size Selectors */}
            <div className="mt-6 space-y-5">
              {/* Color Selector */}
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-taupe">
                  Color —{' '}
                  <span className="font-semibold text-espresso">{selectedVariant}</span>
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2.5">
                  {product.variants.map((variant) => {
                    const active = selectedVariant === variant.name;
                    return (
                      <button
                        key={variant.name}
                        type="button"
                        onClick={() => setSelectedVariant(variant.name)}
                        className={`inline-flex items-center gap-2.5 rounded-full border px-4 py-2 text-xs font-semibold transition-all ${
                          active
                            ? 'border-espresso bg-white text-espresso shadow-warm ring-2 ring-coral/35'
                            : 'border-white/90 bg-white/65 text-taupe hover:border-goldBorder hover:bg-white hover:text-espresso'
                        }`}
                      >
                        <span
                          className="flex h-4 w-4 items-center justify-center rounded-full border border-espresso/20"
                          style={{ backgroundColor: variant.hex }}
                        >
                          {active && (
                            <span className="h-1.5 w-1.5 rounded-full bg-white shadow-sm" />
                          )}
                        </span>
                        {variant.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Size Selector */}
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-taupe">
                  Size —{' '}
                  <span className="font-semibold text-espresso">{selectedSize}</span>
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2.5">
                  {product.sizes.map((size) => {
                    const active = selectedSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={`rounded-full border px-4 py-2 font-mono text-xs font-semibold transition-all ${
                          active
                            ? 'btn-gold border-goldDeep/40'
                            : 'border-white/90 bg-white/70 text-espresso hover:border-goldBorder hover:bg-white'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Key Highlights */}
            <div className="mt-6 rounded-2xl border border-white/85 bg-white/45 p-4">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-antique">
                Key Specifications
              </p>
              <ul className="mt-2.5 grid gap-2 sm:grid-cols-2">
                {product.specs.map((spec) => (
                  <li key={spec} className="flex items-start gap-2 text-xs text-espresso">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-antique" />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Purchase Controls */}
          <div className="mt-7 space-y-4 pt-2">
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center rounded-full border border-white/90 bg-white/75 p-1">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="flex h-9 w-9 items-center justify-center rounded-full text-espresso hover:bg-champagne/60"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="min-w-[32px] text-center font-mono text-sm font-bold text-espresso">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                  aria-label="Increase quantity"
                  className="flex h-9 w-9 items-center justify-center rounded-full text-espresso hover:bg-champagne/60"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() =>
                  onAddToCart(product, selectedVariant, quantity, selectedSize)
                }
                className="btn-gold group flex flex-1 items-center justify-center gap-2 rounded-full border border-goldDeep/35 px-6 py-3.5 text-sm font-semibold transition-all"
              >
                Add to Bag • {formatINR(product.price * quantity)}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={() =>
                  onBuyNow(product, selectedVariant, quantity, selectedSize)
                }
                className="rounded-full border border-goldBorder bg-white/80 px-5 py-3.5 text-xs font-semibold text-espresso transition-all hover:border-antique hover:bg-white"
              >
                Buy Now
              </button>

              <button
                type="button"
                onClick={() => onToggleWishlist(product.id)}
                aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
                className={`flex h-12 w-12 items-center justify-center rounded-full border transition-colors ${
                  isWishlisted
                    ? 'border-goldDeep/40 bg-champagne text-antique'
                    : 'border-white/90 bg-white/75 text-espresso hover:border-goldBorder'
                }`}
              >
                <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-current' : ''}`} />
              </button>
            </div>

            {/* Trust Strip */}
            <div className="grid grid-cols-3 gap-2 border-t border-white/80 pt-4 text-xs text-taupe">
              <div className="flex items-center gap-1.5">
                <Truck className="h-3.5 w-3.5 shrink-0 text-antique" />
                <span>Same-Day Dispatch</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-antique" />
                <span>1-Year Warranty</span>
              </div>
              <div className="flex items-center gap-1.5">
                <PackageCheck className="h-3.5 w-3.5 shrink-0 text-antique" />
                <span>7-Day Easy Return</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full Description, Specs & Delivery Details Tabs */}
      <div className="glass-card mt-10 rounded-3xl p-6 sm:p-8">
        <div className="flex flex-wrap gap-2 border-b border-white/80 pb-4">
          {(
            [
              { id: 'overview', label: '01 / Description & Craft' },
              { id: 'specs', label: '02 / Full Specifications' },
              { id: 'delivery', label: '03 / Shipping & Care' },
            ] as const
          ).map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-full px-4 py-2 font-mono text-xs font-semibold transition-all ${
                  active
                    ? 'btn-gold border border-goldDeep/35'
                    : 'border border-white/80 bg-white/55 text-taupe hover:text-espresso'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {activeTab === 'overview' && (
          <div className="mt-6 grid gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <h2 className="text-2xl font-extrabold tracking-tight text-espresso">
                Architectural{' '}
                <span className="font-serif font-normal italic text-antique">
                  Overview
                </span>
              </h2>
              <p className="text-sm leading-relaxed text-taupe sm:text-base">
                {product.description}
              </p>
              <p className="text-sm leading-relaxed text-taupe">
                Built under the ReadyToScale Atelier standard, the {product.name} pairs
                tactile everyday ergonomics with serviceable hardware modules. Every unit
                undergoes multi-point bench calibration prior to sealing so tolerances,
                finish uniformity, and performance match spec right out of the box.
              </p>
            </div>

            <div className="rounded-2xl border border-white/85 bg-white/50 p-5 lg:col-span-5">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-antique">
                Included in the Box
              </p>
              <ul className="mt-3 space-y-2.5 text-xs text-espresso">
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-antique" />
                  <span>
                    {product.name} ({selectedVariant} • {selectedSize})
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-antique" />
                  <span>Serialized calibration &amp; authenticity card</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-antique" />
                  <span>Protective dust sleeve &amp; quick-start care guide</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-antique" />
                  <span>1-Year ReadyToScale Atelier warranty coverage</span>
                </li>
              </ul>
            </div>
          </div>
        )}

        {activeTab === 'specs' && (
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {[
              { label: 'Model', value: product.name },
              { label: 'Category', value: product.category },
              {
                label: 'Available Colors',
                value: product.variants.map((v) => v.name).join(', '),
              },
              {
                label: 'Available Sizes',
                value: product.sizes.join(', '),
              },
              {
                label: 'Customer Rating',
                value: `${product.rating} / 5.0 (${product.reviewsCount} reviews)`,
              },
              ...product.specs.map((spec, idx) => ({
                label: `Engineering Spec 0${idx + 1}`,
                value: spec,
              })),
            ].map((row) => (
              <div
                key={row.label}
                className="flex flex-col justify-between rounded-2xl border border-white/85 bg-white/45 p-4"
              >
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-antique">
                  {row.label}
                </span>
                <span className="mt-1 text-sm font-bold text-espresso">{row.value}</span>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'delivery' && (
          <div className="mt-6 grid gap-5 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/85 bg-white/50 p-5">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-antique">
                01 / Dispatch
              </span>
              <h3 className="mt-1.5 text-base font-bold text-espresso">
                Same-Day Metro Fulfillment
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-taupe">
                Orders confirmed before 2:00 PM ship the same day with live courier
                checkpoint tracking. Free priority shipping on orders over ₹1,999.
              </p>
            </div>
            <div className="rounded-2xl border border-white/85 bg-white/50 p-5">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-antique">
                02 / Returns
              </span>
              <h3 className="mt-1.5 text-base font-bold text-espresso">
                7-Day Circular Returns
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-taupe">
                Not the right fit? Schedule a complimentary doorstep pickup from your
                Account Portal within 7 days of delivery for an instant refund or swap.
              </p>
            </div>
            <div className="rounded-2xl border border-white/85 bg-white/50 p-5">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-antique">
                03 / Care
              </span>
              <h3 className="mt-1.5 text-base font-bold text-espresso">
                Modular Spare Support
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-taupe">
                Replacement cushions, cables, seals, and hardware fittings are stocked
                year-round so your object lasts beyond its 1-year warranty.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Ratings & Customer Feedback (with Images) */}
      <section id="customer-feedback" className="mt-12">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-goldBorder pb-4">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-antique">
              Verified Reviews
            </span>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-espresso">
              Ratings &amp;{' '}
              <span className="font-serif font-normal italic text-antique">
                Feedback
              </span>
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setShowReviewForm((prev) => !prev)}
            className="rounded-full border border-goldBorder bg-white/80 px-4 py-2 text-xs font-semibold text-espresso shadow-warm transition-all hover:border-antique hover:bg-white"
          >
            {showReviewForm ? 'Close Form' : 'Write Feedback'}
          </button>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          {/* Rating Summary & Distribution */}
          <div className="glass-card rounded-3xl p-6 lg:col-span-4">
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-4xl font-extrabold text-espresso">
                {product.rating}
              </span>
              <span className="font-mono text-xs text-taupe">/ 5.0</span>
            </div>

            <div className="mt-2 flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star
                  key={s}
                  className="h-4 w-4 fill-antique text-antique"
                />
              ))}
              <span className="ml-2 font-mono text-xs text-taupe">
                {product.reviewsCount + reviews.length - 3} verified ratings
              </span>
            </div>

            <div className="mt-6 space-y-2.5">
              {ratingBars.map((bar) => (
                <div key={bar.stars} className="flex items-center gap-3 text-xs">
                  <span className="w-8 font-mono font-semibold text-espresso">
                    {bar.stars} ★
                  </span>
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-champagne/70">
                    <div
                      className="h-full rounded-full bg-antique"
                      style={{ width: `${bar.pct}%` }}
                    />
                  </div>
                  <span className="w-9 text-right font-mono text-taupe">{bar.pct}%</span>
                </div>
              ))}
            </div>

            {showReviewForm && (
              <form
                onSubmit={handleSubmitReview}
                className="mt-6 space-y-3 border-t border-white/80 pt-5"
              >
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-antique">
                  Share Your Feedback
                </p>
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((starVal) => (
                    <button
                      key={starVal}
                      type="button"
                      onClick={() => setReviewRating(starVal)}
                      aria-label={`Rate ${starVal} stars`}
                      className="p-0.5"
                    >
                      <Star
                        className={`h-5 w-5 ${
                          starVal <= reviewRating
                            ? 'fill-antique text-antique'
                            : 'text-goldBorder'
                        }`}
                      />
                    </button>
                  ))}
                </div>
                <input
                  type="text"
                  required
                  value={reviewAuthor}
                  onChange={(e) => setReviewAuthor(e.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-full border border-goldBorder bg-white/85 px-4 py-2 text-xs text-espresso focus:border-antique focus:outline-none"
                />
                <textarea
                  required
                  rows={3}
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder="How does it feel in daily use?"
                  className="w-full rounded-2xl border border-goldBorder bg-white/85 px-4 py-2.5 text-xs text-espresso focus:border-antique focus:outline-none"
                />
                <button
                  type="submit"
                  className="btn-gold w-full rounded-full py-2.5 text-xs font-semibold"
                >
                  Submit Feedback
                </button>
              </form>
            )}
          </div>

          {/* Feedback Cards with Customer Images */}
          <div className="space-y-4 lg:col-span-8">
            {reviews.map((rev) => (
              <article
                key={rev.id}
                className="glass-card flex flex-col justify-between gap-4 rounded-3xl p-5 sm:flex-row sm:items-start"
              >
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <div className="flex items-center gap-0.5">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star
                          key={s}
                          className={`h-3.5 w-3.5 ${
                            s <= rev.rating
                              ? 'fill-antique text-antique'
                              : 'text-goldBorder'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="font-mono text-xs font-bold text-espresso">
                      {rev.author}
                    </span>
                    <span className="font-mono text-xs text-taupe">
                      • {rev.location} • {rev.date}
                    </span>
                    {rev.verified && (
                      <span className="rounded-full border border-goldBorder bg-champagne/75 px-2.5 py-0.5 font-mono text-xs font-semibold text-antique">
                        Verified
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2.5 text-sm font-bold text-espresso">{rev.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-taupe sm:text-sm">
                    {rev.comment}
                  </p>
                  <p className="mt-2 font-mono text-xs text-taupe">
                    Finish: <span className="font-semibold text-espresso">{rev.variant}</span>
                  </p>
                </div>

                {rev.photoUrl && (
                  <button
                    type="button"
                    onClick={() => setPreviewPhoto(rev.photoUrl ?? null)}
                    aria-label={`View photo attached by ${rev.author}`}
                    className="group relative h-24 w-28 shrink-0 overflow-hidden rounded-2xl border border-white/90 bg-white/70 shadow-warm"
                  >
                    <img
                      src={rev.photoUrl}
                      alt={`Customer photo for ${product.name}`}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </button>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Related Products */}
      <div className="mt-14">
        <div className="flex items-end justify-between border-b border-goldBorder pb-4">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-antique">
              Continue Exploring
            </span>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-espresso">
              Pair With{' '}
              <span className="font-serif font-normal italic text-antique">
                Related Objects
              </span>
            </h2>
          </div>
          <button
            type="button"
            onClick={onBackToCatalog}
            className="font-mono text-xs font-semibold text-antique hover:text-espresso"
          >
            View All →
          </button>
        </div>

        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {relatedProducts.map((item, idx) => (
            <ProductCard
              key={item.id}
              index={idx}
              product={item}
              cartQuantity={getCartQty(item.id)}
              isWishlisted={isProductWishlisted(item.id)}
              onToggleWishlist={onToggleWishlist}
              onQuickView={(p, variantName, sizeName) =>
                onSelectProduct(p, false, variantName, sizeName)
              }
              onAddToCart={(p, variantName, sizeName) => {
                onAddToCart(p, variantName, 1, sizeName);
                onSelectProduct(p, false, variantName, sizeName);
              }}
              onBuyNow={(p, variantName, sizeName) => {
                onAddToCart(p, variantName, 1, sizeName);
                onSelectProduct(p, true, variantName, sizeName);
              }}
              onUpdateQuantity={onUpdateCardQty}
            />
          ))}
        </div>
      </div>

      {/* Review Photo Lightbox */}
      {previewPhoto && (
        <div
          onClick={() => setPreviewPhoto(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-alabaster/45 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="glass-modal relative max-w-lg overflow-hidden rounded-3xl p-3"
          >
            <button
              type="button"
              onClick={() => setPreviewPhoto(null)}
              aria-label="Close photo preview"
              className="absolute right-5 top-5 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-white/90 bg-white/85 text-espresso"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={previewPhoto}
              alt="Customer review photo"
              className="max-h-[75vh] w-full rounded-2xl object-cover"
            />
          </div>
        </div>
      )}
    </div>
  );
};
