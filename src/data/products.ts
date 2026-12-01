export type Product = {
  slug: string;
  name: string;
  shortDescription: string; // shown on the card
  description: string; // shown on the product page
  image: string;
  imageAlt: string;
  price?: string; // display string, e.g. "$20"
  zeffyUrl?: string; // optional per-product embed, falls back to the shop
};

export const DEFAULT_ZEFFY_URL =
  "https://www.zeffy.com/embed/ticketing/early-cardiovascular-health-outreachs-shop";

export const products: Product[] = [
  {
    slug: "echo-and-friends-2027-wall-calendar",
    name: "Echo and Friends 2027 Wall Calendar",
    shortDescription: "The Echo and Friends 2027 calendar is an 8.5”x8.5” sized wall calendar.",
    description: "The Echo and Friends 2027 calendar is an 8.5”x8.5” sized wall calendar. It is fully illustrated with cute, colorful, chibi-style Echo and Friends characters. Featured in the calendar are important, well-known events and holidays, as well as lesser-known, heart-healthy dates that we have hand-picked to highlight and celebrate.",
    image: "/calendar/2027-product/2027-Calendar-Merch-ECHO.png",
    imageAlt: "ECHO 2027 Calendar",
  },
];

export const getProduct = (slug: string) =>
  products.find((p) => p.slug === slug);