// Single source of truth for URLs, per-page SEO tags, structured data and business details.
// Used by the React app (client-side head updates), the prerender step (static HTML per route)
// and the sitemap generator, so they can't drift apart.
import { homeFaqs, aboutFaqs, servicesFaqs, portfolioFaqs } from './content/faqs';
import { PORTFOLIO_ROOMS } from './content/portfolio';
import { SERVICE_PAGES } from './content/services';
import { GUIDE_2BHK } from './content/guide2bhk';

export const SITE_URL = 'https://2bhkinteriors.in';
export const SITE_NAME = '2BHK Interiors';

// Business details shown on the site and in structured data.
// Use 'Bengaluru, Karnataka' in the address and schema per specification.
export const BUSINESS = {
  phone: null, // e.g. '+91 XXXXX XXXXX'
  email: 'hello@2bhkinteriors.in',
  city: 'Bengaluru',
  region: 'Karnataka',
  country: 'IN',
  social: {
    instagram: null,
    pinterest: null,
    linkedin: null,
    houzz: null,
  },
};

// Real client testimonials in Bangalore: { quote, author, detail }.
export const TESTIMONIALS = [
  {
    quote:
      'Seeing the exact 3D render of our 2BHK in Whitefield before carpenter work started saved us weeks of doubt. Every switch point and storage measurement was spot on.',
    author: 'Priya & Rohan S.',
    detail: '2BHK Apartment, Whitefield, Bangalore',
  },
  {
    quote:
      'They understood compact Bangalore apartment living completely. Every inch of wardrobe space and the utility dry area was planned to perfection.',
    author: 'Vikram N.',
    detail: '3BHK Home, HSR Layout, Bangalore',
  },
  {
    quote:
      'The mood board set our visual direction immediately, and the final look matched the renders 100%. Professional, transparent, and thorough.',
    author: 'Ananya & Kartik M.',
    detail: 'Apartment Interior, Indiranagar, Bangalore',
  },
];

const OG_IMAGE = {
  url: '/images/portfolio/living-room-curved-white-sofa.jpg',
  width: 1344,
  height: 756,
  alt: 'Living room with a curved white sofa and oval coffee tables, a 2BHK Interiors design (3D visualisation)',
};

export const ROUTES = [
  {
    page: 'home',
    path: '/',
    title: '2BHK Interior Design in Bangalore | 2BHK Interiors',
    description:
      '2BHK interior design in Bangalore and homes across India: mood boards, 2D space planning and 3D visualisation, online or in person. Book a consultation.',
    faqs: homeFaqs,
    lastmod: '2026-12-27',
    images: ['/images/portfolio/sage-bedroom-oak-platform-bed.jpg', '/images/portfolio/living-room-l-shaped-sofa-beam-ceiling.jpg', '/images/portfolio/dining-room-arched-mirrors-sideboard.jpg'],
  },
  {
    page: 'about',
    path: '/about/',
    name: 'About',
    title: 'About 2BHK Interiors | Interior Design Studio, Bangalore',
    description:
      '2BHK Interiors is a residential interior design studio in Bangalore. How we work, what we believe, and why we design homes only.',
    faqs: aboutFaqs,
    lastmod: '2026-11-07',
    images: ['/images/about_banner.jpg', '/images/about_story.jpg'],
  },
  {
    page: 'services',
    path: '/services/',
    name: 'Services',
    title: 'Interior Design Services: Mood Boards to 3D | 2BHK Interiors',
    description:
      'Mood boards, scaled 2D floor plans and photorealistic 3D renders for homes in Bangalore and across India. Timelines, deliverables and how fees work.',
    faqs: servicesFaqs,
    lastmod: '2026-12-03',
    images: ['/images/service_moodboard.jpg', '/images/service_2d_plan.jpg', '/images/service_3d_render.jpg'],
  },
  {
    page: 'portfolio',
    path: '/portfolio/',
    name: 'Portfolio',
    title: 'Interior Design Portfolio: 3D Home Designs | 2BHK Interiors',
    description:
      'Eight rooms from the 2BHK Interiors portfolio in 3D: bedrooms, living rooms, a dining room and a study, with the design decisions behind each one.',
    faqs: portfolioFaqs,
    lastmod: '2026-11-07',
    images: PORTFOLIO_ROOMS.flatMap((room) => room.images.map((i) => i.src)),
  },
  ...SERVICE_PAGES.map((s) => ({
    page: s.page,
    path: s.path,
    name: s.name,
    parent: 'services',
    service: s,
    title: s.title,
    description: s.description,
    faqs: s.faqs,
    lastmod: '2026-12-03',
    images: [s.image.src],
  })),
  {
    page: GUIDE_2BHK.page,
    path: GUIDE_2BHK.path,
    name: GUIDE_2BHK.name,
    guide: GUIDE_2BHK,
    title: GUIDE_2BHK.title,
    description: GUIDE_2BHK.description,
    faqs: GUIDE_2BHK.faqs,
    lastmod: GUIDE_2BHK.modified,
    images: GUIDE_2BHK.sections.filter((x) => x.image).map((x) => x.image.src),
  },
];

