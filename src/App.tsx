import React, {useEffect, useMemo, useState} from 'react';
import {ShoppingBag, Store, User, WifiOff} from 'lucide-react';
import {BusinessInfoView} from './components/BusinessInfoView';
import {CartSheet} from './components/CartSheet';
import {CatalogView} from './components/CatalogView';
import {CheckoutSheet} from './components/CheckoutSheet';
import {OrderConfirmationModal} from './components/OrderConfirmationModal';
import {OrdersView} from './components/OrdersView';
import {ProductModal} from './components/ProductModal';
import {BUSINESS_CONFIG} from './data/businesses';
import {useOnlineStatus} from './hooks/useOnlineStatus';
import {
  BusinessSector,
  CartItem,
  OrderRecord,
  Product,
  SelectedVariant,
} from './types/catalog';
import {formatSoles} from './utils/format';

type AppTab = 'catalog' | 'orders' | 'info';

const ORDERS_STORAGE_KEY = 'jaen_shop_orders_v1';

const buildCartKey = (
  productId: string,
  selectedVariants: SelectedVariant[],
  note: string,
  giftWrap = false
): string => {
  const variantIds = selectedVariants
    .map((v) => `${v.groupId}:${v.optionId}`)
    .sort()
    .join('|');
  return `${productId}__${variantIds}__${giftWrap ? 'gift' : 'std'}__${note
    .trim()
    .toLowerCase()}`;
};

