import { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, Instagram } from 'lucide-react';
import { BUSINESS_INFO, IMAGES } from '../data/barbershop';

export function FinalCtaSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section className="relative py-24 sm:py-32 bg-[#101010] overflow-hidden border-b border-white/[0.08]">
      {/* Dark Cinematic Photography Backdrop */}
      <div className="absolute inset-0">
        {!imgError ? (
          <img
            src={IMAGES.beardTherapy}
            alt="Blackbeard Dublin grooming ritual with warm hot towel treatment"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-center opacity-35"
          />
        ) : (
          <div className="w-full h-full bg-[#242424]" />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#101010] via-[#101010]/75 to-[#101010]/85"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mx-auto"
        >
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C6A36B] mb-4">
            Unit 9, Liberty Corner · Dublin 1
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-white uppercase leading-[1.08] text-balance">
            YOUR NEXT LOOK STARTS HERE.
          </h2>
          <p className="mt-5 text-base sm:text-lg text-[#F2EDE3]/80 leading-relaxed max-w-xl mx-auto">
            Great grooming begins with the right experience. Book your next visit with Blackbeard.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a
              href={BUSINESS_INFO.freshaBookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 min-h-[48px] bg-[#C6A36B] text-[#101010] text-xs font-bold uppercase tracking-[0.16em] hover:bg-[#D5B582] transition-colors duration-150 whitespace-nowrap"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Your Appointment</span>
            </a>

            <a
              href={BUSINESS_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 min-h-[48px] border border-white/25 bg-[#101010]/70 backdrop-blur-sm text-white text-xs font-bold uppercase tracking-[0.16em] hover:border-[#C6A36B] hover:text-[#C6A36B] transition-colors duration-150 whitespace-nowrap"
            >
              <Instagram className="w-4 h-4 text-[#C6A36B]" />
              <span>Follow Us On Instagram</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
