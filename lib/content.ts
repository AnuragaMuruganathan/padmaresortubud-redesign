export const SITE = "https://padmaresortubud.com";
export const BOOK = "https://padmaresortubud.reserve-online.net/";
export const PHONE = { label: "+62 361 301 1111", href: "tel:+623613011111" };
export const WHATSAPP = { label: "+62 811 386 5472", href: "https://wa.me/628113865472" };
export const EMAIL = "reservation.ubud@padmahotels.com";

export const NAV = [
  { id: "pool", label: "Pool" },
  { id: "rooms", label: "Rooms & Suites" },
  { id: "dining", label: "Dining" },
  { id: "spa", label: "Spa & Yoga" },
  { id: "experiences", label: "Experiences" },
  { id: "weddings", label: "Weddings" },
  { id: "visit", label: "Visit" },
] as const;

export const ROOMS = [
  {
    name: "Premier Deluxe Room", sqm: 59, img: "deluxe",
    alt: "King bed facing a timber-framed balcony over the forest in a Premier Deluxe Room",
    text: "A king bed or twin singles, a free-standing bathtub and a private balcony or terrace. Several rooms open straight onto the garden.",
    sleeps: "2 adults, 1 child and 1 infant", href: `${SITE}/rooms/premier-deluxe-room.php`,
  },
  {
    name: "Premier Club Pool View", sqm: 59, img: "club",
    alt: "Free-standing bathtub and marble vanity looking through to the bedroom and balcony",
    text: "The infinity pool below your balcony, with Club Lounge access for breakfast, daytime refreshments and evening cocktails.",
    sleeps: "Up to 3 adults", href: `${SITE}/rooms/premier-club-pool-view.php`,
  },
  {
    name: "One-Bedroom Suite", sqm: 118, img: "suite",
    alt: "Two guests in an open-air Jacuzzi on a suite balcony above the palm canopy",
    text: "Twice the floor of a Premier room, with a separate living space and an open-air Jacuzzi on an oversized balcony.",
    sleeps: "Up to 3 adults", href: `${SITE}/rooms/one-bedroom-suite.php`,
  },
  {
    name: "Two-Bedroom Suite", sqm: 177, img: "two",
    alt: "Living and dining area of the Two-Bedroom Suite",
    text: "Two bedrooms, a dining area and two balconies: one made for company, a smaller one just for the main bedroom.",
    sleeps: "Up to 6 adults", href: `${SITE}/rooms/two-bedroom-suite.php`,
  },
];

export const DINING = [
  {
    name: "The Puhu Restaurant", img: "puhu", alt: "Breakfast on the open terrace of The Puhu Restaurant",
    hours: "Breakfast 6.30AM – 10.30AM, lunch 12.30PM – 5PM, dinner 6.30PM – 10PM",
    text: "Top floor, open to 180 degrees of forest and valley. Dishes from around Indonesia, Asia and the West.",
    href: `${SITE}/dining/the-puhu-restaurant.php`,
  },
  {
    name: "The Pool Cafe & Bar", img: "cafe", alt: "Shaded tables beside the infinity pool at The Pool Cafe & Bar",
    hours: "Lunch and dinner 11AM – 10PM",
    text: "Mediterranean-leaning plates beside the water, or take one of the 16 submerged stools at the in-pool bar.",
    href: `${SITE}/dining/pool-bar-cafe.php`,
  },
  {
    name: "Payangan Lounge", img: "lounge", alt: "The stone-fronted bar at Payangan Lounge",
    hours: "Open daily 11AM – 12AM",
    text: "Near the lobby, among gardens and koi ponds. Coffee, tea and artisan cakes by day, cocktails and light bites later.",
    href: `${SITE}/dining/payangan-lounge.php`,
  },
];

export const YOGA = [
  { time: "6.30AM", name: "Beginner class" },
  { time: "7.30AM", name: "Intermediate aerial yoga" },
  { time: "8AM", name: "All-level class" },
];

export const EXPERIENCES = [
  {
    name: "Jungle Trekking", img: "trek", shape: "arch", alt: "Guests following a guide along a jungle path",
    text: "A guided morning walk through local villages and the jungle around them.",
    price: 1300000, unit: "per family of four", href: `${SITE}/activities/jungle-trekking.php`,
  },
  {
    name: "Artisan Village", img: "artisan", shape: "full", alt: "Guests among wood carvings in a Balinese workshop",
    text: "By VW Safari to painters, wood carvers and a hands-on silver workshop. Lunch included.",
    price: 3500000, unit: "for 2 persons", href: `${SITE}/activities/artisan-village.php`,
  },
  {
    name: "Floating Breakfast", img: "lower", shape: "round", alt: "The secluded Lower Pool beside a rock waterfall",
    text: "A classic American breakfast served on the water of the secluded Lower Pool.",
    price: 800000, unit: "per couple", href: `${SITE}/dining/floating-breakfast.php`,
  },
  {
    name: "Chasing Waterfalls", img: "voyage", shape: "full", alt: "A classic open-top VW Safari on the resort drive",
    text: "Six hours in a private open-top VW with a driver, a tour leader and a picnic lunch.",
    price: 3000000, unit: "for 2 persons", href: `${SITE}/activities/chasing-waterfalls.php`,
  },
  {
    name: "Agroforestry Tour", img: "agro", shape: "petal", alt: "A couple walking through the agroforestry garden",
    text: "Three hectares of fruit, herbs and forest that supply the kitchens. Mondays and Thursdays, 10AM – 11AM.",
    price: null, unit: "", href: `${SITE}/activities/agroforestry-tour.php`,
  },
] as const;

export const DISTANCES = [
  { name: "Monkey Forest Ubud", km: 28 },
  { name: "Sukawati Traditional Market", km: 40 },
  { name: "Denpasar", km: 45 },
  { name: "Padma Resort Legian", km: 49 },
  { name: "Ngurah Rai International Airport", km: 63 },
];
