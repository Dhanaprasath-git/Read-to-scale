import React from 'react';
import { ProductArtwork } from '../types/store';

interface ProductVisualProps {
  artwork: ProductArtwork;
  accentBg: string;
  tintHex?: string;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Architectural studio hardware renders with delicate champagne-gold hairlines,
 * natural cream lighting, and dynamic finish color tinting.
 */
export const ProductVisual: React.FC<ProductVisualProps> = ({
  artwork,
  accentBg,
  tintHex,
  className = 'h-56 w-full',
  size = 'md',
}) => {
  const svgSizeClass =
    size === 'lg' ? 'h-56 w-56 sm:h-64 sm:w-64' : size === 'sm' ? 'h-12 w-12' : 'h-36 w-36';
  const primary = tintHex || '#C4A265';

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br ${accentBg} ${className}`}
    >
      {/* Subtle Champagne Gold Hairline Grid */}
      {size !== 'sm' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.28]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #E5D6B8 1px, transparent 1px), linear-gradient(to bottom, #E5D6B8 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
        />
      )}

      {/* Soft Natural Morning Sunlight Spotlight */}
      <div className="pointer-events-none absolute h-40 w-40 rounded-full bg-[#FFFDF9]/85 blur-2xl" />

      {artwork === 'headphones' && (
        <svg viewBox="0 0 160 160" className={`relative ${svgSizeClass} drop-shadow-xl`} fill="none">
          <ellipse cx="80" cy="138" rx="34" ry="6" fill="#9E7E43" fillOpacity="0.16" />
          <path
            d="M34 86C34 55.072 54.595 30 80 30C105.405 30 126 55.072 126 86"
            stroke={primary}
            strokeWidth="10"
            strokeLinecap="round"
          />
          <path
            d="M46 39C56 32.5 67.6 30 80 30C92.4 30 104 32.5 114 39"
            stroke="#FFFDF9"
            strokeOpacity="0.6"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <rect x="26" y="76" width="22" height="46" rx="11" fill={primary} />
          <rect x="112" y="76" width="22" height="46" rx="11" fill={primary} />
          <rect x="30" y="82" width="14" height="34" rx="7" fill="#1C1915" fillOpacity="0.16" />
          <rect x="116" y="82" width="14" height="34" rx="7" fill="#1C1915" fillOpacity="0.16" />
          <circle cx="37" cy="99" r="3" fill="#FFFDF9" />
          <circle cx="123" cy="99" r="3" fill="#FFFDF9" />
        </svg>
      )}

      {artwork === 'desk-lamp' && (
        <svg viewBox="0 0 160 160" className={`relative ${svgSizeClass} drop-shadow-xl`} fill="none">
          <ellipse cx="80" cy="134" rx="36" ry="7" fill="#9E7E43" fillOpacity="0.16" />
          <rect x="48" y="122" width="64" height="10" rx="5" fill={primary} />
          <path
            d="M72 122V68L104 38"
            stroke={primary}
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="72" cy="68" r="4.5" fill="#9E7E43" />
          <path d="M90 30L128 46L118 58L82 42L90 30Z" fill={primary} />
          <path d="M88 45L120 58L104 94L66 78L88 45Z" fill="#DFC798" fillOpacity="0.4" />
        </svg>
      )}

      {artwork === 'backpack' && (
        <svg viewBox="0 0 160 160" className={`relative ${svgSizeClass} drop-shadow-xl`} fill="none">
          <ellipse cx="80" cy="138" rx="36" ry="6" fill="#9E7E43" fillOpacity="0.16" />
          <path
            d="M62 34C62 26.268 68.268 20 76 20H84C91.732 20 98 26.268 98 34V38H62V34Z"
            stroke={primary}
            strokeWidth="6"
          />
          <rect x="42" y="36" width="76" height="94" rx="20" fill={primary} />
          <rect x="52" y="72" width="56" height="44" rx="12" fill="#FFFDF9" fillOpacity="0.16" />
          <path d="M56 58H104" stroke="#DFC798" strokeWidth="3.5" strokeLinecap="round" />
          <rect x="74" y="84" width="12" height="5" rx="2.5" fill="#FFFDF9" />
        </svg>
      )}

      {artwork === 'keyboard' && (
        <svg viewBox="0 0 160 160" className={`relative ${svgSizeClass} drop-shadow-xl`} fill="none">
          <ellipse cx="80" cy="118" rx="58" ry="8" fill="#9E7E43" fillOpacity="0.16" />
          <rect x="16" y="48" width="128" height="62" rx="12" fill={primary} />
          <rect x="23" y="55" width="114" height="48" rx="8" fill="#1C1915" fillOpacity="0.18" />
          {[28, 41, 54, 67, 80, 93, 106].map((x) => (
            <rect key={x} x={x} y="60" width="10" height="9" rx="2.5" fill="#FFFDF9" />
          ))}
          <circle cx="127" cy="64" r="5" fill="#9E7E43" />
          {[28, 43, 58, 73, 88, 103, 118].map((x) => (
            <rect key={x} x={x} y="73" width="11" height="9" rx="2.5" fill="#F5EFE6" />
          ))}
          <rect x="28" y="86" width="16" height="9" rx="2.5" fill="#DFC798" />
          <rect x="48" y="86" width="52" height="9" rx="2.5" fill="#FFFDF9" />
          <rect x="104" y="86" width="25" height="9" rx="2.5" fill="#9E7E43" />
        </svg>
      )}

      {artwork === 'bottle' && (
        <svg viewBox="0 0 160 160" className={`relative ${svgSizeClass} drop-shadow-xl`} fill="none">
          <ellipse cx="80" cy="138" rx="24" ry="5" fill="#9E7E43" fillOpacity="0.16" />
          <rect x="65" y="20" width="30" height="14" rx="5" fill="#1C1915" />
          <path d="M72 20V15C72 12.791 73.791 11 76 11H84C86.209 11 88 12.791 88 15V20" stroke="#C4A265" strokeWidth="3" />
          <path
            d="M57 42C57 36.477 61.477 32 67 32H93C98.523 32 103 36.477 103 42V122C103 127.523 98.523 132 93 132H67C61.477 132 57 127.523 57 122V42Z"
            fill={primary}
          />
          <rect x="57" y="68" width="46" height="24" fill="#FFFDF9" fillOpacity="0.14" />
          <path d="M68 48V118" stroke="#FFFDF9" strokeOpacity="0.4" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      )}

      {artwork === 'speaker' && (
        <svg viewBox="0 0 160 160" className={`relative ${svgSizeClass} drop-shadow-xl`} fill="none">
          <ellipse cx="80" cy="134" rx="34" ry="6" fill="#9E7E43" fillOpacity="0.16" />
          <rect x="44" y="30" width="72" height="96" rx="24" fill={primary} />
          <circle cx="80" cy="60" r="14" fill="#1C1915" fillOpacity="0.2" stroke="#FFFDF9" strokeOpacity="0.65" strokeWidth="2" />
          <circle cx="80" cy="96" r="20" fill="#1C1915" fillOpacity="0.25" stroke="#FFFDF9" strokeOpacity="0.45" strokeWidth="2" />
          <circle cx="80" cy="96" r="7" fill="#DFC798" />
        </svg>
      )}

      {artwork === 'stand' && (
        <svg viewBox="0 0 160 160" className={`relative ${svgSizeClass} drop-shadow-xl`} fill="none">
          <ellipse cx="80" cy="126" rx="46" ry="6" fill="#9E7E43" fillOpacity="0.15" />
          <path d="M32 118H128" stroke={primary} strokeWidth="9" strokeLinecap="round" />
          <path
            d="M48 115L76 62L118 44"
            stroke="#6E6559"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M38 56L122 36" stroke={primary} strokeWidth="8" strokeLinecap="round" />
          <circle cx="76" cy="62" r="4.5" fill="#9E7E43" />
        </svg>
      )}

      {artwork === 'kettle' && (
        <svg viewBox="0 0 160 160" className={`relative ${svgSizeClass} drop-shadow-xl`} fill="none">
          <ellipse cx="80" cy="134" rx="38" ry="6" fill="#9E7E43" fillOpacity="0.16" />
          <rect x="46" y="118" width="68" height="10" rx="5" fill="#1C1915" />
          <circle cx="100" cy="123" r="3" fill="#DFC798" />
          <path d="M54 54H106L114 114H46L54 54Z" fill={primary} />
          <path d="M60 46H100V54H60V46Z" fill="#9E7E43" />
          <circle cx="80" cy="40" r="5" fill={primary} />
          <path
            d="M49 102C32 102 28 80 28 58C28 48 34 45 40 45"
            stroke={primary}
            strokeWidth="6"
            strokeLinecap="round"
          />
          <path
            d="M108 62C126 62 132 76 126 92C122 103 114 106 111 106"
            stroke={primary}
            strokeWidth="6"
            strokeLinecap="round"
          />
        </svg>
      )}
    </div>
  );
};
