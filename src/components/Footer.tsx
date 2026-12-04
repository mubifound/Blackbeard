import { ArrowUpRight, Calendar, Instagram, MapPin, Phone } from 'lucide-react';
import { BLACKBEARD_SERVICES, BUSINESS_INFO, NAV_LINKS, OPENING_HOURS } from '../data/barbershop';
import { LegalDocumentType } from './LegalModal';

interface FooterProps {
  onBookService: (serviceId: string) => void;
  onOpenLegal: (doc: Exclude<LegalDocumentType, null>) => void;
}

export function Footer({ onBookService, onOpenLegal }: FooterProps) {
  return (
    <footer className="bg-[#101010] text-white border-t border-white/[0.08]">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand & Summary */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href="#top"
              className="inline-block font-serif text-2xl font-semibold uppercase tracking-[0.14em] text-white"
            >
              {BUSINESS_INFO.name}
            </a>
            <p className="text-sm text-white/65 leading-relaxed max-w-sm">
              Contemporary men&apos;s grooming studio at Liberty Corner, Dublin 1. Precision cuts,
              skin fades, beard therapy, and tailored care.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href={BUSINESS_INFO.freshaBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#C6A36B] hover:text-[#D5B582] transition-colors"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Book on Fresha</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-white/80 hover:text-[#C6A36B] transition-colors"
              >
                <Instagram className="w-3.5 h-3.5 text-[#C6A36B]" />
                <span>{BUSINESS_INFO.instagramHandle}</span>
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#C6A36B] mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-white/65">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="hover:text-white transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#C6A36B] mb-4">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm text-white/65">
              {BLACKBEARD_SERVICES.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onBookService(service.id)}
                    className="text-left hover:text-white transition-colors"
                  >
                    {service.name} · <span className="text-[#C6A36B]">{service.price}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Opening Hours */}
          <div className="lg:col-span-3 space-y-5">
            <div>
              <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#C6A36B] mb-4">
                Visit &amp; Contact
              </h3>
              <address className="not-italic text-sm text-white/65 space-y-1">
                <p className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#C6A36B] mt-0.5 shrink-0" />
                  <span>
                    {BUSINESS_INFO.addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </span>
                </p>
              </address>
              <a
                href={BUSINESS_INFO.phoneHref}
                className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#C6A36B] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#C6A36B] shrink-0" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </div>

            <div className="pt-3 border-t border-white/[0.08]">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-white/80 mb-2">
                Opening Hours
              </p>
              <ul className="space-y-1 text-xs text-white/65">
                {OPENING_HOURS.map((row) => (
                  <li key={row.day} className="flex justify-between gap-3">
                    <span>{row.day}</span>
                    <span className="tabular-nums">{row.hours}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-14 pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-white/60">
          <p>&copy; 2026 Blackbeard. All Rights Reserved.</p>

          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('cookies')}
              className="hover:text-white transition-colors"
            >
              Cookie Policy
            </button>
            <a
              href={BUSINESS_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#C6A36B] transition-colors"
            >
              Google Maps
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
