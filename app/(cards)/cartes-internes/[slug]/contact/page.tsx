import { cardMetadata } from "@barga-studio/platform/cards";
import { ConsentPage } from "@barga-studio/platform/cards/react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { loadCard } from "../../../../../lib/cards";

// Formulaire « Restons en contact » d'une carte (`/<préfixe>/<carte>/contact`).

type Props = Readonly<{
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ lang?: string }>;
}>;

export async function generateMetadata(props: Props): Promise<Metadata> {
  const card = await loadCard((await props.params).slug, (await props.searchParams).lang);
  return card === null ? {} : cardMetadata(card, true);
}

export default async function CardContactRoute(props: Props) {
  const card = await loadCard((await props.params).slug, (await props.searchParams).lang);
  if (card === null) notFound();
  return <ConsentPage card={card} />;
}
