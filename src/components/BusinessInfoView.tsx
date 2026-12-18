import React from 'react';
import {
  Clock,
  CreditCard,
  ExternalLink,
  Instagram,
  MapPin,
  MessageCircle,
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
      </header>

      <div className="p-4 space-y-4">
        {/* PWA Install Action */}
        <PWAInstallButton />

        {/* Schedule & Location */}
        <section className="rounded-2xl bg-white border border-[#E4E4E7] p-4 space-y-3.5">
          <h2 className="text-[15px] font-bold text-[#1A1A1A]">Horarios y Ubicación en Jaén</h2>

          <div className="flex items-start gap-3">
            <Clock className="w-4 h-4 text-[#F96316] mt-0.5 shrink-0" />
            <div className="text-[13px]">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-[#1A1A1A]">{business.schedule.days}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                    openStatus.isOpen
                      ? 'bg-[#DCFCE7] text-[#16A34A]'
                      : 'bg-[#FEE2E2] text-[#DC2626]'
                  }`}
                >
                  {openStatus.label}
                </span>
              </div>
              <p className="text-[#71717A] mt-0.5">{business.schedule.hours}</p>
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
                className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-[#F4F4F5] hover:bg-[#E4E4E7] px-3 py-1.5 text-[12px] font-semibold text-[#1A1A1A] transition-colors"
              >
                <span>Abrir en Google Maps</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </section>

        {/* Delivery Coverage */}
        <section className="rounded-2xl bg-white border border-[#E4E4E7] p-4 space-y-2.5">
          <h2 className="text-[15px] font-bold text-[#1A1A1A]">Tarifas de Delivery en Jaén</h2>
          <div className="divide-y divide-[#E4E4E7]/60">
            <div className="py-2 flex items-center justify-between text-[12.5px]">
              <span className="text-[#52525B] pr-2">Recojo en tienda física</span>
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
        <section className="rounded-2xl bg-white border border-[#E4E4E7] p-4 space-y-3">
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

          <div className="border-t border-[#E4E4E7]/70 pt-3 flex flex-wrap gap-2">
            <a
              href={`https://wa.me/${business.whatsappPhone}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#DCFCE7] px-3.5 py-2 text-[12.5px] font-semibold text-[#16A34A]"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Directo</span>
            </a>

            {business.socials.instagram && (
              <a
                href={business.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#F4F4F5] px-3.5 py-2 text-[12.5px] font-semibold text-[#1A1A1A]"
              >
                <Instagram className="w-4 h-4" />
                <span>Instagram</span>
              </a>
            )}

            {business.socials.facebook && (
              <a
                href={business.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#F4F4F5] px-3.5 py-2 text-[12.5px] font-semibold text-[#1A1A1A]"
              >
                <Share2 className="w-4 h-4" />
                <span>Facebook</span>
              </a>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};
