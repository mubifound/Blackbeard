import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Clock, Scissors } from 'lucide-react';
import {
  ADDITIONAL_FRESHA_SERVICES,
  BLACKBEARD_SERVICES,
  BUSINESS_INFO,
  BarberService,
} from '../data/barbershop';

interface ServicesSectionProps {
  onBookService: (serviceId: string) => void;
}

function ServiceCard({
  service,
  index,
  onBookService,
}: {
  service: BarberService;
  index: number;
  onBookService: (serviceId: string) => void;
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.45,
        delay: Math.min(index * 0.05, 0.25),
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group bg-white border border-[#101010]/12 flex flex-col justify-between overflow-hidden hover:border-[#101010]/35 transition-colors duration-200"
    >
      <div>
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#242424] border-b border-[#101010]/10">
          {!imgError ? (
            <img
              src={service.image}
              alt={service.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#242424]">
              <Scissors className="w-8 h-8 text-[#C6A36B] mb-2" />
              <p className="font-serif text-lg text-white">{service.name}</p>
            </div>
          )}
        </div>

        <div className="p-6 sm:p-7">
          <div className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#7A5E34] mb-2.5">
            <span>{service.code}</span>
            <span className="inline-flex items-center gap-1 tabular-nums">
              <Clock className="w-3 h-3" />
              <span>{service.duration}</span>
            </span>
          </div>

          <div className="flex items-baseline justify-between gap-3">
            <h3 className="font-serif text-2xl font-semibold text-[#101010]">{service.name}</h3>
            <span className="font-serif text-xl font-semibold text-[#101010] tabular-nums shrink-0">
              {service.price}
            </span>
          </div>

          <p className="mt-2.5 text-sm sm:text-[15px] text-[#3F3D38] leading-relaxed">
            {service.description}
          </p>
        </div>
      </div>

      <div className="px-6 sm:px-7 pb-6 sm:pb-7 pt-4 border-t border-[#101010]/10 flex items-center justify-between gap-4">
        <span className="text-xs font-medium text-[#5A5751] truncate">
          Fresha Menu: {service.freshaLabel}
        </span>

        <button
          type="button"
          onClick={() => onBookService(service.id)}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[40px] bg-[#101010] text-white text-xs font-bold uppercase tracking-[0.14em] hover:bg-[#C6A36B] hover:text-[#101010] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#101010]"
        >
          <span>Book Now</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </motion.article>
  );
}

export function ServicesSection({ onBookService }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="py-20 sm:py-28 bg-[#F2EDE3] text-[#101010] border-b border-[#101010]/12"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#7A5E34] mb-3">
              Verified Fresha Service Menu
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#101010] uppercase leading-tight text-balance">
              THE BLACKBEARD EXPERIENCE.
            </h2>
          </motion.div>

          <p className="text-sm text-[#3F3D38] max-w-md leading-relaxed">
            Pricing and durations below match Blackbeard&apos;s live Fresha booking menu in Dublin 1.
            Select any service to configure and book your appointment online.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BLACKBEARD_SERVICES.map((service, index) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={index}
              onBookService={onBookService}
            />
          ))}
        </div>

        {/* Additional Verified Fresha Add-ons & Specialist Services */}
        <div className="mt-12 bg-white border border-[#101010]/12 p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-[#101010]/10">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#7A5E34]">
                Additional Fresha Menu Services
              </p>
              <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#101010] mt-1">
                Specialist Grooming, Colour &amp; Finishing
              </h3>
            </div>
            <a
              href={BUSINESS_INFO.freshaBookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#101010] hover:text-[#7A5E34] transition-colors whitespace-nowrap"
            >
              <span>Full Menu on Fresha</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-3">
            {ADDITIONAL_FRESHA_SERVICES.map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between gap-4 py-2.5 border-b border-[#101010]/8 text-sm"
              >
                <div>
                  <span className="font-medium text-[#101010]">{item.name}</span>
                  <span className="block text-xs text-[#5A5751] tabular-nums">{item.duration}</span>
                </div>
                <span className="font-serif font-semibold text-[#101010] tabular-nums shrink-0">
                  {item.price}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
