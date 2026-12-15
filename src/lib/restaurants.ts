// EMBASSY CATERING — src/lib/restaurants.ts — The Embassy Restaurant wing
// Content lives in code, same as the rest of this repo. No CMS.
//
// FACT SOURCES (all read 15–16 December 2026):
// - Outlet addresses, phone numbers and daily hours: Zomato and EazyDiner outlet
//   listings for each room; the Promenade Mall address and the Vasant Kunj phone
//   also match the Google Business Profile used for the review work.
// - Founding year 1948, 11-D Connaught Place, and the room's colonial interior:
//   the brand's own copy and the 1948 page of the Embassy menu.
// - Vasant Kunj format (45 indoor covers plus a 35-seat terrace, opened 2026):
//   Restaurant India, 17 August 2026.
// - Group name Tasteshop Private Limited and the Kampai / Basque descriptions:
//   this site's own About page copy.
// - Reservation links: the group's own booking system (walk-in-leads), venue
//   slugs embassy-vk and embassy-elan. There is no venue for Connaught Place yet,
//   so that room routes to its phone number.

export type Outlet = {
  id: string;
  name: string;
  eyebrow: string;
  address: string[];
  phoneDisplay: string;
  phoneHref: string;
  hours: string;
  /** Present only where the group's booking system has a venue for this room. */
  reserveUrl?: string;
  /** Photo of the room. Connaught Place is used in the page hero, so it carries none here. */
  photo?: string;
  photoAlt?: string;
  blurb: string;
};

export const EMBASSY_OUTLETS: Outlet[] = [
  {
    id: 'connaught-place',
    name: 'Connaught Place',
    eyebrow: 'The original room · Since 1948',
    address: ['11-D, Connaught Place', 'New Delhi 110001'],
    phoneDisplay: '+91 11 2341 6434',
    phoneHref: 'tel:+911123416434',
    hours: '12:30 pm – 11 pm, daily',
    blurb:
      'The room the house was built on. Colonial interiors, a bar that has outlasted every trend, and the dishes Delhi has ordered for three generations.',
  },
  {
    id: 'vasant-kunj',
    name: 'Vasant Kunj',
    eyebrow: 'Promenade Mall',
    address: ['2nd Floor, Promenade Mall, L-14', 'Masoodpur, Vasant Kunj, New Delhi 110070'],
    phoneDisplay: '+91 93192 74012',
    phoneHref: 'tel:+919319274012',
    hours: '12 noon – 11 pm, daily',
    reserveUrl: 'https://walk-in-leads.antideploy.com/reserve?venue=embassy-vk&source=website',
    photo: '/restaurants/embassy-dlf-promenade.jpg',
    photoAlt: 'The entrance of The Embassy at Promenade Mall, Vasant Kunj',
    blurb:
      "Forty-five covers indoors and a terrace for thirty-five more, opened in 2026 as the house's first room in South Delhi.",
  },
  {
    id: 'elan-epic',
    name: 'Elan Epic, Gurugram',
    eyebrow: 'Sector 69',
    address: ['Ground Floor, 25/26/27, Elan Epic Mall', 'Sector 69, Gurugram, Haryana'],
    phoneDisplay: '+91 84484 96872',
    phoneHref: 'tel:+918448496872',
    hours: '12 noon – 11 pm, daily',
    reserveUrl: 'https://walk-in-leads.antideploy.com/reserve?venue=embassy-elan&source=website',
    photo: '/restaurants/embassy-elan-epic-gurgaon.jpg',
    photoAlt: 'The glass frontage of The Embassy at Elan Epic Mall, Gurugram',
    blurb:
      'The house in Gurugram, on the ground floor of Elan Epic, with the same card and the same service as Connaught Place.',
  },
];

/** The group's other dining rooms. Cards on the index only: no verified page content yet. */
export const GROUP_ROOMS = [
  {
    name: 'Kampai',
    logo: '/restaurants/kampai-logo.png',
    image: '/restaurants/kampai.jpg',
    imageAlt: 'The garden terrace at Kampai',
    location: 'Aerocity, New Delhi',
    desc: "Kampai, Delhi's acclaimed modern Japanese restaurant, offers a contemporary take on traditional Japanese cuisine.",
  },
  {
    name: 'BASQUE',
    logo: '/restaurants/basque-logo.png',
    image: '/restaurants/basque.jpg',
    imageAlt: 'The courtyard at Basque',
    location: 'Dehradun',
    desc: "Set in Dehradun's scenic valley, BASQUE blends Italian, Asian and Indian cuisine with dining, events and entertainment.",
  },
];

/** Dishes the house is known for. Named only where a published source names them. */
export const SIGNATURES = [
  'Butter Chicken',
  'Dal Meat',
  'Murgh Musallam',
  'Chana Bhatura',
  'Tandoori Chicken',
  'Seekh Kebab',
];

export const CUISINES = [
  'North Indian',
  'Mughlai',
  'Kebabs & Tandoor',
  'Continental',
  'Street Food & Chaat',
  'Bar Food',
  'Desserts',
];

export const RESERVE_NOTE =
  'Bookings are confirmed by the restaurant, not held automatically.';

export const GROUP_NAME = 'Tasteshop Private Limited';
