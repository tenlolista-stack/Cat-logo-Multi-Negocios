import {BusinessConfig} from '../types/catalog';

export const formatSoles = (amount: number): string => {
  return `S/ ${amount.toFixed(2)}`;
};

export const getDiscountPercent = (price: number, originalPrice?: number): number | null => {
  if (!originalPrice || originalPrice <= price) return null;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
};

export const getBusinessOpenStatus = (
  business: BusinessConfig
): {isOpen: boolean; label: string} => {
  if (typeof business.isOpenOverride === 'boolean') {
    return business.isOpenOverride
      ? {isOpen: true, label: 'Abierto'}
      : {isOpen: false, label: `Cerrado · Abre ${business.schedule.openHour}:00`};
  }

  const now = new Date();
  const peruHour = Number(
    new Intl.DateTimeFormat('es-PE', {
      timeZone: 'America/Lima',
      hour: 'numeric',
      hour12: false,
    }).format(now)
  );

  const isOpen = peruHour >= business.schedule.openHour && peruHour < business.schedule.closeHour;
  return isOpen
    ? {isOpen: true, label: 'Abierto'}
    : {isOpen: false, label: `Cerrado · Abre ${business.schedule.openHour}:00`};
};

export const generateOrderCode = (): string => {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `PED-${randomDigits}`;
};
