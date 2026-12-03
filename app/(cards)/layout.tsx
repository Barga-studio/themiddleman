import type { ReactNode } from "react";

// Pages de cartes de visite : leur propre document, sans les styles ni les
// scripts du site (la carte apporte les siens).
export const dynamic = "force-dynamic";

export default function CardsLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
