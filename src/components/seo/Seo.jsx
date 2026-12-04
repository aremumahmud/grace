import Head from 'next/head';
import { business } from '../../data/business.js';

const DEFAULT_TITLE = `${business.name} — Compassionate In-Home Senior Care in ${business.address.city}, ${business.address.region}`;
const DEFAULT_DESC =
  'Grace & Valor Senior Care provides compassionate non-medical senior care across the Dallas–Fort Worth area, surrounding communities and East Texas — personal care, companionship, dementia support, veteran home care, respite and 24-hour care. Private pay, Medicaid, VA benefits and long-term care insurance accepted.';

/**
 * Per-page SEO: title, description, canonical, Open Graph, Twitter, keywords,
 * plus any JSON-LD passed via `jsonLd` (object or array of objects).
 */
export default function Seo({
  title,
  description = DEFAULT_DESC,
  path = '/',
  image = '/og-image.png',
  keywords,
  type = 'website',
  jsonLd,
  noindex = false,
}) {
  const fullTitle = title ? `${title} | ${business.name}` : DEFAULT_TITLE;
  const canonical = `${business.siteUrl}${path === '/' ? '' : path}`;
  const ogImage = image.startsWith('http') ? image : `${business.siteUrl}${image}`;
  const schemas = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [];

  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <link rel="canonical" href={canonical} />
      {noindex && <meta name="robots" content="noindex,nofollow" />}

      {/* Open Graph */}
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={business.name} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:locale" content="en_US" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {schemas.map((schema, i) => (
        <script
          type="application/ld+json"
          key={i}
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </Head>
  );
}
