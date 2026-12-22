import { Helmet } from 'react-helmet-async';

function SEO({
  title,
  description,
  path = '/',
  noindex = false,
  image = '/images/logo.png',
}) {
  const siteUrl = import.meta.env.VITE_SITE_URL || '';
  const cleanPath = path.startsWith('/') ? path : `/${path}`;

  const baseUrl = siteUrl.replace(/\/$/, '');
  const pageUrl = baseUrl ? `${baseUrl}${cleanPath}` : '';
  const imageUrl = baseUrl ? `${baseUrl}${image}` : image;

  const defaultTitle = 'Antarang Art Studio | Art Academy in Virar';
  const defaultDescription =
    'Discover drawing, painting, music classes and creative workshops at Antarang Art Studio in Virar, Maharashtra.';

  const businessSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Antarang Art Studio',
    image: imageUrl,
    ...(pageUrl && { url: baseUrl }),
    telephone: '+917020768027',
    email: 'antarangart1@gmail.com',
    address: {
      '@type': 'PostalAddress',
      streetAddress:
        'Shop No. 11, Panchvati Building, RJ Nagar, Phoolpada Road',
      addressLocality: 'Virar',
      addressRegion: 'Maharashtra',
      postalCode: '401305',
      addressCountry: 'IN',
    },
    sameAs: [
      'https://www.instagram.com/antarang_art_academy/',
    ],
  };

  return (
    <Helmet>
      <html lang="en" />

      <title>{title || defaultTitle}</title>

      <meta
        name="description"
        content={description || defaultDescription}
      />

      <meta
        name="robots"
        content={noindex ? 'noindex, nofollow' : 'index, follow'}
      />

      {pageUrl && (
        <link rel="canonical" href={pageUrl} />
      )}

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Antarang Art Studio" />
      <meta property="og:title" content={title || defaultTitle} />
      <meta
        property="og:description"
        content={description || defaultDescription}
      />
      <meta property="og:image" content={imageUrl} />

      {pageUrl && (
        <meta property="og:url" content={pageUrl} />
      )}

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title || defaultTitle} />
      <meta
        name="twitter:description"
        content={description || defaultDescription}
      />
      <meta name="twitter:image" content={imageUrl} />

      {!noindex && (
        <script type="application/ld+json">
          {JSON.stringify(businessSchema)}
        </script>
      )}
    </Helmet>
  );
}

export default SEO;
