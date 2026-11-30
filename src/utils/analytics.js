import { getPageSeo, normalisePath, pageRegistry, site } from '../config/seo.js';

export const measurementId = 'G-WGJYBRX3HD';
export const consentKey = 'aloha-analytics-choice';
let started = false;
let previousPage;

function referringOrigin() {
  try {
    const referrer = new URL(document.referrer);
    return ['https:', 'http:'].includes(referrer.protocol) ? referrer.origin + '/' : '';
  } catch { return ''; }
}

export function analyticsChoice() {
  try { return localStorage.getItem(consentKey); } catch { return null; }
}

function enabled() {
  return location.origin === site.origin && analyticsChoice() === 'granted';
}

function start() {
  if (started || !enabled()) return;
  started = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  // Apply before tag bootstrap as well as on config: the stream's Google tag
  // can initialise its destination before processing our explicit config.
  window.gtag('set', 'send_page_view', false);
  window.gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
  window.gtag('js', new Date());
  window.gtag('config', measurementId, { send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false });
  const script = document.createElement('script');
  script.id = 'aloha-analytics';
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.appendChild(script);
}

export function trackPage(pathname) {
  const path = normalisePath(pathname);
  if (!enabled() || !pageRegistry[path]) return;
  start();
  const url = site.origin + path;
  if (previousPage === url) return;
  window.gtag('event', 'page_view', {
    page_location: url,
    page_title: getPageSeo(path).title,
    // Use only known site URLs; never transmit raw query strings or fragments.
    page_referrer: previousPage || referringOrigin(),
    send_to: measurementId,
  });
  previousPage = url;
}

export function trackEnquiry() {
  if (!enabled()) return;
  start();
  window.gtag('event', 'generate_lead', { method: 'contact_form', send_to: measurementId });
}

export function saveAnalyticsChoice(choice) {
  const wasGranted = analyticsChoice() === 'granted';
  try { localStorage.setItem(consentKey, choice); } catch { return false; }
  if (wasGranted && choice !== 'granted') {
    window[`ga-disable-${measurementId}`] = true;
    for (const cookie of document.cookie.split(';')) {
      const name = cookie.split('=')[0].trim();
      if (!name.startsWith('_ga')) continue;
      for (const domain of ['', `;domain=${location.hostname}`, `;domain=.${location.hostname}`]) {
        document.cookie = `${name}=;max-age=0;path=/${domain}`;
      }
    }
    location.reload();
  }
  return true;
}
