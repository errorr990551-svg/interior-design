// Lead tools shared by the React pages: GA4 analytics, WhatsApp chat link and lead source.
// Both are switched on from data/site.config.json ("leads"); empty values keep them off.
import config from '../../data/site.config.json';

const leads = config.leads || {};
const rawGa = (leads.gaMeasurementId || '').trim();

export const GA_ID = /^G-[A-Z0-9]+$/.test(rawGa) ? rawGa : '';
export const WHATSAPP_NUMBER = (leads.whatsappNumber || '').replace(/\D/g, '');

export function whatsappUrl() {
  if (!WHATSAPP_NUMBER) return '';
  const text = leads.whatsappMessage ? `?text=${encodeURIComponent(leads.whatsappMessage)}` : '';
  return `https://wa.me/${WHATSAPP_NUMBER}${text}`;
}

// Loads GA4 once, in the browser only. GA4's enhanced measurement records the in-app page changes.
export function loadAnalytics() {
  if (!GA_ID || typeof window === 'undefined' || window.gtag) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', GA_ID);
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(s);
}

export function track(event, params = {}) {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') window.gtag('event', event, params);
}

// The page the form was sent from, plus the page before it when that was on this site
// (city guides link to /#consultation, so the guide shows up here as "came from").
export function leadSource() {
  if (typeof window === 'undefined') return '';
  const here = window.location.pathname;
  let from = '';
  try {
    const ref = new window.URL(document.referrer);
    if (ref.origin === window.location.origin && ref.pathname !== here) from = ref.pathname;
  } catch (_) {}
  return from ? `${here} (came from ${from})` : here;
}
