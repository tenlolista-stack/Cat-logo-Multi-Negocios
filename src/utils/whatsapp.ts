import {OrderRecord} from '../types/catalog';
import {formatSoles} from './format';

export const buildWhatsAppMessage = (
  order: Omit<OrderRecord, 'whatsappUrl' | 'whatsappMessage'>
): string => {
  const lines: string[] = [];

  lines.push(`*NUEVO PEDIDO WEB - ${order.businessName.toUpperCase()}*`);
  lines.push(`Codigo: #${order.code}`);
  lines.push('--------------------------------');
  lines.push(`*Cliente:* ${order.customerName}`);
  lines.push(`*Celular:* +51 ${order.customerPhone}`);

  if (order.isGift && order.recipientName) {
    lines.push(
      `*Regalo / Quien recibe:* ${order.recipientName}${
        order.recipientPhone ? ` (+51 ${order.recipientPhone})` : ''
      }`
    );
  }

  if (order.scheduledDateTime) {
    lines.push(`*Fecha y hora deseada:* ${order.scheduledDateTime}`);
  }

  if (order.deliveryMode === 'pickup') {
    lines.push('*Entrega:* Recojo en tienda / almacen');
    lines.push(`*Direccion:* ${order.storeAddress}`);
  } else {
    const isAgency = Boolean(order.deliveryZone?.isAgency || order.deliveryZone?.id === 'agencia');
    const zoneLabel = order.deliveryZone ? order.deliveryZone.name : 'Delivery Jaen';
    lines.push(`*Entrega:* ${isAgency ? zoneLabel : `Delivery - ${zoneLabel}`}`);
    lines.push(`*Direccion:* ${order.address || '-'}`);
    if (!isAgency) {
      lines.push(`*Referencia:* ${order.addressReference || '-'}`);
    }
  }

  lines.push('--------------------------------');
  lines.push('*DETALLE DEL PEDIDO:*');

  order.items.forEach((item) => {
    const variantSummary =
      item.selectedVariants.length > 0
        ? ` (${item.selectedVariants.map((v) => v.optionLabel).join(', ')})`
        : '';
    const giftWrapSuffix = item.giftWrap
      ? ' + Bolsa boutique y tarjeta de regalo (S/ 3.00)'
      : '';
    const lineTotal = formatSoles(item.unitPrice * item.quantity);
    lines.push(
      `- ${item.quantity}x ${item.product.name}${variantSummary}${giftWrapSuffix} -> ${lineTotal}`
    );
    if (item.note.trim()) {
      lines.push(`  Nota: ${item.note.trim()}`);
    }
  });

  if (order.generalNote.trim()) {
    lines.push('');
    lines.push(`*Nota general:* ${order.generalNote.trim()}`);
  }

  lines.push('--------------------------------');
  lines.push(`*Subtotal:* ${formatSoles(order.subtotal)}`);
  lines.push(`*Envio:* ${formatSoles(order.deliveryFee)}`);
  lines.push(`*TOTAL A PAGAR: ${formatSoles(order.total)}*`);
  lines.push('--------------------------------');

  const paymentLabel =
    order.paymentMethod === 'Efectivo'
      ? 'Efectivo contra entrega'
      : order.paymentMethod === 'Transferencia'
        ? 'Transferencia Bancaria (BCP/Interbank/BBVA)'
        : order.paymentMethod;

  lines.push(`*Medio de pago:* ${paymentLabel}`);
  lines.push(`*Titular que paga:* ${order.payerName || order.customerName}`);

  if (order.receiptType === 'Factura' && order.ruc) {
    lines.push(
      `*Comprobante:* Factura - RUC ${order.ruc}${
        order.businessSocialName ? ` (${order.businessSocialName})` : ''
      }`
    );
  } else {
    lines.push('*Comprobante:* Boleta');
  }

  if (order.paymentMethod === 'Efectivo' && order.cashAmount?.trim()) {
    lines.push(`*Paga con:* S/ ${order.cashAmount.trim()}`);
  }

  lines.push('');
  lines.push('_Quedo a la espera de su confirmacion para coordinar la entrega y el pago._');

  return lines.join('\n');
};

export const buildWhatsAppUrl = (whatsappPhone: string, message: string): string => {
  const cleanPhone = whatsappPhone.replace(/\D/g, '');
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
};
