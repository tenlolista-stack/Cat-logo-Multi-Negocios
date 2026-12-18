import React, {useEffect, useMemo, useState} from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Bike,
  Building2,
  CalendarClock,
  Clock,
  CreditCard,
  Gift,
  MapPin,
  MessageCircle,
  Receipt,
  Store,
  X,
} from 'lucide-react';
import {JAEN_DELIVERY_ZONES} from '../data/businesses';
import {
  BusinessConfig,
  CartItem,
  DeliveryMode,
  OrderRecord,
  PaymentMethod,
  ReceiptType,
} from '../types/catalog';
import {formatSoles, generateOrderCode} from '../utils/format';
import {buildWhatsAppMessage, buildWhatsAppUrl} from '../utils/whatsapp';

interface CheckoutSheetProps {
  isOpen: boolean;
  onBack: () => void;
  onClose: () => void;
  business: BusinessConfig;
  cartItems: CartItem[];
  generalNote: string;
  onOrderCreated: (order: OrderRecord) => void;
}

const formatScheduledLabel = (rawValue: string): string => {
  if (!rawValue) return '';
  const parsed = new Date(rawValue);
  if (Number.isNaN(parsed.getTime())) return rawValue;
  return new Intl.DateTimeFormat('es-PE', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(parsed);
};

export const CheckoutSheet: React.FC<CheckoutSheetProps> = ({
  isOpen,
  onBack,
  onClose,
  business,
  cartItems,
  generalNote,
  onOrderCreated,
}) => {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [isGift, setIsGift] = useState(false);
  const [recipientName, setRecipientName] = useState('');
  const [recipientPhone, setRecipientPhone] = useState('');
  const [scheduledDateTime, setScheduledDateTime] = useState('');
  const [deliveryMode, setDeliveryMode] = useState<DeliveryMode>('delivery');
  const [selectedZoneId, setSelectedZoneId] = useState<string>(JAEN_DELIVERY_ZONES[0].id);
  const [address, setAddress] = useState('');
  const [addressReference, setAddressReference] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('Yape');
  const [payerName, setPayerName] = useState('');
  const [cashAmount, setCashAmount] = useState('');
  const [receiptType, setReceiptType] = useState<ReceiptType>('Boleta');
  const [ruc, setRuc] = useState('');
  const [businessSocialName, setBusinessSocialName] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    try {
      const saved = localStorage.getItem('jaen_shop_customer_profile');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.name) setCustomerName(parsed.name);
        if (parsed.phone) setCustomerPhone(parsed.phone);
        if (parsed.address) setAddress(parsed.address);
        if (parsed.reference) setAddressReference(parsed.reference);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const selectedZone = useMemo(
    () => JAEN_DELIVERY_ZONES.find((z) => z.id === selectedZoneId) || JAEN_DELIVERY_ZONES[0],
    [selectedZoneId]
  );

  const hasPreorderItem = useMemo(
    () => cartItems.some((item) => item.product.availabilityType === 'Bajo Pedido (24h-48h)'),
    [cartItems]
  );

  if (!isOpen) return null;

  const isAgencyZone = Boolean(selectedZone.isAgency);
  const subtotal = cartItems.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const deliveryFee = deliveryMode === 'pickup' ? 0 : selectedZone.fee;
  const total = subtotal + deliveryFee;

  const minDateTimeLocal = new Date(Date.now() - new Date().getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 16);

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};

    if (!customerName.trim() || customerName.trim().length < 3) {
      nextErrors.customerName = 'Ingresa tu nombre y apellido.';
    }

    const cleanPhone = customerPhone.replace(/\D/g, '');
    if (!/^9\d{8}$/.test(cleanPhone)) {
      nextErrors.customerPhone = 'Ingresa un celular válido de 9 dígitos (empieza en 9).';
    }

    if (isGift) {
      if (!recipientName.trim() || recipientName.trim().length < 3) {
        nextErrors.recipientName = 'Ingresa el nombre de quien recibe.';
      }
      const cleanRecPhone = recipientPhone.replace(/\D/g, '');
      if (!/^9\d{8}$/.test(cleanRecPhone)) {
        nextErrors.recipientPhone = 'Ingresa el celular de 9 dígitos de quien recibe.';
      }
    }

    if (hasPreorderItem && !scheduledDateTime.trim()) {
      nextErrors.scheduledDateTime = 'Selecciona la fecha y hora deseada de entrega.';
    }

    if (deliveryMode === 'delivery') {
      if (!address.trim() || address.trim().length < 5) {
        nextErrors.address = isAgencyZone
          ? 'Ingresa agencia, ciudad destino y DNI de quien recoge.'
          : 'Ingresa tu dirección exacta en Jaén.';
      }
      if (!isAgencyZone && (!addressReference.trim() || addressReference.trim().length < 4)) {
        nextErrors.addressReference = 'Agrega una referencia para ubicar tu entrega.';
      }
    }

    if (receiptType === 'Factura') {
      const cleanRuc = ruc.replace(/\D/g, '');
      if (!/^\d{11}$/.test(cleanRuc)) {
        nextErrors.ruc = 'El RUC debe tener exactamente 11 dígitos.';
      }
      if (!businessSocialName.trim()) {
        nextErrors.businessSocialName = 'Ingresa la Razón Social.';
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const cleanPhone = customerPhone.replace(/\D/g, '');
    const cleanRecPhone = recipientPhone.replace(/\D/g, '');

    try {
      localStorage.setItem(
        'jaen_shop_customer_profile',
        JSON.stringify({
          name: customerName.trim(),
          phone: cleanPhone,
          address: address.trim(),
          reference: addressReference.trim(),
        })
      );
    } catch {
      // ignore storage errors
    }

    const code = generateOrderCode();
    const baseOrder: Omit<OrderRecord, 'whatsappUrl' | 'whatsappMessage'> = {
      id: `${Date.now()}-${code}`,
      code,
      createdAt: new Date().toISOString(),
      businessId: business.id,
      businessName: business.name,
      whatsappPhone: business.whatsappPhone,
      customerName: customerName.trim(),
      customerPhone: cleanPhone,
      isGift,
      recipientName: isGift ? recipientName.trim() : undefined,
      recipientPhone: isGift ? cleanRecPhone : undefined,
      scheduledDateTime: hasPreorderItem ? formatScheduledLabel(scheduledDateTime) : undefined,
      deliveryMode,
      deliveryZone: deliveryMode === 'delivery' ? selectedZone : undefined,
      address: deliveryMode === 'delivery' ? address.trim() : undefined,
      addressReference: deliveryMode === 'delivery' ? addressReference.trim() : undefined,
      storeAddress: business.address,
      paymentMethod,
      payerName: payerName.trim() || customerName.trim(),
      cashAmount: paymentMethod === 'Efectivo' ? cashAmount.trim() : undefined,
      receiptType,
      ruc: receiptType === 'Factura' ? ruc.replace(/\D/g, '') : undefined,
      businessSocialName:
        receiptType === 'Factura' ? businessSocialName.trim() : undefined,
      items: cartItems,
      generalNote: generalNote.trim(),
      subtotal,
      deliveryFee,
      total,
      status: 'Confirmando',
    };

    const whatsappMessage = buildWhatsAppMessage(baseOrder);
    const whatsappUrl = buildWhatsAppUrl(business.whatsappPhone, whatsappMessage);

    const completeOrder: OrderRecord = {
      ...baseOrder,
      whatsappMessage,
      whatsappUrl,
    };

    const link = document.createElement('a');
    link.href = whatsappUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    onOrderCreated(completeOrder);
  };

  const pickupText = business.pickupLabel || 'Recojo en tienda física';

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[430px] max-h-[94vh] bg-white rounded-t-3xl flex flex-col overflow-hidden shadow-2xl animate-sheet-up"
      >
        {/* Header */}
        <div className="pt-2.5 pb-3 px-4 border-b border-[#E4E4E7] shrink-0">
          <div className="w-10 h-1 rounded-full bg-[#D4D4D8] mx-auto mb-2.5" />
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 text-[18px] font-bold text-[#1A1A1A] hover:text-[#F96316] transition-colors whitespace-nowrap"
            >
              <ArrowLeft className="w-5 h-5 shrink-0" />
              <span>Último paso</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar checkout"
              className="w-9 h-9 rounded-full bg-[#F4F4F5] flex items-center justify-center text-[#1A1A1A] hover:bg-[#E4E4E7]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto px-4 py-4 space-y-6">
          {/* Preorder Mandatory Date & 50% Advance Notice */}
          {hasPreorderItem && (
            <section className="rounded-2xl bg-[#FEF3C7]/70 border border-[#F59E0B]/40 p-3.5 space-y-3">
              <div className="flex items-start gap-2.5">
                <CalendarClock className="w-5 h-5 text-[#B45309] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-[13.5px] font-bold text-[#92400E]">
                    Pedido programado (24h - 48h)
                  </h3>
                  <p className="text-[12px] text-[#78350F] mt-0.5 leading-relaxed">
                    Este producto requiere coordinación previa y adelanto del 50% por Yape/Plin.
                  </p>
                </div>
              </div>

              <div>
                <label
                  htmlFor="checkout-scheduled-dt"
                  className="block text-[12.5px] font-semibold text-[#1A1A1A] mb-1"
                >
                  Fecha y hora deseada de entrega *
                </label>
                <input
                  id="checkout-scheduled-dt"
                  type="datetime-local"
                  min={minDateTimeLocal}
                  value={scheduledDateTime}
                  onChange={(e) => {
                    setScheduledDateTime(e.target.value);
                    if (errors.scheduledDateTime) {
                      setErrors((prev) => ({...prev, scheduledDateTime: ''}));
                    }
                  }}
                  className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-[#1A1A1A] focus:outline-none ${
                    errors.scheduledDateTime
                      ? 'border-[#DC2626] bg-[#FEF2F2]'
                      : 'border-[#D97706]/40 bg-white focus:border-[#F96316]'
                  }`}
                />
                {errors.scheduledDateTime && (
                  <p className="mt-1 flex items-center gap-1 text-[12px] text-[#DC2626]">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    {errors.scheduledDateTime}
                  </p>
                )}
              </div>
            </section>
          )}

          {/* 1. Tus datos sin cuenta */}
          <section className="space-y-3">
            <div>
              <h3 className="text-[16px] font-bold text-[#1A1A1A]">Tus datos</h3>
              <p className="text-[12.5px] text-[#71717A] mt-0.5">
                Completa tus datos para coordinar tu pedido rápido (sin crear cuenta).
              </p>
            </div>

            <div>
              <label
                htmlFor="checkout-name"
                className="block text-[13px] font-semibold text-[#1A1A1A] mb-1"
              >
                Tu nombre y apellido *
              </label>
              <input
                id="checkout-name"
                type="text"
                value={customerName}
                onChange={(e) => {
                  setCustomerName(e.target.value);
                  if (errors.customerName) setErrors((prev) => ({...prev, customerName: ''}));
                }}
                placeholder="Ej. María Fernández Quispe"
                className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-[#1A1A1A] placeholder:text-[#9CA3AF] focus:outline-none ${
                  errors.customerName
                    ? 'border-[#DC2626] bg-[#FEF2F2]'
                    : 'border-[#E4E4E7] bg-white focus:border-[#F96316]'
                }`}
              />
              {errors.customerName && (
                <p className="mt-1 flex items-center gap-1 text-[12px] text-[#DC2626]">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  {errors.customerName}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="checkout-phone"
                className="block text-[13px] font-semibold text-[#1A1A1A] mb-1"
              >
                Tu número de celular (WhatsApp) *
              </label>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1.5 rounded-xl border border-[#E4E4E7] bg-[#F7F8FA] px-3 py-2.5 text-sm font-semibold text-[#1A1A1A] shrink-0 whitespace-nowrap">
                  <span role="img" aria-label="Perú">
                    🇵🇪
                  </span>
                  <span>+51</span>
                </div>
                <input
                  id="checkout-phone"
                  type="tel"
                  inputMode="numeric"
                  maxLength={9}
                  value={customerPhone}
                  onChange={(e) => {
                    const digits = e.target.value.replace(/\D/g, '').slice(0, 9);
                    setCustomerPhone(digits);
                    if (errors.customerPhone) setErrors((prev) => ({...prev, customerPhone: ''}));
                  }}
                  placeholder="976 000 000"
                  className={`flex-1 rounded-xl border px-3.5 py-2.5 text-sm text-[#1A1A1A] placeholder:text-[#9CA3AF] tabular-nums focus:outline-none ${
                    errors.customerPhone
                      ? 'border-[#DC2626] bg-[#FEF2F2]'
                      : 'border-[#E4E4E7] bg-white focus:border-[#F96316]'
                  }`}
                />
              </div>
              {errors.customerPhone && (
                <p className="mt-1 flex items-center gap-1 text-[12px] text-[#DC2626]">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  {errors.customerPhone}
                </p>
              )}
            </div>

            {/* Optional Gift / Another Recipient Toggle */}
            <div className="pt-1">
              <button
                type="button"
                onClick={() => {
                  const next = !isGift;
                  setIsGift(next);
                  if (!next) {
                    setErrors((prev) => ({
                      ...prev,
                      recipientName: '',
                      recipientPhone: '',
                    }));
                  }
                }}
                className={`w-full rounded-xl border px-3.5 py-2.5 flex items-center justify-between gap-2 text-left transition-all ${
                  isGift
                    ? 'border-[#F96316] bg-[#FFF3EB]'
                    : 'border-[#E4E4E7] bg-[#F7F8FA] hover:bg-[#F4F4F5]'
                }`}
              >
                <span className="flex items-center gap-2 text-[13px] font-semibold text-[#1A1A1A]">
                  <Gift className={`w-4 h-4 shrink-0 ${isGift ? 'text-[#F96316]' : 'text-[#71717A]'}`} />
                  <span>¿Es un regalo o recibe otra persona?</span>
                </span>
                <span
                  className={`w-10 h-6 rounded-full p-0.5 transition-colors flex items-center shrink-0 ${
                    isGift ? 'bg-[#F96316] justify-end' : 'bg-[#D4D4D8] justify-start'
                  }`}
                >
                  <span className="w-5 h-5 rounded-full bg-white shadow-xs" />
                </span>
              </button>

              {isGift && (
                <div className="mt-2.5 rounded-2xl bg-[#F7F8FA] border border-[#E4E4E7] p-3.5 space-y-3">
                  <div>
                    <label
                      htmlFor="recipient-name"
                      className="block text-[12.5px] font-semibold text-[#1A1A1A] mb-1"
                    >
                      Nombre de quien recibe *
                    </label>
                    <input
                      id="recipient-name"
                      type="text"
                      value={recipientName}
                      onChange={(e) => {
                        setRecipientName(e.target.value);
                        if (errors.recipientName) {
                          setErrors((prev) => ({...prev, recipientName: ''}));
                        }
                      }}
                      placeholder="Nombre completo de quien recibe"
                      className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-[#1A1A1A] placeholder:text-[#9CA3AF] focus:outline-none ${
                        errors.recipientName
                          ? 'border-[#DC2626] bg-[#FEF2F2]'
                          : 'border-[#E4E4E7] bg-white focus:border-[#F96316]'
                      }`}
                    />
                    {errors.recipientName && (
                      <p className="mt-1 flex items-center gap-1 text-[12px] text-[#DC2626]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        {errors.recipientName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="recipient-phone"
                      className="block text-[12.5px] font-semibold text-[#1A1A1A] mb-1"
                    >
                      Celular de quien recibe *
                    </label>
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1.5 rounded-xl border border-[#E4E4E7] bg-white px-3 py-2.5 text-sm font-semibold text-[#1A1A1A] shrink-0 whitespace-nowrap">
                        <span role="img" aria-label="Perú">
                          🇵🇪
                        </span>
                        <span>+51</span>
                      </div>
                      <input
                        id="recipient-phone"
                        type="tel"
                        inputMode="numeric"
                        maxLength={9}
                        value={recipientPhone}
                        onChange={(e) => {
                          const digits = e.target.value.replace(/\D/g, '').slice(0, 9);
                          setRecipientPhone(digits);
                          if (errors.recipientPhone) {
                            setErrors((prev) => ({...prev, recipientPhone: ''}));
                          }
                        }}
                        placeholder="976 000 000"
                        className={`flex-1 rounded-xl border px-3.5 py-2.5 text-sm text-[#1A1A1A] placeholder:text-[#9CA3AF] tabular-nums focus:outline-none ${
                          errors.recipientPhone
                            ? 'border-[#DC2626] bg-[#FEF2F2]'
                            : 'border-[#E4E4E7] bg-white focus:border-[#F96316]'
                        }`}
                      />
                    </div>
                    {errors.recipientPhone && (
                      <p className="mt-1 flex items-center gap-1 text-[12px] text-[#DC2626]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        {errors.recipientPhone}
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* 2. Modalidad de Entrega */}
          <section className="space-y-3 border-t border-[#E4E4E7] pt-5">
            <h3 className="text-[16px] font-bold text-[#1A1A1A]">Entrega</h3>

            <div className="grid grid-cols-2 gap-1.5 rounded-full bg-[#F4F4F5] p-1">
              <button
                type="button"
                onClick={() => setDeliveryMode('pickup')}
                className={`flex items-center justify-center gap-1.5 rounded-full py-2 px-3 text-[13px] font-semibold transition-all whitespace-nowrap ${
                  deliveryMode === 'pickup'
                    ? 'bg-white text-[#1A1A1A] shadow-sm'
                    : 'text-[#71717A] hover:text-[#1A1A1A]'
                }`}
              >
                <Store className="w-4 h-4 shrink-0" />
                <span>Paso a recoger</span>
              </button>
              <button
                type="button"
                onClick={() => setDeliveryMode('delivery')}
                className={`flex items-center justify-center gap-1.5 rounded-full py-2 px-3 text-[13px] font-semibold transition-all whitespace-nowrap ${
                  deliveryMode === 'delivery'
                    ? 'bg-white text-[#1A1A1A] shadow-sm'
                    : 'text-[#71717A] hover:text-[#1A1A1A]'
                }`}
              >
                <Bike className="w-4 h-4 shrink-0" />
                <span>{business.b2bHighlight ? 'Motofurgón / Envío' : 'A domicilio'}</span>
              </button>
            </div>

            {deliveryMode === 'pickup' ? (
              <div className="rounded-2xl bg-[#F7F8FA] border border-[#E4E4E7] p-3.5 space-y-2 text-[13px]">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#F96316] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#1A1A1A]">{business.address}</p>
                    <p className="text-[#71717A] text-[12px] mt-0.5">
                      Ref: {business.addressReference}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5 text-[#52525B]">
                  <Clock className="w-4 h-4 text-[#71717A] shrink-0" />
                  <span>
                    {pickupText} (<strong className="text-[#16A34A]">Gratis - S/ 0.00</strong>)
                  </span>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <div>
                  <label
                    htmlFor="checkout-zone"
                    className="block text-[13px] font-semibold text-[#1A1A1A] mb-1"
                  >
                    Sector / Zona de Jaén *
                  </label>
                  <select
                    id="checkout-zone"
                    value={selectedZoneId}
                    onChange={(e) => {
                      setSelectedZoneId(e.target.value);
                      if (errors.address) setErrors((prev) => ({...prev, address: ''}));
                      if (errors.addressReference)
                        setErrors((prev) => ({...prev, addressReference: ''}));
                    }}
                    className="w-full rounded-xl border border-[#E4E4E7] bg-white px-3.5 py-2.5 text-sm font-medium text-[#1A1A1A] focus:outline-none focus:border-[#F96316]"
                  >
                    {JAEN_DELIVERY_ZONES.map((zone) => (
                      <option key={zone.id} value={zone.id}>
                        {zone.name} (+ {formatSoles(zone.fee)})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="checkout-address"
                    className="block text-[13px] font-semibold text-[#1A1A1A] mb-1"
                  >
                    {isAgencyZone
                      ? 'Datos de agencia, destino y DNI *'
                      : 'Dirección exacta en Jaén *'}
                  </label>
                  {isAgencyZone ? (
                    <textarea
                      id="checkout-address"
                      rows={3}
                      value={address}
                      onChange={(e) => {
                        setAddress(e.target.value);
                        if (errors.address) setErrors((prev) => ({...prev, address: ''}));
                      }}
                      placeholder="Indica agencia (Shalom/Olva), ciudad destino (ej. San Ignacio, Bagua, Chachapoyas) y DNI de quien recoge"
                      className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-[#1A1A1A] placeholder:text-[#9CA3AF] focus:outline-none resize-none ${
                        errors.address
                          ? 'border-[#DC2626] bg-[#FEF2F2]'
                          : 'border-[#E4E4E7] bg-white focus:border-[#F96316]'
                      }`}
                    />
                  ) : (
                    <input
                      id="checkout-address"
                      type="text"
                      value={address}
                      onChange={(e) => {
                        setAddress(e.target.value);
                        if (errors.address) setErrors((prev) => ({...prev, address: ''}));
                      }}
                      placeholder="Calle, Jirón, Avenida, N° o Mz/Lt"
                      className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-[#1A1A1A] placeholder:text-[#9CA3AF] focus:outline-none ${
                        errors.address
                          ? 'border-[#DC2626] bg-[#FEF2F2]'
                          : 'border-[#E4E4E7] bg-white focus:border-[#F96316]'
                      }`}
                    />
                  )}
                  {errors.address && (
                    <p className="mt-1 flex items-center gap-1 text-[12px] text-[#DC2626]">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.address}
                    </p>
                  )}
                </div>

                {!isAgencyZone && (
                  <div>
                    <label
                      htmlFor="checkout-reference"
                      className="block text-[13px] font-semibold text-[#1A1A1A] mb-1"
                    >
                      Referencia de ubicación *
                    </label>
                    <input
                      id="checkout-reference"
                      type="text"
                      value={addressReference}
                      onChange={(e) => {
                        setAddressReference(e.target.value);
                        if (errors.addressReference)
                          setErrors((prev) => ({...prev, addressReference: ''}));
                      }}
                      placeholder="Ej. Casa de dos pisos portón negro, frente a bodega"
                      className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-[#1A1A1A] placeholder:text-[#9CA3AF] focus:outline-none ${
                        errors.addressReference
                          ? 'border-[#DC2626] bg-[#FEF2F2]'
                          : 'border-[#E4E4E7] bg-white focus:border-[#F96316]'
                      }`}
                    />
                    {errors.addressReference && (
                      <p className="mt-1 flex items-center gap-1 text-[12px] text-[#DC2626]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        {errors.addressReference}
                      </p>
                    )}
                  </div>
                )}
              </div>
            )}
          </section>

          {/* 3. Pago y Facturación */}
          <section className="space-y-4 border-t border-[#E4E4E7] pt-5">
            <div className="flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-[#F96316]" />
              <h3 className="text-[16px] font-bold text-[#1A1A1A]">Medio de pago</h3>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {business.paymentMethods.map((method) => {
                const selected = paymentMethod === method;
                const label =
                  method === 'Efectivo'
                    ? 'Efectivo contra entrega'
                    : method === 'Transferencia'
                      ? 'Transferencia Bancaria'
                      : method;
                return (
                  <button
                    key={method}
                    type="button"
                    onClick={() => setPaymentMethod(method)}
                    className={`rounded-xl border px-3 py-2.5 text-[13px] font-semibold text-left transition-all ${
                      selected
                        ? 'border-[#F96316] bg-[#FFF3EB] text-[#F96316]'
                        : 'border-[#E4E4E7] bg-white text-[#1A1A1A] hover:bg-[#F7F8FA]'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            {(paymentMethod === 'Yape' || paymentMethod === 'Plin') && (
              <div className="rounded-xl bg-[#FFF3EB] border border-[#F96316]/25 px-3.5 py-2.5 text-[12.5px] text-[#9A3412]">
                Al enviar el pedido recibirás el número/QR de <strong>{paymentMethod}</strong> por
                WhatsApp para confirmar tu abono.
              </div>
            )}

            {paymentMethod === 'Transferencia' && (
              <div className="rounded-xl bg-[#F7F8FA] border border-[#E4E4E7] px-3.5 py-2.5 text-[12.5px] text-[#52525B]">
                Aceptamos <strong>BCP, Interbank y BBVA</strong>. Te enviaremos la cuenta/CCI al
                confirmar por WhatsApp.
              </div>
            )}

            {paymentMethod === 'Efectivo' && (
              <div>
                <label
                  htmlFor="cash-amount"
                  className="block text-[13px] font-semibold text-[#1A1A1A] mb-1"
                >
                  ¿Con cuánto vas a pagar? (opcional para llevar vuelto)
                </label>
                <input
                  id="cash-amount"
                  type="text"
                  inputMode="decimal"
                  value={cashAmount}
                  onChange={(e) => setCashAmount(e.target.value)}
                  placeholder="Ej. 50.00 o 100.00"
                  className="w-full rounded-xl border border-[#E4E4E7] bg-white px-3.5 py-2.5 text-sm text-[#1A1A1A] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#F96316]"
                />
              </div>
            )}

            {/* Payer Name */}
            <div>
              <label
                htmlFor="payer-name"
                className="block text-[13px] font-semibold text-[#1A1A1A] mb-1"
              >
                ¿Quién realizará el pago? (Titular Yape/Plin/Cuenta)
              </label>
              <input
                id="payer-name"
                type="text"
                value={payerName}
                onChange={(e) => setPayerName(e.target.value)}
                placeholder="Nombre del titular que realiza el abono"
                className="w-full rounded-xl border border-[#E4E4E7] bg-white px-3.5 py-2.5 text-sm text-[#1A1A1A] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#F96316]"
              />
              {customerName.trim() && payerName !== customerName.trim() && (
                <button
                  type="button"
                  onClick={() => setPayerName(customerName.trim())}
                  className="mt-1.5 inline-flex items-center rounded-full bg-[#FFF3EB] px-3 py-1 text-[12px] font-semibold text-[#F96316] hover:bg-[#FFE6D5] transition-colors whitespace-nowrap"
                >
                  Usar mi mismo nombre
                </button>
              )}
            </div>

            {/* Comprobante Toggle */}
            <div className="pt-1 space-y-2">
              {business.b2bHighlight && (
                <div className="rounded-xl bg-[#EEF2FF] border border-[#C7D2FE] px-3 py-2 flex items-center gap-2 text-[12px] text-[#3730A3] font-medium">
                  <Building2 className="w-4 h-4 shrink-0" />
                  <span>Atención empresas y agricultores: emitimos Factura electrónica con RUC.</span>
                </div>
              )}

              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#1A1A1A] whitespace-nowrap">
                  <Receipt className="w-4 h-4 text-[#71717A] shrink-0" />
                  <span>Comprobante de pago</span>
                </span>
                <div className="inline-flex rounded-full bg-[#F4F4F5] p-0.5 shrink-0">
                  {(['Boleta', 'Factura'] as ReceiptType[]).map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setReceiptType(type)}
                      className={`px-3.5 py-1 rounded-full text-[12px] font-semibold transition-all whitespace-nowrap shrink-0 ${
                        receiptType === type
                          ? 'bg-white text-[#1A1A1A] shadow-xs'
                          : 'text-[#71717A]'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {receiptType === 'Factura' && (
                <div className="grid grid-cols-1 gap-2.5 rounded-2xl bg-[#F7F8FA] border border-[#E4E4E7] p-3">
                  <div>
                    <input
                      type="tel"
                      inputMode="numeric"
                      maxLength={11}
                      value={ruc}
                      onChange={(e) => {
                        setRuc(e.target.value.replace(/\D/g, '').slice(0, 11));
                        if (errors.ruc) setErrors((prev) => ({...prev, ruc: ''}));
                      }}
                      placeholder="RUC (11 dígitos)"
                      className="w-full rounded-xl border border-[#E4E4E7] bg-white px-3.5 py-2.5 text-sm tabular-nums focus:outline-none focus:border-[#F96316]"
                    />
                    {errors.ruc && (
                      <p className="mt-1 text-[11.5px] text-[#DC2626]">{errors.ruc}</p>
                    )}
                  </div>
                  <div>
                    <input
                      type="text"
                      value={businessSocialName}
                      onChange={(e) => {
                        setBusinessSocialName(e.target.value);
                        if (errors.businessSocialName)
                          setErrors((prev) => ({...prev, businessSocialName: ''}));
                      }}
                      placeholder="Razón Social de la empresa"
                      className="w-full rounded-xl border border-[#E4E4E7] bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#F96316]"
                    />
                    {errors.businessSocialName && (
                      <p className="mt-1 text-[11.5px] text-[#DC2626]">
                        {errors.businessSocialName}
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* 4. Resumen Final */}
          <section className="rounded-2xl bg-[#F7F8FA] border border-[#E4E4E7] p-4 space-y-2 text-[14px]">
            <div className="flex items-center justify-between text-[#52525B]">
              <span>Subtotal productos</span>
              <span className="font-semibold text-[#1A1A1A] tabular-nums whitespace-nowrap">
                {formatSoles(subtotal)}
              </span>
            </div>
            <div className="flex items-center justify-between text-[#52525B]">
              <span>
                {deliveryMode === 'pickup' ? pickupText : 'Costo de delivery / envío'}
              </span>
              <span className="font-semibold text-[#1A1A1A] tabular-nums whitespace-nowrap">
                {formatSoles(deliveryFee)}
              </span>
            </div>
            <div className="border-t border-[#E4E4E7] pt-2 flex items-center justify-between text-[16px] font-bold text-[#1A1A1A]">
              <span>Total a pagar</span>
              <span className="text-[#F96316] tabular-nums whitespace-nowrap">
                {formatSoles(total)}
              </span>
            </div>
          </section>

          {/* Single-Line Submit CTA */}
          <div className="pt-1 pb-2">
            <button
              type="submit"
              className="w-full h-12 px-5 rounded-full bg-[#F96316] hover:bg-[#EA580C] active:scale-[0.99] text-white font-semibold text-[15px] shadow-lg transition-all flex items-center justify-center gap-2 whitespace-nowrap tabular-nums"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>Enviar a WhatsApp • {formatSoles(total)}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
