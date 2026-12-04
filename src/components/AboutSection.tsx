import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, Scissors } from 'lucide-react';
import { BUSINESS_INFO, IMAGES } from '../data/barbershop';

export function AboutSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="about"
      className="py-20 sm:py-28 bg-[#101010] border-b border-white/[0.08]"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left: Professional Barbering Visual */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative overflow-hidden border border-white/[0.1] bg-[#242424] min-h-[340px]"
          >
            {!imgError ? (
              <img
                src={IMAGES.brandStory}
                alt="Blackbeard barber tailoring a gentleman haircut with precision shears in Dublin 1"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover object-center lg:absolute lg:inset-0"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                <Scissors className="w-10 h-10 text-[#C6A36B] mb-3" />
                <p className="font-serif text-xl text-white">{BUSINESS_INFO.displayName}</p>
                <p className="text-xs uppercase tracking-[0.16em] text-white/60 mt-1">
                  Liberty Corner · Dublin 1
                </p>
              </div>
            )}
          </motion.div>

          {/* Right: Editorial Brand Story & CTA */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center py-2"
          >
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C6A36B] mb-3">
              Brand Introduction · Liberty Corner, Dublin 1
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white uppercase leading-[1.1] text-balance">
              MORE THAN A BARBERSHOP.
            </h2>

            <div className="mt-7 space-y-4 text-base text-[#F2EDE3]/80 leading-relaxed">
              <p>
                At Blackbeard, grooming is about confidence, individuality and attention to detail.
              </p>
              <p>
                We believe every client deserves a personalised experience, from the first
                consultation to the finishing touches.
              </p>
              <p>
                Whether you&apos;re looking for a fresh fade, a refined beard trim or a complete
                grooming experience, our focus is on helping you look and feel your best.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#C6A36B]">
                  2 Minutes from Connolly Station
                </p>
                <p className="text-sm text-white/75 mt-1">
                  Unit 9, Liberty Corner, James Joyce Street, Mountjoy
                </p>
              </div>

              <a
                href="#booking"
                className="inline-flex items-center gap-2 px-6 py-3.5 min-h-[44px] bg-[#C6A36B] text-[#101010] text-xs font-bold uppercase tracking-[0.14em] hover:bg-[#D5B582] transition-colors whitespace-nowrap"
              >
                <span>Book Your Appointment</span>
                <ArrowDownRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
