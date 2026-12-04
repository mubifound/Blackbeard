export const IMAGES = {
  heroCut: '/src/assets/images/blackbeard_hero_cut_1796365386253.jpg',
  brandStory: '/src/assets/images/blackbeard_brand_story_1796365387143.jpg',
  skinFade: '/src/assets/images/blackbeard_skin_fade_1796365387073.jpg',
  beardTherapy: '/src/assets/images/blackbeard_beard_therapy_1796365387664.jpg',
  hairTreatment: '/src/assets/images/blackbeard_hair_treatment_1796365387887.jpg',
  interiorLounge: '/src/assets/images/blackbeard_interior_lounge_1796365388983.jpg',
};

export const BUSINESS_INFO = {
  name: 'BLACKBEARD',
  displayName: 'Blackbeard',
  category: 'Barbershop',
  shortLocation: 'DUBLIN 1 · IRELAND',
  addressLines: [
    'Liberty Corner, Unit 9,',
    'James Joyce Street, Mountjoy,',
    'Dublin 1, D01 K7N1, Ireland.',
  ],
  fullAddress: 'Liberty Corner, Unit 9, James Joyce Street, Mountjoy, Dublin 1, D01 K7N1, Ireland',
  phoneDisplay: '+353 83 088 2425',
  phoneHref: 'tel:+353830882425',
  instagramUrl: 'https://www.instagram.com/blackbeardireland/',
  instagramHandle: '@blackbeardireland',
  freshaProfileUrl:
    'https://www.fresha.com/a/blackbeard-barbershop-dublin-9-james-joyce-street-rylp82hz',
  freshaBookingUrl:
    'https://www.fresha.com/a/blackbeard-barbershop-dublin-9-james-joyce-street-rylp82hz/booking?menu=true',
  googleRating: 4.7,
  googleReviewRange: '301–302',
  googleReviewCountFallback: 302,
  googleMapsUrl: 'https://maps.app.goo.gl/yssRvWF1SRxKR3Ao9',
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Blackbeard,+Liberty+Corner,+Unit+9,+James+Joyce+Street,+Mountjoy,+Dublin+1,+D01+K7N1,+Ireland',
  defaultCenter: { lat: 53.3522, lng: -6.2528 },
};

export interface OpeningHourRow {
  day: string;
  hours: string;
}

export const OPENING_HOURS: OpeningHourRow[] = [
  { day: 'Monday – Saturday', hours: '10:00 AM – 7:00 PM' },
  { day: 'Sunday', hours: '11:00 AM – 5:00 PM' },
];

export interface ServiceVariant {
  id: string;
  name: string;
  duration: string;
  price: string;
}

export interface BarberService {
  id: string;
  code: string;
  name: string;
  freshaLabel: string;
  description: string;
  price: string;
  duration: string;
  image: string;
  imageAlt: string;
  variants: ServiceVariant[];
}

