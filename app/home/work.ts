export type WorkItem = {
  name: string;
  href: string;
  kind: string;
  image: string;
};

// Add new projects here. Keep names and URLs real.
export const work: WorkItem[] = [
  {
    name: "Milik & Associates",
    href: "https://www.milikinsurance.com",
    kind: "Website",
    image: "/home/work-milik.webp",
  },
  {
    name: "The BBQ HQ",
    href: "https://www.thebbqhq.com",
    kind: "Website",
    image: "/home/work-bbqhq.webp",
  },
  {
    name: "MPC Gold",
    href: "https://mpcgold.com",
    kind: "Website",
    image: "/home/work-mpcgold.webp",
  },
];
