// Everything a sample site says, shows or links to lives in one SiteConfig.
// The components under app/sample/components read this and nothing else.

export type Photo = {
  /** Path under /public, e.g. "/sample/<slug>/portfolio-1.webp". */
  src: string;
  alt: string;
  width: number;
  height: number;
  /** CSS object-position for cropped tiles, e.g. "50% 30%". Defaults to center. */
  focus?: string;
};

/** The object returned by a next/font call. */
export type Font = { style: { fontFamily: string } };

export type SectionKey =
  | "facts"
  | "services"
  | "portfolio"
  | "about"
  | "socialGrid"
  | "reviews"
  | "policies"
  | "faq"
  | "visit"
  | "closing";

export type Labels = {
  // Buttons
  book: string;
  seePrices: string;
  text: string; // "{owner}" is replaced
  textShort: string;
  call: string;
  follow: string;
  close: string;
  menu: string;
  // Header links
  navServices: string;
  navPortfolio: string;
  navAbout: string;
  navVisit: string;
  // Section headings
  services: string;
  portfolio: string;
  about: string; // "{owner}" is replaced
  reviews: string;
  policies: string;
  faq: string;
  visit: string;
  hours: string;
  location: string;
  parking: string;
  closing: string;
  // "Sample" markers
  samplePill: string;
  samplePrices: string;
  samplePhotos: string;
  sampleReviews: string;
  sampleHandle: string;
  ratingLine: string; // "{rating}" and "{count}" are replaced
  footerNote: string;
  copyright: string; // "{name}" is replaced
  // Portfolio viewer
  openPhoto: string;
  previousPhoto: string;
  nextPhoto: string;
  // Question form
  formHeading: string;
  formIntro: string;
  formName: string;
  formContact: string;
  formTopic: string;
  formTopicPlaceholder: string;
  formMessage: string;
  formSubmit: string;
  formSuccess: string;
  formErrorName: string;
  formErrorContact: string;
  formErrorTopic: string;
  formErrorMessage: string;
};

export type SiteConfig = {
  slug: string;
  name: string;
  shortName: string;
  tradeLabel: string;
  ownerFirstName: string;
  neighborhood: string;
  city: string;
  state: string;
  phone: { display: string; tel: string; sms: string };
  handle: string;
  licenseLine: string;

  hero: { headline: string; subhead: string; photo: Photo };
  facts: string[];

  /**
   * url set: every booking button is a plain link to it, opened in a new tab.
   * url null: the button opens an in-page sheet that shows `note` instead.
   */
  booking: { url: string | null; note: string };

  rating: { value: string; count: number };

  services: {
    id: string;
    name: string;
    rows: { name: string; duration?: string; price: string; note?: string }[];
  }[];

  portfolio: Photo[];
  about: { text: string; photo: Photo };
  social: Photo[];
  reviews: { quote: string; name: string; place: string }[];
  policies: { title: string; text: string }[];
  faq: { question: string; answer: string }[];
  hours: { days: string; time: string }[];
  location: { text: string; parkingNote: string };
  form: { topics: string[] };

  before: { bio: string; links: string[]; avatar: Photo };

  theme: {
    base: string;
    surface: string;
    ink: string;
    accent: string;
    /** Corner radius for cards and photos, and for buttons. */
    radius: string;
    buttonRadius: string;
    fonts: {
      heading: Font;
      body: Font;
      headingWeight: number;
      headingTracking: string;
    };
  };

  /** Sections are on unless switched off here. The order is fixed. */
  sections?: Partial<Record<SectionKey, boolean>>;
  /** Overrides for the default headings and button labels in labels.ts. */
  labels?: Partial<Labels>;
};
