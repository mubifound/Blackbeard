import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { BookingSection } from './components/BookingSection';
import { GallerySection } from './components/GallerySection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ReviewsSection } from './components/ReviewsSection';
import { LocationContactSection } from './components/LocationContactSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { Footer } from './components/Footer';
import { LegalDocumentType, LegalModal } from './components/LegalModal';
import { BUSINESS_INFO, FreshaBarberProfile, VerifiedReviewItem } from './data/barbershop';

interface RawGoogleReview {
  name?: string;
  relativePublishTimeDescription?: string;
  rating?: number;
  text?: { text?: string };
  originalText?: { text?: string };
  authorAttribution?: {
    displayName?: string;
    uri?: string;
  };
  googleMapsUri?: string;
}

interface PlaceDetailsApiResponse {
  available?: boolean;
  quotaExceeded?: boolean;
  place?: {
    location?: {
      latitude?: number;
      longitude?: number;
    } | null;
    rating?: number | null;
    userRatingCount?: number | null;
    googleMapsUri?: string | null;
    reviews?: RawGoogleReview[];
  };
}

interface FreshaMenuApiResponse {
  available?: boolean;
  freshaRating?: number;
  freshaReviewCount?: number;
  barbers?: FreshaBarberProfile[];
  reviews?: VerifiedReviewItem[];
}

export default function App() {
  const [quotaExceeded, setQuotaExceeded] = useState(false);
  const [selectedServiceId, setSelectedServiceId] = useState('haircuts');
  const [mapCenter, setMapCenter] = useState(BUSINESS_INFO.defaultCenter);

  const [liveGoogleRating, setLiveGoogleRating] = useState<number | null>(null);
  const [liveGoogleReviewCount, setLiveGoogleReviewCount] = useState<number | null>(null);
  const [googleMapsUri, setGoogleMapsUri] = useState<string | null>(null);

  const [googleReviews, setGoogleReviews] = useState<VerifiedReviewItem[]>([]);
  const [freshaReviews, setFreshaReviews] = useState<VerifiedReviewItem[]>([]);
  const [freshaRating, setFreshaRating] = useState<number | null>(null);
  const [freshaReviewCount, setFreshaReviewCount] = useState<number | null>(null);
  const [liveBarbers, setLiveBarbers] = useState<FreshaBarberProfile[]>([]);

  const [legalDoc, setLegalDoc] = useState<LegalDocumentType>(null);

  useEffect(() => {
    const onQuotaExceeded = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  useEffect(() => {
    let active = true;

    async function loadPlaceDetails() {
      try {
        const res = await fetch('/api/place-details');
        const data = (await res.json()) as PlaceDetailsApiResponse;
        if (!active) return;

        if (res.status === 429 || data.quotaExceeded) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
          return;
        }

        if (data.available && data.place) {
          const { location, rating, userRatingCount, googleMapsUri: uri, reviews } = data.place;
          if (
            location &&
            typeof location.latitude === 'number' &&
            typeof location.longitude === 'number'
          ) {
            setMapCenter({ lat: location.latitude, lng: location.longitude });
          }
          if (typeof rating === 'number') setLiveGoogleRating(rating);
          if (typeof userRatingCount === 'number') setLiveGoogleReviewCount(userRatingCount);
          if (typeof uri === 'string' && uri.length > 0) setGoogleMapsUri(uri);

          if (Array.isArray(reviews) && reviews.length > 0) {
            const normalized: VerifiedReviewItem[] = reviews
              .filter((r) => Boolean(r.text?.text || r.originalText?.text))
              .map((r, idx) => ({
                id: r.name || `google-rev-${idx}`,
                source: 'Google Maps',
                author: r.authorAttribution?.displayName || 'Google Maps Reviewer',
                rating: r.rating || 5,
                dateText: r.relativePublishTimeDescription || 'Verified Google Review',
                text: r.text?.text || r.originalText?.text || '',
                authorUri: r.authorAttribution?.uri,
                linkUri: r.googleMapsUri || uri || BUSINESS_INFO.googleMapsUrl,
              }));
            setGoogleReviews(normalized);
          }
        }
      } catch {
        // Silently retain verified fallback listing details
      }
    }

    async function loadFreshaMetadata() {
      try {
        const res = await fetch('/api/fresha-menu');
        const data = (await res.json()) as FreshaMenuApiResponse;
        if (!active || !data.available) return;

        if (typeof data.freshaRating === 'number') setFreshaRating(data.freshaRating);
        if (typeof data.freshaReviewCount === 'number') {
          setFreshaReviewCount(data.freshaReviewCount);
        }
        if (Array.isArray(data.barbers) && data.barbers.length > 0) {
          setLiveBarbers(data.barbers);
        }
        if (Array.isArray(data.reviews) && data.reviews.length > 0) {
          setFreshaReviews(
            data.reviews.map((rev) => ({
              ...rev,
              linkUri: BUSINESS_INFO.freshaProfileUrl,
            }))
          );
        }
      } catch {
        // Silently use verified default Fresha baseline
      }
    }

    loadPlaceDetails();
    loadFreshaMetadata();
    return () => {
      active = false;
    };
  }, []);

  const handleBookService = useCallback((serviceId: string) => {
    setSelectedServiceId(serviceId);
    const bookingEl = document.getElementById('booking');
    if (bookingEl) {
      bookingEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const combinedVerifiedReviews: VerifiedReviewItem[] = [
    ...googleReviews,
    ...freshaReviews,
  ];

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#101010] text-white flex flex-col">
        {quotaExceeded && (
          <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
            <span>
              Google Maps Platform quota reached. If you are the app owner, visit{' '}
              <a
                href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-semibold text-amber-950 hover:text-amber-800"
              >
                maps developer site
              </a>{' '}
              for instructions to update your account.
            </span>
          </div>
        )}

        <Navbar />

        <main className="flex-1">
          <HeroSection />
          <AboutSection />
          <ServicesSection onBookService={handleBookService} />
          <BookingSection
            selectedServiceId={selectedServiceId}
            onSelectServiceId={setSelectedServiceId}
            liveBarbers={liveBarbers}
          />
          <GallerySection />
          <WhyChooseUsSection />
          <ExperienceSection />
          <ReviewsSection
            verifiedReviews={combinedVerifiedReviews}
            liveGoogleRating={liveGoogleRating}
            liveGoogleReviewCount={liveGoogleReviewCount}
            googleMapsUri={googleMapsUri}
            freshaRating={freshaRating}
            freshaReviewCount={freshaReviewCount}
          />
          <LocationContactSection mapCenter={mapCenter} />
          <FinalCtaSection />
        </main>

        <Footer onBookService={handleBookService} onOpenLegal={setLegalDoc} />

        <LegalModal activeDoc={legalDoc} onClose={() => setLegalDoc(null)} />
      </div>
    </MotionConfig>
  );
}
