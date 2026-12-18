import React, {useEffect, useMemo, useRef, useState} from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Gift,
  Maximize2,
  Minus,
  Plus,
  X,
} from 'lucide-react';
import {Product, SelectedVariant} from '../types/catalog';
import {formatSoles, getDiscountPercent} from '../utils/format';
import {ProductVisual} from './ProductVisual';

interface ProductModalProps {
  product: Product | null;
  defaultNotePlaceholder?: string;
  onClose: () => void;
  onAddToCart: (
    product: Product,
    quantity: number,
    selectedVariants: SelectedVariant[],
    note: string,
    giftWrap: boolean
  ) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  defaultNotePlaceholder,
  onClose,
  onAddToCart,
}) => {
  const [quantity, setQuantity] = useState(1);
  const [note, setNote] = useState('');
  const [giftWrap, setGiftWrap] = useState(false);
  const [singleSelections, setSingleSelections] = useState<Record<string, string>>({});
  const [multiSelections, setMultiSelections] = useState<Record<string, string[]>>({});
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [isZoomOpen, setIsZoomOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const galleryScrollRef = useRef<HTMLDivElement | null>(null);
  const bodyScrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!product) return;
    setQuantity(1);
    setNote('');
    setGiftWrap(false);
    setActiveImageIdx(0);
    setIsZoomOpen(false);
    setIsScrolled(false);
    if (galleryScrollRef.current) {
      galleryScrollRef.current.scrollLeft = 0;
    }
    if (bodyScrollRef.current) {
      bodyScrollRef.current.scrollTop = 0;
    }

    const defaultsSingle: Record<string, string> = {};
    const defaultsMulti: Record<string, string[]> = {};

    product.variantGroups?.forEach((group) => {
      if (group.multiSelect) {
        defaultsMulti[group.id] = [];
      } else if (group.required && group.options.length > 0) {
        defaultsSingle[group.id] = group.options[0].id;
      }
    });

    setSingleSelections(defaultsSingle);
    setMultiSelections(defaultsMulti);
  }, [product]);

  // Deduplicate images strictly by URL so single-photo items never show false duplicate thumbnails
  const distinctImages = useMemo(() => {
    if (!product?.images) return [];
    const seen = new Set<string>();
    return product.images.filter((img) => {
      if (!img.url || seen.has(img.url)) return false;
      seen.add(img.url);
      return true;
    });
  }, [product]);

  const selectedVariantsList = useMemo<SelectedVariant[]>(() => {
    if (!product?.variantGroups) return [];
    const list: SelectedVariant[] = [];

    product.variantGroups.forEach((group) => {
      if (group.multiSelect) {
        const chosenIds = multiSelections[group.id] || [];
        chosenIds.forEach((optId) => {
          const opt = group.options.find((o) => o.id === optId);
          if (opt) {
            list.push({
              groupId: group.id,
              groupTitle: group.title,
              optionId: opt.id,
              optionLabel: opt.label,
              priceDelta: opt.priceDelta,
            });
          }
        });
      } else {
        const optId = singleSelections[group.id];
        const opt = group.options.find((o) => o.id === optId);
        if (opt) {
          list.push({
            groupId: group.id,
            groupTitle: group.title,
            optionId: opt.id,
            optionLabel: opt.label,
            priceDelta: opt.priceDelta,
          });
        }
      }
    });

    return list;
  }, [product, singleSelections, multiSelections]);

  if (!product) return null;

  const extrasSum = selectedVariantsList.reduce((sum, v) => sum + v.priceDelta, 0);
  const giftWrapFee = product.supportsGiftWrap && giftWrap ? 3.0 : 0;
  const unitPrice = product.price + extrasSum + giftWrapFee;
  const totalPrice = unitPrice * quantity;
  const discount = getDiscountPercent(product.price, product.originalPrice);
  const isPreorder = product.availabilityType === 'Bajo Pedido (24h-48h)';
  const hasMultipleDistinctImages = distinctImages.length >= 2;

  const selectSlide = (idx: number) => {
    setActiveImageIdx(idx);
    if (galleryScrollRef.current) {
      const slideWidth = galleryScrollRef.current.clientWidth;
      galleryScrollRef.current.scrollTo({
        left: idx * slideWidth,
        behavior: 'smooth',
      });
    }
  };

  const handleGalleryScroll = () => {
    if (!galleryScrollRef.current) return;
    const width = galleryScrollRef.current.clientWidth || 1;
    const idx = Math.round(galleryScrollRef.current.scrollLeft / width);
    setActiveImageIdx(Math.min(Math.max(idx, 0), Math.max(distinctImages.length - 1, 0)));
  };

  const handleBodyScroll = (e: React.UIEvent<HTMLDivElement>) => {
    setIsScrolled(e.currentTarget.scrollTop > 180);
  };

  const toggleMultiOption = (groupId: string, optionId: string) => {
    setMultiSelections((prev) => {
      const current = prev[groupId] || [];
      const exists = current.includes(optionId);
      return {
        ...prev,
        [groupId]: exists ? current.filter((id) => id !== optionId) : [...current, optionId],
      };
    });
  };

  const handleConfirm = () => {
    onAddToCart(product, quantity, selectedVariantsList, note.trim(), giftWrap);
    onClose();
  };

  const notePlaceholder =
    product.notePlaceholder ||
    defaultNotePlaceholder ||
    'Ej. Indica algún detalle o preferencia para tu pedido...';

  return (
    <>
      <div
        className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-xs"
        onClick={onClose}
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-[430px] max-h-[92vh] bg-white rounded-t-3xl flex flex-col overflow-hidden shadow-2xl animate-sheet-up"
        >
          {/* Scrollable Body with Sticky Header */}
          <div
            ref={bodyScrollRef}
            onScroll={handleBodyScroll}
            className="flex-1 overflow-y-auto pb-6"
          >
            {/* Clean Sticky Top Bar (prevents Obligatorio badges crossing under X) */}
            <div className="sticky top-0 z-30 flex items-center justify-between gap-3 px-4 py-3 bg-white/95 backdrop-blur-md border-b border-zinc-100">
              <div className="absolute left-1/2 -translate-x-1/2 top-1.5 w-10 h-1 rounded-full bg-[#D4D4D8]" />
              <div className="min-w-0 flex-1 pt-1">
                <p
                  className={`text-[15px] font-bold text-[#1A1A1A] truncate transition-opacity duration-150 ${
                    isScrolled ? 'opacity-100' : 'opacity-0 pointer-events-none'
                  }`}
                >
                  {product.name}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar detalle de producto"
                className="w-9 h-9 rounded-full bg-[#F4F4F5] flex items-center justify-center text-[#1A1A1A] hover:bg-[#E4E4E7] shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="px-4 pt-3">
              {/* Swipeable Gallery (only multi-image when >= 2 distinct URLs exist) */}
              <div className="relative rounded-2xl overflow-hidden bg-[#F7F8FA]">
                <div
                  ref={galleryScrollRef}
                  onScroll={handleGalleryScroll}
                  className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar"
                >
                  {distinctImages.map((imgItem, idx) => (
                    <div
                      key={`${product.id}-img-${imgItem.url}`}
                      onClick={() => setIsZoomOpen(true)}
                      className="w-full h-[225px] shrink-0 snap-center relative cursor-zoom-in overflow-hidden"
                    >
                      <ProductVisual product={product} imageItem={imgItem} />
                    </div>
                  ))}
                </div>

                {discount !== null && (
                  <span className="absolute top-3 left-3 rounded-full bg-[#F96316] px-2.5 py-0.5 text-xs font-bold text-white shadow-xs tabular-nums whitespace-nowrap pointer-events-none">
                    -{discount}%
                  </span>
                )}

                <button
                  type="button"
                  onClick={() => setIsZoomOpen(true)}
                  aria-label="Ampliar imagen"
                  className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/55 backdrop-blur-xs text-white flex items-center justify-center hover:bg-black/75 transition-colors"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                </button>

                {hasMultipleDistinctImages && (
                  <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 rounded-full bg-black/40 backdrop-blur-xs px-2.5 py-1 pointer-events-none">
                    {distinctImages.map((_, idx) => (
                      <span
                        key={idx}
                        className={`h-1.5 rounded-full transition-all ${
                          idx === activeImageIdx ? 'w-4 bg-white' : 'w-1.5 bg-white/55'
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* Clickable 48x48 Thumbnails (strictly only when >= 2 distinct image URLs exist) */}
              {hasMultipleDistinctImages && (
                <div className="mt-2.5 flex items-center gap-2 overflow-x-auto no-scrollbar">
                  {distinctImages.map((imgItem, idx) => {
                    const isCurrent = idx === activeImageIdx;
                    return (
                      <button
                        key={`thumb-${imgItem.url}`}
                        type="button"
                        onClick={() => selectSlide(idx)}
                        aria-label={imgItem.label || `Ver foto ${idx + 1}`}
                        className={`w-12 h-12 rounded-xl overflow-hidden shrink-0 border-2 transition-all ${
                          isCurrent
                            ? 'border-[#F96316] scale-[1.02]'
                            : 'border-transparent opacity-70 hover:opacity-100'
                        }`}
                      >
                        <ProductVisual product={product} imageItem={imgItem} />
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Availability, Title, Price & Description */}
              <div className="mt-4">
                <div className="mb-1.5">
                  <span
                    className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold whitespace-nowrap ${
                      isPreorder
                        ? 'bg-[#FEF3C7] text-[#B45309]'
                        : 'bg-[#DCFCE7] text-[#16A34A]'
                    }`}
                  >
                    {product.availabilityType}
                  </span>
                </div>

                <div className="flex items-baseline justify-between gap-3">
                  <h2 className="text-[19px] font-bold text-[#1A1A1A] leading-tight">
                    {product.name}
                  </h2>
                  <div className="text-right shrink-0">
                    <span className="text-[17.5px] font-bold text-[#1A1A1A] tabular-nums whitespace-nowrap">
                      {formatSoles(product.price)}
                    </span>
                    {product.originalPrice && product.originalPrice > product.price && (
                      <p className="text-[12px] text-[#9CA3AF] line-through tabular-nums whitespace-nowrap">
                        {formatSoles(product.originalPrice)}
                      </p>
                    )}
                  </div>
                </div>
                <p className="mt-2 text-[13.5px] text-[#71717A] leading-relaxed">
                  {product.description}
                </p>

                {isPreorder && (
                  <div className="mt-2.5 rounded-xl bg-[#FEF3C7]/70 border border-[#F59E0B]/30 px-3 py-2 text-[12px] text-[#92400E]">
                    Producto elaborado bajo pedido. En el último paso podrás elegir tu fecha y hora
                    deseada (requiere 50% de adelanto por Yape/Plin).
                  </div>
                )}
              </div>

              {/* Compact Variant Groups */}
              {product.variantGroups && product.variantGroups.length > 0 && (
                <div className="mt-4 space-y-4">
                  {product.variantGroups.map((group) => (
                    <div key={group.id} className="border-t border-[#E4E4E7] pt-3.5">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-[14.5px] font-semibold text-[#1A1A1A]">{group.title}</h3>
                        <span
                          className={`text-[11px] font-semibold px-2 py-0.5 rounded-full whitespace-nowrap ${
                            group.required
                              ? 'bg-[#FFF3EB] text-[#F96316]'
                              : 'bg-[#F4F4F5] text-[#71717A]'
                          }`}
                        >
                          {group.required ? 'Obligatorio' : 'Opcional'}
                        </span>
                      </div>

                      <div className="space-y-1.5">
                        {group.options.map((opt) => {
                          const isSelected = group.multiSelect
                            ? (multiSelections[group.id] || []).includes(opt.id)
                            : singleSelections[group.id] === opt.id;

                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => {
                                if (group.multiSelect) {
                                  toggleMultiOption(group.id, opt.id);
                                } else {
                                  setSingleSelections((prev) => ({
                                    ...prev,
                                    [group.id]: opt.id,
                                  }));
                                }
                              }}
                              className={`w-full flex items-center justify-between rounded-xl border py-2.5 px-3.5 text-sm text-left transition-colors ${
                                isSelected
                                  ? 'border-[#F96316] bg-[#FFF3EB]/60'
                                  : 'border-[#E4E4E7] bg-white hover:bg-[#F7F8FA]'
                              }`}
                            >
                              <div className="flex items-center gap-2.5 min-w-0 pr-2">
                                <span
                                  className={`w-4 h-4 flex items-center justify-center border shrink-0 transition-colors ${
                                    group.multiSelect ? 'rounded-sm' : 'rounded-full'
                                  } ${
                                    isSelected
                                      ? 'bg-[#F96316] border-[#F96316] text-white'
                                      : 'border-[#D4D4D8] bg-white'
                                  }`}
                                >
                                  {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                                </span>
                                <span className="text-sm font-medium text-[#1A1A1A] leading-snug">
                                  {opt.label}
                                </span>
                              </div>
                              {opt.priceDelta !== 0 && (
                                <span className="text-[13px] font-semibold text-[#1A1A1A] tabular-nums whitespace-nowrap shrink-0">
                                  {opt.priceDelta > 0
                                    ? `+${formatSoles(opt.priceDelta)}`
                                    : `-${formatSoles(Math.abs(opt.priceDelta))}`}
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Quick Gift Wrap Checkbox (Cosméticos & Perfumería) */}
              {product.supportsGiftWrap && (
                <div className="mt-4 border-t border-[#E4E4E7] pt-3.5">
                  <button
                    type="button"
                    onClick={() => setGiftWrap((prev) => !prev)}
                    className={`w-full flex items-center justify-between rounded-xl border py-2.5 px-3.5 text-left transition-colors ${
                      giftWrap
                        ? 'border-[#F96316] bg-[#FFF3EB]/60'
                        : 'border-[#E4E4E7] bg-[#F7F8FA] hover:bg-[#F1F2F4]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 pr-2">
                      <span
                        className={`w-4 h-4 rounded-sm flex items-center justify-center border shrink-0 ${
                          giftWrap
                            ? 'bg-[#F96316] border-[#F96316] text-white'
                            : 'border-[#D4D4D8] bg-white'
                        }`}
                      >
                        {giftWrap && <Check className="w-3 h-3 stroke-[3]" />}
                      </span>
                      <Gift className="w-4 h-4 text-[#F96316] shrink-0" />
                      <span className="text-sm font-medium text-[#1A1A1A]">
                        Incluir bolsa boutique y tarjeta de regalo
                      </span>
                    </div>
                    <span className="text-[13px] font-semibold text-[#1A1A1A] tabular-nums whitespace-nowrap shrink-0">
                      +S/ 3.00
                    </span>
                  </button>
                </div>
              )}

              {/* Individual Product Note */}
              <div className="mt-4 border-t border-[#E4E4E7] pt-3.5">
                <label
                  htmlFor="product-note"
                  className="block text-[14px] font-semibold text-[#1A1A1A] mb-1.5"
                >
                  Indicaciones para este producto (opcional)
                </label>
                <textarea
                  id="product-note"
                  rows={2}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder={notePlaceholder}
                  className="w-full rounded-xl bg-[#F7F8FA] border border-[#E4E4E7] px-3.5 py-2.5 text-sm text-[#1A1A1A] placeholder:text-[#71717A] focus:outline-none focus:border-[#F96316] focus:bg-white resize-none"
                />
              </div>
            </div>
          </div>

          {/* Sticky Bottom Add Bar */}
          <div className="border-t border-[#E4E4E7] bg-white px-4 py-3 flex items-center gap-2.5 shrink-0">
            <div className="flex items-center rounded-full border border-[#E4E4E7] bg-[#F7F8FA] px-1 h-12 shrink-0">
              <button
                type="button"
                aria-label="Disminuir cantidad"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-8 h-8 rounded-full flex items-center justify-center text-[#1A1A1A] hover:bg-white active:scale-95"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="min-w-[22px] text-center text-[14.5px] font-bold text-[#1A1A1A] tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                aria-label="Aumentar cantidad"
                onClick={() => setQuantity((q) => q + 1)}
                className="w-8 h-8 rounded-full flex items-center justify-center text-[#1A1A1A] hover:bg-white active:scale-95"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleConfirm}
              className="flex-1 h-12 px-5 rounded-full bg-[#F96316] hover:bg-[#EA580C] active:scale-[0.99] text-white font-semibold text-[15px] shadow-md transition-all flex items-center justify-between whitespace-nowrap"
            >
              <span>Agregar</span>
              <span className="tabular-nums whitespace-nowrap">
                • {formatSoles(totalPrice)}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Fullscreen Zoom Modal */}
      {isZoomOpen && (
        <div
          className="fixed inset-0 z-[60] bg-black/95 flex flex-col items-center justify-center p-4"
          onClick={() => setIsZoomOpen(false)}
        >
          <div className="w-full max-w-[430px] flex items-center justify-between text-white mb-4">
            <span className="text-sm font-semibold truncate pr-4">
              {product.name}
              {hasMultipleDistinctImages ? ` (${activeImageIdx + 1}/${distinctImages.length})` : ''}
            </span>
            <button
              type="button"
              onClick={() => setIsZoomOpen(false)}
              aria-label="Cerrar zoom"
              className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center text-white hover:bg-white/25 shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[430px] h-[65vh] flex items-center justify-center overflow-hidden rounded-2xl bg-black"
          >
            <ProductVisual
              product={product}
              imageItem={distinctImages[activeImageIdx] || distinctImages[0]}
              className="!object-contain"
            />

            {hasMultipleDistinctImages && (
              <>
                <button
                  type="button"
                  aria-label="Foto anterior"
                  onClick={() =>
                    selectSlide((activeImageIdx - 1 + distinctImages.length) % distinctImages.length)
                  }
                  className="absolute left-2 w-10 h-10 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  aria-label="Siguiente foto"
                  onClick={() => selectSlide((activeImageIdx + 1) % distinctImages.length)}
                  className="absolute right-2 w-10 h-10 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
};
