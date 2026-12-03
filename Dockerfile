# Image du site themiddleman21 (Next.js + Payload + plateforme Barga), une
# seule application : site, admin, API et tâches programmées. Construite par
# Coolify depuis le dépôt GitHub.
ARG NODE_IMAGE=node:24.18.0-bookworm-slim@sha256:6f7b03f7c2c8e2e784dcf9295400527b9b1270fd37b7e9a7285cf83b6951452d

FROM ${NODE_IMAGE} AS dependencies
ENV PNPM_HOME=/pnpm
ENV PATH=${PNPM_HOME}:${PATH}
RUN corepack enable
WORKDIR /workspace
COPY package.json pnpm-lock.yaml .npmrc ./
# Jeton GitHub en lecture seule (paquets @barga-studio de GitHub Packages),
# variable de build de Coolify. Il ne sert qu'à cette étape : l'image finale
# ne contient ni ce jeton ni cette couche.
ARG BARGA_PACKAGES_TOKEN
RUN test -n "$BARGA_PACKAGES_TOKEN" || (echo "BARGA_PACKAGES_TOKEN manque (variable de build)" && exit 1) \
 && BARGA_PACKAGES_TOKEN="$BARGA_PACKAGES_TOKEN" corepack pnpm install --frozen-lockfile

FROM dependencies AS builder
ENV NEXT_TELEMETRY_DISABLED=1
COPY . .
RUN corepack pnpm build

FROM ${NODE_IMAGE} AS runner
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV HOSTNAME=0.0.0.0
ENV PORT=3000
# Images envoyées dans l'admin : volume persistant de Coolify sur /app/media.
ENV BARGA_MEDIA_DIR=/app/media
WORKDIR /app
RUN rm -rf /usr/local/lib/node_modules/npm /usr/local/lib/node_modules/corepack \
 && rm -f /usr/local/bin/npm /usr/local/bin/npx /usr/local/bin/corepack
COPY --from=builder --chown=10001:10001 /workspace/.next/standalone ./
COPY --from=builder --chown=10001:10001 /workspace/.next/static ./.next/static
# public/ : fichiers du site, et source des photos de la migration de contenu.
COPY --from=builder --chown=10001:10001 /workspace/public ./public
RUN mkdir -p /app/media && chown 10001:10001 /app/media
USER 10001:10001
EXPOSE 3000
# Migrations appliquées au démarrage (prodMigrations dans payload.config.ts).
HEALTHCHECK --interval=10s --timeout=3s --start-period=40s --retries=3 \
  CMD ["node", "-e", "fetch('http://127.0.0.1:3000/api/barga/health').then(r=>process.exit(r.ok?0:1),()=>process.exit(1))"]
CMD ["node", "server.js"]
