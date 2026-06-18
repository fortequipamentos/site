import { site } from "@/lib/site";
import { equipment } from "@/lib/equipment";
import { faq } from "@/lib/faq";

/**
 * JSON-LD (@graph) para SEO e busca por IA:
 * LocalBusiness + WebSite + Product (por equipamento) + FAQPage.
 */
export function StructuredData() {
  const businessId = `${site.url}/#business`;

  const graph = [
    {
      "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
      "@id": businessId,
      name: site.name,
      description: site.description,
      url: site.url,
      telephone: `+${site.whatsappNumber}`,
      email: site.email,
      image: `${site.url}/og-image.png`,
      logo: `${site.url}/logos/logo-azul.png`,
      priceRange: "$$",
      address: {
        "@type": "PostalAddress",
        addressLocality: site.city,
        addressRegion: site.state,
        addressCountry: "BR",
      },
      areaServed: site.cities.map((c) => ({
        "@type": "City",
        name: c,
      })),
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "08:00",
          closes: "18:00",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Saturday"],
          opens: "08:00",
          closes: "12:00",
        },
      ],
      knowsAbout: equipment.map((e) => e.name),
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      inLanguage: "pt-BR",
      publisher: { "@id": businessId },
    },
    ...equipment.map((e) => ({
      "@type": "Product",
      name: e.name,
      description: e.description,
      image: `${site.url}${e.image}`,
      brand: { "@type": "Brand", name: site.shortName },
      category: "Aluguel de equipamentos para construção",
      offers: {
        "@type": "Offer",
        availability: "https://schema.org/InStock",
        priceCurrency: "BRL",
        businessFunction: "http://purl.org/goodrelations/v1#LeaseOut",
        seller: { "@id": businessId },
        areaServed: site.region,
      },
    })),
    {
      "@type": "FAQPage",
      mainEntity: faq.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ];

  const json = { "@context": "https://schema.org", "@graph": graph };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }}
    />
  );
}