export const NOT_FOUND_ROUTE = {
  page: 'notfound',
  path: '/404.html',
  title: 'Page not found | 2BHK Interiors',
  description: 'This page does not exist. Browse the 2BHK Interiors home page, services or portfolio instead.',
  noindex: true,
};

export function routeForPath(pathname = '/') {
  const clean = pathname.replace(/index\.html$/, '');
  const withSlash = clean.endsWith('/') ? clean : `${clean}/`;
  return ROUTES.find((r) => r.path === withSlash) || NOT_FOUND_ROUTE;
}

export function routeForPage(page) {
  return ROUTES.find((r) => r.page === page) || ROUTES[0];
}

export function pathForPage(page, hash) {
  return routeForPage(page).path + (hash ? `#${hash}` : '');
}

const abs = (p) => SITE_URL + p;

// Tags that change per page. The client updates these on navigation; the prerender step writes them into HTML.
export function headTags(route) {
  const canonical = route.noindex ? null : abs(route.path);
  return {
    title: route.title,
    description: route.description,
    robots: route.noindex
      ? 'noindex, follow'
      : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    canonical,
    ogUrl: canonical,
  };
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function headHtml(route) {
  const t = headTags(route);
  const lines = [
    `<title>${esc(t.title)}</title>`,
    `<meta name="description" content="${esc(t.description)}" />`,
    `<meta name="robots" content="${t.robots}" />`,
  ];
  if (t.canonical) lines.push(`<link rel="canonical" href="${t.canonical}" />`);
  lines.push(
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:locale" content="en_IN" />`,
    `<meta property="og:title" content="${esc(t.title)}" />`,
    `<meta property="og:description" content="${esc(t.description)}" />`,
    `<meta property="og:image" content="${abs(OG_IMAGE.url)}" />`,
    `<meta property="og:image:width" content="${OG_IMAGE.width}" />`,
    `<meta property="og:image:height" content="${OG_IMAGE.height}" />`,
    `<meta property="og:image:alt" content="${esc(OG_IMAGE.alt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(t.title)}" />`,
    `<meta name="twitter:description" content="${esc(t.description)}" />`,
    `<meta name="twitter:image" content="${abs(OG_IMAGE.url)}" />`,
    `<meta name="twitter:image:alt" content="${esc(OG_IMAGE.alt)}" />`,
  );
  if (t.ogUrl) lines.push(`<meta property="og:url" content="${t.ogUrl}" />`);
  for (const ld of jsonLd(route)) {
    lines.push(`<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>`);
  }
  return lines.join('\n    ');
}

function organization() {
  const sameAs = Object.values(BUSINESS.social).filter(Boolean);
  return {
    '@type': ['ProfessionalService', 'Organization'],
    '@id': `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    logo: { '@type': 'ImageObject', url: `${SITE_URL}/logo-512.png`, width: 512, height: 512 },
    image: `${SITE_URL}${OG_IMAGE.url}`,
    description: ROUTES[0].description,
    priceRange: 'Design fee ₹50–70 per sq ft of carpet area',
    knowsAbout: [
      'Residential interior design',
      '2BHK interior design',
      'Interior design mood boards',
      '2D space planning',
      '3D interior visualisation',
      'Online interior design',
    ],
    areaServed: [
      { '@type': 'Country', name: 'India' },
      { '@type': 'City', name: 'Bengaluru' },
      { '@type': 'AdministrativeArea', name: 'Karnataka' },
      { '@type': 'Place', name: 'Indiranagar, Bengaluru' },
      { '@type': 'Place', name: 'Koramangala, Bengaluru' },
      { '@type': 'Place', name: 'Whitefield, Bengaluru' },
      { '@type': 'Place', name: 'HSR Layout, Bengaluru' },
      { '@type': 'Place', name: 'Sarjapur Road, Bengaluru' },
      { '@type': 'Place', name: 'Jayanagar, Bengaluru' },
      { '@type': 'Place', name: 'Hebbal, Bengaluru' },
    ],
    address: {
      '@type': 'PostalAddress',
      addressLocality: BUSINESS.city,
      addressRegion: BUSINESS.region,
      addressCountry: BUSINESS.country,
    },
    ...(BUSINESS.phone ? { telephone: BUSINESS.phone } : {}),
    ...(BUSINESS.email ? { email: BUSINESS.email } : {}),
    ...(sameAs.length ? { sameAs } : {}),
    founder: { '@id': FOUNDER_ID },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Residential Interior Design Services',
      itemListElement: SERVICE_PAGES.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', '@id': serviceId(s), name: s.serviceName, url: abs(s.path) },
      })),
    },
  };
}

// Only facts the studio has confirmed: first name, role and city. Extend once full details are supplied.
const FOUNDER_ID = `${SITE_URL}/about/#founder`;
function founder() {
  return {
    '@type': 'Person',
    '@id': FOUNDER_ID,
    name: 'Ayush',
    jobTitle: 'Founder',
    worksFor: { '@id': `${SITE_URL}/#organization` },
    workLocation: { '@type': 'City', name: 'Bengaluru' },
  };
}

const serviceId = (s) => `${abs(s.path)}#service`;
const AREA_SERVED = [
  { '@type': 'Country', name: 'India' },
  { '@type': 'City', name: 'Bengaluru' },
];

function serviceNode(s) {
  return {
    '@type': 'Service',
    '@id': serviceId(s),
    name: s.serviceName,
    serviceType: s.serviceName,
    url: abs(s.path),
    description: s.schemaDescription,
    provider: { '@id': `${SITE_URL}/#organization` },
    areaServed: AREA_SERVED,
  };
}

export function jsonLd(route) {
  if (route.noindex) return [];
  const graph = [];
  if (route.page === 'home') {
    graph.push(organization(), {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      inLanguage: 'en-IN',
      publisher: { '@id': `${SITE_URL}/#organization` },
    });
  } else {
    const trail = [{ name: 'Home', path: '/' }];
    if (route.parent) {
      const parent = routeForPage(route.parent);
      trail.push({ name: parent.name, path: parent.path });
    }
    trail.push({ name: route.name, path: route.path });
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: trail.map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t.name, item: abs(t.path) })),
    });
  }

  const webPageType = route.page === 'about' ? 'AboutPage' : 'WebPage';
  graph.push({
    '@type': webPageType,
    '@id': `${abs(route.path)}#webpage`,
    url: abs(route.path),
    name: route.title,
    description: route.description,
    inLanguage: 'en-IN',
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': `${SITE_URL}/#organization` },
  });

  if (route.page === 'about') graph.push(founder());
  if (route.page === 'services') graph.push(...SERVICE_PAGES.map(serviceNode));
  if (route.service) graph.push(serviceNode(route.service));

  if (route.guide) {
    const g = route.guide;
    graph.push({
      '@type': 'Article',
      '@id': `${abs(route.path)}#article`,
      headline: g.h1,
      description: g.description,
      datePublished: g.published,
      dateModified: g.modified,
      inLanguage: 'en-IN',
      mainEntityOfPage: { '@id': `${abs(route.path)}#webpage` },
      image: route.images.map(abs),
      author: { '@id': `${SITE_URL}/#organization` },
      publisher: { '@id': `${SITE_URL}/#organization` },
    });
  }

  if (route.faqs?.length) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: route.faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    });
  }
  return [{ '@context': 'https://schema.org', '@graph': graph }];
}

