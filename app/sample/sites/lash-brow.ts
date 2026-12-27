import { Figtree, Fraunces } from "next/font/google";
import type { SiteConfig } from "./types";

const heading = Fraunces({ subsets: ["latin"], display: "swap" });
const body = Figtree({ subsets: ["latin"], display: "swap" });

const dir = "/sample/lash-brow";

export const lashBrow: SiteConfig = {
  slug: "lash-brow",
  name: "Fenwillow Lash & Brow",
  shortName: "Fenwillow",
  tradeLabel: "Lash and brow studio",
  ownerFirstName: "Noemi",
  neighborhood: "Old Town Tustin",
  city: "Tustin",
  state: "CA",
  phone: { display: "(714) 555-0142", tel: "+17145550142", sms: "+17145550142" },
  handle: "@fenwillowlash",
  licenseLine: "Licensed esthetician · CA Lic. #Z000000 (sample)",

  hero: {
    headline: "Lashes and brows in Old Town Tustin.",
    subhead:
      "Classic, hybrid and volume sets, lash lifts and brow lamination. One artist, one chair, by appointment.",
    photo: {
      src: `${dir}/hero.webp`,
      alt: "A brow being brushed up with a spoolie, close up.",
      width: 1552,
      height: 2000,
      focus: "40% 22%",
    },
  },

  facts: ["By appointment only", "Tue to Sat", "$30 deposit to book", "Private suite"],

  booking: {
    url: null,
    note: "Sample site. On a real site this button opens the studio's own booking page. Nothing was booked or sent.",
  },

  rating: { value: "5.0", count: 86 },

  services: [
    {
      id: "extensions",
      name: "Lash extensions",
      rows: [
        { name: "Classic full set", duration: "2 hr", price: "$160" },
        { name: "Hybrid full set", duration: "2 hr 15 min", price: "$190" },
        { name: "Volume full set", duration: "2 hr 30 min", price: "$220" },
        { name: "Two-week fill", duration: "1 hr", price: "from $75" },
        { name: "Three-week fill", duration: "1 hr 15 min", price: "from $90" },
        { name: "Removal", duration: "30 min", price: "$30" },
      ],
    },
    {
      id: "lift",
      name: "Lash lift",
      rows: [
        { name: "Lash lift", duration: "50 min", price: "$85" },
        { name: "Lash lift and tint", duration: "1 hr", price: "$95" },
      ],
    },
    {
      id: "brows",
      name: "Brows",
      rows: [
        { name: "Brow shape", duration: "20 min", price: "$28" },
        { name: "Brow shape and tint", duration: "30 min", price: "$45" },
        { name: "Brow lamination", duration: "45 min", price: "$75" },
        { name: "Brow lamination and tint", duration: "1 hr", price: "$85" },
      ],
    },
  ],

  portfolio: [
    { src: `${dir}/portfolio-2.webp`, alt: "Long separated lashes and a full brow over a hazel eye.", width: 1125, height: 1500 },
    { src: `${dir}/portfolio-1.webp`, alt: "A full set of dark lash extensions seen from the side.", width: 1125, height: 1500, focus: "60% 50%" },
    { src: `${dir}/portfolio-3.webp`, alt: "Long dark lashes on a brown eye, lit from the side.", width: 1500, height: 1125 },
    { src: `${dir}/portfolio-4.webp`, alt: "Thick curled lashes on a brown eye in warm light.", width: 1125, height: 1500 },
    { src: `${dir}/portfolio-5.webp`, alt: "A soft full brow and dark lashes on a brown eye.", width: 1500, height: 1000 },
    { src: `${dir}/portfolio-6.webp`, alt: "A brushed-up full brow over a dark brown eye.", width: 1500, height: 1134 },
    { src: `${dir}/portfolio-7.webp`, alt: "A feathered brow and long lashes on a blue eye.", width: 1500, height: 1300 },
    { src: `${dir}/portfolio-8.webp`, alt: "A brushed-up brow and lashes on a green eye in sunlight.", width: 1159, height: 1500, focus: "40% 35%" },
    { src: `${dir}/portfolio-9.webp`, alt: "Fine natural lashes on a blue-grey eye.", width: 1500, height: 1200 },
  ],

  about: {
    text: "Hi, I'm Noemi. I've been doing lashes and brows since 2017 and I work alone, so you get the same person every visit. I map your lashes to your eye shape before I start and I'll tell you if a set you saved won't suit your natural lashes.",
    photo: {
      src: `${dir}/about.webp`,
      alt: "Gloved hands placing a lash extension with tweezers over an under-eye pad.",
      width: 933,
      height: 1400,
    },
  },

  social: [
    { src: `${dir}/social-1.webp`, alt: "Tweezers resting on a tray of lash extensions.", width: 800, height: 800 },
    { src: `${dir}/social-2.webp`, alt: "The treatment bed in afternoon light with a plant shadow.", width: 800, height: 800 },
    { src: `${dir}/social-3.webp`, alt: "Lash extensions being applied with tweezers.", width: 800, height: 800 },
    { src: `${dir}/social-4.webp`, alt: "Closed eyes with natural lashes and freckles.", width: 800, height: 800 },
    { src: `${dir}/social-5.webp`, alt: "A plant on a rattan stool by a linen curtain.", width: 800, height: 800 },
    { src: `${dir}/social-6.webp`, alt: "A brow being shaped with tweezers.", width: 800, height: 800 },
  ],

  reviews: [
    {
      quote: "She asked how I sleep and which side I part my hair before she picked the lengths. Nobody had ever asked me that.",
      name: "Jasmine K.",
      place: "Tustin",
    },
    {
      quote: "I fell asleep. Woke up, she handed me a mirror, done. Booked my fill before I left.",
      name: "Ariana M.",
      place: "Irvine",
    },
    {
      quote: "I showed her a photo and she told me honestly it would be too heavy for my lashes, then showed me what would work. Glad I listened.",
      name: "Courtney B.",
      place: "Santa Ana",
    },
  ],

  policies: [
    {
      title: "Deposit",
      text: "A $30 deposit holds your appointment and comes off your total. Deposits are non-refundable.",
    },
    {
      title: "Running late",
      text: "There's a 10-minute grace period. After 15 minutes I may need to shorten your service or reschedule you so the next client isn't kept waiting.",
    },
    {
      title: "Cancellations",
      text: "Please give 24 hours' notice to move or cancel. Inside 24 hours the deposit is kept. A no-show is charged 50% of the service.",
    },
  ],

  faq: [
    {
      question: "How long does a full set take?",
      answer: "About two hours for classic and up to two and a half for volume. Bring headphones if you like.",
    },
    {
      question: "How should I show up?",
      answer: "Clean lashes, no mascara, no eye makeup. Skip caffeine right before if you tend to get fluttery eyes.",
    },
    {
      question: "How often do I need a fill?",
      answer: "Most clients book every two to three weeks. If less than about 40% of the set is left, it's booked as a new full set.",
    },
    {
      question: "Can you fill lashes done by someone else?",
      answer: "Send me a photo first. If they're in good shape I can. If not, I'll remove them and start fresh.",
    },
    {
      question: "Do I need a patch test?",
      answer: "If you've reacted to lash glue, tint or lamination before, yes. Message me and we'll do one a few days ahead.",
    },
    {
      question: "Where do I park?",
      answer: "There's a free lot behind the building and street parking out front.",
    },
  ],

  hours: [
    { days: "Tue to Fri", time: "10:00 to 7:00" },
    { days: "Sat", time: "9:00 to 4:00" },
    { days: "Sun and Mon", time: "Closed" },
  ],

  location: {
    text: "Suite 12, Old Town Tustin, Tustin, CA 92780",
    parkingNote: "Free lot behind the building and street parking out front.",
  },

  form: { topics: ["Lashes", "Brows", "Lash lift", "Not sure"] },

  before: {
    bio: "lashes + brows · tustin, ca · by appt only · dm or book below",
    links: [
      "BOOK HERE",
      "Price list",
      "Policies (please read before booking)",
      "Aftercare",
      "Fill or full set? read this",
      "Holiday hours 2024",
      "Instagram",
    ],
    avatar: { src: `${dir}/avatar.webp`, alt: "", width: 240, height: 240 },
  },

  // Warm paper cream, deep espresso ink, one muted rose-clay accent.
  theme: {
    base: "#F6F0E6",
    surface: "#FFFBF5",
    ink: "#2B1D17",
    accent: "#9C4F43",
    radius: "18px",
    buttonRadius: "999px",
    fonts: { heading, body, headingWeight: 400, headingTracking: "-0.02em" },
  },
};
