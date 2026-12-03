import { cardJsonLdScript, cardMetadata } from "@barga-studio/platform/cards";
import { BusinessCardPage } from "@barga-studio/platform/cards/react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { loadCard } from "../../../../lib/cards";

// Carte de visite (`/<préfixe>/<carte>`, réécrit ici par le proxy).

type Props = Readonly<{
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ lang?: string }>;
}>;

export async function generateMetadata(props: Props): Promise<Metadata> {
  const card = await loadCard((await props.params).slug, (await props.searchParams).lang);
  return card === null ? {} : cardMetadata(card);
}

export default async function CardRoute(props: Props) {
  const card = await loadCard((await props.params).slug, (await props.searchParams).lang);
  if (card === null) notFound();
  return (
    <>
      <script
        type="application/ld+json"
        // cardJsonLdScript échappe « </script> ».
        dangerouslySetInnerHTML={{ __html: cardJsonLdScript(card) }}
      />
      <BusinessCardPage card={card} />
    </>
  );
}
