import { business } from '../data/business.js';
import { services } from '../data/services.js';

const sameAs = Object.values(business.social).filter(Boolean);

export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'HomeAndConstructionBusiness',
  additionalType: 'https://schema.org/LocalBusiness',
  '@id': `${business.siteUrl}/#organization`,
  name: business.name,
  description:
    "Non-medical senior care in Rowlett, TX — personal care, companionship, homemaking, dementia and Alzheimer's support, veteran home care, respite, medication reminders, transportation and 24-hour care.",
  url: business.siteUrl,
  logo: `${business.siteUrl}/images/logo.png`,
  image: `${business.siteUrl}/og-image.png`,
  telephone: '+14698532397',
  email: business.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: business.address.street,
    addressLocality: business.address.city,
    addressRegion: business.address.region,
    postalCode: business.address.postalCode,
    addressCountry: business.address.country,
  },
  geo: { '@type': 'GeoCoordinates', latitude: business.geo.lat, longitude: business.geo.lng },
  areaServed: [
    { '@type': 'City', name: 'Rowlett' },
    { '@type': 'City', name: 'Dallas' },
    { '@type': 'City', name: 'Fort Worth' },
    { '@type': 'AdministrativeArea', name: 'Dallas–Fort Worth Metroplex' },
    { '@type': 'AdministrativeArea', name: 'East Texas' },
    { '@type': 'AdministrativeArea', name: 'Texas' },
  ],
  openingHours: business.openingHours,
  paymentAccepted: 'Private pay, Medicaid, VA benefits, long-term care insurance',
  ...(sameAs.length ? { sameAs } : {}),
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Senior care services',
    itemListElement: services.map((s) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: s.title },
    })),
  },
};

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${business.siteUrl}/#website`,
  name: business.name,
  url: business.siteUrl,
  publisher: { '@id': `${business.siteUrl}/#organization` },
};

export function breadcrumbSchema(trail) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${business.siteUrl}${item.path}`,
    })),
  };
}

export function serviceSchema(service) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: service.title,
    name: service.title,
    description: service.lead,
    provider: { '@id': `${business.siteUrl}/#organization` },
    areaServed: { '@type': 'AdministrativeArea', name: 'Dallas–Fort Worth Metroplex, surrounding communities and East Texas' },
    url: `${business.siteUrl}/services/${service.slug}`,
  };
}

export function blogPostingSchema(post) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    image: `${business.siteUrl}${post.image}`,
    datePublished: post.date,
    dateModified: post.date,
    author: { '@type': 'Organization', name: business.name },
    publisher: { '@id': `${business.siteUrl}/#organization` },
    mainEntityOfPage: `${business.siteUrl}/blog/${post.slug}`,
    articleSection: post.category,
  };
}
