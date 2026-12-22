// One place for the facts search engines and social previews read.
export const SITE_URL = "https://alphamigrations.eu";
export const SITE_NAME = "Alpha Migrations";
export const CONTACT_EMAIL = "alpha@alphamigrations.eu";
export const DEFAULT_SHARE_IMAGE = {
  path: "/images/office-images/office-1.jpg",
  width: 1920,
  height: 1081,
  alt: "Alpha Migrations team at work",
};

export const SOCIAL_PROFILES = [
  "https://www.instagram.com/alphamigrations/",
  "https://www.youtube.com/@AlphaMIgrations",
  "https://x.com/AlphaMigrations",
  "https://www.linkedin.com/company/alpha-migrations/home/",
  "https://uk.pinterest.com/alphamigration/",
  "https://www.facebook.com/AlphaMigratiion/",
];

// Pages listed in public/sitemap.xml; keep the two in step.
export function absoluteUrl(path = "/") {
  const withSlash = path.endsWith("/") ? path : `${path}/`;
  return `${SITE_URL}${withSlash === "//" ? "/" : withSlash}`;
}
