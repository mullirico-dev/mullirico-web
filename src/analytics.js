const key = 'mullirico.analytics.v1';
const measurement = import.meta.env.VITE_GA4_MEASUREMENT_ID;
let active = false;
let initialized = false;
let choice;

export function eligible(id = measurement, location = window.location) {
  return (
    /^G-[A-Z0-9]{6,16}$/.test(id) &&
    location.protocol === 'https:' &&
    ['www.mullirico.com', 'mullirico.com'].includes(location.hostname) &&
    ['/', '/menu/', '/menu'].includes(location.pathname) &&
    navigator.globalPrivacyControl !== true &&
    navigator.doNotTrack !== '1'
  );
}

export function preference() {
  if (choice) return choice;
  try {
    const saved = localStorage.getItem(key);
    return ['yes', 'no'].includes(saved) ? saved : null;
  } catch {
    return null;
  }
}

function tag() {
  window.dataLayer.push(arguments);
}

function referrer() {
  try {
    const url = new URL(document.referrer);
    return ['https:', 'http:'].includes(url.protocol) ? url.origin : '';
  } catch {
    return '';
  }
}

export function applyChoice(accept, remember = true) {
  if (!eligible()) return;
  if (remember) {
    choice = accept ? 'yes' : 'no';
    try {
      localStorage.setItem(key, choice);
      choice = undefined;
    } catch {
      /* In-memory choice only. */
    }
  }
  window['ga-disable-' + measurement] = !accept;
  if (!accept) {
    if (!active && !remember) return;
    if (active) tag('consent', 'update', { analytics_storage: 'denied' });
    active = false;
    try {
      for (const part of document.cookie.split(';')) {
        const name = part.trim().split('=')[0];
        if (name === '_ga' || name === '_ga_' + measurement.slice(2)) {
          for (const domain of ['', '; Domain=mullirico.com'])
            document.cookie = name + '=; Max-Age=0; Path=/; Secure' + domain;
        }
      }
    } catch {
      /* Cookie access can be blocked. Collection stays disabled. */
    }
    return;
  }
  if (active) return;
  active = true;
  if (initialized) {
    tag('consent', 'update', { analytics_storage: 'granted' });
    return;
  }
  initialized = true;
  const menu = location.pathname !== '/';
  window.dataLayer = window.dataLayer || [];
  tag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'granted',
  });
  tag('js', new Date());
  // Each static document configures the tag once. It sends the page view itself.
  tag('config', measurement, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    page_location: location.origin + (menu ? '/menu/' : '/'),
    page_title: menu ? 'Our menu' : 'MulliRico Café and Bakery',
    page_referrer: referrer(),
  });
  const script = document.createElement('script');
  script.async = true;
  script.referrerPolicy = 'origin';
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurement;
  document.head.appendChild(script);
}

// Called only by the explicit photo action with a product from the published menu.
export function productOpened(product) {
  if (active && eligible())
    tag('event', 'view_item', {
      send_to: measurement,
      items: [
        { item_name: product.name, item_category: product.group, quantity: 1 },
      ],
    });
}
