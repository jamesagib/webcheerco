import { Bricolage_Grotesque, Hanken_Grotesk } from "next/font/google";
import type { SiteConfig } from "./types";

const heading = Bricolage_Grotesque({ subsets: ["latin"], display: "swap" });
const body = Hanken_Grotesk({ subsets: ["latin"], display: "swap" });

const dir = "/sample/hair-color";

export const hairColor: SiteConfig = {
  slug: "hair-color",
  name: "Odelin Color Studio",
  shortName: "Odelin",
  tradeLabel: "Hair colorist",
  ownerFirstName: "Carys",
  neighborhood: "Eastside Costa Mesa",
  city: "Costa Mesa",
  state: "CA",
  phone: { display: "(949) 555-0187", tel: "+19495550187", sms: "+19495550187" },
  handle: "@odelincolor",
  licenseLine: "Licensed cosmetologist · CA Lic. #KK000000 (sample)",

  hero: {
    headline: "Hair color in Eastside Costa Mesa, one client at a time.",
    subhead:
      "Balayage, highlights, gloss and color correction in a private suite. Every new client starts with a consultation.",
    photo: {
      src: `${dir}/hero.webp`,
      alt: "Long brown hair with copper tones in window light, seen from behind.",
      width: 1333,
      height: 2000,
      focus: "62% 30%",
    },
  },

  facts: [
    "By appointment only",
    "Wed to Sat",
    "$50 deposit to book",
    "New clients start with a consult",
  ],

  booking: {
    url: null,
    note: "Sample site. On a real site this button opens the studio's own booking page. Nothing was booked or sent.",
  },

  rating: { value: "4.9", count: 112 },

  services: [
    {
      id: "start",
      name: "Start here",
      rows: [
        {
          name: "New client consultation",
          duration: "20 min",
          price: "$0",
          note: "Required before your first color.",
        },
      ],
    },
    {
      id: "color",
      name: "Color",
      rows: [
        { name: "Balayage", duration: "3 hr 30 min", price: "from $285" },
        { name: "Full highlights", duration: "3 hr", price: "from $260" },
        { name: "Partial highlights", duration: "2 hr 30 min", price: "from $195" },
        { name: "Root touch-up", duration: "1 hr 30 min", price: "$95" },
        { name: "Color correction", price: "Quoted at your consultation" },
      ],
    },
    {
      id: "finish",
      name: "Finish",
      rows: [
        { name: "Gloss and blow-dry", duration: "1 hr", price: "$85" },
        { name: "Haircut with color", duration: "45 min", price: "$65" },
      ],
    },
  ],

  portfolio: [
    { src: `${dir}/portfolio-3.webp`, alt: "Copper-brown waves falling down the back, seen from the side.", width: 1125, height: 1500 },
    { src: `${dir}/portfolio-1.webp`, alt: "Long brunette hair with soft golden ends, seen from behind in a garden.", width: 1043, height: 1500 },
    { src: `${dir}/portfolio-5.webp`, alt: "A straight blonde bob with a soft root, seen from behind.", width: 1000, height: 1500, focus: "50% 60%" },
    { src: `${dir}/portfolio-7.webp`, alt: "Natural curls with copper ends.", width: 1000, height: 1500, focus: "50% 25%" },
    { src: `${dir}/portfolio-4.webp`, alt: "Dark roots melting into golden ends on wavy hair.", width: 1125, height: 1500 },
    { src: `${dir}/portfolio-6.webp`, alt: "A copper bob with light blonde ends, seen from behind.", width: 1000, height: 1500, focus: "50% 65%" },
    { src: `${dir}/portfolio-2.webp`, alt: "Long sun-lightened curls with highlights, seen from behind.", width: 1000, height: 1500 },
    { src: `${dir}/portfolio-9.webp`, alt: "A dark bob with wide blonde face-framing highlights, in profile.", width: 1000, height: 1500, focus: "50% 45%" },
    { src: `${dir}/portfolio-8.webp`, alt: "Golden-copper curls in a twisted half-up style, seen from behind.", width: 1001, height: 1500, focus: "50% 40%" },
  ],

  about: {
    text: "Hi, I'm Carys. I've done color since 2014 and moved into my own suite in 2021. I only book one person at a time, so nobody is processing in the corner while I start someone else. We'll talk through what your hair has been through before I mix anything.",
    photo: {
      src: `${dir}/about.webp`,
      alt: "Hands painting lightener onto a section of hair over foil.",
      width: 1400,
      height: 933,
      focus: "60% 50%",
    },
  },

  social: [
    { src: `${dir}/social-1.webp`, alt: "Foils layered through long brown hair.", width: 800, height: 800 },
    { src: `${dir}/social-2.webp`, alt: "A hand pointing at a shade on a color swatch chart.", width: 800, height: 800 },
    { src: `${dir}/social-3.webp`, alt: "Copper hair tied in a loose knot at the back.", width: 800, height: 800 },
    { src: `${dir}/social-4.webp`, alt: "A bright salon with a stylist working at a chair by the window.", width: 800, height: 800 },
    { src: `${dir}/social-5.webp`, alt: "Tint brushes, a comb and a mixing bowl on a white counter.", width: 800, height: 800 },
    { src: `${dir}/social-6.webp`, alt: "A messy top knot against a pale pink wall.", width: 800, height: 800 },
  ],

  reviews: [
    {
      quote: "She told me up front it would take two visits to get where I wanted, and what each one would cost. It took two visits.",
      name: "Lauren P.",
      place: "Costa Mesa",
    },
    {
      quote: "First colorist who wrote down my formula and what we'd change next time, then texted it to me.",
      name: "Mia T.",
      place: "Newport Beach",
    },
    {
      quote: "I came in with box dye and a lot of regret. She was kind about it.",
      name: "Renee A.",
      place: "Huntington Beach",
    },
  ],

  policies: [
    {
      title: "Deposit",
      text: "A $50 deposit holds your appointment and comes off your total. Deposits are non-refundable.",
    },
    {
      title: "Running late",
      text: "Color takes the time it takes. If you're more than 15 minutes late I may need to change the service or reschedule you.",
    },
    {
      title: "Cancellations",
      text: "Please give 48 hours' notice to move or cancel. Inside 48 hours the deposit is kept. A no-show is charged 50% of the service.",
    },
  ],

  faq: [
    {
      question: "Why do I need a consultation first?",
      answer: "So the price and the time I quote are real. It's 20 minutes, and you can send photos ahead if that's easier.",
    },
    {
      question: "How long will I be there?",
      answer: "Plan on three to four hours for balayage or full highlights. Root touch-ups are about ninety minutes.",
    },
    {
      question: "Can you fix box dye or a color that went wrong?",
      answer: "Usually, and sometimes over more than one visit. I'll tell you which at the consultation.",
    },
    {
      question: "How should my hair be when I come in?",
      answer: "Dry and detangled. A day or two since your last wash is fine.",
    },
    {
      question: "Do you cut hair too?",
      answer: "Yes, with a color service. I don't book cut-only appointments.",
    },
    {
      question: "Where do I park?",
      answer: "There are marked guest spaces in front of the building.",
    },
  ],

  hours: [
    { days: "Wed to Fri", time: "9:00 to 6:00" },
    { days: "Sat", time: "8:00 to 3:00" },
    { days: "Sun to Tue", time: "Closed" },
  ],

  location: {
    text: "Suite 7, Eastside Costa Mesa, Costa Mesa, CA 92627",
    parkingNote: "Marked guest spaces in front of the building.",
  },

  form: {
    topics: ["Balayage or highlights", "Root touch-up", "Color correction", "Not sure"],
  },

  before: {
    bio: "balayage + blonding · costa mesa · books open · consult required for new clients",
    links: [
      "Book an appointment",
      "NEW CLIENTS READ FIRST",
      "Pricing",
      "Policies",
      "Products I use",
      "Summer 2024 availability",
      "Instagram",
    ],
    avatar: { src: `${dir}/avatar.webp`, alt: "", width: 240, height: 240 },
  },

  // Warm white, soft charcoal ink, one copper accent. Squarer corners and a
  // grotesque pairing so it does not read as the lash studio recolored.
  theme: {
    base: "#FAF8F5",
    surface: "#FFFFFF",
    ink: "#2E2C2A",
    accent: "#A4532A",
    radius: "6px",
    buttonRadius: "6px",
    fonts: { heading, body, headingWeight: 500, headingTracking: "-0.035em" },
  },
};
