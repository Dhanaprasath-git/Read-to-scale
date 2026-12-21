import React, { useEffect, useState } from 'react';
import { ArrowRight, Check, Minus, Plus, X } from 'lucide-react';
import { Product } from '../types/store';
import { formatINR } from '../data/mockStoreData';
import { Interactive3DViewer } from './Interactive3DViewer';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, variantName: string, quantity: number) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  onClose,
  onAddToCart,
}) => {
  const [selectedVariant, setSelectedVariant] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);

  useEffect(() => {
    if (product) {
      setSelectedVariant(product.variants[0]?.name ?? 'Default');
      setQuantity(1);
    }
  }, [product]);

  if (!product) return null;

  const activeVariantObj =
    product.variants.find((v) => v.name === selectedVariant) ?? product.variants[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-alabaster/35 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      <div className="glass-modal animate-modal-3d relative grid max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl md:grid-cols-2">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/90 bg-white/75 text-espresso backdrop-blur-md hover:border-goldBorder hover:bg-white"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Interactive 3D Swipe Visual */}
        <Interactive3DViewer
          product={product}
          variantName={activeVariantObj?.name ?? selectedVariant}
          variantHex={activeVariantObj?.hex ?? '#C4A265'}
        />

        {/* Details */}
        <div className="flex flex-col p-6 sm:p-7">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-antique">
              {product.category}
            </span>
            <span className="font-mono text-xs text-antique">
              ★ {product.rating} ({product.reviewsCount})
            </span>
          </div>

          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-espresso">
            {product.name}
          </h2>
          <p className="mt-1 text-xs text-taupe">{product.subtitle}</p>

          <div className="mt-4 flex items-baseline gap-2.5 border-y border-goldBorder py-3">
            <span className="font-mono text-2xl font-bold text-espresso">
              {formatINR(product.price)}
            </span>
            {product.originalPrice && (
              <span className="font-mono text-sm text-taupe/60 line-through">
                {formatINR(product.originalPrice)}
              </span>
            )}
          </div>

          <p className="mt-4 text-sm leading-relaxed text-taupe">
            {product.description}
          </p>

          {/* Variant Selector */}
          <div className="mt-5">
            <p className="font-mono text-[11px] uppercase tracking-wider text-taupe">
              Finish — <span className="font-semibold text-espresso">{selectedVariant}</span>
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {product.variants.map((variant) => {
                const active = selectedVariant === variant.name;
                return (
                  <button
                    key={variant.name}
                    type="button"
                    onClick={() => setSelectedVariant(variant.name)}
                    className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                      active
                        ? 'btn-gold border-goldDeep/40'
                        : 'border-goldBorder bg-alabaster text-espresso hover:border-antique'
                    }`}
                  >
                    <span
                      className="h-3 w-3 rounded-full border border-espresso/20"
                      style={{ backgroundColor: variant.hex }}
                    />
                    {variant.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Specs */}
          <ul className="mt-5 space-y-1.5 border-t border-goldBorder pt-4">
            {product.specs.map((spec) => (
              <li key={spec} className="flex items-start gap-2 text-xs text-taupe">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-antique" />
                <span>{spec}</span>
              </li>
            ))}
          </ul>

          {/* Quantity & CTA */}
          <div className="mt-6 flex items-center gap-3 pt-2">
            <div className="inline-flex items-center rounded-full border border-goldBorder bg-alabaster p-1">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="flex h-8 w-8 items-center justify-center rounded-full text-espresso hover:bg-champagne"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="min-w-[28px] text-center font-mono text-xs font-bold text-espresso">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                aria-label="Increase quantity"
                className="flex h-8 w-8 items-center justify-center rounded-full text-espresso hover:bg-champagne"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                onAddToCart(product, selectedVariant, quantity);
                onClose();
              }}
              className="btn-gold group flex flex-1 items-center justify-center gap-2 rounded-full border border-goldDeep/35 px-5 py-3 text-xs font-semibold transition-all"
            >
              Add to Bag • {formatINR(product.price * quantity)}
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
