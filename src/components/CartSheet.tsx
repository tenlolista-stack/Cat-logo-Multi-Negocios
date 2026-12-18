import React, {useState} from 'react';
import {Minus, Plus, Trash2, X} from 'lucide-react';
import {CartItem, Product} from '../types/catalog';
import {formatSoles} from '../utils/format';
import {ProductVisual} from './ProductVisual';

interface CartSheetProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  crossSellProducts: Product[];
  generalNote: string;
  onChangeGeneralNote: (note: string) => void;
  onUpdateCartItemQty: (cartKey: string, delta: number) => void;
  onQuickAddCrossSell: (product: Product) => void;
  onProceedToCheckout: () => void;
}

export const CartSheet: React.FC<CartSheetProps> = ({
  isOpen,
  onClose,
  cartItems,
  crossSellProducts,
  generalNote,
  onChangeGeneralNote,
  onUpdateCartItemQty,
  onQuickAddCrossSell,
  onProceedToCheckout,
}) => {
  const [showGeneralNote, setShowGeneralNote] = useState(Boolean(generalNote));

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const hasPreorderItem = cartItems.some(
    (item) => item.product.availabilityType === 'Bajo Pedido (24h-48h)'
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[430px] max-h-[90vh] bg-white rounded-t-3xl flex flex-col overflow-hidden shadow-2xl animate-sheet-up"
      >
        {/* Drag Handle + Header */}
        <div className="pt-2.5 pb-3 px-4 border-b border-[#E4E4E7]/60 shrink-0">
          <div className="w-10 h-1 rounded-full bg-[#D4D4D8] mx-auto mb-3" />
          <div className="flex items-center justify-between">
            <h2 className="text-[22px] font-bold text-[#1A1A1A]">Tu pedido</h2>
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar carrito"
              className="w-9 h-9 rounded-full bg-[#F4F4F5] flex items-center justify-center text-[#1A1A1A] hover:bg-[#E4E4E7]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-5">
          {cartItems.length === 0 ? (
            <div className="py-12 text-center">
              <p className="text-base font-semibold text-[#1A1A1A]">Tu carrito está vacío</p>
              <p className="mt-1 text-sm text-[#71717A]">
                Agrega productos del catálogo para enviar tu pedido.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-4 rounded-full bg-[#F96316] px-6 py-2.5 text-sm font-semibold text-white whitespace-nowrap"
              >
                Explorar catálogo
              </button>
            </div>
          ) : (
            <>
              {/* Cart Items List */}
              <div className="space-y-4">
                {cartItems.map((item) => {
                  const lineTotal = item.unitPrice * item.quantity;
                  return (
                    <div key={item.cartKey} className="flex items-start gap-3">
                      <div className="w-16 h-16 rounded-xl overflow-hidden bg-[#F7F8FA] shrink-0 border border-[#E4E4E7]/70">
                        <ProductVisual product={item.product} imageIndex={0} />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-[15px] font-semibold text-[#1A1A1A] leading-snug">
                            {item.product.name}
                          </h3>
                          <span className="text-[15px] font-bold text-[#1A1A1A] tabular-nums shrink-0 whitespace-nowrap">
                            {formatSoles(lineTotal)}
                          </span>
                        </div>

                        {item.selectedVariants.length > 0 && (
                          <p className="mt-0.5 text-[12px] text-[#71717A] leading-snug">
                            {item.selectedVariants.map((v) => v.optionLabel).join(' · ')}
                          </p>
                        )}

                        {item.giftWrap && (
                          <p className="mt-0.5 text-[12px] text-[#16A34A] font-medium">
                            + Bolsa boutique y tarjeta de regalo (S/ 3.00)
                          </p>
                        )}

                        {item.note && (
                          <p className="mt-0.5 text-[12px] text-[#F96316] italic line-clamp-2">
                            Nota: {item.note}
                          </p>
                        )}

                        <div className="mt-2 flex justify-end">
                          <div className="inline-flex items-center gap-2 rounded-full border border-[#E4E4E7] bg-[#F7F8FA] px-1.5 py-0.5">
                            <button
                              type="button"
                              aria-label={
                                item.quantity === 1
                                  ? `Eliminar ${item.product.name}`
                                  : `Restar ${item.product.name}`
                              }
                              onClick={() => onUpdateCartItemQty(item.cartKey, -1)}
                              className="w-7 h-7 rounded-full flex items-center justify-center text-[#1A1A1A] hover:bg-white active:scale-95"
                            >
                              {item.quantity === 1 ? (
                                <Trash2 className="w-3.5 h-3.5 text-[#71717A]" />
                              ) : (
                                <Minus className="w-3.5 h-3.5" />
                              )}
                            </button>
                            <span className="min-w-[18px] text-center text-[13.5px] font-bold text-[#1A1A1A] tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              aria-label={`Sumar ${item.product.name}`}
                              onClick={() => onUpdateCartItemQty(item.cartKey, 1)}
                              className="w-7 h-7 rounded-full flex items-center justify-center text-[#1A1A1A] hover:bg-white active:scale-95"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {hasPreorderItem && (
                <div className="rounded-xl bg-[#FEF3C7]/75 border border-[#F59E0B]/30 px-3 py-2 text-[12px] text-[#92400E]">
                  Tienes productos <strong>Bajo Pedido (24h-48h)</strong>. Podrás indicar fecha y
                  hora de entrega en el siguiente paso.
                </div>
              )}

              {/* Add More Products Link */}
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#C2410C] hover:text-[#F96316] transition-colors whitespace-nowrap"
              >
                <Plus className="w-4 h-4" />
                <span>Agregar más productos</span>
              </button>

              {/* Cross-Sell Carousel */}
              {crossSellProducts.length > 0 && (
                <div className="pt-2 border-t border-[#E4E4E7]/80">
                  <h3 className="text-[15px] font-bold text-[#1A1A1A] mb-3">
                    Aprovecha y suma más
                  </h3>
                  <div className="flex gap-2.5 overflow-x-auto no-scrollbar pb-1">
                    {crossSellProducts.map((prod) => (
                      <div
                        key={prod.id}
                        className="w-[116px] shrink-0 rounded-2xl border border-[#E4E4E7] bg-white overflow-hidden flex flex-col"
                      >
                        <div className="relative h-[86px] bg-[#F7F8FA]">
                          <ProductVisual product={prod} imageIndex={0} />
                          <button
                            type="button"
                            aria-label={`Sumar ${prod.name}`}
                            onClick={() => onQuickAddCrossSell(prod)}
                            className="absolute bottom-1.5 right-1.5 w-7 h-7 rounded-full bg-white border border-[#E4E4E7] shadow-sm flex items-center justify-center text-[#1A1A1A] hover:text-[#F96316] active:scale-90"
                          >
                            <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                          </button>
                        </div>
                        <div className="p-2">
                          <p className="text-[12px] font-semibold text-[#1A1A1A] leading-tight line-clamp-2">
                            {prod.name}
                          </p>
                          <p className="mt-1 text-[12px] font-bold text-[#71717A] tabular-nums whitespace-nowrap">
                            {formatSoles(prod.price)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* General Note Toggle */}
              <div className="border-t border-[#E4E4E7]/80 pt-3">
                <button
                  type="button"
                  onClick={() => setShowGeneralNote((v) => !v)}
                  className="w-full flex items-center justify-between py-1 text-left"
                >
                  <span className="text-[15px] font-semibold text-[#1A1A1A]">
                    Nota para el negocio / tienda
                  </span>
                  <Plus
                    className={`w-4 h-4 text-[#1A1A1A] transition-transform ${
                      showGeneralNote ? 'rotate-45' : ''
                    }`}
                  />
                </button>
                {showGeneralNote && (
                  <textarea
                    rows={2}
                    value={generalNote}
                    onChange={(e) => onChangeGeneralNote(e.target.value)}
                    placeholder="Ej. Tocar el timbre, dejar en recepción, enviar comprobante..."
                    className="mt-2 w-full rounded-xl bg-[#F7F8FA] border border-[#E4E4E7] px-3.5 py-2.5 text-sm text-[#1A1A1A] placeholder:text-[#71717A] focus:outline-none focus:border-[#F96316] focus:bg-white resize-none"
                  />
                )}
              </div>
            </>
          )}
        </div>

        {/* Bottom Primary CTA */}
        {cartItems.length > 0 && (
          <div className="border-t border-[#E4E4E7] bg-white px-4 py-3 shrink-0">
            <button
              type="button"
              onClick={onProceedToCheckout}
              className="w-full h-12 px-5 rounded-full bg-[#F96316] hover:bg-[#EA580C] active:scale-[0.99] text-white font-semibold text-[15px] shadow-md transition-all flex items-center justify-between whitespace-nowrap"
            >
              <span>Continuar</span>
              <span className="tabular-nums whitespace-nowrap">
                • {formatSoles(subtotal)}
              </span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
