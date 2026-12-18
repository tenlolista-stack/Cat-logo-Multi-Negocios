export type BusinessSector =
  | 'gastronomia'
  | 'pasteleria'
  | 'moda'
  | 'minimarket'
  | 'tecnologia';

export type DeliveryMode = 'pickup' | 'delivery';

export type PaymentMethod = 'Yape' | 'Plin' | 'Efectivo' | 'Transferencia';

export type ReceiptType = 'Boleta' | 'Factura';

export interface VariantOption {
  id: string;
  label: string;
  priceDelta: number;
}

export interface ProductVariantGroup {
  id: string;
  title: string;
  required: boolean;
  multiSelect?: boolean;
  options: VariantOption[];
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: string;
  images: string[];
  featured?: boolean;
  featuredBadge?: string;
  isCrossSell?: boolean;
  notePlaceholder?: string;
  variantGroups?: ProductVariantGroup[];
}

export interface DeliveryZone {
  id: string;
  name: string;
  fee: number;
  eta: string;
  isAgency?: boolean;
}

export interface BusinessSchedule {
  days: string;
  hours: string;
  openHour: number;
  closeHour: number;
}

export interface BusinessConfig {
  id: BusinessSector;
  shortLabel: string;
  sectorLabel: string;
  name: string;
  subtitle: string;
  coverImage: string;
  logoText: string;
  logoImage?: string;
  whatsappPhone: string;
  prepTimeLabel: string;
  modalities: ('Delivery' | 'Recojo' | 'Envío Agencia')[];
  address: string;
  addressReference: string;
  mapsUrl: string;
  schedule: BusinessSchedule;
  isOpenOverride?: boolean;
  paymentMethods: PaymentMethod[];
  defaultNotePlaceholder?: string;
  socials: {
    instagram?: string;
    facebook?: string;
    tiktok?: string;
  };
  categories: string[];
  products: Product[];
}

export interface SelectedVariant {
  groupId: string;
  groupTitle: string;
  optionId: string;
  optionLabel: string;
  priceDelta: number;
}

export interface CartItem {
  cartKey: string;
  product: Product;
  quantity: number;
  selectedVariants: SelectedVariant[];
  note: string;
  unitPrice: number;
}

export interface OrderRecord {
  id: string;
  code: string;
  createdAt: string;
  businessId: BusinessSector;
  businessName: string;
  whatsappPhone: string;
  customerName: string;
  customerPhone: string;
  deliveryMode: DeliveryMode;
  deliveryZone?: DeliveryZone;
  address?: string;
  addressReference?: string;
  storeAddress: string;
  paymentMethod: PaymentMethod;
  payerName: string;
  cashAmount?: string;
  receiptType: ReceiptType;
  ruc?: string;
  businessSocialName?: string;
  items: CartItem[];
  generalNote: string;
  subtotal: number;
  deliveryFee: number;
  total: number;
  whatsappUrl: string;
  whatsappMessage: string;
  status: 'Confirmando' | 'Preparando' | 'En camino' | 'Listo';
}
