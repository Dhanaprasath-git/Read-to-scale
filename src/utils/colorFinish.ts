export interface ColorFinishStyle {
  imgFilter: string;
  overlayColor: string;
  overlayOpacity: number;
  blendMode: 'color' | 'multiply' | 'soft-light';
}

/**
 * Computes realistic studio photo color-grading filters and blend overlays
 * so switching product color variants visibly updates the product appearance
 * while preserving studio shadows and surface highlights.
 */
export function getColorFinishStyle(hex: string): ColorFinishStyle {
  const normalized = hex.trim().toUpperCase();

  if (normalized === '#FF6B5B') {
    return {
      imgFilter: 'saturate(1.18) contrast(1.04)',
      overlayColor: '#FF6B5B',
      overlayOpacity: 0.34,
      blendMode: 'color',
    };
  }

  // Dark charcoal / matte espresso finishes
  if (
    ['#2A2520', '#2C2722', '#26221E', '#38322B', '#2B2621', '#332E29', '#24201C'].includes(
      normalized
    )
  ) {
    return {
      imgFilter: 'saturate(0.35) brightness(0.78) contrast(1.22)',
      overlayColor: normalized,
      overlayOpacity: 0.24,
      blendMode: 'multiply',
    };
  }

  // Warm taupe / titanium mid-tones
  if (['#6E6559', '#8F8578'].includes(normalized)) {
    return {
      imgFilter: 'saturate(0.48) brightness(0.92) contrast(1.1)',
      overlayColor: normalized,
      overlayOpacity: 0.16,
      blendMode: 'multiply',
    };
  }

  // Silk cream / ivory / alabaster light tones
  if (['#E8DFCF', '#E4DCCD', '#DED6C6', '#E6DDD0'].includes(normalized)) {
    return {
      imgFilter: 'saturate(0.55) brightness(1.07) contrast(0.98)',
      overlayColor: normalized,
      overlayOpacity: 0.22,
      blendMode: 'soft-light',
    };
  }

  // Default sand / champagne tones
  return {
    imgFilter: 'saturate(1.04) contrast(1.02)',
    overlayColor: normalized,
    overlayOpacity: 0.08,
    blendMode: 'soft-light',
  };
}
