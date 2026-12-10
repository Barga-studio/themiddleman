/** Données structurées pour Google (`<` échappé, comme le recommande le guide JSON-LD de Next). */
export default function JsonLd({ data }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</gu, "\\u003c") }} />;
}
