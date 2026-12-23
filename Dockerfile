# syntax=docker/dockerfile:1

ARG NODE_IMAGE=node:22-bookworm-slim

# ---- deps: install exactly what package-lock.json pins ----
FROM ${NODE_IMAGE} AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

# ---- build: compile the standalone Next.js server ----
FROM ${NODE_IMAGE} AS build
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1

# Build-time values, one image per environment: Next inlines NEXT_PUBLIC_* into the bundle.
# Declared as ARG only (no ENV): a build arg that is not passed stays unset during
# `npm run build`, so the code's `??` / `||` defaults still apply. Omit an arg rather than
# passing it empty. ARG values are not kept in the final image.
ARG NEXT_PUBLIC_URL

COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# ---- runner: only the standalone output, run as the unprivileged node user ----
FROM ${NODE_IMAGE} AS runner
WORKDIR /app
ENV NODE_ENV=production \
    PORT=3000 \
    HOSTNAME=0.0.0.0 \
    NEXT_TELEMETRY_DISABLED=1

COPY --from=build --chown=node:node /app/public ./public
COPY --from=build --chown=node:node /app/.next/standalone ./
COPY --from=build --chown=node:node /app/.next/static ./.next/static
# Read from disk at request time (process.cwd()).
COPY --from=build --chown=node:node /app/registry.json ./registry.json
COPY --from=build --chown=node:node /app/src ./src
COPY --from=build --chown=node:node /app/tailwind.config.ts ./tailwind.config.ts

USER node
EXPOSE 3000
# Exec form so SIGTERM from ECS reaches node directly. Health checks come from the ALB.
CMD ["node", "server.js"]
