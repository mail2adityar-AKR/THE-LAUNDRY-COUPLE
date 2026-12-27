/**
 * Single editable configuration file for THE LAUNDRY COUPLE.
 * Update contact numbers, address, working hours, Google Maps URLs,
 * social media links, services, and authentic customer reviews here.
 */

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  icon:
    | 'waves'
    | 'shirt'
    | 'sparkles'
    | 'wind'
    | 'award'
    | 'bed-double'
    | 'droplets'
    | 'truck';
  featured?: boolean;
  image?: string;
  imageAlt?: string;
  footerLabel?: string;
}

export interface ReviewItem {
  id: string;
  customerName: string;
  rating: number;
  review: string;
  date?: string;
  googleReviewUrl?: string;
}

export interface BusinessConfig {
  name: string;
  tagline: string;
  description: string;
  /** Optional custom logo image URL; when empty, the crisp typographic wordmark is used. */
  logoUrl: string;
  logoFullUrl: string;
  /** Replace placeholder values with your verified business details. */
  phoneDisplay: string;
  phoneHref: string;
  /** Digits only with country code for wa.me links (e.g. "919876543210"). Leave empty until ready. */
  whatsappNumber: string;
  whatsappDisplay: string;
  email: string;
  address: string;
  workingHours: string;
  /** Verified Google Maps links. Leave empty until your business pin is confirmed. */
  googleMapsUrl: string;
  googleMapsEmbedUrl: string;
  /** Verified Google Reviews page URL and optional summary from Google Business Profile. */
  googleReviewsUrl: string;
  googleRating?: number;
  googleReviewCount?: number;
  /** Official social media profile URLs. Leave empty to keep icons inactive. */
  socialLinks: {
    facebook: string;
    instagram: string;
  };
  /** Hero and About editorial images */
  images: {
    hero: string;
    heroAlt: string;
    about: string;
    aboutAlt: string;
  };
  services: ServiceItem[];
  /** Add verified customer reviews here. Keep empty to show the honest placeholder notice. */
  customerReviews: ReviewItem[];
}

export const PLACEHOLDER_LABELS = {
  phone: '[ADD ACTUAL PHONE NUMBER]',
  whatsapp: '[ADD ACTUAL WHATSAPP NUMBER]',
  email: '[ADD ACTUAL EMAIL ADDRESS]',
  address: '[ADD ACTUAL BUSINESS ADDRESS]',
  workingHours: '[ADD ACTUAL WORKING HOURS]',
} as const;

