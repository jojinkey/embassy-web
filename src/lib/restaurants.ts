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

/**
 * Photographs of the Promenade Mall, Vasant Kunj room. These are the ten that came
 * with the outlet listings, not from the house. Their licence is unconfirmed: the
 * uploader field on every one reads "Zomato", not the restaurant, so nobody has
 * established who shot them or what they may be used for. They are therefore kept
 * out of any deploy build and only rendered when NEXT_PUBLIC_SHOW_UNCLEARED_PHOTOS
 * is set, which a production build never sets. The room card's own photograph is a
 * separate, brand-owned facade shot and is unaffected by this switch.
 *
 * The files live in preview-assets/, not in public/, so that a production build
 * cannot publish them even as unreferenced URLs. To see them in a preview build:
 *   node scripts/preview-assets.mjs && NEXT_PUBLIC_SHOW_UNCLEARED_PHOTOS=1 npx next build
 *
 * Alt text describes only what is in the frame; it makes no claim about the room
 * beyond what the photograph shows.
 */
export const SHOW_UNCLEARED_PHOTOS = process.env.NEXT_PUBLIC_SHOW_UNCLEARED_PHOTOS === '1';

export const CP_GALLERY = {
  shots: [
    {
      src: '/restaurants/connaught-place/cp-dining-arches.jpg',
      alt: 'The dining room at Connaught Place, with arched windows, a red ceiling and lattice screens',
    },
    {
      src: '/restaurants/connaught-place/cp-dining-room.jpg',
      alt: 'A long row of laid tables along the windows at Connaught Place',
    },
    {
      src: '/restaurants/connaught-place/cp-tables.jpg',
      alt: 'Red banquettes and laid tables at Connaught Place',
    },
    {
      src: '/restaurants/connaught-place/cp-window-tables.jpg',
      alt: 'The colonnade dining room at Connaught Place, with the columns lit and tables full',
    },
  ],
};

export const VK_GALLERY = {
  lead: {
    src: '/restaurants/vasant-kunj/vk-lead.jpg',
    alt: 'The garden terrace at The Embassy, Promenade Mall, with tables laid under planting',
    width: 1800,
    height: 760,
  },
  shots: [
    {
      src: '/restaurants/vasant-kunj/vk-cabanas.jpg',
      alt: 'Cane cabanas over laid tables on the terrace at The Embassy, Promenade Mall',
    },
    {
      src: '/restaurants/vasant-kunj/vk-sofas.jpg',
      alt: 'Red cushioned sofas and laid tables on the terrace at The Embassy, Promenade Mall',
    },
    {
      src: '/restaurants/vasant-kunj/vk-pergola.jpg',
      alt: 'A cane pergola over a corner table on the terrace at The Embassy, Promenade Mall',
    },
    {
      src: '/restaurants/vasant-kunj/vk-facade-1948.jpg',
      alt: 'The lit frontage of The Embassy at Promenade Mall, with the house name and 1948 above the door',
    },
    {
      src: '/restaurants/vasant-kunj/vk-doors.jpg',
      alt: 'The glazed entrance doors of The Embassy at Promenade Mall',
    },
    {
      src: '/restaurants/vasant-kunj/vk-story-wall.jpg',
      alt: 'The Embassy Story timeline board on the wall at Promenade Mall',
    },
    {
      src: '/restaurants/vasant-kunj/vk-photo-wall.jpg',
      alt: 'Framed archive menu cards and photographs on the wall at Promenade Mall',
    },
    {
      src: '/restaurants/vasant-kunj/vk-banquette.jpg',
      alt: 'Buttoned banquettes and laid tables in the dining room at Promenade Mall',
    },
  ],
};

/**
 * The group's other dining rooms. Each is its own brand with its own website, so
 * these cards are outbound doors rather than pages on this site, and each card is
 * dressed in the brand's own colours.
 *
 * Colours are sampled from each brand's own live stylesheet (read 16 Dec 2026):
 * - Kampai  https://kampai.in/assets/index-9EyuNiR1.css
 *     ground  #14213D  (--ink / --navy)
 *     type    #FDF4DC  (--cream)
 *     (their --gold #F2A516 measures 2.07:1 on white; it is not used for text)
 * - Basque  https://basquedehradun.com/assets/index-DRUBeQbC.css
 *     ground  #1F4C42  (--basque-green)
 *     type    #F8EBCB  (--beige)
 *
 * Contrast, measured on the card grounds:
 *   #FDF4DC on #14213D = 14.57:1;  the muted cream used for the body = 9.35:1
 *   #F8EBCB on #1F4C42 =  8.17:1;  the muted beige used for the body = 6.07:1
 * Every text element clears 4.5:1.
 */
export const GROUP_ROOMS = [
  {
    name: 'Kampai',
    variant: 'kampai',
    logo: '/restaurants/kampai-logo.png',
    image: '/restaurants/kampai.jpg',
    imageAlt: 'The dining room and bar at Kampai, Aerocity',
    location: 'Aerocity, New Delhi',
    desc: "Kampai, Delhi's modern Japanese restaurant, offers a contemporary take on traditional Japanese cuisine.",
    href: 'https://kampai.in/',
    cta: 'Visit kampai.in',
    ground: '#14213D',
    ink: '#FDF4DC',
    inkSoft: 'rgba(253, 244, 220, 0.78)',
    rule: 'rgba(253, 244, 220, 0.26)',
  },
  {
    name: 'Basque',
    variant: 'basque',
    logo: '/restaurants/basque-logo.png',
    image: '/restaurants/basque.jpg',
    imageAlt: 'The garden courtyard at Basque, Dehradun',
    location: 'Dehradun',
    desc: "Set in Dehradun's scenic valley, Basque blends Italian, Asian and Indian cuisine with dining, events and entertainment.",
    href: 'https://basquedehradun.com/',
    cta: 'Visit basquedehradun.com',
    ground: '#1F4C42',
    ink: '#F8EBCB',
    inkSoft: 'rgba(248, 235, 203, 0.82)',
    rule: 'rgba(248, 235, 203, 0.3)',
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
