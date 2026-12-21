export type Category =
  | 'All'
  | 'Audio & Tech'
  | 'Workspace'
  | 'Everyday Carry'
  | 'Home & Living';

export type AppView = 'storefront' | 'product' | 'track' | 'account';

export type OrderStage =
  | 'confirmed'
  | 'packed'
  | 'out_for_delivery'
  | 'delivered';

export interface ProductVariant {
  name: string;
  hex: string;
}

export interface ProductReview {
  id: string;
  author: string;
  location: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  variant: string;
  photoUrl?: string;
  verified: boolean;
}

export type ProductArtwork =
  | 'headphones'
  | 'desk-lamp'
  | 'backpack'
  | 'keyboard'
  | 'bottle'
  | 'speaker'
  | 'stand'
  | 'kettle';

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  category: Exclude<Category, 'All'>;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  stock: number;
  badge?: string;
  imageUrl: string;
  artwork: ProductArtwork;
  accentBg: string;
  variants: ProductVariant[];
  sizes: string[];
  specs: string[];
  description: string;
}

export interface CartItem {
  product: Product;
  variantName: string;
  sizeName: string;
  quantity: number;
}

export interface OrderTimelineEvent {
  title: string;
  detail: string;
  timestamp: string;
  completed: boolean;
}

export interface Order {
  id: string;
  placedAt: string;
  eta: string;
  stage: OrderStage;
  courier: string;
  trackingCode: string;
  paymentMethod: string;
  addressLabel: string;
  items: {
    productId: string;
    name: string;
    variantName: string;
    sizeName?: string;
    quantity: number;
    unitPrice: number;
    imageUrl?: string;
    artwork: ProductArtwork;
    accentBg: string;
  }[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  timeline: OrderTimelineEvent[];
}

export interface SavedAddress {
  id: string;
  label: string;
  recipient: string;
  phone: string;
  line1: string;
  cityStatePin: string;
  isDefault?: boolean;
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  memberSince: string;
  avatarUrl?: string;
}
