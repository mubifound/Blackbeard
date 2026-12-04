import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/barbershop';

export type LegalDocumentType = 'privacy' | 'cookies' | null;

interface LegalModalProps {
  activeDoc: LegalDocumentType;
  onClose: () => void;
}

export function LegalModal({ activeDoc, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!activeDoc) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeDoc, onClose]);

  return (
    <AnimatePresence>
      {activeDoc && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#101010]/85 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[85vh] flex flex-col bg-[#242424] border border-white/[0.14] text-white shadow-2xl"
          >
            <div className="px-6 py-5 border-b border-white/[0.1] flex items-center justify-between gap-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#C6A36B]">
                  {BUSINESS_INFO.name} · Legal Information
                </p>
                <h2 id="legal-modal-title" className="font-serif text-2xl font-semibold text-white mt-0.5">
                  {activeDoc === 'privacy' ? 'Privacy Policy' : 'Cookie Policy'}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close legal information dialog"
                className="w-10 h-10 border border-white/[0.14] bg-[#101010] text-white hover:border-[#C6A36B] hover:text-[#C6A36B] flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-5 text-sm text-white/75 leading-relaxed">
              {activeDoc === 'privacy' ? (
                <>
                  <section>
                    <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-white mb-2">
                      1. General Contact Enquiries
                    </h3>
                    <p>
                      When you submit the general enquiry form on this site for{' '}
                      <strong className="text-white">{BUSINESS_INFO.displayName}</strong> (
                      {BUSINESS_INFO.fullAddress}), we collect your name, telephone number, email
                      address, topic, and message solely to respond to your question.
                    </p>
                  </section>

                  <section>
                    <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-white mb-2">
                      2. Online Appointment Booking via Fresha
                    </h3>
                    <p>
                      Online appointment bookings are processed externally on{' '}
                      <a
                        href={BUSINESS_INFO.freshaProfileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#C6A36B] underline hover:text-[#D5B582]"
                      >
                        Fresha
                      </a>
                      . When booking an appointment through Fresha, your reservation details are
                      subject to Fresha&apos;s privacy notice and terms.
                    </p>
                  </section>

                  <section>
                    <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-white mb-2">
                      3. Embedded Google Maps Features
                    </h3>
                    <p>
                      This site integrates Google Maps Platform features to display our Dublin 1
                      location and verified listing rating. Use of Google Maps features is subject to
                      the{' '}
                      <a
                        href="https://maps.google.com/help/terms_maps/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#C6A36B] underline hover:text-[#D5B582]"
                      >
                        Google Maps/Google Earth Additional Terms of Service
                      </a>{' '}
                      and the{' '}
                      <a
                        href="https://policies.google.com/privacy"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#C6A36B] underline hover:text-[#D5B582]"
                      >
                        Google Privacy Policy
                      </a>
                      .
                    </p>
                  </section>

                  <section>
                    <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-white mb-2">
                      4. Contact Regarding Privacy
                    </h3>
                    <p>
                      For any questions regarding your enquiry details, please call{' '}
                      <a href={BUSINESS_INFO.phoneHref} className="text-white underline hover:text-[#C6A36B]">
                        {BUSINESS_INFO.phoneDisplay}
                      </a>
                      .
                    </p>
                  </section>
                </>
              ) : (
                <>
                  <section>
                    <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-white mb-2">
                      1. Essential Functional State
                    </h3>
                    <p>
                      This website does not set cross-site advertising or behavioural profiling
                      cookies. Interactive selections such as service options and gallery filters are
                      held temporarily in browser memory during your visit.
                    </p>
                  </section>

                  <section>
                    <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-white mb-2">
                      2. Third-Party Map Services
                    </h3>
                    <p>
                      The interactive map in the Location &amp; Contact section is powered by Google
                      Maps Platform. When the map loads, Google may store or read strictly necessary
                      cookies or technical identifiers in accordance with the{' '}
                      <a
                        href="https://policies.google.com/privacy"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#C6A36B] underline hover:text-[#D5B582]"
                      >
                        Google Privacy Policy
                      </a>{' '}
                      and{' '}
                      <a
                        href="https://maps.google.com/help/terms_maps/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#C6A36B] underline hover:text-[#D5B582]"
                      >
                        Google Maps End User Terms
                      </a>
                      .
                    </p>
                  </section>

                  <section>
                    <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-white mb-2">
                      3. Managing Cookies
                    </h3>
                    <p>
                      You can manage or clear cookies at any time through your web browser settings.
                    </p>
                  </section>
                </>
              )}
            </div>

            <div className="px-6 py-4 border-t border-white/[0.1] flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 bg-[#C6A36B] text-[#101010] text-xs font-bold uppercase tracking-[0.14em] hover:bg-[#D5B582] transition-colors"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
