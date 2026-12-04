import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, Phone, X } from 'lucide-react';
import { BUSINESS_INFO, NAV_LINKS } from '../data/barbershop';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 inset-x-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#101010]/95 backdrop-blur-md border-b border-white/[0.08]'
          : 'bg-[#101010]/85 backdrop-blur-sm border-b border-white/[0.04]'
      }`}
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="font-serif text-xl sm:text-2xl font-semibold tracking-[0.14em] uppercase text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6A36B]"
        >
          {BUSINESS_INFO.name}
        </a>

        {/* Zone 2: Clean Editorial Navigation Links */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-bold uppercase tracking-[0.16em] text-white/75 hover:text-[#C6A36B] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6A36B]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Hamburger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#booking"
            className="hidden lg:inline-flex items-center justify-center px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] bg-[#C6A36B] text-[#101010] hover:bg-[#D5B582] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A36B]"
          >
            Book Appointment
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 border border-white/[0.14] bg-[#242424] text-white hover:border-[#C6A36B] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#C6A36B]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden border-t border-white/[0.08] bg-[#101010]"
          >
            <div className="mx-auto max-w-[1280px] px-4 py-5 flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="min-h-[44px] px-3 flex items-center text-xs font-bold uppercase tracking-[0.16em] text-white/90 hover:text-[#C6A36B] hover:bg-[#242424] transition-colors"
                >
                  {link.label}
                </a>
              ))}

              <div className="mt-3 pt-4 border-t border-white/[0.08] flex flex-col gap-2.5">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="min-h-[44px] px-4 flex items-center justify-center gap-2 border border-white/[0.14] text-xs font-bold uppercase tracking-[0.14em] text-white hover:border-[#C6A36B]"
                >
                  <Phone className="w-4 h-4 text-[#C6A36B]" />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </a>
                <a
                  href="#booking"
                  onClick={() => setMobileOpen(false)}
                  className="min-h-[44px] px-4 flex items-center justify-center bg-[#C6A36B] text-[#101010] text-xs font-bold uppercase tracking-[0.14em]"
                >
                  Book Appointment
                </a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
