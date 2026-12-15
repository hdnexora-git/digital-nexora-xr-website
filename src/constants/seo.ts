import { servicePages } from "./servicePages";

// Update when a custom domain is connected.
export const SITE_URL = "https://www.hdnexora.in";

export type RouteMeta = {
  title: string;
  description: string;
  indexable: boolean;
  prerender: boolean;
};

const DEFAULT_DESCRIPTION =
  "HD Nexora is a digital marketing company in Coimbatore for SEO, local SEO, social media marketing, website development and product photography.";

export const routeMeta: Record<string, RouteMeta> = {
  "/": {
    title: "Digital Marketing Company in Coimbatore | HD Nexora",
    description: DEFAULT_DESCRIPTION,
    indexable: true,
    prerender: true,
  },
  ...Object.fromEntries(
    servicePages.map((page) => [
      page.path,
      { title: page.metaTitle, description: page.metaDescription, indexable: page.indexable, prerender: true },
    ]),
  ),
  "/our-team": {
    title: "Dhanush Kumar S & Hariharasudhan M | HD NEXORA WEBTEC",
    description:
      "Meet Dhanush Kumar S and Hariharasudhan M, the team behind HD NEXORA WEBTEC, a digital marketing and website development company in Coimbatore.",
    indexable: true,
    prerender: true,
  },
  "/privacy-policy": {
    // Placeholder: stays out of search results until its wording is final.
    title: "Privacy Policy | HD NEXORA WEBTEC",
    description: "Privacy policy for HD NEXORA WEBTEC.",
    indexable: false,
    prerender: true,
  },
  "/terms-and-conditions": {
    title: "Terms & Conditions | HD NEXORA WEBTEC",
    description:
      "Terms & Conditions for HD NEXORA WEBTEC digital marketing services: monthly service, payment terms, scope, cancellation and results.",
    indexable: true,
    prerender: true,
  },
  "/book-project": {
    title: "Book a Project | HD NEXORA WEBTEC",
    description: DEFAULT_DESCRIPTION,
    indexable: false,
    prerender: false,
  },
};

export const NOT_FOUND_TITLE = "Page Not Found | HD NEXORA WEBTEC";