// All prices and durations verified directly from BlackBeard Barbershop's official Fresha booking menu.
export const BLACKBEARD_SERVICES: BarberService[] = [
  {
    id: 'haircuts',
    code: 'SERVICE 01',
    name: 'Haircuts',
    freshaLabel: 'Haircut',
    description:
      'Professional haircuts tailored to individual style and preference, including classic clipper and scissor cuts.',
    price: 'from €30',
    duration: '45min – 1hour',
    image: IMAGES.brandStory,
    imageAlt: 'Barber crafting a tailored gentleman haircut with precision steel shears',
    variants: [
      { id: '26584974', name: 'Haircut', duration: '45min', price: '€30' },
      { id: '26584975', name: 'Only Scissors Haircut', duration: '1hour', price: '€45' },
    ],
  },
  {
    id: 'skin-taper-fades',
    code: 'SERVICE 02',
    name: 'Skin & Taper Fades',
    freshaLabel: 'Haircut (Skin / Taper Fade)',
    description:
      'Clean blending, precision detailing and modern finishes booked through our Haircut service on Fresha.',
    price: 'from €30',
    duration: '45min – 1hour',
    image: IMAGES.skinFade,
    imageAlt: 'Studio portrait showing a seamless skin fade and sharp neckline detail',
    variants: [
      { id: '26584974-fade', name: 'Haircut (Skin / Taper Fade)', duration: '45min', price: '€30' },
    ],
  },
  {
    id: 'beard-trimming',
    code: 'SERVICE 03',
    name: 'Beard Trimming',
    freshaLabel: 'Beard Trim',
    description:
      'Professional beard shaping, detailing and grooming for crisp lines and balanced proportions.',
    price: '€25',
    duration: '25min',
    image: IMAGES.heroCut,
    imageAlt: 'Master barber performing precision haircut and beard grooming in studio lighting',
    variants: [
      { id: '26584976', name: 'Beard Trim', duration: '25min', price: '€25' },
    ],
  },
  {
    id: 'beard-therapy',
    code: 'SERVICE 04',
    name: 'Beard Therapy',
    freshaLabel: 'Beard Therapy (Hot Towel + Facial Cleaning + Massage)',
    description:
      'A relaxing grooming experience featuring hot towel treatment, facial cleansing and massage as confirmed on our Fresha menu.',
    price: '€35',
    duration: '45min',
    image: IMAGES.beardTherapy,
    imageAlt: 'Warm hot towel beard therapy treatment with soothing steam in leather chair',
    variants: [
      {
        id: 'beard-therapy-std',
        name: 'Beard Therapy (Hot Towel + Facial Cleaning + Massage)',
        duration: '45min',
        price: '€35',
      },
    ],
  },
  {
    id: 'hair-treatments',
    code: 'SERVICE 05',
    name: 'Hair Treatments',
    freshaLabel: 'Hydration & Keratin Treatments',
    description:
      'Additional hair care and smoothing options including Hydration Treatment and Keratin Treatment.',
    price: 'from €15',
    duration: '20min – 2h 15min',
    image: IMAGES.hairTreatment,
    imageAlt: 'Precision Japanese shears, straight razor, hair serum dropper, and clay on slate',
    variants: [
      { id: 'hyd-1', name: 'Hydration Treatment', duration: '20min', price: '€15' },
      { id: 'ker-1', name: 'Keratin Treatment (Short Length)', duration: '1hour', price: '€65' },
      { id: 'ker-2', name: 'Keratin Treatment (Medium Length)', duration: '1h 15min', price: '€80' },
      { id: 'ker-3', name: 'Keratin Treatment (Long Length)', duration: '1h 30min', price: '€95' },
      {
        id: 'hk-1',
        name: 'Haircut + Keratin Treatment (Short Length)',
        duration: '1h 45min',
        price: '€80',
      },
    ],
  },
  {
    id: 'combined-grooming',
    code: 'SERVICE 06',
    name: 'Combined Grooming',
    freshaLabel: 'Haircut & Beard',
    description:
      'Complete haircut and beard grooming packages pairing tailored hair styling with Beard Trim or Beard Therapy.',
    price: 'from €45',
    duration: '1h 10min – 1h 25min',
    image: IMAGES.interiorLounge,
    imageAlt: 'Blackbeard contemporary industrial Dublin 1 barbershop chairs and brass mirrors',
    variants: [
      { id: '26584994', name: 'Haircut & Beard Trim', duration: '1h 10min', price: '€45' },
      {
        id: '26584993',
        name: 'Haircut & Beard Therapy (Hot Towel + Facial Cleaning + Massage)',
        duration: '1h 25min',
        price: '€55',
      },
      {
        id: '29215714',
        name: 'Only Scissors Haircut & Beard Trim',
        duration: '1h 25min',
        price: '€60',
      },
    ],
  },
];

export interface AdditionalFreshaService {
  name: string;
  duration: string;
  price: string;
}

export const ADDITIONAL_FRESHA_SERVICES: AdditionalFreshaService[] = [
  { name: 'Eyebrow Trim & Shape', duration: '10min', price: '€10' },
  { name: 'Hair Removal (Ears & Nose)', duration: '15min', price: '€15' },
  { name: 'Haircut + Hydration Treatment', duration: '1hour', price: '€45' },
  { name: 'Haircut + Beard Therapy + Hydration Treatment', duration: '1h 35min', price: '€70' },
  { name: 'Color or Bleach Full Head (Short hair only)', duration: '2h 30min – 3hours', price: 'from €100' },
  { name: 'Highlights (Short hair only)', duration: '2h 45min – 3h 25min', price: 'from €120' },
  { name: 'Women – Wash, Scissors Haircut & Blow Dry', duration: '1h 20min', price: '€60' },
];

