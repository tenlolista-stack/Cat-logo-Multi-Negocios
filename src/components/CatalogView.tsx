import React, {useEffect, useMemo, useRef, useState} from 'react';
import {
  Bike,
  Check,
  ChevronDown,
  Clock,
  Info,
  Minus,
  Package,
  Plus,
  Search,
  Store,
  Truck,
  X,
} from 'lucide-react';
import {BUSINESS_CONFIG} from '../data/businesses';
import {BusinessConfig, BusinessSector, CartItem, Product} from '../types/catalog';
import {formatSoles, getBusinessOpenStatus, getDiscountPercent} from '../utils/format';
import {ProductVisual} from './ProductVisual';
import {PWAInstallButton} from './PWAInstallBanner';

interface CatalogViewProps {
  business: BusinessConfig;
  activeSector: BusinessSector;
  onSelectSector: (sector: BusinessSector) => void;
  cartItems: CartItem[];
  onQuickAdd: (product: Product) => void;
  onUpdateSimpleQty: (productId: string, delta: number) => void;
  onOpenProduct: (product: Product) => void;
}

export const CatalogView: React.FC<CatalogViewProps> = ({
  business,
  activeSector,
  onSelectSector,
  cartItems,
  onQuickAdd,
  onUpdateSimpleQty,
  onOpenProduct,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>(business.categories[0] || 'Ofertas');
  const [activeCarouselIdx, setActiveCarouselIdx] = useState(0);
  const [sectorMenuOpen, setSectorMenuOpen] = useState(false);
  const [isCarouselPaused, setIsCarouselPaused] = useState(false);

  const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const carouselPosRef = useRef<number>(0);
  const resumeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setActiveCategory(business.categories[0] || 'Ofertas');
    setSearchQuery('');
    setActiveCarouselIdx(0);
    setSectorMenuOpen(false);
  }, [business.id, business.categories]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setSectorMenuOpen(false);
      }
    };
    if (sectorMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [sectorMenuOpen]);

  const openStatus = useMemo(() => getBusinessOpenStatus(business), [business]);

  const featuredProducts = useMemo(() => {
    const flagged = business.products.filter((p) => p.featured);
    if (flagged.length > 0) return flagged;
    return business.products.slice(0, 3);
  }, [business.products]);

  const infiniteFeatured = useMemo(() => {
    if (featuredProducts.length === 0) return [];
    return [...featuredProducts, ...featuredProducts, ...featuredProducts];
  }, [featuredProducts]);

  useEffect(() => {
    carouselPosRef.current = 0;
    if (carouselRef.current) {
      carouselRef.current.scrollLeft = 0;
    }
  }, [business.id]);

  useEffect(() => {
    if (featuredProducts.length === 0 || searchQuery.trim()) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const cardStep = 272;
    const loopWidth = featuredProducts.length * cardStep;
    let rafId = 0;

    const tick = () => {
      if (!isCarouselPaused && carouselRef.current) {
        carouselPosRef.current += 0.6;
        if (carouselPosRef.current >= loopWidth) {
          carouselPosRef.current -= loopWidth;
        }
        carouselRef.current.scrollLeft = carouselPosRef.current;
        const idx =
          Math.floor((carouselPosRef.current + cardStep * 0.4) / cardStep) %
          featuredProducts.length;
        setActiveCarouselIdx(idx);
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [featuredProducts.length, isCarouselPaused, searchQuery, business.id]);

  useEffect(() => {
    return () => {
      if (resumeTimerRef.current) {
        window.clearTimeout(resumeTimerRef.current);
      }
    };
  }, []);

  const offerProducts = useMemo(
    () => business.products.filter((p) => p.originalPrice && p.originalPrice > p.price),
    [business.products]
  );

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return business.products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  }, [business.products, searchQuery]);

  const getProductCartQty = (productId: string): number => {
    return cartItems
      .filter((item) => item.product.id === productId)
      .reduce((sum, item) => sum + item.quantity, 0);
  };

  const hasRequiredVariants = (product: Product): boolean => {
    return Boolean(
      (product.variantGroups && product.variantGroups.some((g) => g.required)) ||
        product.supportsGiftWrap
    );
  };

  const handleCardPlusClick = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation();
    if (hasRequiredVariants(product)) {
      onOpenProduct(product);
    } else {
      onQuickAdd(product);
    }
  };

  const handleCategoryClick = (category: string) => {
    setActiveCategory(category);
    const target = sectionRefs.current[category];
    if (target) {
      target.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  const handleCarouselScroll = () => {
    if (!carouselRef.current || featuredProducts.length === 0) return;
    const cardStep = 272;
    const loopWidth = featuredProducts.length * cardStep;
    const scrollLeft = carouselRef.current.scrollLeft;
    if (isCarouselPaused) {
      carouselPosRef.current = scrollLeft >= loopWidth ? scrollLeft % loopWidth : scrollLeft;
    }
    const idx =
      Math.floor(((scrollLeft % loopWidth) + cardStep * 0.4) / cardStep) %
      featuredProducts.length;
    setActiveCarouselIdx(Math.min(Math.max(idx, 0), featuredProducts.length - 1));
  };

  const pauseCarousel = () => {
    if (resumeTimerRef.current) {
      window.clearTimeout(resumeTimerRef.current);
      resumeTimerRef.current = null;
    }
    if (carouselRef.current) {
      carouselPosRef.current = carouselRef.current.scrollLeft;
    }
    setIsCarouselPaused(true);
  };

  const scheduleResumeCarousel = (delayMs = 800) => {
    if (resumeTimerRef.current) {
      window.clearTimeout(resumeTimerRef.current);
    }
    resumeTimerRef.current = window.setTimeout(() => {
      if (carouselRef.current && featuredProducts.length > 0) {
        const loopWidth = featuredProducts.length * 272;
        carouselPosRef.current = carouselRef.current.scrollLeft % loopWidth;
      }
      setIsCarouselPaused(false);
    }, delayMs);
  };

  const renderModalityIcon = (mod: string) => {
    if (mod === 'Delivery') return <Bike className="w-3.5 h-3.5 shrink-0" />;
    if (mod === 'Recojo') return <Store className="w-3.5 h-3.5 shrink-0" />;
    return <Package className="w-3.5 h-3.5 shrink-0" />;
  };

  const renderProductCard = (product: Product) => {
    const discount = getDiscountPercent(product.price, product.originalPrice);
    const qtyInCart = getProductCartQty(product.id);
    const needsModal = hasRequiredVariants(product);
    const isPreorder = product.availabilityType === 'Bajo Pedido (24h-48h)';

    return (
      <article
        key={product.id}
        onClick={() => onOpenProduct(product)}
        className="group cursor-pointer rounded-2xl bg-white border border-[#E4E4E7]/80 shadow-xs overflow-hidden flex flex-col transition-transform duration-150 active:scale-[0.985]"
      >
        <div className="relative aspect-[4/3] w-full bg-[#F7F8FA] overflow-hidden">
          <ProductVisual product={product} imageIndex={0} />

          {discount !== null && (
            <span className="absolute top-2 left-2 rounded-md bg-[#F96316] px-2 py-0.5 text-[11px] font-bold text-white shadow-xs tabular-nums whitespace-nowrap">
              -{discount}%
            </span>
          )}

          {qtyInCart > 0 && !needsModal ? (
            <div
              onClick={(e) => e.stopPropagation()}
              className="absolute bottom-2 right-2 flex items-center gap-1 rounded-full bg-white border border-[#E4E4E7] shadow-md px-1 py-0.5"
            >
              <button
                type="button"
                aria-label={`Quitar ${product.name}`}
                onClick={() => onUpdateSimpleQty(product.id, -1)}
                className="w-7 h-7 rounded-full flex items-center justify-center text-[#1A1A1A] hover:bg-[#F4F4F5] active:scale-95"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="min-w-[16px] text-center text-xs font-bold text-[#1A1A1A] tabular-nums">
                {qtyInCart}
              </span>
              <button
                type="button"
                aria-label={`Sumar ${product.name}`}
                onClick={() => onUpdateSimpleQty(product.id, 1)}
                className="w-7 h-7 rounded-full flex items-center justify-center text-[#F96316] hover:bg-[#FFF3EB] active:scale-95"
              >
                <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              aria-label={`Agregar ${product.name}`}
              onClick={(e) => handleCardPlusClick(e, product)}
              className="absolute bottom-2 right-2 w-8 h-8 rounded-full bg-white border border-[#E4E4E7] shadow-md flex items-center justify-center text-[#1A1A1A] hover:border-[#F96316] hover:text-[#F96316] active:scale-90 transition-all"
            >
              <Plus className="w-4 h-4 stroke-[2.5]" />
            </button>
          )}
        </div>

        <div className="p-2.5 flex-1 flex flex-col">
          <div className="mb-1">
            <span
              className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold whitespace-nowrap ${
                isPreorder
                  ? 'bg-[#FEF3C7] text-[#B45309]'
                  : 'bg-[#DCFCE7] text-[#16A34A]'
              }`}
            >
              {product.availabilityType}
            </span>
          </div>

          <div className="flex items-baseline gap-1.5 flex-wrap">
            <span className="text-[15px] font-bold text-[#1A1A1A] tabular-nums whitespace-nowrap">
              {formatSoles(product.price)}
            </span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-[12px] text-[#9CA3AF] line-through tabular-nums whitespace-nowrap">
                {formatSoles(product.originalPrice)}
              </span>
            )}
          </div>
          <h3 className="mt-0.5 text-[13.5px] font-semibold text-[#1A1A1A] leading-snug line-clamp-1">
            {product.name}
          </h3>
          <p className="mt-0.5 text-[12px] text-[#71717A] leading-relaxed line-clamp-2">
            {product.description}
          </p>
        </div>
      </article>
    );
  };

  return (
    <div className="pb-28">
      {/* Compact Top Bar with Dropdown Pill Switcher for all 8 Rubros */}
      <div className="bg-[#1A1A1A] px-3.5 py-2 flex items-center justify-between gap-2 relative z-30">
        <span className="text-[12px] font-semibold text-white/90 whitespace-nowrap shrink-0">
          Catálogo Jaén
        </span>

        <div ref={dropdownRef} className="relative">
          <button
            type="button"
            onClick={() => setSectorMenuOpen((prev) => !prev)}
            aria-expanded={sectorMenuOpen}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#F96316] hover:bg-[#EA580C] px-3 py-1 text-[11.5px] font-semibold text-white transition-colors whitespace-nowrap shrink-0"
          >
            <span>Rubro: {business.shortLabel}</span>
            <ChevronDown
              className={`w-3.5 h-3.5 shrink-0 transition-transform ${
                sectorMenuOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          {sectorMenuOpen && (
            <div className="absolute right-0 mt-2 w-[290px] max-h-[70vh] overflow-y-auto rounded-2xl bg-white border border-[#E4E4E7] shadow-xl py-1.5 z-50">
              <div className="px-3.5 py-1.5 border-b border-[#E4E4E7]/70">
                <p className="text-[11px] font-semibold text-[#71717A] uppercase tracking-wide">
                  8 rubros comerciales en Jaén
                </p>
              </div>
              {(Object.keys(BUSINESS_CONFIG) as BusinessSector[]).map((sectorKey) => {
                const cfg = BUSINESS_CONFIG[sectorKey];
                const isSelected = activeSector === sectorKey;
                return (
                  <button
                    key={sectorKey}
                    type="button"
                    onClick={() => {
                      onSelectSector(sectorKey);
                      setSectorMenuOpen(false);
                    }}
                    className={`w-full px-3.5 py-2.5 flex items-center justify-between gap-2 text-left transition-colors ${
                      isSelected ? 'bg-[#FFF3EB]' : 'hover:bg-[#F7F8FA]'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="text-[13px] font-bold text-[#1A1A1A] truncate">
                        {cfg.shortLabel}
                      </p>
                      <p className="text-[11.5px] text-[#71717A] truncate">{cfg.name}</p>
                    </div>
                    {isSelected && <Check className="w-4 h-4 text-[#F96316] shrink-0" />}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Hero Header */}
      <header className="relative h-[168px] w-full overflow-hidden bg-[#1A1A1A]">
        <img
          src={business.coverImage}
          alt={business.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/20" />

        <div className="absolute top-3 right-3 z-10">
          <PWAInstallButton compact />
        </div>

        <div className="absolute bottom-3 left-3.5 right-3.5 flex items-end gap-3">
          <div className="w-16 h-16 rounded-2xl border-2 border-white bg-[#1A1A1A] shadow-lg overflow-hidden shrink-0">
            {business.logoImage ? (
              <img
                src={business.logoImage}
                alt={`Logo ${business.name}`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-white font-bold text-lg">
                {business.logoText}
              </div>
            )}
          </div>

          <div className="min-w-0 flex-1">
            <h1 className="text-[18.5px] font-bold text-white leading-tight truncate">
              {business.name}
            </h1>
            <p className="text-[11.5px] text-white/85 truncate mt-0.5">{business.subtitle}</p>

            {/* Info Badges Row */}
            <div className="mt-2 flex flex-wrap items-center gap-1.5">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold whitespace-nowrap ${
                  openStatus.isOpen
                    ? 'bg-[#DCFCE7] text-[#16A34A]'
                    : 'bg-[#FEE2E2] text-[#DC2626]'
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    openStatus.isOpen ? 'bg-[#16A34A]' : 'bg-[#DC2626]'
                  }`}
                />
                {openStatus.label}
              </span>

              <span className="inline-flex items-center gap-1 rounded-full bg-white/20 backdrop-blur-md px-2.5 py-0.5 text-[11px] font-medium text-white whitespace-nowrap">
                <Clock className="w-3 h-3 shrink-0" />
                {business.prepTimeLabel}
              </span>

              {business.modalities.map((mod) => (
                <span
                  key={mod}
                  className="inline-flex items-center gap-1 rounded-full bg-white/20 backdrop-blur-md px-2.5 py-0.5 text-[11px] font-medium text-white whitespace-nowrap"
                >
                  {renderModalityIcon(mod)}
                  {mod}
                </span>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* Sector-Specific Notice Banners (Botica / FerreAgro B2B) */}
      {business.headerNotice && (
        <div className="mx-4 mt-3 rounded-2xl bg-[#FFF3EB] border border-[#F96316]/25 px-3.5 py-2.5 flex items-start gap-2.5 text-[12px] text-[#7C2D12] leading-snug">
          <Info className="w-4 h-4 text-[#F96316] shrink-0 mt-0.5" />
          <p>{business.headerNotice}</p>
        </div>
      )}

      {business.b2bHighlight && (
        <div className="mx-4 mt-3 rounded-2xl bg-[#F7F8FA] border border-[#E4E4E7] px-3.5 py-2.5 flex items-start gap-2.5 text-[12px] text-[#1A1A1A] leading-snug">
          <Truck className="w-4 h-4 text-[#F96316] shrink-0 mt-0.5" />
          <p>
            <strong>Atención B2B y Campo:</strong> Emitimos <strong>Factura con RUC</strong> ·
            Recojo en almacén o envío en motofurgón en Jaén.
          </p>
        </div>
      )}

      {/* Instant Search Bar */}
      <div className="px-4 pt-3.5 pb-2 bg-white">
        <div className="relative flex items-center">
          <Search className="w-4 h-4 text-[#71717A] absolute left-3.5 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar en el catálogo..."
            aria-label="Buscar productos en el catálogo"
            className="w-full rounded-xl bg-[#F7F8FA] border border-[#E4E4E7]/80 pl-10 pr-9 py-2.5 text-[14px] text-[#1A1A1A] placeholder:text-[#71717A] focus:outline-none focus:border-[#F96316] focus:bg-white transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Limpiar búsqueda"
              className="absolute right-2.5 w-6 h-6 rounded-full bg-[#E4E4E7] flex items-center justify-center text-[#1A1A1A] hover:bg-[#D4D4D8]"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {searchQuery.trim() ? (
        <section className="px-4 pt-3">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-[16px] font-bold text-[#1A1A1A]">
              Resultados ({searchResults.length})
            </h2>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="text-xs font-semibold text-[#F96316] whitespace-nowrap"
            >
              Ver todo
            </button>
          </div>
          {searchResults.length > 0 ? (
            <div className="grid grid-cols-2 gap-3">{searchResults.map(renderProductCard)}</div>
          ) : (
            <div className="rounded-2xl bg-[#F7F8FA] border border-[#E4E4E7] p-8 text-center">
              <p className="text-sm font-semibold text-[#1A1A1A]">
                No encontramos "{searchQuery}"
              </p>
              <p className="mt-1 text-xs text-[#71717A]">
                Prueba buscando por categoría o limpia el filtro.
              </p>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="mt-4 rounded-full bg-[#1A1A1A] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap"
              >
                Limpiar búsqueda
              </button>
            </div>
          )}
        </section>
      ) : (
        <>
          {/* Featured Horizontal Infinite Carousel */}
          <section className="pt-2 pb-1 bg-white">
            <div
              ref={carouselRef}
              onScroll={handleCarouselScroll}
              onMouseEnter={pauseCarousel}
              onMouseLeave={() => scheduleResumeCarousel(300)}
              onTouchStart={pauseCarousel}
              onTouchEnd={() => scheduleResumeCarousel(1200)}
              className="flex gap-3 overflow-x-auto no-scrollbar px-4"
            >
              {infiniteFeatured.map((product, idx) => (
                <div
                  key={`${product.id}-slide-${idx}`}
                  onClick={() => onOpenProduct(product)}
                  className="relative w-[260px] h-[142px] shrink-0 rounded-2xl overflow-hidden cursor-pointer shadow-sm group"
                >
                  <ProductVisual product={product} imageIndex={0} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />

                  {product.featuredBadge && (
                    <span className="absolute top-2.5 left-2.5 rounded-full bg-[#F96316] px-2.5 py-0.5 text-[11px] font-bold text-white shadow-xs whitespace-nowrap">
                      {product.featuredBadge}
                    </span>
                  )}

                  <div className="absolute bottom-3 left-3 right-14">
                    <h3 className="text-[15.5px] font-bold text-white leading-tight truncate drop-shadow-xs">
                      {product.name}
                    </h3>
                    <div className="flex items-baseline gap-1.5 mt-0.5">
                      <span className="text-[14px] font-bold text-white tabular-nums whitespace-nowrap">
                        {formatSoles(product.price)}
                      </span>
                      {product.originalPrice && (
                        <span className="text-[11px] text-white/75 line-through tabular-nums whitespace-nowrap">
                          {formatSoles(product.originalPrice)}
                        </span>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    aria-label={`Agregar ${product.name}`}
                    onClick={(e) => handleCardPlusClick(e, product)}
                    className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-white text-[#1A1A1A] shadow-md flex items-center justify-center hover:text-[#F96316] active:scale-90 transition-transform"
                  >
                    <Plus className="w-5 h-5 stroke-[2.25]" />
                  </button>
                </div>
              ))}
            </div>

            {featuredProducts.length > 1 && (
              <div className="flex items-center justify-center gap-1.5 mt-2.5">
                {featuredProducts.map((p, idx) => (
                  <span
                    key={p.id}
                    className={`h-1.5 rounded-full transition-all ${
                      idx === activeCarouselIdx ? 'w-5 bg-[#F96316]' : 'w-1.5 bg-[#D4D4D8]'
                    }`}
                  />
                ))}
              </div>
            )}
          </section>

          {/* Sticky Category Pills */}
          <nav
            aria-label="Categorías del catálogo"
            className="sticky top-0 z-20 bg-white/95 backdrop-blur-md border-b border-[#E4E4E7]/70 px-4 py-2.5"
          >
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
              {business.categories.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => handleCategoryClick(cat)}
                    className={`rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-[#1A1A1A] text-white'
                        : 'bg-[#F4F4F5] text-[#1A1A1A] hover:bg-[#E4E4E7]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </nav>

          {/* Category Sections + 2-Column Product Grids */}
          <div className="px-4 pt-3 space-y-6">
            {business.categories.map((cat) => {
              const items =
                cat === 'Ofertas'
                  ? offerProducts
                  : business.products.filter((p) => p.category === cat);

              if (items.length === 0) return null;

              return (
                <section
                  key={cat}
                  ref={(el) => {
                    sectionRefs.current[cat] = el as HTMLDivElement | null;
                  }}
                  className="scroll-mt-14"
                >
                  <div className="mb-2.5">
                    <h2 className="text-[17px] font-bold text-[#1A1A1A]">{cat}</h2>
                    {cat === 'Ofertas' && (
                      <p className="text-[12px] text-[#71717A]">
                        Productos con precio rebajado ahora en {business.shortLabel}
                      </p>
                    )}
                  </div>
                  <div className="grid grid-cols-2 gap-3">{items.map(renderProductCard)}</div>
                </section>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
};
