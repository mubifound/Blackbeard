import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, Scissors } from 'lucide-react';
import { EXPERIENCE_STORY_CHAPTERS } from '../data/barbershop';

export function ExperienceSection() {
  const [failed, setFailed] = useState<Record<string, boolean>>({});

  return (
    <section className="py-20 sm:py-28 bg-[#101010] text-white border-b border-white/[0.08]">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl"
          >
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C6A36B] mb-3">
              The Barbershop Experience
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white uppercase leading-tight text-balance">
              YOUR TIME. YOUR STYLE. YOUR EXPERIENCE.
            </h2>
          </motion.div>

          <a
            href="#booking"
            className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] border border-[#C6A36B] text-[#C6A36B] text-xs font-bold uppercase tracking-[0.14em] hover:bg-[#C6A36B] hover:text-[#101010] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Reserve Your Chair</span>
            <ArrowDownRight className="w-4 h-4" />
          </a>
        </div>

        {/* Full-Width Alternating Visual Storytelling Chapters */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {EXPERIENCE_STORY_CHAPTERS.map((chapter, idx) => {
            const imgFailed = Boolean(failed[chapter.number]);
            return (
              <motion.article
                key={chapter.number}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.5,
                  delay: Math.min(idx * 0.06, 0.24),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="border border-white/[0.1] bg-[#242424] overflow-hidden flex flex-col"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#101010]">
                  {!imgFailed ? (
                    <img
                      src={chapter.image}
                      alt={chapter.alt}
                      referrerPolicy="no-referrer"
                      onError={() => setFailed((prev) => ({ ...prev, [chapter.number]: true }))}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Scissors className="w-8 h-8 text-[#C6A36B]" />
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#242424] via-transparent to-transparent"
                  />
                </div>

                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#C6A36B]">
                      <span>Chapter {chapter.number}</span>
                      <span>{chapter.subtitle}</span>
                    </div>
                    <h3 className="mt-2 font-serif text-2xl font-semibold text-white">
                      {chapter.title}
                    </h3>
                    <p className="mt-3 text-sm text-white/75 leading-relaxed">
                      {chapter.description}
                    </p>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
