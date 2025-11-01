export default function StructuredData() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Mitaka Brasil - Lavital Materiais Cirúrgicos",
    "url": "https://mitaka.lavital.com.br",
    "logo": "https://mitaka.lavital.com.br/images/mitaka-brasil-logo.png",
    "description": "Representação oficial da Mitaka USA no Brasil. Equipamentos de microcirurgia, microscópios cirúrgicos e sistemas de imagem fluorescente.",
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "BR"
    },
    "sameAs": [
      "https://www.lavital.com.br",
      "https://mitakausa.com"
    ]
  }

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Mitaka Brasil",
    "url": "https://mitaka.lavital.com.br",
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://mitaka.lavital.com.br/store?q={search_term_string}",
      "query-input": "required name=search_term_string"
    }
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
    </>
  )
}