export default function App() {
  const isOnline = useOnlineStatus();
  const [activeTab, setActiveTab] = useState<AppTab>('catalog');
  const [activeSector, setActiveSector] = useState<BusinessSector>('gastronomia');

  const [cartsBySector, setCartsBySector] = useState<Record<BusinessSector, CartItem[]>>({
    gastronomia: [],
    pasteleria: [],
    moda: [],
    cosmeticos: [],
    minimarket: [],
    tech: [],
    ferreagro: [],
    botica: [],
  });
  const [notesBySector, setNotesBySector] = useState<Record<BusinessSector, string>>({
    gastronomia: '',
    pasteleria: '',
    moda: '',
    cosmeticos: '',
    minimarket: '',
    tech: '',
    ferreagro: '',
    botica: '',
  });

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [orders, setOrders] = useState<OrderRecord[]>(() => {
    try {
      const raw = localStorage.getItem(ORDERS_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as OrderRecord[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // ignore storage errors
    }
  }, [orders]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2200);
  };

  const business = BUSINESS_CONFIG[activeSector];
  const cartItems = cartsBySector[activeSector];
  const generalNote = notesBySector[activeSector];

  const totalItems = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const subtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [cartItems]
  );

  const crossSellProducts = useMemo(() => {
    const inCartIds = new Set(cartItems.map((i) => i.product.id));
    return business.products.filter((p) => p.isCrossSell && !inCartIds.has(p.id));
  }, [business.products, cartItems]);

  const handleAddToCart = (
    product: Product,
    quantity: number,
    selectedVariants: SelectedVariant[],
    note: string,
    giftWrap = false
  ) => {
    const extrasDelta = selectedVariants.reduce((sum, v) => sum + v.priceDelta, 0);
    const giftDelta = product.supportsGiftWrap && giftWrap ? 3.0 : 0;
    const unitPrice = product.price + extrasDelta + giftDelta;
    const cartKey = buildCartKey(product.id, selectedVariants, note, giftWrap);

    setCartsBySector((prev) => {
      const current = prev[activeSector];
      const existingIdx = current.findIndex((i) => i.cartKey === cartKey);

      let updated: CartItem[];
      if (existingIdx >= 0) {
        updated = current.map((item, idx) =>
          idx === existingIdx ? {...item, quantity: item.quantity + quantity} : item
        );
      } else {
        updated = [
          ...current,
          {
            cartKey,
            product,
            quantity,
            selectedVariants,
            note,
            giftWrap: Boolean(product.supportsGiftWrap && giftWrap),
            unitPrice,
          },
        ];
      }
      return {...prev, [activeSector]: updated};
    });

    showToast(`Agregado: ${product.name}`);
  };

  const handleQuickAdd = (product: Product) => {
    const defaultVariants: SelectedVariant[] = [];
    product.variantGroups?.forEach((group) => {
      if (group.required && !group.multiSelect && group.options.length > 0) {
        const firstOpt = group.options[0];
        defaultVariants.push({
          groupId: group.id,
          groupTitle: group.title,
          optionId: firstOpt.id,
          optionLabel: firstOpt.label,
          priceDelta: firstOpt.priceDelta,
        });
      }
    });
    handleAddToCart(product, 1, defaultVariants, '', false);
  };

  const handleUpdateSimpleQty = (productId: string, delta: number) => {
    setCartsBySector((prev) => {
      const current = prev[activeSector];
      const targetIdx = current.findIndex((i) => i.product.id === productId);
      if (targetIdx < 0) return prev;

      const target = current[targetIdx];
      const nextQty = target.quantity + delta;
      const updated =
        nextQty <= 0
          ? current.filter((_, idx) => idx !== targetIdx)
          : current.map((item, idx) =>
              idx === targetIdx ? {...item, quantity: nextQty} : item
            );

      return {...prev, [activeSector]: updated};
    });
  };

  const handleUpdateCartItemQty = (cartKey: string, delta: number) => {
    setCartsBySector((prev) => {
      const current = prev[activeSector];
      const updated = current
        .map((item) =>
          item.cartKey === cartKey ? {...item, quantity: item.quantity + delta} : item
        )
        .filter((item) => item.quantity > 0);
      return {...prev, [activeSector]: updated};
    });
  };

  const handleOrderCreated = (order: OrderRecord) => {
    setOrders((prev) => [order, ...prev]);
    setCartsBySector((prev) => ({...prev, [activeSector]: []}));
    setNotesBySector((prev) => ({...prev, [activeSector]: ''}));
    setIsCheckoutOpen(false);
    setIsCartOpen(false);
    setConfirmedOrder(order);
  };

  const handleRepeatOrder = (order: OrderRecord) => {
    const targetSector: BusinessSector = BUSINESS_CONFIG[order.businessId]
      ? order.businessId
      : 'gastronomia';
    setActiveSector(targetSector);
    setCartsBySector((prev) => ({
      ...prev,
      [targetSector]: order.items,
    }));
    setNotesBySector((prev) => ({
      ...prev,
      [targetSector]: order.generalNote || '',
    }));
    setActiveTab('catalog');
    setIsCartOpen(true);
    showToast(`Pedido #${order.code} cargado en el carrito`);
  };

  const handleSelectSector = (sector: BusinessSector) => {
    setActiveSector(sector);
    setActiveTab('catalog');
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  return (
    <div className="min-h-screen w-full bg-[#F2F3F6]">
      {/* Native Mobile Shell Container */}
      <div className="relative mx-auto min-h-screen max-w-[430px] bg-white sm:shadow-xl sm:border-x sm:border-[#E4E4E7]">
        {/* Offline Banner */}
        {!isOnline && (
          <div className="bg-[#1A1A1A] text-white px-4 py-2 text-xs font-medium flex items-center justify-center gap-2">
            <WifiOff className="w-3.5 h-3.5 text-[#F96316]" />
            <span>Sin conexión — Modo catálogo offline activo</span>
          </div>
        )}

        {/* Active Tab View */}
        <main>
          {activeTab === 'catalog' && (
            <CatalogView
              business={business}
              activeSector={activeSector}
              onSelectSector={handleSelectSector}
              cartItems={cartItems}
              onQuickAdd={handleQuickAdd}
              onUpdateSimpleQty={handleUpdateSimpleQty}
              onOpenProduct={(prod) => setSelectedProduct(prod)}
            />
          )}

          {activeTab === 'orders' && (
            <OrdersView
              orders={orders}
              onRepeatOrder={handleRepeatOrder}
              onViewConfirmation={(order) => setConfirmedOrder(order)}
              onExploreCatalog={() => setActiveTab('catalog')}
            />
          )}

          {activeTab === 'info' && (
            <BusinessInfoView business={business} />
          )}
        </main>

        {/* Subtle Toast Notification */}
        {toastMessage && (
          <div className="fixed bottom-36 left-1/2 -translate-x-1/2 z-40 w-max max-w-[360px] rounded-full bg-[#1A1A1A]/95 text-white px-4 py-2 text-xs font-semibold shadow-lg pointer-events-none">
            {toastMessage}
          </div>
        )}

        {/* Floating Bottom Cart Bar */}
        {activeTab === 'catalog' &&
          totalItems > 0 &&
          !isCartOpen &&
          !isCheckoutOpen &&
          !selectedProduct && (
            <div className="fixed bottom-[72px] left-1/2 -translate-x-1/2 z-30 w-full max-w-[430px] px-4 pointer-events-none">
              <button
                type="button"
                onClick={() => setIsCartOpen(true)}
                className="pointer-events-auto w-full h-12 rounded-full bg-[#F96316] hover:bg-[#EA580C] active:scale-[0.99] text-white px-4 shadow-xl flex items-center justify-between transition-all whitespace-nowrap"
              >
                <span className="inline-flex items-center justify-center min-w-[26px] h-[26px] rounded-full bg-white/20 text-[13px] font-bold tabular-nums px-1.5">
                  {totalItems}
                </span>
                <span className="text-[14.5px] font-semibold">Ver mi pedido</span>
                <span className="text-[14.5px] font-bold tabular-nums whitespace-nowrap">
                  {formatSoles(subtotal)}
                </span>
              </button>
            </div>
          )}

        {/* Fixed 3-Tab Bottom Navigation Bar */}
        <nav
          aria-label="Navegación principal"
          className="fixed bottom-0 left-1/2 -translate-x-1/2 z-30 w-full max-w-[430px] bg-white/95 backdrop-blur-md border-t border-[#E4E4E7] px-3 py-1.5"
        >
          <div className="grid grid-cols-3 gap-1">
            <button
              type="button"
              onClick={() => setActiveTab('catalog')}
              className={`flex flex-col items-center justify-center rounded-2xl py-1.5 transition-colors whitespace-nowrap ${
                activeTab === 'catalog'
                  ? 'bg-[#FFF3EB] text-[#F96316]'
                  : 'text-[#71717A] hover:text-[#1A1A1A]'
              }`}
            >
              <Store className="w-5 h-5" />
              <span className="mt-0.5 text-[11px] font-semibold">Catálogo</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('orders')}
              className={`relative flex flex-col items-center justify-center rounded-2xl py-1.5 transition-colors whitespace-nowrap ${
                activeTab === 'orders'
                  ? 'bg-[#FFF3EB] text-[#F96316]'
                  : 'text-[#71717A] hover:text-[#1A1A1A]'
              }`}
            >
              <div className="relative">
                <ShoppingBag className="w-5 h-5" />
                {orders.length > 0 && (
                  <span className="absolute -top-1 -right-2 min-w-[16px] h-4 rounded-full bg-[#F96316] text-white text-[10px] font-bold flex items-center justify-center px-1 tabular-nums">
                    {orders.length}
                  </span>
                )}
              </div>
              <span className="mt-0.5 text-[11px] font-semibold">Mis pedidos</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('info')}
              className={`flex flex-col items-center justify-center rounded-2xl py-1.5 transition-colors whitespace-nowrap ${
                activeTab === 'info'
                  ? 'bg-[#FFF3EB] text-[#F96316]'
                  : 'text-[#71717A] hover:text-[#1A1A1A]'
              }`}
            >
              <User className="w-5 h-5" />
              <span className="mt-0.5 text-[11px] font-semibold">Negocio</span>
            </button>
          </div>
        </nav>

        {/* Modals & Bottom Sheets */}
        <ProductModal
          product={selectedProduct}
          defaultNotePlaceholder={business.defaultNotePlaceholder}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
        />

        <CartSheet
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          cartItems={cartItems}
          crossSellProducts={crossSellProducts}
          generalNote={generalNote}
          onChangeGeneralNote={(note) =>
            setNotesBySector((prev) => ({...prev, [activeSector]: note}))
          }
          onUpdateCartItemQty={handleUpdateCartItemQty}
          onQuickAddCrossSell={handleQuickAdd}
          onProceedToCheckout={() => {
            setIsCartOpen(false);
            setIsCheckoutOpen(true);
          }}
        />

        <CheckoutSheet
          isOpen={isCheckoutOpen}
          onBack={() => {
            setIsCheckoutOpen(false);
            setIsCartOpen(true);
          }}
          onClose={() => setIsCheckoutOpen(false)}
          business={business}
          cartItems={cartItems}
          generalNote={generalNote}
          onOrderCreated={handleOrderCreated}
        />

        <OrderConfirmationModal
          order={confirmedOrder}
          onClose={() => setConfirmedOrder(null)}
          onBackToCatalog={() => {
            setConfirmedOrder(null);
            setActiveTab('catalog');
          }}
        />
      </div>
    </div>
  );
}
