import { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Calendar, Check, Clock, ExternalLink, Phone, UserCheck } from 'lucide-react';
import {
  BLACKBEARD_SERVICES,
  BUSINESS_INFO,
  DEFAULT_FRESHA_BARBERS,
  FreshaBarberProfile,
  OPENING_HOURS,
} from '../data/barbershop';

interface BookingSectionProps {
  selectedServiceId: string;
  onSelectServiceId: (id: string) => void;
  liveBarbers: FreshaBarberProfile[];
}

export function BookingSection({
  selectedServiceId,
  onSelectServiceId,
  liveBarbers,
}: BookingSectionProps) {
  const activeService = useMemo(
    () => BLACKBEARD_SERVICES.find((s) => s.id === selectedServiceId) || BLACKBEARD_SERVICES[0],
    [selectedServiceId]
  );

  const [selectedVariantId, setSelectedVariantId] = useState(activeService.variants[0]?.id || '');
  const [selectedBarber, setSelectedBarber] = useState('Any Available Barber');

  useEffect(() => {
    setSelectedVariantId(activeService.variants[0]?.id || '');
  }, [activeService]);

  const activeVariant =
    activeService.variants.find((v) => v.id === selectedVariantId) || activeService.variants[0];

  const barberOptions = liveBarbers.length > 0 ? liveBarbers : DEFAULT_FRESHA_BARBERS;

  return (
    <section
      id="booking"
      className="py-20 sm:py-28 bg-[#101010] text-white border-b border-white/[0.08]"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Explanation & Verified Hours */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-6"
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C6A36B] mb-3">
                Official Online Booking · Fresha
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white uppercase leading-[1.08] text-balance">
                BOOK YOUR CHAIR IN SECONDS.
              </h2>
              <p className="mt-4 text-sm sm:text-base text-white/75 leading-relaxed">
                Blackbeard appointments are scheduled and confirmed in real time through our
                official <strong className="text-white">Fresha</strong> booking system. Select your
                preferred service and barber below, then complete live date &amp; time selection
                directly on Fresha.
              </p>
            </div>

            <div className="border border-white/[0.1] bg-[#242424] p-6 space-y-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#C6A36B] flex items-center gap-2">
                <Clock className="w-3.5 h-3.5" />
                <span>Opening Hours · Dublin 1</span>
              </p>

              <div className="space-y-2.5">
                {OPENING_HOURS.map((row) => (
                  <div
                    key={row.day}
                    className="flex items-center justify-between py-2 border-b border-white/[0.08] text-sm"
                  >
                    <span className="font-medium text-white">{row.day}</span>
                    <span className="text-[#F2EDE3]/80 tabular-nums">{row.hours}</span>
                  </div>
                ))}
              </div>

              <p className="text-xs text-white/65 leading-relaxed pt-1">
                Prefer to speak with the shop first? Call us directly at{' '}
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="text-[#C6A36B] font-semibold hover:underline"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
                .
              </p>
            </div>
          </motion.div>

          {/* Right Column: Interactive Fresha Service & Barber Planner */}
          <div className="lg:col-span-7 border border-white/[0.1] bg-[#242424] p-6 sm:p-8 lg:p-10 space-y-7">
            {/* Step 1: Service Category */}
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#C6A36B] mb-3">
                01. Select Service Category
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {BLACKBEARD_SERVICES.map((svc) => {
                  const isActive = svc.id === activeService.id;
                  return (
                    <button
                      key={svc.id}
                      type="button"
                      onClick={() => onSelectServiceId(svc.id)}
                      className={`text-left px-4 py-3.5 border transition-colors flex items-center justify-between gap-3 ${
                        isActive
                          ? 'bg-[#C6A36B] text-[#101010] border-[#C6A36B]'
                          : 'bg-[#101010] text-white border-white/[0.1] hover:border-[#C6A36B]/60'
                      }`}
                    >
                      <div className="min-w-0">
                        <span className="block text-xs font-bold uppercase tracking-[0.12em] truncate">
                          {svc.name}
                        </span>
                        <span
                          className={`block text-xs mt-0.5 tabular-nums ${
                            isActive ? 'text-[#101010]/80' : 'text-white/60'
                          }`}
                        >
                          {svc.price} · {svc.duration}
                        </span>
                      </div>
                      {isActive && <Check className="w-4 h-4 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Specific Fresha Option (if multiple verified variants exist) */}
            {activeService.variants.length > 0 && (
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#C6A36B] mb-3">
                  02. Confirm Treatment Option &amp; Rate
                </p>
                <div className="space-y-2">
                  {activeService.variants.map((variant) => {
                    const isSelected = variant.id === activeVariant?.id;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => setSelectedVariantId(variant.id)}
                        className={`w-full text-left px-4 py-3 border transition-colors flex items-center justify-between gap-4 ${
                          isSelected
                            ? 'bg-[#101010] border-[#C6A36B] text-white'
                            : 'bg-[#101010]/60 border-white/[0.08] text-white/80 hover:border-white/25'
                        }`}
                      >
                        <div className="min-w-0">
                          <span className="block text-sm font-medium">{variant.name}</span>
                          <span className="block text-xs text-white/60 tabular-nums">
                            Duration: {variant.duration}
                          </span>
                        </div>
                        <span className="font-serif text-lg font-semibold text-[#C6A36B] tabular-nums shrink-0">
                          {variant.price}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Step 3: Preferred Barber Selection */}
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#C6A36B] mb-3 flex items-center gap-1.5">
                <UserCheck className="w-3.5 h-3.5" />
                <span>03. Barber Preference (Select Live on Fresha)</span>
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedBarber('Any Available Barber')}
                  className={`px-3.5 py-2 text-xs font-semibold border transition-colors whitespace-nowrap ${
                    selectedBarber === 'Any Available Barber'
                      ? 'bg-white text-[#101010] border-white'
                      : 'bg-[#101010] text-white/80 border-white/[0.12] hover:border-[#C6A36B]'
                  }`}
                >
                  Any Available Barber
                </button>
                {barberOptions.map((barber) => (
                  <button
                    key={barber.id}
                    type="button"
                    onClick={() => setSelectedBarber(barber.name)}
                    className={`px-3.5 py-2 text-xs font-semibold border transition-colors whitespace-nowrap ${
                      selectedBarber === barber.name
                        ? 'bg-white text-[#101010] border-white'
                        : 'bg-[#101010] text-white/80 border-white/[0.12] hover:border-[#C6A36B]'
                    }`}
                  >
                    {barber.name} · {barber.role}
                  </button>
                ))}
              </div>
            </div>

            {/* Summary & Verified Fresha Booking Launch */}
            <div className="pt-5 border-t border-white/[0.1] space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm">
                <div>
                  <span className="text-white/60">Selected on Menu: </span>
                  <strong className="text-white">{activeVariant?.name || activeService.name}</strong>
                  <span className="text-white/60"> · {selectedBarber}</span>
                </div>
                <span className="font-serif text-xl font-semibold text-[#C6A36B] tabular-nums">
                  {activeVariant?.price || activeService.price} ({activeVariant?.duration || activeService.duration})
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={BUSINESS_INFO.freshaBookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-w-[220px] inline-flex items-center justify-center gap-2.5 px-6 py-4 min-h-[48px] bg-[#C6A36B] text-[#101010] text-xs font-bold uppercase tracking-[0.16em] hover:bg-[#D5B582] transition-colors whitespace-nowrap"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Date &amp; Time on Fresha</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 px-5 py-4 min-h-[48px] border border-white/[0.16] bg-[#101010] text-white text-xs font-bold uppercase tracking-[0.14em] hover:border-[#C6A36B] hover:text-[#C6A36B] transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 text-[#C6A36B]" />
                  <span>Call Shop</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>

              <p className="text-[11px] text-white/55 leading-relaxed">
                Opens Blackbeard&apos;s verified Fresha booking portal in a new tab so you can select
                live barber availability and receive official confirmation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
