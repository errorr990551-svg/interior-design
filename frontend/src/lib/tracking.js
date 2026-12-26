// Analytics and lead-source helpers shared by the React app (src/) and the static guide/blog
// pages (scripts/content/build.mjs). No imports, so plain Node can load it too.

// GA4 measurement IDs look like G-XXXXXXXXXX. Anything else is ignored, so a typo can't inject markup.
const GA4_ID_PATTERN = /^G-[A-Z0-9]{4,16}$/;

// Remembers the first page and referrer of the visit (per tab), so a lead email can say where the
// visitor arrived from. It stays in the browser and is only sent along with a submitted form.
const LANDING_SCRIPT =
  "<script>try{if(!sessionStorage.getItem('lead_src'))sessionStorage.setItem('lead_src',JSON.stringify({page:(location.pathname+location.search).slice(0,300),ref:document.referrer.slice(0,300)}))}catch(e){}</script>";

// Tags for <head>. GA4 loads only when a valid measurement ID is configured in data/site.config.json.
export function analyticsHead(ga4Id) {
  const tags = [LANDING_SCRIPT];
  if (ga4Id && GA4_ID_PATTERN.test(ga4Id)) {
    tags.push(
      `<script async src="https://www.googletagmanager.com/gtag/js?id=${ga4Id}"></script>`,
      `<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${ga4Id}');</script>`,
    );
  }
  return tags.join('\n');
}

// Sends a GA4 event when GA4 is loaded; does nothing otherwise. Never pass names, emails or phone
// numbers here: Google Analytics does not allow personal data.
export function track(name, params = {}) {
  try {
    if (typeof window !== 'undefined' && typeof window.gtag === 'function') window.gtag('event', name, params);
  } catch (_) {}
}

// The landing page and referrer saved by LANDING_SCRIPT, for the lead email.
export function leadSource() {
  try {
    const saved = JSON.parse(window.sessionStorage.getItem('lead_src') || '{}');
    return { landingPage: saved.page || '', referrer: saved.ref || '', formPage: window.location.pathname };
  } catch (_) {
    return { landingPage: '', referrer: '', formPage: '' };
  }
}
