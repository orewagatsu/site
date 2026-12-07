import { Helmet, HelmetProvider } from "react-helmet-async";
import { getLocalBusinessSchema } from "../utils/sitemap";
import { SEO_CONFIG } from "../config/seo";

interface HreflangAlternate {
  hreflang: string;
  href: string;
}

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  author?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogType?: string;
  ogImage?: string;
  twitterTitle?: string;
  twitterDescription?: string;
  twitterCard?: string;
  robots?: string;
  canonical?: string;
  lang?: string;
  structuredData?: object;
  isLocalBusiness?: boolean;
  hreflangAlternates?: HreflangAlternate[];
}

const defaultSEO = {
  title: SEO_CONFIG.defaultTitle,
  description: SEO_CONFIG.defaultDescription,
  keywords: SEO_CONFIG.defaultKeywords,
  author: "Dream English School",
  ogType: "website",
  ogImage: SEO_CONFIG.defaultImage,
  twitterCard: "summary_large_image",
  lang: "ja",
};

export default function SEO({
  title,
  description,
  keywords,
  author = defaultSEO.author,
  ogTitle,
  ogDescription,
  ogType = defaultSEO.ogType,
  ogImage = defaultSEO.ogImage,
  twitterTitle,
  twitterDescription,
  twitterCard = defaultSEO.twitterCard,
  robots = "index, follow",
  canonical,
  lang = defaultSEO.lang,
  structuredData,
  isLocalBusiness = false,
  hreflangAlternates,
}: SEOProps) {
  const finalTitle = title || defaultSEO.title;
  const finalDescription = description || defaultSEO.description;
  const finalKeywords = keywords || defaultSEO.keywords;
  const finalOgTitle = ogTitle || finalTitle;
  const finalOgDescription = ogDescription || finalDescription;
  const finalTwitterTitle = twitterTitle || finalTitle;
  const finalTwitterDescription = twitterDescription || finalDescription;

  // Check if we're in a storyboard context (iframe)
  const isInStoryboard = () => {
    try {
      return window.self !== window.top || window.location.pathname.includes('/tempobook');
    } catch {
      return true; // Assume storyboard if we can't check
    }
  };

  // Don't render SEO in storyboards to avoid helmet errors
  if (isInStoryboard()) {
    return null;
  }

  // Use enhanced local business schema or provided structured data
  const finalStructuredData = structuredData || (isLocalBusiness ? getLocalBusinessSchema() : getLocalBusinessSchema());

  return (
    <Helmet>
      <html lang={lang} />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>{finalTitle}</title>
      <meta name="description" content={finalDescription} />
      <meta name="keywords" content={finalKeywords} />
      <meta name="author" content={author} />
      <meta name="robots" content={robots} />

      {/* Local SEO specific tags */}
      <meta name="geo.region" content="JP-07" />
      <meta name="geo.placename" content="Iwaki, Fukushima" />
      <meta name="geo.position" content="37.048856;140.903283" />
      <meta name="ICBM" content="37.048856, 140.903283" />

      {/* Open Graph / Facebook */}
      <meta property="og:title" content={finalOgTitle} />
      <meta property="og:description" content={finalOgDescription} />
      <meta property="og:type" content={ogType} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:site_name" content={SEO_CONFIG.siteName} />
      <meta property="og:locale" content={lang === 'ja' ? 'ja_JP' : 'en_US'} />
      <meta property="og:street-address" content="Sakumachi 3-chome−２−13" />
      <meta property="og:locality" content="Iwaki" />
      <meta property="og:region" content="Fukushima" />
      <meta property="og:postal-code" content="970-8026" />
      <meta property="og:country-name" content="Japan" />

      {/* Twitter */}
      <meta name="twitter:card" content={twitterCard} />
      <meta name="twitter:title" content={finalTwitterTitle} />
      <meta name="twitter:description" content={finalTwitterDescription} />
      <meta name="twitter:image" content={ogImage} />

      {/* Canonical URL */}
      {canonical && <link rel="canonical" href={canonical} />}

      {/* Hreflang alternates for bilingual pages */}
      {hreflangAlternates?.map(({ hreflang, href }) => (
        <link key={hreflang} rel="alternate" hrefLang={hreflang} href={href} />
      ))}

      {/* Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify(finalStructuredData)}
      </script>

      {/* Additional SEO tags */}
      <meta name="theme-color" content="#fb923c" />
      <link rel="icon" type="image/svg+xml" href="/dream-favicon.svg" />
      
      {/* Local business specific meta tags */}
      <meta name="business:contact_data:street_address" content="Sakumachi 3-chome−２−13" />
      <meta name="business:contact_data:locality" content="Iwaki" />
      <meta name="business:contact_data:region" content="Fukushima" />
      <meta name="business:contact_data:postal_code" content="970-8026" />
      <meta name="business:contact_data:country_name" content="Japan" />
      <meta name="business:contact_data:phone_number" content="+81-80-2839-8777" />
      <meta name="business:contact_data:email" content="iwakidream@outlook.com" />
    </Helmet>
  );
}