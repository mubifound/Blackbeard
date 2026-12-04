import { FormEvent, useState } from 'react';
import { motion } from 'motion/react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
} from '@vis.gl/react-google-maps';
import {
  Calendar,
  CheckCircle2,
  Clock,
  Instagram,
  MapPin,
  Navigation,
  Phone,
  Send,
} from 'lucide-react';
import { BLACKBEARD_SERVICES, BUSINESS_INFO, OPENING_HOURS } from '../data/barbershop';

interface LocationContactSectionProps {
  mapCenter: { lat: number; lng: number };
}

function BlackbeardMapMarker({ position }: { position: { lat: number; lng: number } }) {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={position}
        title={BUSINESS_INFO.displayName}
        onClick={() => setInfoOpen((prev) => !prev)}
      >
        <Pin background="#C6A36B" borderColor="#101010" glyphColor="#101010" scale={1.15} />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow anchor={marker} onCloseClick={() => setInfoOpen(false)} maxWidth={260}>
          <div className="p-1 text-[#101010]">
            <p className="font-bold text-sm">{BUSINESS_INFO.displayName}</p>
            <p className="text-xs text-neutral-700 mt-0.5">{BUSINESS_INFO.fullAddress}</p>
            <a
              href={BUSINESS_INFO.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-2 text-xs font-semibold text-[#8C6D37] underline"
            >
              Get Directions
            </a>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

export function LocationContactSection({ mapCenter }: LocationContactSectionProps) {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Haircuts');
  const [message, setMessage] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setSubmittedRef(null);

    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setFormError('Please enter your full name (at least 2 characters).');
      return;
    }
    if (!/^[+0-9()\-\s]{7,30}$/.test(trimmedPhone)) {
      setFormError('Please enter a valid contact phone number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError('Please enter a valid email address.');
      return;
    }
    if (trimmedMessage.length < 5) {
      setFormError('Please write a brief message or question.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          phone: trimmedPhone,
          email: trimmedEmail,
          topic,
          message: trimmedMessage,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        referenceId?: string;
        message?: string;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setFormError(data.error || 'Unable to send message. Please call +353 83 088 2425.');
        return;
      }

      setSubmittedRef(data.referenceId || 'SENT');
      setSubmittedMessage(
        data.message ||
          'Message received. For confirmed booking slots, please book directly on Fresha.'
      );
      setName('');
      setPhone('');
      setEmail('');
      setMessage('');
    } catch {
      setFormError('Network error sending message. Please call +353 83 088 2425.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-28 bg-[#101010] border-b border-white/[0.08]">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mb-12"
        >
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C6A36B] mb-3">
            Location &amp; Contact · Dublin 1
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white uppercase leading-tight">
            FIND YOUR NEXT BARBER.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Address, Phone, Hours & Interactive Google Map */}
          <div className="lg:col-span-6 space-y-6">
            <div className="border border-white/[0.1] bg-[#242424] p-6 sm:p-8 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#C6A36B] flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Address</span>
                  </p>
                  <address className="mt-2.5 not-italic text-sm sm:text-base text-white leading-relaxed">
                    <strong className="font-semibold">{BUSINESS_INFO.displayName}</strong>
                    <br />
                    {BUSINESS_INFO.addressLines.map((line) => (
                      <span key={line} className="block text-white/75">
                        {line}
                      </span>
                    ))}
                  </address>
                </div>

                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#C6A36B] flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5" />
                    <span>Telephone</span>
                  </p>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="mt-2.5 inline-block text-lg sm:text-xl font-serif font-semibold text-white hover:text-[#C6A36B] transition-colors"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>

                  <div className="mt-5 flex flex-wrap gap-2.5">
                    <a
                      href={BUSINESS_INFO.directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] bg-[#C6A36B] text-[#101010] text-xs font-bold uppercase tracking-[0.14em] hover:bg-[#D5B582] transition-colors whitespace-nowrap"
                    >
                      <Navigation className="w-3.5 h-3.5" />
                      <span>Get Directions</span>
                    </a>

                    <a
                      href={BUSINESS_INFO.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] border border-white/20 bg-[#101010] text-white text-xs font-bold uppercase tracking-[0.14em] hover:border-[#C6A36B] hover:text-[#C6A36B] transition-colors whitespace-nowrap"
                    >
                      <Instagram className="w-3.5 h-3.5 text-[#C6A36B]" />
                      <span>Instagram</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Opening Hours & Direct Booking Button */}
              <div className="pt-6 border-t border-white/[0.1] space-y-4">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#C6A36B] flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Opening Hours</span>
                </p>

                <div className="space-y-2">
                  {OPENING_HOURS.map((row) => (
                    <div
                      key={row.day}
                      className="flex items-center justify-between py-1.5 border-b border-white/[0.06] text-xs sm:text-sm"
                    >
                      <span className="font-medium text-white">{row.day}</span>
                      <span className="text-white/75 tabular-nums">{row.hours}</span>
                    </div>
                  ))}
                </div>

                <a
                  href={BUSINESS_INFO.freshaBookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[44px] bg-white text-[#101010] text-xs font-bold uppercase tracking-[0.16em] hover:bg-[#C6A36B] transition-colors"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Appointment on Fresha</span>
                </a>
              </div>
            </div>

            {/* Interactive Google Map Container (Explicit Height per CF2) */}
            <div className="border border-white/[0.1] bg-[#242424] overflow-hidden">
              <div className="w-full h-[340px] sm:h-[380px] relative">
                {apiKey ? (
                  <APIProvider apiKey={apiKey} language="en" region="IE">
                    <GoogleMap
                      defaultCenter={mapCenter}
                      center={mapCenter}
                      defaultZoom={16}
                      mapId="DEMO_MAP_ID"
                      gestureHandling="cooperative"
                      internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                      style={{ width: '100%', height: '100%' }}
                    >
                      <BlackbeardMapMarker position={mapCenter} />
                    </GoogleMap>
                  </APIProvider>
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#242424]">
                    <MapPin className="w-8 h-8 text-[#C6A36B] mb-2" />
                    <p className="font-serif text-lg text-white">{BUSINESS_INFO.displayName}</p>
                    <p className="text-xs text-white/70 mt-1">{BUSINESS_INFO.fullAddress}</p>
                    <a
                      href={BUSINESS_INFO.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 px-4 py-2 bg-[#C6A36B] text-[#101010] text-xs font-bold uppercase tracking-[0.14em]"
                    >
                      Open in Google Maps
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Accessible General Enquiry Form */}
          <div className="lg:col-span-6 border border-white/[0.1] bg-[#242424] p-6 sm:p-8 lg:p-10">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#C6A36B] mb-2">
              Direct Contact
            </p>
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-white">
              Send a General Enquiry
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-white/70 leading-relaxed">
              Have a question about keratin smoothing, colour consultation, or group grooming? Send
              a message below. For live appointment slots and instant confirmation, always use{' '}
              <a
                href={BUSINESS_INFO.freshaBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#C6A36B] underline"
              >
                Fresha online booking
              </a>
              .
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
              <div>
                <label
                  htmlFor="bb-enquiry-name"
                  className="block text-[11px] font-bold uppercase tracking-[0.14em] text-white/90 mb-2"
                >
                  Full Name *
                </label>
                <input
                  id="bb-enquiry-name"
                  type="text"
                  required
                  maxLength={100}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full min-h-[44px] px-4 py-2.5 bg-[#101010] border border-white/[0.14] text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#C6A36B]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="bb-enquiry-phone"
                    className="block text-[11px] font-bold uppercase tracking-[0.14em] text-white/90 mb-2"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="bb-enquiry-phone"
                    type="tel"
                    required
                    maxLength={32}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+353 ..."
                    className="w-full min-h-[44px] px-4 py-2.5 bg-[#101010] border border-white/[0.14] text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#C6A36B]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="bb-enquiry-email"
                    className="block text-[11px] font-bold uppercase tracking-[0.14em] text-white/90 mb-2"
                  >
                    Email Address *
                  </label>
                  <input
                    id="bb-enquiry-email"
                    type="email"
                    required
                    maxLength={120}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full min-h-[44px] px-4 py-2.5 bg-[#101010] border border-white/[0.14] text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#C6A36B]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="bb-enquiry-topic"
                  className="block text-[11px] font-bold uppercase tracking-[0.14em] text-white/90 mb-2"
                >
                  Topic / Service
                </label>
                <select
                  id="bb-enquiry-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full min-h-[44px] px-4 py-2.5 bg-[#101010] border border-white/[0.14] text-sm text-white focus:outline-none focus:border-[#C6A36B]"
                >
                  {BLACKBEARD_SERVICES.map((svc) => (
                    <option key={svc.id} value={svc.name}>
                      {svc.name}
                    </option>
                  ))}
                  <option value="General Question">General Question</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="bb-enquiry-message"
                  className="block text-[11px] font-bold uppercase tracking-[0.14em] text-white/90 mb-2"
                >
                  Message *
                </label>
                <textarea
                  id="bb-enquiry-message"
                  rows={4}
                  required
                  maxLength={1000}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How can our team help you?"
                  className="w-full px-4 py-3 bg-[#101010] border border-white/[0.14] text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#C6A36B] resize-y"
                />
              </div>

              {formError && (
                <div
                  role="alert"
                  className="border border-red-400/50 bg-red-950/40 px-4 py-3 text-xs sm:text-sm text-red-200"
                >
                  {formError}
                </div>
              )}

              {submittedRef && submittedMessage && (
                <div
                  role="status"
                  className="border border-[#C6A36B] bg-[#101010] p-4 flex items-start gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#C6A36B] mt-0.5 shrink-0" />
                  <div className="text-xs sm:text-sm text-white/90 leading-relaxed">
                    <p className="font-bold text-[#C6A36B] uppercase tracking-[0.12em]">
                      Enquiry Reference: {submittedRef}
                    </p>
                    <p className="mt-1">{submittedMessage}</p>
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 min-h-[48px] bg-[#C6A36B] text-[#101010] text-xs font-bold uppercase tracking-[0.16em] hover:bg-[#D5B582] disabled:opacity-60 transition-colors duration-150"
              >
                <Send className="w-4 h-4" />
                <span>{submitting ? 'Sending Message...' : 'Send General Enquiry'}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
