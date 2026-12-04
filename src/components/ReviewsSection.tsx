import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { BUSINESS_INFO, VerifiedReviewItem } from '../data/barbershop';

interface ReviewsSectionProps {
  verifiedReviews: VerifiedReviewItem[];
  liveGoogleRating?: number | null;
  liveGoogleReviewCount?: number | null;
  googleMapsUri?: string | null;
  freshaRating?: number | null;
  freshaReviewCount?: number | null;
}

const VERIFIED_THEMES = [
  'Friendly staff',
  'Clean environment',
  'Professional service',
  'Quality beard grooming',
  'Attention to detail',
];

export function ReviewsSection({
  verifiedReviews,
  liveGoogleRating,
  liveGoogleReviewCount,
  googleMapsUri,
  freshaRating,
  freshaReviewCount,
}: ReviewsSectionProps) {
  const [slideIndex, setSlideIndex] = useState(0);

  const hasReviews = verifiedReviews.length > 0;
  const totalSlides = hasReviews ? verifiedReviews.length : 1;
  const safeIndex = slideIndex % totalSlides;

  const displayGoogleRating = liveGoogleRating ?? BUSINESS_INFO.googleRating;
  const displayGoogleReviewsText = liveGoogleReviewCount
    ? `${liveGoogleReviewCount.toLocaleString()} Google Reviews`
    : `${BUSINESS_INFO.googleReviewRange} Google Reviews`;

  const mapsLink = googleMapsUri || BUSINESS_INFO.googleMapsUrl;

  const handlePrev = () => {
    setSlideIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const handleNext = () => {
    setSlideIndex((prev) => (prev + 1) % totalSlides);
  };

  const activeReview = hasReviews ? verifiedReviews[safeIndex] : null;

  return (
    <section
      id="reviews"
      className="py-20 sm:py-28 bg-[#F2EDE3] text-[#101010] border-b border-[#101010]/12"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Rating & Authentic Themes */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#7A5E34] mb-3">
              Verified Client Feedback
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#101010] uppercase leading-tight text-balance">
              TRUST BUILT ONE CUT AT A TIME.
            </h2>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <div
                className="flex items-center gap-1"
                aria-label={`${displayGoogleRating} out of 5 stars on Google`}
              >
                {[0, 1, 2, 3, 4].map((idx) => (
                  <Star key={idx} className="w-5 h-5 fill-[#C6A36B] text-[#C6A36B]" />
                ))}
              </div>
              <span className="text-sm font-bold uppercase tracking-[0.12em] text-[#101010] tabular-nums">
                {displayGoogleRating} / 5 Google Rating · {displayGoogleReviewsText}
              </span>
            </div>

            {freshaRating && freshaReviewCount && (
              <p className="mt-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#7A5E34] tabular-nums">
                Fresha Verified Score: {freshaRating.toFixed(1)} / 5 across{' '}
                {freshaReviewCount.toLocaleString()} reviews
              </p>
            )}

            <div className="mt-5 pt-5 border-t border-[#101010]/12">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#5A5751] mb-2">
                Recurring Client Feedback Themes
              </p>
              <p className="text-sm text-[#3F3D38] leading-relaxed">
                {VERIFIED_THEMES.join(' · ')}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-4 min-h-[48px] bg-[#101010] text-white text-xs font-bold uppercase tracking-[0.16em] hover:bg-[#C6A36B] hover:text-[#101010] transition-colors duration-150 whitespace-nowrap"
              >
                <span>Read Google Reviews</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href={BUSINESS_INFO.freshaProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-4 min-h-[48px] border border-[#101010]/25 bg-white text-[#101010] text-xs font-bold uppercase tracking-[0.14em] hover:border-[#101010] transition-colors whitespace-nowrap"
              >
                <span>Fresha Profile</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Live Authentic Reviews Carousel */}
          <div className="lg:col-span-7">
            <div className="bg-[#101010] text-white border border-[#101010] p-7 sm:p-10 min-h-[320px] flex flex-col justify-between">
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-white/[0.1]">
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#C6A36B]">
                  {activeReview
                    ? `Verified ${activeReview.source} Review`
                    : 'Verified Rating Summary'}
                </span>
                <span className="text-xs font-bold text-white/60 tabular-nums">
                  {String(safeIndex + 1).padStart(2, '0')} /{' '}
                  {String(totalSlides).padStart(2, '0')}
                </span>
              </div>

              <div className="py-6 flex-1 flex items-center">
                <AnimatePresence mode="wait">
                  {activeReview ? (
                    <motion.div
                      key={activeReview.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                      className="w-full"
                    >
                      <div className="flex items-center gap-1 mb-4">
                        {Array.from({ length: activeReview.rating }).map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-[#C6A36B] text-[#C6A36B]" />
                        ))}
                        <span className="ml-2 text-xs text-white/60">· {activeReview.dateText}</span>
                      </div>

                      <p className="font-serif text-xl sm:text-2xl text-white leading-relaxed line-clamp-5">
                        &ldquo;{activeReview.text}&rdquo;
                      </p>

                      <div className="mt-6 flex items-center justify-between gap-4 pt-4 border-t border-white/[0.08]">
                        <div>
                          {activeReview.authorUri ? (
                            <a
                              href={activeReview.authorUri}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-sm font-semibold text-white hover:text-[#C6A36B] transition-colors"
                            >
                              {activeReview.author}
                            </a>
                          ) : (
                            <p className="text-sm font-semibold text-white">{activeReview.author}</p>
                          )}
                          <p className="text-[11px] uppercase tracking-[0.12em] text-white/60 mt-0.5">
                            {activeReview.serviceNote || `${activeReview.source} Verified Client`}
                          </p>
                        </div>

                        {activeReview.linkUri && (
                          <a
                            href={activeReview.linkUri}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs font-bold uppercase tracking-[0.12em] text-[#C6A36B] hover:underline whitespace-nowrap"
                          >
                            View Original
                          </a>
                        )}
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="fallback-summary"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                      className="w-full"
                    >
                      <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-white">
                        {displayGoogleRating} / 5 on Google Maps
                      </h3>
                      <p className="mt-4 text-sm sm:text-base text-white/75 leading-relaxed max-w-xl">
                        Rated by {displayGoogleReviewsText} in Dublin 1. Read verified client
                        feedback directly on Google Maps or Blackbeard&apos;s official Fresha
                        booking profile.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Carousel Controls */}
              <div className="pt-5 border-t border-white/[0.1] flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  {Array.from({ length: totalSlides }).map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSlideIndex(idx)}
                      aria-label={`Show review ${idx + 1}`}
                      className={`h-1.5 transition-all duration-150 ${
                        idx === safeIndex ? 'w-8 bg-[#C6A36B]' : 'w-3 bg-white/25 hover:bg-white/50'
                      }`}
                    />
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous review"
                    className="w-10 h-10 border border-white/15 bg-[#242424] flex items-center justify-center text-white hover:border-[#C6A36B] hover:text-[#C6A36B] transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next review"
                    className="w-10 h-10 border border-white/15 bg-[#242424] flex items-center justify-center text-white hover:border-[#C6A36B] hover:text-[#C6A36B] transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
