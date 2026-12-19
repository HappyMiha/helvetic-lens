FROM node:24-alpine@sha256:e67514e5d0f6c46656005e1b693b2ec9d52e80b641307de684d4a015ba7a4eaf AS build
WORKDIR /app
COPY package.json package-lock.json ./
COPY apps/web/package.json apps/web/package.json
RUN npm ci
# Keep Node build checks and their shared fixtures together. These are build-only;
# the runtime stage below copies only the standalone app and static assets.
COPY scripts/*.mjs scripts/
COPY docs/monitoring-v2/evidence/mv2-069-source-proof.json docs/monitoring-v2/evidence/mv2-069-source-proof.json
COPY services/api/helvetic_lens/trademark_export_labels.json services/api/helvetic_lens/trademark_export_labels.json
COPY services/api/helvetic_lens/monitoring_assistant_help.json services/api/helvetic_lens/monitoring_assistant_help.json
COPY apps/web apps/web
COPY packages/catalog packages/catalog
ARG HELVETIC_LENS_API_URL=http://api:8000
ENV HELVETIC_LENS_API_URL=$HELVETIC_LENS_API_URL
ENV NEXT_TELEMETRY_DISABLED=1
ARG HELVETIC_LENS_SKIP_TESTS=0
# Only the exact-SHA emergency invocation supplies 1. Compilation and TypeScript
# still run; the normal root build retains every Node and localization check.
RUN case "$HELVETIC_LENS_SKIP_TESTS" in \
      0) npm run build ;; \
      1) npm run build --workspace apps/web ;; \
      *) echo "Invalid test bypass value" >&2; exit 2 ;; \
    esac

FROM node:24-alpine@sha256:e67514e5d0f6c46656005e1b693b2ec9d52e80b641307de684d4a015ba7a4eaf
WORKDIR /app
LABEL org.opencontainers.image.licenses="Apache-2.0"
COPY LICENSE NOTICE THIRD_PARTY_NOTICES.md ./
ENV NODE_ENV=production
ENV HOSTNAME=0.0.0.0
COPY --from=build /app/apps/web/.next/standalone ./
COPY --from=build /app/apps/web/.next/static ./apps/web/.next/static
EXPOSE 3000
CMD ["node", "apps/web/server.js"]
