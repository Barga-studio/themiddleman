import { withPayload } from "@payloadcms/next/withPayload";

/** @type {import("next").NextConfig} */
const nextConfig = {
  allowedDevOrigins: [
    "127.0.0.1",
    "localhost",
    ...(process.env.NEXT_DEV_ORIGINS ?? "")
      .split(",")
      .map((origin) => origin.trim())
      .filter((origin) => origin !== ""),
  ],
  devIndicators: false,
  // Métadonnées (lues dans le CMS) dans l'en-tête pour tous, pas en flux.
  htmlLimitedBots: /.*/,
  distDir: process.env.NEXT_DIST_DIR ?? ".next",
  output: "standalone",
  poweredByHeader: false,
};

export default withPayload(nextConfig);