export const businessConfig: BusinessConfig = {
  name: 'THE LAUNDRY COUPLE',
  tagline: 'Fresh Clothes. Happy Life.',
  description:
    'Professional laundry and dry-cleaning solutions designed to make everyday life easier.',
  logoUrl: '/src/assets/images/tlc_logo_mark_1798348417829.jpg',
  logoFullUrl: '/src/assets/images/tlc_logo_full_1798348417573.jpg',

  // Contact details — updated from provided Google Business listing
  phoneDisplay: '+91 96491 88417',
  phoneHref: '+919649188417',
  whatsappNumber: '919649188417',
  whatsappDisplay: '+91 96491 88417',
  email: 'thelaundarycouple02@gmail.com',
  address:
    'Near Chinab Apartment, Sector 28, Pratap Nagar, Jaipur, Rajasthan 302033',
  // Add opening time and open days here if available (screenshot showed "Open · Closes 8 PM")
  workingHours: 'Closes 8:00 PM',

  // Google Maps links using the exact verified business pin
  googleMapsUrl:
    'https://www.google.co.in/maps/dir//THE+LAUNDRY+COUPLE,+near+by+Chinab+appartment,+Sector+28,+Pratap+Nagar,+Jaipur,+Rajasthan+302033/@26.7966602,75.8417745,15z/data=!4m8!4m7!1m0!1m5!1m1!1s0x396dc969487f6205:0x2dee232060e997a4!2m2!1d75.8473069!2d26.7999755?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=26.7999755,75.8473069+(THE+LAUNDRY+COUPLE)&t=&z=17&ie=UTF8&iwloc=B&output=embed',
  googleReviewsUrl: 'https://share.google/4IKucWb4qtke8ctK6',
  googleRating: 5.0,
  googleReviewCount: 73,

  // Official social media profiles — icons become clickable links once populated
  socialLinks: {
    facebook: '',
    instagram: '',
  },

  images: {
    hero: '/src/assets/images/hero_laundry_fresh_1798339497180.jpg',
    heroAlt:
      'Freshly folded white cotton towels alongside neatly pressed light blue and navy dress shirts in a bright laundry studio',
    about: '/src/assets/images/about_laundry_studio_1798339497757.jpg',
    aboutAlt:
      'Modern spotless laundry and dry-cleaning workspace with stainless-steel front-loading machines and pressed shirts on a rail',
  },

  services: [
    {
      id: 'wash-and-fold',
      number: '01',
      title: 'Wash & Fold',
      description:
        'Professional washing and neat folding for everyday clothing, helping you save time and enjoy fresh garments.',
      icon: 'waves',
      featured: true,
      image: '/src/assets/images/service_wash_fold_1798339496932.jpg',
      imageAlt:
        'Neatly folded stacks of freshly washed cotton clothing and white towels beside a woven laundry basket',
      footerLabel: 'Wash & Fold',
    },
    {
      id: 'dry-cleaning',
      number: '02',
      title: 'Dry Cleaning',
      description:
        'Specialized cleaning for garments that require delicate handling and professional care.',
      icon: 'sparkles',
      featured: true,
      image: '/src/assets/images/service_dry_cleaning_1798339498252.jpg',
      imageAlt:
        'Professionally dry-cleaned tailored blazers, white shirts, and delicate silk garments hanging on wooden hangers',
      footerLabel: 'Dry Cleaning',
    },
    {
      id: 'steam-ironing',
      number: '03',
      title: 'Steam Ironing',
      description:
        'Smooth, crisp and professionally finished garments for a polished appearance.',
      icon: 'wind',
      featured: true,
      image: '/src/assets/images/service_steam_iron_1798339499522.jpg',
      imageAlt:
        'Crisp white cotton dress shirt receiving gentle steam pressing on a clean linen ironing surface',
      footerLabel: 'Steam Ironing',
    },
    {
      id: 'household-laundry',
      number: '04',
      title: 'Household Laundry',
      description:
        'Cleaning solutions for bedsheets, blankets, curtains and other household fabrics, subject to service availability.',
      icon: 'bed-double',
      featured: true,
      image: '/src/assets/images/service_household_care_1798339499055.jpg',
      imageAlt:
        'Freshly laundered crisp white bedsheets, folded light blankets, and airy curtains in a bright room',
    },
    {
      id: 'wash-and-iron',
      number: '05',
      title: 'Wash & Iron',
      description:
        'Get your clothes professionally washed, ironed and prepared for everyday use.',
      icon: 'shirt',
      footerLabel: 'Wash & Iron',
    },
    {
      id: 'premium-garment-care',
      number: '06',
      title: 'Premium Garment Care',
      description:
        'Careful handling of special clothing, formal wear and delicate fabrics.',
      icon: 'award',
      footerLabel: 'Garment Care',
    },
    {
      id: 'stain-treatment',
      number: '07',
      title: 'Stain Treatment',
      description:
        'Professional attention to stains based on garment type and cleaning requirements.',
      icon: 'droplets',
    },
    {
      id: 'pickup-delivery',
      number: '08',
      title: 'Laundry Pickup & Delivery',
      description:
        'Convenient laundry collection and delivery options, subject to location and availability.',
      icon: 'truck',
    },
  ],

  // Verified Google reviews added from the business owner's Google listing.
  // Additional live reviews submitted on the website are stored automatically in Firestore.
  customerReviews: [
    {
      id: 'aditya-fogat',
      customerName: 'Aditya Fogat',
      rating: 5,
      review: 'Known for their fast and best service',
      date: 'Google Review',
      googleReviewUrl: 'https://share.google/4IKucWb4qtke8ctK6',
    },
  ],
};