export type GalleryCategory =
  | 'All'
  | 'Skin Fades'
  | 'Taper & Classic'
  | 'Beard Detailing'
  | 'Hair Styling'
  | 'Shop Atmosphere';

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Skin Fades',
  'Taper & Classic',
  'Beard Detailing',
  'Hair Styling',
  'Shop Atmosphere',
];

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  caption: string;
  image: string;
  alt: string;
  spanClass: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'bb-skin-fade',
    title: 'Precision Skin Fade Blending',
    category: 'Skin Fades',
    caption: 'Illustrative editorial visual — view authentic Blackbeard cuts on @blackbeardireland',
    image: IMAGES.skinFade,
    alt: 'Studio portrait highlighting a seamless skin fade gradient and clean neckline',
    spanClass: 'md:col-span-2 md:row-span-2',
  },
  {
    id: 'bb-classic-taper',
    title: 'Scissor Work & Taper Detailing',
    category: 'Taper & Classic',
    caption: 'Illustrative editorial visual — tailored scissor work and balanced proportions',
    image: IMAGES.brandStory,
    alt: 'Barber working with precision steel shears and comb on tailored hair',
    spanClass: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'bb-beard-therapy',
    title: 'Hot Towel Beard Therapy',
    category: 'Beard Detailing',
    caption: 'Illustrative editorial visual — hot towel treatment, facial cleansing & beard detailing',
    image: IMAGES.beardTherapy,
    alt: 'Barber applying a soothing hot towel beard treatment inside leather chair',
    spanClass: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'bb-clipper-precision',
    title: 'Clipper & Fade Craftsmanship',
    category: 'Hair Styling',
    caption: 'Illustrative editorial visual — precision detailing under warm studio lighting',
    image: IMAGES.heroCut,
    alt: 'Barber crafting a precision fade in a contemporary industrial Dublin barbershop',
    spanClass: 'md:col-span-2 md:row-span-1',
  },
  {
    id: 'bb-interior-lounge',
    title: 'Dublin 1 Barbershop Interior',
    category: 'Shop Atmosphere',
    caption: 'Illustrative editorial visual — Liberty Corner atmosphere near Mountjoy & Connolly',
    image: IMAGES.interiorLounge,
    alt: 'Contemporary industrial barbershop interior with matte black chairs and brass mirrors',
    spanClass: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'bb-grooming-tools',
    title: 'Grooming & Hair Care Craft',
    category: 'Hair Styling',
    caption: 'Illustrative editorial visual — Japanese shears, straight razor & hair treatment essentials',
    image: IMAGES.hairTreatment,
    alt: 'Japanese barber shears, straight razor, hair serum, and styling clay on honed slate',
    spanClass: 'md:col-span-1 md:row-span-1',
  },
];

export const WHY_CHOOSE_FEATURES = [
  {
    number: '01',
    title: 'PERSONALISED SERVICE',
    description: 'Every customer has a different style. Focus on listening and understanding individual preferences.',
  },
  {
    number: '02',
    title: 'PROFESSIONAL CRAFTSMANSHIP',
    description: 'Precision, technique and attention to detail in every haircut, fade and beard trim.',
  },
  {
    number: '03',
    title: 'WELCOMING ATMOSPHERE',
    description: 'A friendly and comfortable grooming environment in the heart of Dublin 1.',
  },
  {
    number: '04',
    title: 'THE COMPLETE EXPERIENCE',
    description: 'From precision haircuts to hot towel beard therapy, enjoy an unhurried grooming session.',
  },
];

export interface VerifiedReviewItem {
  id: string;
  source: 'Google Maps' | 'Fresha';
  author: string;
  rating: number;
  dateText: string;
  serviceNote?: string;
  text: string;
  authorUri?: string;
  linkUri?: string;
}

export interface FreshaBarberProfile {
  id: string;
  name: string;
  role: string;
  rating: string;
}

export const DEFAULT_FRESHA_BARBERS: FreshaBarberProfile[] = [
  { id: '5127842', name: 'Léo', role: 'Barber', rating: '5.0' },
  { id: '5127843', name: 'Geovani', role: 'Barber', rating: '5.0' },
  { id: '5127844', name: 'Antonio', role: 'Manager', rating: '5.0' },
];

export interface ExperiencePillar {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  alt: string;
}

export const EXPERIENCE_STORY_CHAPTERS: ExperiencePillar[] = [
  {
    number: '01',
    title: 'Barber Tools & Craft',
    subtitle: 'Japanese shears & straight-edge precision',
    description:
      'Every appointment begins with clean, well-balanced tools selected for texture, taper control, and sharp line work.',
    image: IMAGES.hairTreatment,
    alt: 'Japanese barber shears, straight razor, hair serum, and styling clay on honed slate',
  },
  {
    number: '02',
    title: 'Precision Haircut Techniques',
    subtitle: 'Consultative approach for every head shape',
    description:
      'We take time to understand how your hair wears day-to-day before blending skin fades, tapers, or classic scissor silhouettes.',
    image: IMAGES.brandStory,
    alt: 'Barber crafting a tailored gentleman haircut with precision steel shears',
  },
  {
    number: '03',
    title: 'Hot Towel Beard Therapy',
    subtitle: 'Steam, facial cleansing & unhurried calm',
    description:
      'Step out of city pace with warm steam towels, soothing facial care, and crisp beard detailing.',
    image: IMAGES.beardTherapy,
    alt: 'Warm hot towel beard therapy treatment with soothing steam in leather chair',
  },
  {
    number: '04',
    title: 'Liberty Corner Atmosphere',
    subtitle: 'Dublin 1 grooming lounge',
    description:
      'Welcoming hospitality at Unit 9, Liberty Corner — two minutes from Connolly Station on James Joyce Street.',
    image: IMAGES.interiorLounge,
    alt: 'Contemporary industrial Dublin barbershop interior with matte black chairs and brass mirrors',
  },
];

export const NAV_LINKS = [
  { label: 'Home', href: '#top' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];
