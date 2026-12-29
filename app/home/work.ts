export type WorkItem = {
  name: string;
  href: string;
  kind: string;
  image: string;
  alt: string;
};

// Add new projects here. Keep names and URLs real.
export const work: WorkItem[] = [
  {
    name: "Milik & Associates",
    href: "https://www.milikinsurance.com",
    kind: "Website",
    image: "/home/work-milik.webp",
    alt: "Milik & Associates website",
  },
  {
    name: "The BBQ HQ",
    href: "https://www.thebbqhq.com",
    kind: "ADA compliance",
    image: "/home/work-bbqhq.webp",
    alt: "The BBQ HQ site",
  },
  {
    name: "MPC Gold",
    href: "https://mpcgold.com",
    kind: "ADA compliance",
    image: "/home/work-mpcgold.webp",
    alt: "MPC Gold site",
  },
  {
    name: "Onyx Exterior Services",
    href: "https://onyxexteriorservices.com",
    kind: "Website",
    image: "/home/work-onyx.webp",
    alt: "Onyx Exterior Services website",
  },
];
