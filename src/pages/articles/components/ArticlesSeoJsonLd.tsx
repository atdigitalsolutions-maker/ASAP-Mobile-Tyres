const SITE_URL = import.meta.env.VITE_SITE_URL ?? "https://www.asapmobiletyres.co.uk";

const articlesListSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "name": "Mobile Tyre Fitting Articles &amp; Guides | ASAP Mobile Tyres",
      "description": "Expert guides, tips, and local tyre fitting information from ASAP Mobile Tyres. 60+ articles covering mobile tyre fitting across the UK.",
      "url": `${SITE_URL}/articles`,
      "publisher": {
        "@type": "Organization",
        "name": "ASAP Mobile Tyres",
        "url": SITE_URL
      }
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": `${SITE_URL}/`
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Articles",
          "item": `${SITE_URL}/articles`
        }
      ]
    }
  ]
};

export default function ArticlesSeoJsonLd() {
  return (
    <script type="application/ld+json">
      {JSON.stringify(articlesListSchema)}
    </script>
  );
}