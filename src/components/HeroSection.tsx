import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, MapPin, Phone } from 'lucide-react';
import { BUSINESS_INFO, IMAGES } from '../data/barbershop';

export function HeroSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="top"
      className="relative min-h-[90vh] flex items-end pb-16 pt-28 sm:pb-24 sm:pt-36 overflow-hidden bg-[#101010] border-b border-white/[0.08]"
    >
      {/* Full-screen Cinematic Barber Photography */}
      <div className="absolute inset-0">
        {!imgError ? (
          <img
            src={IMAGES.heroCut}
            alt="Master barber performing a precision haircut at Blackbeard in Dublin 1"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-center"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#242424] to-[#101010]" />
        )}
        {/* Dark Contrast Scrims & Subtle Warm Lighting */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#101010] via-[#101010]/70 to-[#101010]/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#101010]/90 via-[#101010]/50 to-transparent"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1280px] w-full px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          {/* Location Indicator & Telephone */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#C6A36B] mb-6"
          >
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" />
              <span>{BUSINESS_INFO.shortLocation}</span>
            </span>
            <span className="text-white/30" aria-hidden="true">
              /
            </span>
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 text-white/90 hover:text-[#C6A36B] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#C6A36B]" />
              <span>{BUSINESS_INFO.phoneDisplay}</span>
            </a>
          </motion.div>

          {/* Editorial Display Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-4xl sm:text-6xl lg:text-[4.5rem] font-semibold tracking-tight text-white uppercase leading-[1.03] text-balance"
          >
            SHARP LOOK.
            <br />
            <span className="text-[#C6A36B]">SHARPER CONFIDENCE.</span>
          </motion.h1>

          {/* Supporting Text */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 text-base sm:text-lg text-[#F2EDE3]/90 leading-relaxed max-w-xl"
          >
            Where precision meets personality. Discover professional barbering, exceptional grooming
            and a better standard of self-care at Blackbeard, Dublin.
          </motion.p>

          {/* Primary & Secondary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#booking"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 min-h-[48px] bg-[#C6A36B] text-[#101010] text-xs font-bold uppercase tracking-[0.16em] hover:bg-[#D5B582] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A36B]"
            >
              <span>Book Your Appointment</span>
              <ArrowDownRight className="w-4 h-4" />
            </a>

            <a
              href="#services"
              className="inline-flex items-center justify-center px-7 py-4 min-h-[48px] border border-white/25 bg-[#101010]/60 backdrop-blur-sm text-white text-xs font-bold uppercase tracking-[0.16em] hover:border-[#C6A36B] hover:text-[#C6A36B] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A36B]"
            >
              Explore Our Services
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
