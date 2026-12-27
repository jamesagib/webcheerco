import type { Labels, SectionKey, SiteConfig } from "./types";

// Default headings and button labels. A site overrides any of them in its
// own config (`labels: { services: "Packages", book: "Check my date" }`).
export const defaultLabels: Labels = {
  book: "Book now",
  seePrices: "See prices",
  text: "Text {owner}",
  textShort: "Text",
  call: "Call",
  follow: "Follow",
  close: "Close",
  menu: "Menu",

  navServices: "Prices",
  navPortfolio: "Work",
  navAbout: "About",
  navVisit: "Visit",

  services: "Services and prices",
  portfolio: "Recent work",
  about: "Meet {owner}",
  reviews: "What clients say",
  policies: "Before you book",
  faq: "Questions I get a lot",
  visit: "Visit",
  hours: "Hours",
  location: "Where I am",
  parking: "Parking",
  closing: "Pick a time that works for you",

  samplePill: "Sample site",
  samplePrices: "Sample prices",
  samplePhotos: "Sample photos",
  sampleReviews: "Sample reviews",
  sampleHandle: "(sample)",
  ratingLine: "{rating} from {count} reviews (sample)",
  footerNote: "Sample site by Webcheer. This business is fictional.",
  copyright: "© 2026 {name}",

  openPhoto: "Open photo",
  previousPhoto: "Previous photo",
  nextPhoto: "Next photo",

  formHeading: "Ask me something",
  formIntro: "Not sure what to book? Send a note and I'll point you to the right thing.",
  formName: "Your name",
  formContact: "Phone or email",
  formTopic: "What's it about?",
  formTopicPlaceholder: "Choose one",
  formMessage: "Message",
  formSubmit: "Send",
  formSuccess: "Sample site. Nothing was sent.",
  formErrorName: "Add your name so I know who's asking",
  formErrorContact: "Add a phone number or an email I can reply to",
  formErrorTopic: "Pick the closest one",
  formErrorMessage: "Write a line or two",
};

export function labelsFor(site: SiteConfig): Labels {
  const merged = { ...defaultLabels, ...site.labels };
  const fill = (s: string) =>
    s
      .replaceAll("{owner}", site.ownerFirstName)
      .replaceAll("{name}", site.name)
      .replaceAll("{rating}", site.rating.value)
      .replaceAll("{count}", String(site.rating.count));
  return Object.fromEntries(
    Object.entries(merged).map(([k, v]) => [k, fill(v)]),
  ) as Labels;
}

export function sectionOn(site: SiteConfig, key: SectionKey): boolean {
  return site.sections?.[key] !== false;
}
