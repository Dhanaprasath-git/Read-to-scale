import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Product } from '../types/store';
import { formatINR } from '../data/mockStoreData';
import { RevealLine } from './RevealLine';

interface ProductShowcaseProps {
  products: Product[];
  onInspectProduct: (product: Product) => void;
  onBrowseCatalog: () => void;
}

interface LookbookTileProps {
  lookNumber: string;
  product: Product;
  onSelect: (product: Product) => void;
  className?: string;
  compact?: boolean;
}

const LookbookTile: React.FC<LookbookTileProps> = ({
  lookNumber,
  product,
  onSelect,
  className = '',
  compact = false,
}) => {
  const discountPct =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : 0;

  return (
    <button
      type="button"
      onClick={() => onSelect(product)}
      className={`group relative flex w-full overflow-hidden rounded-3xl border border-[#DFD0B4] bg-silk text-left shadow-warm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#FF6B5B]/70 hover:shadow-warmLg ${className}`}
    >
      <img
        src={product.imageUrl}
        alt={product.name}
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1C1915]/55 via-[#1C1915]/10 to-transparent" />

      {/* Top Lookbook Tag */}
      <div className="pointer-events-none absolute inset-x-3.5 top-3.5 flex items-center justify-between gap-2 sm:inset-x-4 sm:top-4">
        <span className="rounded-full bg-white/90 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#2B2118] backdrop-blur-md">
          {lookNumber}
        </span>
        {discountPct > 0 && (
          <span className="rounded-full bg-white/90 px-2.5 py-1 font-mono text-[10px] font-semibold text-[#E45546] backdrop-blur-md">
            -{discountPct}%
          </span>
        )}
      </div>

      {/* Bottom Minimal Editorial Caption */}
      <div className="pointer-events-none absolute inset-x-3.5 bottom-3.5 flex items-end justify-between gap-3 sm:inset-x-4 sm:bottom-4">
        <div className="min-w-0 rounded-2xl bg-white/90 px-3.5 py-2 backdrop-blur-md">
          <h3
            className={`truncate font-bold text-[#1C1915] transition-colors group-hover:text-[#FF6B5B] ${
              compact ? 'text-xs sm:text-sm' : 'text-sm sm:text-base'
            }`}
          >
            {product.name}
          </h3>
          <div className="mt-0.5 flex items-center gap-2">
            <span className="font-mono text-xs font-semibold text-[#2B2118]">
              {formatINR(product.price)}
            </span>
            {!compact && (
              <span className="truncate font-mono text-[10px] text-[#6E6559]">
                • {product.variants.length} finishes
              </span>
            )}
          </div>
        </div>

        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/90 text-[#1C1915] backdrop-blur-md transition-all group-hover:bg-[#FF6B5B] group-hover:text-white">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
    </button>
  );
};

export const ProductShowcase: React.FC<ProductShowcaseProps> = ({
  products,
  onInspectProduct,
  onBrowseCatalog,
}) => {
  const byId = (id: string) => products.find((p) => p.id === id);

  const heroLook = byId('prod-aero-anc') ?? products[0];
  const lampLook = byId('prod-lumen-lamp') ?? products[1];
  const kbLook = byId('prod-tactile-kb') ?? products[2];
  const kettleLook = byId('prod-brew-kettle') ?? products[3];
  const packLook = byId('prod-nomad-pack') ?? products[4];
  const speakerLook = byId('prod-aura-speaker') ?? products[5];

  if (!heroLook) return null;

  return (
    <section className="border-t border-goldBorder bg-[#F1E6D6]/55 text-espresso">
      <div className="mx-auto w-full px-4 py-14 sm:px-8 lg:px-12 lg:py-20 xl:px-16">
        {/* Editorial Lookbook Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-goldBorder pb-6 md:flex-row md:items-end">
          <div>
            <RevealLine delayMs={0}>
              <span className="block font-mono text-xs font-semibold uppercase tracking-widest text-antique">
                Visual Lookbook • Studio Showcase
              </span>
            </RevealLine>
            <RevealLine delayMs={90} className="mt-1">
              <h2 className="text-3xl font-extrabold tracking-tight text-espresso sm:text-4xl">
                Signature{' '}
                <span className="font-serif font-normal italic text-antique">
                  Showcase
                </span>{' '}
                in Frame
              </h2>
            </RevealLine>
            <RevealLine delayMs={170} className="mt-2">
              <p className="max-w-2xl text-sm text-taupe">
                Full-bleed studio photography highlighting material finishes, sculpted
                hardware silhouettes, and tactile everyday essentials.
              </p>
            </RevealLine>
          </div>

          <RevealLine mode="fade" delayMs={200}>
            <button
              type="button"
              onClick={onBrowseCatalog}
              className="inline-flex items-center gap-2 rounded-full border border-goldBorder bg-silk px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-espresso shadow-warm transition-colors hover:border-antique hover:text-antique"
            >
              View All {products.length} Objects
              <ArrowUpRight className="h-3.5 w-3.5 text-antique" />
            </button>
          </RevealLine>
        </div>

        {/* Full-Width Lookbook Grid */}
        <div className="mt-8 grid gap-5 lg:grid-cols-12">
          {/* Primary Large Studio Feature */}
          <RevealLine mode="fade" delayMs={60} className="lg:col-span-7">
            <LookbookTile
              lookNumber="LOOK 01"
              product={heroLook}
              onSelect={onInspectProduct}
              className="h-[340px] sm:h-[440px] lg:h-[500px]"
            />
          </RevealLine>

          {/* Secondary Stack */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            {lampLook && (
              <RevealLine mode="fade" delayMs={140}>
                <LookbookTile
                  lookNumber="LOOK 02"
                  product={lampLook}
                  onSelect={onInspectProduct}
                  className="h-[220px] sm:h-[240px]"
                />
              </RevealLine>
            )}

            <div className="grid grid-cols-2 gap-5">
              {kbLook && (
                <RevealLine mode="fade" delayMs={200}>
                  <LookbookTile
                    lookNumber="LOOK 03"
                    product={kbLook}
                    onSelect={onInspectProduct}
                    compact
                    className="h-[210px] sm:h-[240px]"
                  />
                </RevealLine>
              )}
              {kettleLook && (
                <RevealLine mode="fade" delayMs={260}>
                  <LookbookTile
                    lookNumber="LOOK 04"
                    product={kettleLook}
                    onSelect={onInspectProduct}
                    compact
                    className="h-[210px] sm:h-[240px]"
                  />
                </RevealLine>
              )}
            </div>
          </div>

          {/* Wide Panoramic Lower Duo */}
          {(packLook || speakerLook) && (
            <div className="grid gap-5 md:grid-cols-2 lg:col-span-12">
              {packLook && (
                <RevealLine mode="fade" delayMs={120}>
                  <LookbookTile
                    lookNumber="LOOK 05"
                    product={packLook}
                    onSelect={onInspectProduct}
                    className="h-[240px] sm:h-[280px]"
                  />
                </RevealLine>
              )}
              {speakerLook && (
                <RevealLine mode="fade" delayMs={200}>
                  <LookbookTile
                    lookNumber="LOOK 06"
                    product={speakerLook}
                    onSelect={onInspectProduct}
                    className="h-[240px] sm:h-[280px]"
                  />
                </RevealLine>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
