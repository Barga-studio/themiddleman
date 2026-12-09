import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import {
  bargaPlatform,
  bargaPlatformOptionsFromEnv,
  type BargaPlatformOptions,
} from "@barga-studio/platform";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { buildConfig } from "payload";

import { LegalPages } from "./collections/LegalPages";
import { Media } from "./collections/Media";
import { Users } from "./collections/Users";
import { Creations } from "./globals/Creations";
import { Home } from "./globals/Home";
import { SiteSettings } from "./globals/SiteSettings";
import { migrations } from "./migrations";

const rootDirectory = dirname(fileURLToPath(import.meta.url));

// `next build` charge cette config sans les variables d'exécution : valeurs
// neutres, jamais utilisées pour servir des requêtes.
const building = process.env.NEXT_PHASE === "phase-production-build";
const BUILD_PLACEHOLDERS: Record<string, string> = {
  BARGA_SITE_ID: "build",
  BARGA_SITE_NAME: "build",
  DATABASE_URL: "postgres://build@127.0.0.1:1/build",
  PAYLOAD_SECRET: "build-placeholder-not-a-secret",
};
const environment: Record<string, string | undefined> = building
  ? { ...BUILD_PLACEHOLDERS, ...process.env }
  : process.env;

function required(name: string): string {
  const value = environment[name];
  if (value === undefined || value === "") {
    throw new Error(
      `missing_environment:${name} (copiez .env.example vers .env)`,
    );
  }
  return value;
}

/** Options de la plateforme : l'environnement, et ce qui est propre au site. */
function platformOptions(): BargaPlatformOptions {
  const fromEnv = bargaPlatformOptionsFromEnv(environment);
  // Bijoux sur mesure : pas de services par commune, outils SEO seuls.
  return { ...fromEnv, seo: { ...fromEnv.seo, local: false } };
}

export default buildConfig({
  admin: {
    importMap: { baseDir: rootDirectory },
    meta: { titleSuffix: "· themiddleman21" },
    user: Users.slug,
  },
  collections: [Users, Media, LegalPages],
  globals: [Home, Creations, SiteSettings],
  // Site en français (/) et en anglais (/en) : un texte vide en anglais affiche le français.
  localization: {
    locales: [
      { code: "fr", label: "Français" },
      { code: "en", label: "English" },
    ],
    defaultLocale: "fr",
    fallback: true,
  },
  // Tâches des modules exécutées par le serveur lui-même (instrumentation.ts),
  // toutes files confondues, programmations comprises.
  jobs: { autoRun: [{ allQueues: true }] },
  cookiePrefix: environment.BARGA_SITE_ID ?? "payload",
  csrf:
    process.env.NODE_ENV === "production"
      ? []
      : (environment.DEV_CMS_ORIGINS ?? "")
          .split(",")
          .map((origin) => origin.trim())
          .filter((origin) => origin !== ""),
  db: postgresAdapter({
    pool: { connectionString: required("DATABASE_URL") },
    // Toujours des migrations, jamais `push` (voir la doc de la plateforme).
    push: false,
    migrationDir: join(rootDirectory, "migrations"),
    prodMigrations: migrations,
  }),
  plugins: [bargaPlatform(platformOptions())],
  secret: required("PAYLOAD_SECRET"),
  serverURL: environment.SERVER_URL ?? "",
  telemetry: false,
  typescript: { outputFile: join(rootDirectory, "payload-types.ts") },
});
