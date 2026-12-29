// Metadata and structured data for the homepage. The prerender
// script injects these into the initial HTML.

import { site } from './content/site.js';

export const pages = {
  privacy: {
    path: '/privacy/',
    title: 'Social media privacy policy | MulliRico Café and Bakery',
    description:
      'How MulliRico Social Agent handles Facebook and Instagram messages, comments and replies.',
  },
  deletion: {
    path: '/data-deletion/',
    title: 'Social data deletion | MulliRico Café and Bakery',
    description:
      'How to request deletion of your Facebook and Instagram data from MulliRico Social Agent.',
  },
  home: {
    path: '/',
    title: 'MulliRico Café and Bakery | Coffee shop in Cypress, Houston TX',
    description:
      'MulliRico is a family-run café and bakery at 9522 Huffmeister Rd, Houston TX. Specialty coffee, artisan sourdough, and homemade bakery — crafted from scratch.',
  },
  menu: {
    path: '/menu/',
    title: 'Menu | MulliRico Café and Bakery',
    description:
      'Browse specialty coffee, matcha, sourdough melts, signature focaccia, cupcakes, and other fresh bakes at MulliRico in Cypress, Houston.',
  },
};

export function pageForPath(pathname) {
  const path = pathname.endsWith('/') ? pathname : pathname + '/';
  return Object.keys(pages).find((page) => pages[page].path === path) ?? 'home';
}

export function cafeJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'CafeOrCoffeeShop',
    name: site.name,
    url: site.url,
    telephone: '+1-346-563-8998',
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      postalCode: site.address.zip,
      addressCountry: 'US',
    },
    servesCuisine: ['Coffee', 'Bakery', 'Sandwiches', 'Desserts'],
    hasMenu: `${site.url}/menu/`,
    sameAs: [site.instagram.url],
    foundingDate: site.openingDate,
    slogan: site.tagline,
  };
}

export function jsonLdForPage() {
  return [cafeJsonLd()];
}
