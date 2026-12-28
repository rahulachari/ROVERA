export interface PlotOption {
  id: string;
  name: string;
  area: string;
  dimensions: string;
  count: string;
  price: string;
  tagline: string;
  popular?: boolean;
  media: { src: string; alt: string }[];
}

export interface GallerySlide {
  id: string;
  title: string;
  src: string;
  alt: string;
  offset?: boolean;
}

export type ConnectivityGroup = 'all' | 'transit' | 'tech' | 'essentials';

export interface ConnectivityItem {
  id: string;
  place: string;
  shortLabel: string;
  category: string;
  group: Exclude<ConnectivityGroup, 'all'>;
  distance: string;
  time: string;
  coords: [number, number];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const ROVERA = {
  name: 'rovera',
  coords: [13.30759, 77.56601] as [number, number],
  phone: '+91 70134 85016',
  phoneHref: 'tel:+917013485016',
  address:
    'Devanahalli–Doddaballapura Main Rd, Kasaba Hobli,\nShivapura, Doddaballapur, Karnataka 562163',
  addressSingle:
    'Devanahalli–Doddaballapura Main Rd, Kasaba Hobli, Shivapura, Doddaballapur, Karnataka 562163',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=13.30759,77.56601',
  logo: '/images/rovera-logo.png?v=2',
  heroImage: '/images/photos/hero-gate.jpg',
  manifestoImage: '/images/photos/amenity-driveway.webp',
  editorialMain: '/images/photos/enclave-connectivity.webp',
  editorialFloat: '/images/photos/amenity-entrance.webp',
} as const;

export const GALLERY_SLIDES: GallerySlide[] = [
  {
    id: 'driveway',
    title: '40-ft avenues',
    src: '/images/photos/amenity-driveway.webp',
    alt: 'Wide tree-lined paved boulevard inside the plotted development',
    offset: true,
  },
  {
    id: 'pool',
    title: 'swimming pool',
    src: '/images/photos/amenity-pool.webp',
    alt: 'Modern outdoor swimming pool with timber deck and shaded pergola',
    offset: false,
  },
  {
    id: 'courtyard',
    title: 'clubhouse courtyard',
    src: '/images/photos/amenity-entrance.webp',
    alt: 'Minimalist pergola courtyard leading into the 10,000 sq.ft clubhouse',
    offset: true,
  },
  {
    id: 'coffee',
    title: 'coffee bar & lounge',
    src: '/images/photos/amenity-coffee.webp',
    alt: 'Resident coffee bar and lounge overlooking green courtyard gardens',
    offset: false,
  },
  {
    id: 'lawn',
    title: 'picnic lawn',
    src: '/images/photos/amenity-lawn.webp',
    alt: 'Open landscaped picnic lawn and pedestrian promenade',
    offset: true,
  },
  {
    id: 'jogging',
    title: 'jogging track',
    src: '/images/photos/amenity-jogging.webp',
    alt: 'Curved jogging track and circular outdoor play zone',
    offset: false,
  },
  {
    id: 'senior',
    title: 'quiet garden courts',
    src: '/images/photos/landscape-6.webp',
    alt: 'Shaded pavilion and stone walking trail inside the enclave',
    offset: true,
  },
];

export const PLOTS: PlotOption[] = [
  {
    id: 'courtyard',
    name: 'courtyard plot',
    area: '1,500 sq.ft',
    dimensions: "30' × 50'",
    count: '6 plots',
    price: '₹ 85 Lakhs*',
    tagline: 'intimate ready-to-build villa parcel',
    media: [
      {
        src: '/images/photos/amenity-senior.webp',
        alt: 'Courtyard villa plots framed by flowering trees and stone walkways',
      },
      {
        src: '/images/photos/amenity-kids.webp',
        alt: 'Green garden court and walking path beside courtyard plots',
      },
    ],
  },
  {
    id: 'signature',
    name: 'signature plot',
    area: '2,400 sq.ft',
    dimensions: "40' × 60'",
    count: '12 plots',
    price: '₹ 1.35 Cr*',
    popular: true,
    tagline: 'most popular family residence parcel',
    media: [
      {
        src: '/images/photos/amenity-party.webp',
        alt: 'Signature villa plots arranged around a calm central plaza',
      },
      {
        src: '/images/photos/amenity-bbq.webp',
        alt: 'Shaded poolside lounge terrace for residents',
      },
    ],
  },
  {
    id: 'grand',
    name: 'grand estate',
    area: '3,500 sq.ft',
    dimensions: "50' × 70'",
    count: '4 plots',
    price: 'on request*',
    tagline: 'expansive estate frontage along 40-ft avenue',
    media: [
      {
        src: '/images/photos/amenity-driveway.webp',
        alt: 'Wide paved boulevard bordering grand estate villa plots',
      },
      {
        src: '/images/photos/amenity-pet.webp',
        alt: 'Curved stone seating and enclosed landscaped pet park',
      },
    ],
  },
  {
    id: 'corner',
    name: 'bespoke corner',
    area: '4,800 sq.ft',
    dimensions: 'dual-road',
    count: '2 plots',
    price: 'on request*',
    tagline: 'rare dual-road corner sanctuary parcels',
    media: [
      {
        src: '/images/photos/amenity-lawn.webp',
        alt: 'Expansive green lawn facing corner estate villa plots',
      },
      {
        src: '/images/photos/landscape-6.webp',
        alt: 'Quiet stone pathway and circular seating pavilion',
      },
    ],
  },
];

export const CONNECTIVITY: ConnectivityItem[] = [
  {
    id: 'strr',
    place: 'STRR expressway',
    shortLabel: 'STRR Expressway · 5 mins',
    category: '6-lane orbital ring road',
    group: 'transit',
    distance: '3.5 km',
    time: '5 mins',
    coords: [13.274, 77.588],
  },
  {
    id: 'manipal',
    place: 'Manipal Hospital Doddaballapur',
    shortLabel: 'Manipal Hospital · 10 mins',
    category: 'super-specialty healthcare',
    group: 'essentials',
    distance: '7.0 km',
    time: '10 mins',
    coords: [13.2894, 77.5342],
  },
  {
    id: 'foxconn',
    place: 'Foxconn & ITIR belt',
    shortLabel: 'Foxconn & ITIR · 12 mins',
    category: 'semiconductor & tech corridor',
    group: 'tech',
    distance: '9.0 km',
    time: '12 mins',
    coords: [13.3025, 77.6146],
  },
  {
    id: 'kiadb',
    place: 'Devanahalli Aerotropolis & KIADB',
    shortLabel: 'KIADB Aerospace · 14 mins',
    category: 'aerospace & business hub',
    group: 'tech',
    distance: '11 km',
    time: '14 mins',
    coords: [13.18108, 77.72939],
  },
  {
    id: 'stonehill',
    place: 'Stonehill & Canadian International',
    shortLabel: 'Stonehill Intl · 18 mins',
    category: 'IB world schools',
    group: 'essentials',
    distance: '15 km',
    time: '18 mins',
    coords: [13.16985, 77.5962],
  },
  {
    id: 'airport',
    place: 'Kempegowda International Airport (BLR)',
    shortLabel: 'BLR Airport T2 · 15–20 mins',
    category: 'Terminal 2 express access',
    group: 'transit',
    distance: '16 km',
    time: '15–20 mins',
    coords: [13.1996, 77.7188],
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'dimensions',
    question: 'what plot sizes are available?',
    answer:
      "24 villa plots across four configurations: 1,500 sq.ft (30' × 50'), 2,400 sq.ft (40' × 60'), 3,500 sq.ft (50' × 70'), and 4,800 sq.ft dual-road corner plots.",
  },
  {
    id: 'utilities',
    question: 'are all utilities underground?',
    answer:
      'Yes. Zero overhead wiring — all 11kV power cables, fiber lines, water conduits, sewage pipelines, and storm drains run inside concealed underground trenches.',
  },
  {
    id: 'villa',
    question: 'can I build my own custom villa?',
    answer:
      'Yes. Buyers receive clear freehold title with full freedom to design and construct a custom home within zoning guidelines (Ground + 2 floors).',
  },
  {
    id: 'amenities',
    question: 'what amenities are included inside the enclave?',
    answer:
      'A 10,000 sq.ft resident clubhouse, swimming pool, coffee bar, landscaped picnic lawn, jogging track, kids park, pet park, senior citizen park, and 40-ft avenues.',
  },
];
