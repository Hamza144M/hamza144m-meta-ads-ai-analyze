/** Public site settings used for SEO. All values come from env vars set at build time. */

function siteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/$/, "");
  // Vercel sets this automatically to the production domain.
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

export const SITE_URL = siteUrl();
export const SITE_NAME = "Meta Ads AI Analyzer";
export const SITE_TITLE = "Meta Ads AI Analyzer: AI audit for Facebook & Instagram ads reports";
export const SITE_DESCRIPTION =
  "Upload your Meta Ads Manager CSV or Excel report and get an instant AI audit: KPI dashboard, scorecard, wasted spend, creative fatigue, funnel leaks and a scaling plan. No Facebook login needed.";

/**
 * How visitors hire you for Meta Ads services. Set any of these in Vercel; the
 * "Need help fixing your ads?" section and buttons only show when at least one is set.
 * NEXT_PUBLIC_WHATSAPP_NUMBER: digits with country code, e.g. 923001234567.
 */
export const HIRE_CONTACT = {
  whatsapp: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(/\D/g, ""),
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "",
  formUrl: process.env.NEXT_PUBLIC_HIRE_FORM_URL?.trim() || "",
};
export const HIRE_ENABLED = Boolean(HIRE_CONTACT.whatsapp || HIRE_CONTACT.email || HIRE_CONTACT.formUrl);
