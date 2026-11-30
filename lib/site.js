// Public site settings. Nothing here is secret: every value ships to the browser.
// Override per environment with NEXT_PUBLIC_* variables (see .env.example).

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://sylvester-otieno.com').replace(/\/$/, '');

// Formspree form endpoints are public by design: the browser posts to them directly.
// Abuse protection lives in the Formspree dashboard (allowed domains, spam filtering)
// and in the hidden honeypot field on the form.
export const CONTACT_ENDPOINT =
  process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT || 'https://formspree.io/f/meerrvwe';
