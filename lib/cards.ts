import {
  createCardsClient,
  type CardsClient,
  type CardsSiteConfig,
} from "@barga-studio/platform/cards";
import { cache } from "react";

// Cartes de visite de la plateforme Barga, lues sur l'API publique du CMS
// (`/api/barga-cards/…`) : le site et le CMS sont la même application, on
// l'appelle à son adresse interne.

const TIMEOUT_MS = 3_000;
const CONFIG_TTL_MS = 60_000;

// En production, `BARGA_INTERNAL_URL` évite de repasser par Internet
// (ex. http://127.0.0.1:3000 dans le conteneur).
const internalUrl = () =>
  process.env.BARGA_INTERNAL_URL ?? process.env.SERVER_URL ?? "http://127.0.0.1:8096";

export function cardsClient(): CardsClient {
  return createCardsClient({
    cmsUrl: internalUrl(),
    init: { next: { revalidate: 60 } } as RequestInit,
    fetch: (url, init) =>
      fetch(url, { ...init, signal: AbortSignal.timeout(TIMEOUT_MS) }),
  });
}

let cached: { config: CardsSiteConfig; at: number } | null = null;

/**
 * Préfixes des adresses de cartes, gardés une minute en mémoire : le proxy
 * les lit à chaque requête candidate. API injoignable : la dernière valeur
 * connue, ou `null` (le site continue sans les cartes).
 */
export async function cardsConfig(): Promise<CardsSiteConfig | null> {
  if (cached !== null && Date.now() - cached.at < CONFIG_TTL_MS)
    return cached.config;
  try {
    const config = await cardsClient().getConfig();
    cached = { config, at: Date.now() };
    return config;
  } catch {
    return cached?.config ?? null;
  }
}

/** Une carte publiée (introuvable ou API injoignable : null), une fois par requête. */
export const loadCard = cache(async (slug: string, lang: string | undefined) =>
  cardsClient()
    .getCard(slug, lang)
    .catch(() => null),
);
