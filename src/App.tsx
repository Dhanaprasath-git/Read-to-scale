import { useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowUpDown, CheckCircle2, Search, X } from 'lucide-react';
import {
  CATEGORIES,
  INITIAL_ADDRESSES,
  INITIAL_ORDERS,
  PRODUCTS,
  USER_PROFILE,
} from './data/mockStoreData';
import { AppView, CartItem, Category, Order, Product, SavedAddress } from './types/store';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProductCard } from './components/ProductCard';
import { ProductDetailPage } from './components/ProductDetailPage';
import { CraftTransparency } from './components/CraftTransparency';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { OrderTracker } from './components/OrderTracker';
import { AccountPortal, AccountTab } from './components/AccountPortal';
import { Footer } from './components/Footer';
import { RevealLine } from './components/RevealLine';
import { ProductShowcase } from './components/ProductShowcase';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating';

export function App() {
  const [activeView, setActiveView] = useState<AppView>('storefront');
  const [viewHistory, setViewHistory] = useState<AppView[]>([]);
  const [accountTab, setAccountTab] = useState<AccountTab>('orders');
  const [selectedCategory, setSelectedCategory] = useState<Category>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const [cart, setCart] = useState<CartItem[]>([
    {
      product: PRODUCTS[0],
      variantName: PRODUCTS[0].variants[0].name,
      sizeName: PRODUCTS[0].sizes[1] ?? PRODUCTS[0].sizes[0],
      quantity: 1,
    },
  ]);
  const [wishlistIds, setWishlistIds] = useState<string[]>([PRODUCTS[3].id]);
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [selectedOrderId, setSelectedOrderId] = useState<string>(INITIAL_ORDERS[0].id);
  const [addresses, setAddresses] = useState<SavedAddress[]>(INITIAL_ADDRESSES);

  const [promoCode, setPromoCode] = useState('');
  const [userProfile, setUserProfile] = useState(USER_PROFILE);
  const [selectedProduct, setSelectedProduct] = useState<Product>(PRODUCTS[0]);
  const [selectedProductVariant, setSelectedProductVariant] = useState<string | undefined>(
    undefined
  );
  const [selectedProductSize, setSelectedProductSize] = useState<string | undefined>(
    undefined
  );
  const [expressReady, setExpressReady] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const navigateTo = (nextView: AppView) => {
    if (nextView === activeView) return;
    if (nextView === 'storefront') {
      setViewHistory([]);
    } else {
      setViewHistory((prev) => [...prev, activeView]);
    }
    setActiveView(nextView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGoBack = () => {
    const next = [...viewHistory];
    const previous = next.pop() ?? 'storefront';
    setViewHistory(next);
    setActiveView(previous);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openProductPage = (
    product: Product,
    readyForExpress = false,
    variantName?: string,
    sizeName?: string
  ) => {
    setSelectedProduct(product);
    setSelectedProductVariant(variantName);
    setSelectedProductSize(sizeName);
    setExpressReady(readyForExpress);
    navigateTo('product');
  };

  const catalogRef = useRef<HTMLDivElement | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3000);
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      const matchesCat = selectedCategory === 'All' || p.category === selectedCategory;
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    if (sortBy === 'rating') return [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [selectedCategory, searchQuery, sortBy]);

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const getProductCartQty = (productId: string) =>
    cart
      .filter((item) => item.product.id === productId)
      .reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToCart = (
    product: Product,
    variantName = product.variants[0]?.name ?? 'Default',
    quantity = 1,
    sizeName = product.sizes[0] ?? 'Standard'
  ) => {
    setCart((prev) => {
      const existingIdx = prev.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.variantName === variantName &&
          item.sizeName === sizeName
      );
      if (existingIdx >= 0) {
        return prev.map((item, idx) =>
          idx === existingIdx
            ? { ...item, quantity: Math.min(product.stock, item.quantity + quantity) }
            : item
        );
      }
      return [...prev, { product, variantName, sizeName, quantity }];
    });
    showToast(`Added ${product.name} (${variantName}, ${sizeName}) to bag`);
  };

  const handleBuyNow = (
    product: Product,
    variantName = product.variants[0]?.name ?? 'Default',
    quantity = 1,
    sizeName = product.sizes[0] ?? 'Standard'
  ) => {
    if (getProductCartQty(product.id) === 0) {
      handleAddToCart(product, variantName, quantity, sizeName);
    }
    setIsCheckoutOpen(true);
  };

  const handleCardQtyDelta = (product: Product, delta: number) => {
    setCart((prev) => {
      const target = prev.find((i) => i.product.id === product.id);
      if (!target) return prev;
      const nextQty = target.quantity + delta;
      if (nextQty <= 0) {
        return prev.filter((i) => i !== target);
      }
      return prev.map((i) =>
        i === target ? { ...i, quantity: Math.min(product.stock, nextQty) } : i
      );
    });
  };

  const handleDrawerQtyDelta = (
    productId: string,
    variantName: string,
    sizeName: string,
    delta: number
  ) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId &&
          item.variantName === variantName &&
          item.sizeName === sizeName
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveCartItem = (
    productId: string,
    variantName: string,
    sizeName: string
  ) => {
    setCart((prev) =>
      prev.filter(
        (item) =>
          !(
            item.product.id === productId &&
            item.variantName === variantName &&
            item.sizeName === sizeName
          )
      )
    );
  };

  const handleToggleWishlist = (productId: string) => {
    setWishlistIds((prev) => {
      const exists = prev.includes(productId);
      showToast(exists ? 'Removed from saved' : 'Saved to wishlist');
      return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
    });
  };

  const handlePlaceOrder = ({
    addressLabel,
    paymentMethod,
  }: {
    addressLabel: string;
    paymentMethod: string;
  }) => {
    const subtotal = cart.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    );
    const discount =
      promoCode.trim().toUpperCase() === 'SCALE10' ? Math.round(subtotal * 0.1) : 0;
    const shipping = subtotal >= 1999 || subtotal === 0 ? 0 : 99;
    const total = Math.max(0, subtotal - discount + shipping);
    const newId = `RTS-${Math.floor(8500 + Math.random() * 1400)}`;

    const newOrder: Order = {
      id: newId,
      placedAt: 'Just now',
      eta: 'Estimated delivery tomorrow by 7:00 PM',
      stage: 'confirmed',
      courier: 'ScaleExpress Priority',
      trackingCode: `SE-IN-${Math.floor(100000 + Math.random() * 899999)}`,
      paymentMethod,
      addressLabel,
      items: cart.map((c) => ({
        productId: c.product.id,
        name: c.product.name,
        variantName: c.variantName,
        sizeName: c.sizeName,
        quantity: c.quantity,
        unitPrice: c.product.price,
        imageUrl: c.product.imageUrl,
        artwork: c.product.artwork,
        accentBg: c.product.accentBg,
      })),
      subtotal,
      discount,
      shipping,
      total,
      timeline: [
        {
          title: 'Order confirmed',
          detail: `Order received and verified (${paymentMethod}). Preparing warehouse pick.`,
          timestamp: 'Just now',
          completed: true,
        },
      ],
    };

    setOrders((prev) => [newOrder, ...prev]);
    setSelectedOrderId(newId);
    setCart([]);
    setPromoCode('');
    setIsCheckoutOpen(false);
    setIsCartOpen(false);
    navigateTo('track');
    showToast(`Order #${newId} placed — live tracking active.`);
  };

  const handleAddAddress = (address: Omit<SavedAddress, 'id'>) => {
    setAddresses((prev) => [...prev, { ...address, id: `addr-${Date.now()}` }]);
    showToast('Delivery address saved');
  };

  const wishlistProducts = PRODUCTS.filter((p) => wishlistIds.includes(p.id));

  return (
    <div className="flex min-h-screen flex-col text-espresso">
      <Navbar
        activeView={activeView}
        profile={userProfile}
        onChangeView={navigateTo}
        searchQuery={searchQuery}
        onSearchChange={(q) => {
          setSearchQuery(q);
          if (q.trim() && activeView !== 'storefront') {
            navigateTo('storefront');
          }
        }}
        cartCount={totalCartCount}
        wishlistCount={wishlistIds.length}
        onOpenCart={() => setIsCartOpen(true)}
        onJumpToWishlist={() => {
          setAccountTab('wishlist');
          navigateTo('account');
        }}
      />

      <main className="flex-1">
        {/* Common Upper Back Bar across all secondary views */}
        {activeView !== 'storefront' && (
          <div className="border-b border-goldBorder bg-silk/65 backdrop-blur-md">
            <div className="mx-auto flex w-full flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-8 lg:px-12 xl:px-16">
              <button
                type="button"
                onClick={handleGoBack}
                className="inline-flex items-center gap-2 rounded-full border border-goldBorder bg-white/80 px-4 py-1.5 text-xs font-semibold text-espresso shadow-warm transition-all hover:border-antique hover:bg-white"
              >
                <ArrowLeft className="h-3.5 w-3.5 text-antique" />
                Back
              </button>

              <nav
                aria-label="Breadcrumb"
                className="font-mono text-xs uppercase tracking-wider text-taupe"
              >
                <button
                  type="button"
                  onClick={() => navigateTo('storefront')}
                  className="hover:text-espresso"
                >
                  Catalog
                </button>
                <span className="mx-2 text-antique">/</span>
                {activeView === 'product' && (
                  <>
                    <span>{selectedProduct.category}</span>
                    <span className="mx-2 text-antique">/</span>
                    <span className="font-semibold text-espresso">
                      {selectedProduct.name}
                    </span>
                  </>
                )}
                {activeView === 'track' && (
                  <>
                    <span>Track Order</span>
                    <span className="mx-2 text-antique">/</span>
                    <span className="font-semibold text-espresso">#{selectedOrderId}</span>
                  </>
                )}
                {activeView === 'account' && (
                  <>
                    <span>My Account</span>
                    <span className="mx-2 text-antique">/</span>
                    <span className="font-semibold text-espresso">{accountTab}</span>
                  </>
                )}
              </nav>
            </div>
          </div>
        )}

        {activeView === 'storefront' && (
          <>
            <HeroSection
              featuredProduct={PRODUCTS[0]}
              featuredOrder={orders[0]}
              onExploreCatalog={() =>
                catalogRef.current?.scrollIntoView({ behavior: 'smooth' })
              }
              onInspectFeatured={() => openProductPage(PRODUCTS[0])}
              onInspectProduct={(product) => openProductPage(product)}
              onTrackLatestOrder={() => {
                if (orders[0]) setSelectedOrderId(orders[0].id);
                navigateTo('track');
              }}
            />

            {/* Catalog Section */}
            <section
              ref={catalogRef}
              className="relative mx-auto w-full px-4 py-14 sm:px-8 lg:px-12 lg:py-20 xl:px-16"
            >
              {/* Section Heading */}
              <div className="flex flex-col justify-between gap-4 border-b border-goldBorder pb-6 md:flex-row md:items-end">
                <div>
                  <RevealLine delayMs={0}>
                    <span className="block font-mono text-xs font-semibold uppercase tracking-widest text-antique">
                      Curated Archive
                    </span>
                  </RevealLine>
                  <RevealLine delayMs={90} className="mt-1">
                    <h2 className="text-3xl font-extrabold tracking-tight text-espresso">
                      Essential{' '}
                      <span className="font-serif font-normal italic text-antique">
                        Objects
                      </span>
                    </h2>
                  </RevealLine>
                </div>

                {/* Mobile Search Input */}
                <div className="relative md:hidden">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-antique" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search gear..."
                    className="w-full rounded-full border border-goldBorder bg-silk py-2 pl-9 pr-8 text-xs text-espresso focus:border-antique focus:outline-none"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-taupe"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>

                {/* Sort & Count */}
                <div className="flex items-center justify-between gap-3 md:justify-end">
                  <span className="font-mono text-xs text-taupe">
                    {filteredProducts.length} OBJECTS
                  </span>
                  <div className="inline-flex items-center gap-1.5 rounded-full border border-goldBorder bg-silk px-3.5 py-1.5 shadow-warm">
                    <ArrowUpDown className="h-3.5 w-3.5 text-antique" />
                    <select
                      aria-label="Sort products"
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as SortOption)}
                      className="bg-transparent font-mono text-xs font-medium text-espresso focus:outline-none"
                    >
                      <option value="featured">Featured</option>
                      <option value="rating">Top Rated</option>
                      <option value="price-asc">Price: Low → High</option>
                      <option value="price-desc">Price: High → Low</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Category Filter Pills */}
              <RevealLine mode="fade" delayMs={140}>
                <div className="mt-5 flex flex-wrap items-center gap-2">
                  {CATEGORIES.map((category) => {
                    const active = selectedCategory === category;
                    return (
                      <button
                        key={category}
                        type="button"
                        onClick={() => setSelectedCategory(category)}
                        className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                          active
                            ? 'btn-gold border border-goldDeep/35'
                            : 'border border-goldBorder bg-silk text-taupe hover:border-antique hover:text-espresso'
                        }`}
                      >
                        {category}
                      </button>
                    );
                  })}
                </div>
              </RevealLine>

              {/* Product Grid */}
              {filteredProducts.length === 0 ? (
                <div className="mt-10 rounded-3xl border border-goldBorder bg-silk p-12 text-center shadow-warm">
                  <p className="text-base font-bold text-espresso">
                    No matching objects found
                  </p>
                  <p className="mt-1 text-xs text-taupe">
                    Clear your search or switch back to all categories.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('All');
                    }}
                    className="btn-gold mt-4 rounded-full border border-goldDeep/35 px-5 py-2 text-xs font-semibold"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {filteredProducts.map((product, idx) => (
                    <RevealLine
                      key={product.id}
                      mode="fade"
                      delayMs={(idx % 4) * 75}
                      className="h-full"
                    >
                      <ProductCard
                        index={idx}
                        product={product}
                        cartQuantity={getProductCartQty(product.id)}
                        isWishlisted={wishlistIds.includes(product.id)}
                        onToggleWishlist={handleToggleWishlist}
                        onQuickView={(p, variantName, sizeName) =>
                          openProductPage(p, false, variantName, sizeName)
                        }
                        onAddToCart={(p, variantName, sizeName) => {
                          handleAddToCart(p, variantName, 1, sizeName);
                          openProductPage(p, false, variantName, sizeName);
                        }}
                        onBuyNow={(p, variantName, sizeName) => {
                          if (getProductCartQty(p.id) === 0) {
                            handleAddToCart(p, variantName, 1, sizeName);
                          }
                          openProductPage(p, true, variantName, sizeName);
                        }}
                        onUpdateQuantity={handleCardQtyDelta}
                      />
                    </RevealLine>
                  ))}
                </div>
              )}
            </section>

            <ProductShowcase
              products={PRODUCTS}
              onInspectProduct={(product) => openProductPage(product)}
              onBrowseCatalog={() =>
                catalogRef.current?.scrollIntoView({ behavior: 'smooth' })
              }
            />

            <CraftTransparency
              onOpenTracker={() => {
                if (orders[0]) setSelectedOrderId(orders[0].id);
                navigateTo('track');
              }}
            />
          </>
        )}

        {activeView === 'product' && (
          <ProductDetailPage
            product={selectedProduct}
            allProducts={PRODUCTS}
            isWishlisted={wishlistIds.includes(selectedProduct.id)}
            expressReady={expressReady}
            initialVariant={selectedProductVariant}
            initialSize={selectedProductSize}
            getCartQty={getProductCartQty}
            isProductWishlisted={(id) => wishlistIds.includes(id)}
            onBackToCatalog={() => navigateTo('storefront')}
            onSelectProduct={openProductPage}
            onAddToCart={handleAddToCart}
            onBuyNow={handleBuyNow}
            onOpenCheckout={() => setIsCheckoutOpen(true)}
            onUpdateCardQty={handleCardQtyDelta}
            onToggleWishlist={handleToggleWishlist}
          />
        )}

        {activeView === 'track' && (
          <OrderTracker
            orders={orders}
            selectedOrderId={selectedOrderId}
            onSelectOrder={setSelectedOrderId}
          />
        )}

        {activeView === 'account' && (
          <AccountPortal
            profile={userProfile}
            orders={orders}
            wishlistProducts={wishlistProducts}
            addresses={addresses}
            activeTab={accountTab}
            onChangeTab={setAccountTab}
            onUpdateProfile={(updates) =>
              setUserProfile((prev) => ({ ...prev, ...updates }))
            }
            onTrackOrder={(orderId) => {
              setSelectedOrderId(orderId);
              navigateTo('track');
            }}
            onAddToCart={(p) => handleAddToCart(p)}
            onToggleWishlist={handleToggleWishlist}
            onAddAddress={handleAddAddress}
          />
        )}
      </main>

      <Footer onNavigate={navigateTo} />

      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        promoCode={promoCode}
        onApplyPromo={setPromoCode}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={handleDrawerQtyDelta}
        onRemoveItem={handleRemoveCartItem}
        onProceedToCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        items={cart}
        addresses={addresses}
        promoCode={promoCode}
        onClose={() => setIsCheckoutOpen(false)}
        onPlaceOrder={handlePlaceOrder}
      />

      {/* Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full border border-goldBorder bg-silk px-4 py-2.5 font-mono text-xs font-medium text-espresso shadow-warmLg"
        >
          <CheckCircle2 className="h-4 w-4 text-antique" />
          {toastMessage}
        </div>
      )}
    </div>
  );
}

export default App;
