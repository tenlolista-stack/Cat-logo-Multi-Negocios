import React, {useState} from 'react';
import {Check, CheckCircle2, Copy, MessageCircle, X} from 'lucide-react';
import {OrderRecord} from '../types/catalog';
import {formatSoles} from '../utils/format';

interface OrderConfirmationModalProps {
  order: OrderRecord | null;
  onClose: () => void;
  onBackToCatalog: () => void;
}

export const OrderConfirmationModal: React.FC<OrderConfirmationModalProps> = ({
  order,
  onClose,
  onBackToCatalog,
}) => {
  const [copied, setCopied] = useState(false);

  if (!order) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(order.whatsappMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      const el = document.createElement('textarea');
      el.value = order.whatsappMessage;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  const deliveryLabel =
    order.deliveryMode === 'pickup'
      ? 'Recojo en tienda'
      : order.deliveryZone?.name || 'Delivery Jaén';

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[430px] max-h-[92vh] bg-white rounded-t-3xl sm:rounded-3xl flex flex-col overflow-hidden shadow-2xl animate-sheet-up"
      >
        {/* Top Drag Handle & Close */}
        <div className="relative pt-2.5 pb-1 px-4 flex justify-center shrink-0">
          <div className="w-10 h-1 rounded-full bg-[#D4D4D8]" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar confirmación"
            className="absolute right-4 top-3 w-9 h-9 rounded-full bg-[#F4F4F5] flex items-center justify-center text-[#1A1A1A] hover:bg-[#E4E4E7]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Clean Confirmation Content */}
        <div className="flex-1 overflow-y-auto px-5 pt-2 pb-5 space-y-4">
          {/* Clean Verification Header */}
          <div className="text-center flex flex-col items-center">
            <div className="w-14 h-14 rounded-full bg-[#DCFCE7] text-[#16A34A] flex items-center justify-center mb-3">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h2 className="text-[20px] font-bold text-[#1A1A1A] leading-tight">
              ¡Pedido listo para confirmar!
            </h2>
            <p className="mt-1 text-[13.5px] font-semibold text-[#71717A]">
              Pedido #{order.code}
            </p>
          </div>

          {/* Soft Orange Notice */}
          <div className="rounded-2xl bg-[#FFF3EB] border border-[#F96316]/25 p-3.5 text-[13px] text-[#7C2D12] leading-relaxed">
            Tu pedido se ha generado correctamente. Envía el mensaje en WhatsApp para que el
            negocio confirme stock, tiempo de entrega y te brinde el número o QR de pago (si
            elegiste Yape/Plin/Transferencia).
          </div>

          {/* Compact Summary Card */}
          <div className="rounded-2xl bg-[#F7F8FA] border border-[#E4E4E7] p-4 space-y-2.5 text-[13px]">
            <div className="flex items-start justify-between gap-3">
              <span className="text-[#71717A] shrink-0">Negocio</span>
              <span className="font-semibold text-[#1A1A1A] text-right">
                {order.businessName}
              </span>
            </div>

            <div className="flex items-start justify-between gap-3">
              <span className="text-[#71717A] shrink-0">Cliente</span>
              <span className="font-semibold text-[#1A1A1A] text-right">
                {order.customerName}
              </span>
            </div>

            {order.isGift && order.recipientName && (
              <div className="flex items-start justify-between gap-3">
                <span className="text-[#71717A] shrink-0">Recibe (Regalo)</span>
                <span className="font-semibold text-[#1A1A1A] text-right">
                  {order.recipientName}
                  {order.recipientPhone ? ` · +51 ${order.recipientPhone}` : ''}
                </span>
              </div>
            )}

            <div className="flex items-start justify-between gap-3">
              <span className="text-[#71717A] shrink-0">Entrega / Sector</span>
              <span className="font-semibold text-[#1A1A1A] text-right">{deliveryLabel}</span>
            </div>

            {order.scheduledDateTime && (
              <div className="flex items-start justify-between gap-3">
                <span className="text-[#71717A] shrink-0">Fecha programada</span>
                <span className="font-semibold text-[#B45309] text-right">
                  {order.scheduledDateTime}
                </span>
              </div>
            )}

            <div className="flex items-start justify-between gap-3">
              <span className="text-[#71717A] shrink-0">Medio de pago</span>
              <span className="font-semibold text-[#1A1A1A] text-right">
                {order.paymentMethod}
                {order.payerName ? ` · Titular: ${order.payerName}` : ''}
              </span>
            </div>

            <div className="border-t border-[#E4E4E7] pt-2.5 space-y-1.5">
              <p className="text-[12px] font-semibold text-[#71717A]">Productos</p>
              {order.items.map((item) => (
                <div key={item.cartKey} className="flex items-center justify-between gap-2">
                  <span className="text-[#1A1A1A] truncate">
                    {item.quantity}x {item.product.name}
                    {item.giftWrap ? ' (+ Bolsa boutique y tarjeta)' : ''}
                  </span>
                  <span className="font-semibold text-[#1A1A1A] tabular-nums shrink-0 whitespace-nowrap">
                    {formatSoles(item.unitPrice * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t border-[#E4E4E7] pt-2.5 flex items-center justify-between text-[15.5px] font-bold">
              <span className="text-[#1A1A1A]">Total</span>
              <span className="text-[#F96316] tabular-nums whitespace-nowrap">
                {formatSoles(order.total)}
              </span>
            </div>
          </div>

          {/* Clean Single-Line Action Buttons */}
          <div className="space-y-2.5 pt-1">
            <a
              href={order.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full h-12 px-5 rounded-full bg-[#F96316] hover:bg-[#EA580C] active:scale-[0.99] text-white font-semibold text-[15px] shadow-md flex items-center justify-center gap-2 transition-all whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>Abrir chat de WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="w-full h-12 px-5 rounded-full bg-[#F4F4F5] hover:bg-[#E4E4E7] text-[#1A1A1A] font-semibold text-[14.5px] flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-[#16A34A] shrink-0" />
                  <span className="text-[#16A34A]">¡Copiado!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 shrink-0" />
                  <span>Copiar resumen del pedido</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onBackToCatalog}
              className="w-full text-center py-2 text-[13px] font-semibold text-[#71717A] hover:text-[#1A1A1A] whitespace-nowrap"
            >
              Volver al catálogo
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
