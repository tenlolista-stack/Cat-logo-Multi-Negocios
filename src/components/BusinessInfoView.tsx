import React from 'react';
import {
  Clock,
  CreditCard,
  ExternalLink,
  Instagram,
  MapPin,
  MessageCircle,
  Music2,
  Share2,
} from 'lucide-react';
import {JAEN_DELIVERY_ZONES} from '../data/businesses';
import {BusinessConfig} from '../types/catalog';
import {formatSoles, getBusinessOpenStatus} from '../utils/format';
import {PWAInstallButton} from './PWAInstallBanner';

interface BusinessInfoViewProps {
  business: BusinessConfig;
}

export const BusinessInfoView: React.FC<BusinessInfoViewProps> = ({
  business,
}) => {
  const openStatus = getBusinessOpenStatus(business);
  const directConsultUrl = `https://wa.me/${business.whatsappPhone}?text=${encodeURIComponent(
    `Hola ${business.name}, quisiera hacer una consulta rápida sobre sus productos.`
  )}`;

  return (
    <div className="min-h-screen bg-[#F7F8FA] pb-28">
      <header className="bg-white border-b border-[#E4E4E7] px-4 py-4">
        <div className="flex items-center gap-3">
          <div className="w-14 h-14 rounded-2xl overflow-hidden bg-[#1A1A1A] border border-[#E4E4E7] shrink-0">
            {business.logoImage ? (
              <img
                src={business.logoImage}
                alt={business.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-white font-bold">
                {business.logoText}
              </div>
            )}
          </div>
          <div className="min-w-0">
            <span className="text-[11px] font-semibold text-[#F96316] uppercase tracking-wide">
              {business.sectorLabel}
            </span>
            <h1 className="text-[19px] font-bold text-[#1A1A1A] leading-tight truncate">
              {business.name}
            </h1>
            <p className="text-[12.5px] text-[#71717A] truncate">{business.subtitle}</p>
          </div>
        </div>
        {business.description && (
          <p className="mt-3 text-[13px] text-[#52525B] leading-relaxed">
            {business.description}
          </p>
        )}
      </header>

      <div className="p-4 space-y-4">
        {/* PWA Install Action */}
        <PWAInstallButton />

        {/* Schedule & Location */}
        <section className="rounded-2xl bg-white border border-[#E4E4E7] p-4 space-y-3.5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-[15px] font-bold text-[#1A1A1A]">Horarios y Ubicación en Jaén</h2>
            <span
              className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold whitespace-nowrap ${
                openStatus.isOpen
                  ? 'bg-[#DCFCE7] text-[#16A34A]'
                  : 'bg-[#FEE2E2] text-[#DC2626]'
              }`}
            >
              {openStatus.label}
            </span>
          </div>

          <div className="flex items-start gap-3">
            <Clock className="w-4 h-4 text-[#F96316] mt-0.5 shrink-0" />
            <div className="text-[13px] flex-1 space-y-1.5">
              <p className="font-semibold text-[#1A1A1A]">{business.schedule.days}</p>
              <div className="space-y-1">
                {business.schedule.byDay.map((row) => (
                  <div
                    key={row.day}
                    className="flex items-center justify-between gap-2 text-[12.5px]"
                  >
                    <span className="text-[#52525B]">{row.day}</span>
                    <span className="font-medium text-[#1A1A1A] tabular-nums">{row.hours}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3 border-t border-[#E4E4E7]/70 pt-3">
            <MapPin className="w-4 h-4 text-[#F96316] mt-0.5 shrink-0" />
            <div className="text-[13px] flex-1">
              <p className="font-semibold text-[#1A1A1A]">{business.address}</p>
              <p className="text-[#71717A] text-[12px] mt-0.5">{business.addressReference}</p>
              <a
                href={business.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-[#F4F4F5] hover:bg-[#E4E4E7] px-3.5 py-1.5 text-[12px] font-semibold text-[#1A1A1A] transition-colors whitespace-nowrap"
              >
                <span>Ver ubicación en Google Maps</span>
                <ExternalLink className="w-3 h-3 shrink-0" />
              </a>
            </div>
          </div>
        </section>

        {/* Delivery Coverage */}
        <section className="rounded-2xl bg-white border border-[#E4E4E7] p-4 space-y-2.5">
          <h2 className="text-[15px] font-bold text-[#1A1A1A]">Tarifas de Delivery en Jaén</h2>
          <div className="divide-y divide-[#E4E4E7]/60">
            <div className="py-2 flex items-center justify-between text-[12.5px]">
              <span className="text-[#52525B] pr-2">
                {business.pickupLabel || 'Recojo en tienda física'}
              </span>
              <span className="font-bold text-[#16A34A] tabular-nums shrink-0 whitespace-nowrap">
                Gratis · S/ 0.00
              </span>
            </div>
            {JAEN_DELIVERY_ZONES.map((zone) => (
              <div key={zone.id} className="py-2 flex items-center justify-between text-[12.5px]">
                <span className="text-[#52525B] pr-2">{zone.name}</span>
                <span className="font-bold text-[#1A1A1A] tabular-nums shrink-0 whitespace-nowrap">
                  {formatSoles(zone.fee)}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Accepted Payments & Contact */}
        <section className="rounded-2xl bg-white border border-[#E4E4E7] p-4 space-y-3.5">
          <div className="flex items-center gap-2">
            <CreditCard className="w-4 h-4 text-[#F96316]" />
            <h2 className="text-[15px] font-bold text-[#1A1A1A]">Medios de pago aceptados</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {business.paymentMethods.map((method) => (
              <span
                key={method}
                className="rounded-full bg-[#F4F4F5] px-3 py-1 text-[12px] font-semibold text-[#1A1A1A]"
              >
                {method}
              </span>
            ))}
          </div>

          <div className="border-t border-[#E4E4E7]/70 pt-3.5 space-y-2.5">
            <a
              href={directConsultUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full h-11 rounded-full bg-[#DCFCE7] hover:bg-[#BBF7D0] px-4 text-[13px] font-bold text-[#16A34A] flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>Consultar directamente por WhatsApp</span>
            </a>

            <div className="flex flex-wrap gap-2 pt-0.5">
              {business.socials.facebook && (
                <a
                  href={business.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#F4F4F5] hover:bg-[#E4E4E7] px-3.5 py-2 text-[12px] font-semibold text-[#1A1A1A] transition-colors"
                >
                  <Share2 className="w-3.5 h-3.5 shrink-0" />
                  <span>Facebook</span>
                </a>
              )}

              {business.socials.instagram && (
                <a
                  href={business.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#F4F4F5] hover:bg-[#E4E4E7] px-3.5 py-2 text-[12px] font-semibold text-[#1A1A1A] transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5 shrink-0" />
                  <span>Instagram</span>
                </a>
              )}

              {business.socials.tiktok && (
                <a
                  href={business.socials.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#F4F4F5] hover:bg-[#E4E4E7] px-3.5 py-2 text-[12px] font-semibold text-[#1A1A1A] transition-colors"
                >
                  <Music2 className="w-3.5 h-3.5 shrink-0" />
                  <span>TikTok</span>
                </a>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