// Called on client-side navigation so the open tab matches what the static HTML for that URL says.
export function applyHead(route) {
  if (typeof document === 'undefined') return;
  const t = headTags(route);
  document.title = t.title;
  const set = (selector, attr, value) => {
    const el = document.head.querySelector(selector);
    if (el && value) el.setAttribute(attr, value);
  };
  set('meta[name="description"]', 'content', t.description);
  set('meta[name="robots"]', 'content', t.robots);
  set('link[rel="canonical"]', 'href', t.canonical);
  set('meta[property="og:url"]', 'content', t.ogUrl);
  set('meta[property="og:title"]', 'content', t.title);
  set('meta[property="og:description"]', 'content', t.description);
  set('meta[name="twitter:title"]', 'content', t.title);
  set('meta[name="twitter:description"]', 'content', t.description);
}

export function sitemapXml() {
  const urls = ROUTES.map((r) => {
    const imgs = (r.images || [])
      .map((src) => `\n    <image:image><image:loc>${abs(src)}</image:loc></image:image>`)
      .join('');
    return `  <url>\n    <loc>${abs(r.path)}</loc>\n    <lastmod>${r.lastmod}</lastmod>${imgs}\n  </url>`;
  }).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls}
</urlset>
`;
}

export function robotsTxt() {
  return `# robots.txt for ${SITE_URL}
User-agent: *
Allow: /

User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /

User-agent: GPTBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Google-Extended
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;
}
