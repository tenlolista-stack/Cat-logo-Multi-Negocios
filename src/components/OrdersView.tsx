import React from 'react';
import {
  Bike,
  ExternalLink,
  MessageCircle,
  RotateCcw,
  ShoppingBag,
  Store,
} from 'lucide-react';
import {OrderRecord} from '../types/catalog';
import {formatSoles} from '../utils/format';

interface OrdersViewProps {
  orders: OrderRecord[];
  onRepeatOrder: (order: OrderRecord) => void;
  onViewConfirmation: (order: OrderRecord) => void;
  onExploreCatalog: () => void;
}

export const OrdersView: React.FC<OrdersViewProps> = ({
  orders,
  onRepeatOrder,
  onViewConfirmation,
  onExploreCatalog,
}) => {
  return (
    <div className="min-h-screen bg-[#F7F8FA] pb-28">
      <header className="bg-white border-b border-[#E4E4E7] px-4 py-4">
        <h1 className="text-[22px] font-bold text-[#1A1A1A]">Mis pedidos</h1>
        <p className="text-[13px] text-[#71717A] mt-0.5">
          Historial guardado en este teléfono. Repite o reenvía tus pedidos en un toque.
        </p>
      </header>

      <div className="p-4 space-y-3.5">
        {orders.length === 0 ? (
          <div className="rounded-3xl bg-white border border-[#E4E4E7] p-8 text-center mt-4">
            <div className="w-14 h-14 rounded-2xl bg-[#FFF3EB] text-[#F96316] flex items-center justify-center mx-auto mb-3">
              <ShoppingBag className="w-7 h-7" />
            </div>
            <h2 className="text-[17px] font-bold text-[#1A1A1A]">Aún no tienes pedidos</h2>
            <p className="mt-1.5 text-[13.5px] text-[#71717A] leading-relaxed">
              Arma tu carrito y envíalo por WhatsApp sin crear cuentas ni contraseñas.
            </p>
            <button
              type="button"
              onClick={onExploreCatalog}
              className="mt-5 rounded-full bg-[#F96316] hover:bg-[#EA580C] px-6 py-3 text-[14px] font-bold text-white shadow-sm transition-colors whitespace-nowrap"
            >
              Ir al catálogo
            </button>
          </div>
        ) : (
          orders.map((order) => {
            const dateLabel = new Intl.DateTimeFormat('es-PE', {
              day: '2-digit',
              month: 'short',
              hour: '2-digit',
              minute: '2-digit',
            }).format(new Date(order.createdAt));

            return (
              <article
                key={order.id}
                className="rounded-2xl bg-white border border-[#E4E4E7] p-4 shadow-xs space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[15px] font-bold text-[#1A1A1A] whitespace-nowrap">
                        #{order.code}
                      </span>
                      <span className="rounded-full bg-[#FFF3EB] px-2.5 py-0.5 text-[11px] font-semibold text-[#F96316] whitespace-nowrap">
                        {order.status}
                      </span>
                    </div>
                    <p className="text-[13px] font-semibold text-[#1A1A1A] mt-0.5 truncate">
                      {order.businessName}
                    </p>
                    <p className="text-[11.5px] text-[#71717A]">{dateLabel}</p>
                  </div>

                  <span className="inline-flex items-center gap-1 rounded-full bg-[#F4F4F5] px-2.5 py-1 text-[11px] font-semibold text-[#52525B] shrink-0 whitespace-nowrap">
                    {order.deliveryMode === 'pickup' ? (
                      <>
                        <Store className="w-3 h-3" /> Recojo
                      </>
                    ) : (
                      <>
                        <Bike className="w-3 h-3" /> Delivery
                      </>
                    )}
                  </span>
                </div>

                <div className="border-t border-[#E4E4E7]/70 pt-2.5 space-y-1">
                  {order.items.map((item) => (
                    <div
                      key={item.cartKey}
                      className="flex items-center justify-between text-[13px]"
                    >
                      <span className="text-[#52525B] truncate pr-2">
                        {item.quantity}x {item.product.name}
                        {item.giftWrap ? ' (+ Bolsa regalo)' : ''}
                      </span>
                      <span className="font-semibold text-[#1A1A1A] tabular-nums shrink-0 whitespace-nowrap">
                        {formatSoles(item.unitPrice * item.quantity)}
                      </span>
                    </div>
                  ))}
                  <div className="pt-1.5 flex items-center justify-between text-[14.5px] font-bold text-[#1A1A1A]">
                    <span>Total ({order.paymentMethod})</span>
                    <span className="text-[#F96316] tabular-nums whitespace-nowrap">
                      {formatSoles(order.total)}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-1">
                  <a
                    href={order.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl bg-[#FFF3EB] hover:bg-[#FFE6D5] py-2.5 px-2.5 text-[12px] font-semibold text-[#F96316] flex items-center justify-center gap-1 transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>Reenviar a WhatsApp</span>
                    <ExternalLink className="w-3 h-3 shrink-0" />
                  </a>

                  <button
                    type="button"
                    onClick={() => onRepeatOrder(order)}
                    className="rounded-xl border border-[#E4E4E7] bg-[#F7F8FA] hover:bg-[#F1F2F4] py-2.5 px-2.5 text-[12px] font-semibold text-[#1A1A1A] flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                  >
                    <RotateCcw className="w-3.5 h-3.5 shrink-0" />
                    <span>Volver a pedir</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => onViewConfirmation(order)}
                  className="w-full text-center text-[12px] font-semibold text-[#71717A] hover:text-[#1A1A1A] pt-0.5"
                >
                  Ver resumen y estado del envío
                </button>
              </article>
            );
          })
        )}
      </div>
    </div>
  );
};
