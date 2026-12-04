import { motion } from 'motion/react';
import { WHY_CHOOSE_FEATURES } from '../data/barbershop';

export function WhyChooseUsSection() {
  return (
    <section className="py-20 sm:py-28 bg-[#242424] text-white border-b border-white/[0.08]">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mb-12"
        >
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C6A36B] mb-3">
            Why Choose Blackbeard
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white uppercase leading-tight text-balance">
            DETAILS MAKE THE DIFFERENCE.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_CHOOSE_FEATURES.map((pillar, idx) => (
            <motion.div
              key={pillar.number}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="border border-white/[0.1] bg-[#101010] p-7 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <p className="font-serif text-3xl font-semibold text-[#C6A36B] tabular-nums">
                  {pillar.number}
                </p>
                <h3 className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-white">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm text-white/75 leading-relaxed">{pillar.description}</p>
              </div>

              <div className="mt-8 pt-4 border-t border-white/[0.06] text-[11px] font-bold uppercase tracking-[0.14em] text-[#C6A36B]/85">
                Blackbeard Standard
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
