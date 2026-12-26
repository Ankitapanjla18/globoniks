/**
 * The contact form's "What are you looking for?" options, and the `?about=`
 * slugs that preselect one. Shared by the contact form (preselects from
 * `?about=<slug>`) and the phone action bar (prefills the WhatsApp text and
 * carries `?about=` into the form link). Kept apart from src/data/ so
 * client components can use it without shipping page copy in the bundle.
 *
 * Every page that sells one specific thing passes its slug, so the visitor
 * never has to re-state on the form what the page they came from was about:
 * offer pages (/build/<slug>/), service pages (/services/<slug>/) and the
 * white-label calls to action.
 */
export const INTERESTS = [
  "A two-week discovery sprint",
  "An online shop like FuzzBall Factory",
  "A marketplace or e-commerce platform",
  "A SaaS / multi-tenant platform",
  "An operations or compliance system",
  "A mobile app",
  "One of your platforms, under my brand (Schools, Jewellery)",
  "Maintenance for an existing system",
  "Not sure yet — just exploring",
] as const;

export type Interest = (typeof INTERESTS)[number];

export const ABOUT_TO_INTEREST: Record<string, Interest> = {
  // Offer pages -- src/data/offers.ts
  "online-shop": "An online shop like FuzzBall Factory",
  // Service pages -- src/data/services.ts
  "marketplace-platforms": "A marketplace or e-commerce platform",
  "saas-platforms": "A SaaS / multi-tenant platform",
  "operations-compliance": "An operations or compliance system",
  "mobile-apps": "A mobile app",
  maintenance: "Maintenance for an existing system",
  // White-label calls to action (projects page, offered platforms)
  "white-label": "One of your platforms, under my brand (Schools, Jewellery)",
};

/** `?about=` slug for a path, when the page is about one thing. */
export function aboutForPath(pathname: string): string | undefined {
  const slug = pathname.match(/^\/(?:build|services)\/([^/]+)/)?.[1];
  return slug && slug in ABOUT_TO_INTEREST ? slug : undefined;
}

/** Contact link that preselects the interest when there is one. */
export function contactHref(about?: string): string {
  return about ? `/contact/?about=${about}` : "/contact/";
}
