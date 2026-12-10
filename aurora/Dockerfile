# syntax=docker/dockerfile:1
# Built from the repository root: `docker build . -f aurora/Dockerfile`.
# The version of `@plone/aurora` in the `configDependencies` of
# `pnpm-workspace.yaml`. `make build-image` and the CI pass it.
ARG AURORA_VERSION=1.0.0-alpha.33
FROM plone/aurora-builder:${AURORA_VERSION} AS builder

# The app, without what `.dockerignore` lists, over the project of the builder
# image. The builder's pnpm store already has `@plone/aurora` and its
# dependencies: only what this app adds is downloaded.
COPY --chown=node aurora/ /app/
# The workspace in `pnpm-workspace.yaml` names the add-ons as
# `../packages/<name>`: next to `/app`, they are at `/packages/<name>`.
COPY --chown=node packages/code-block-core /packages/code-block-core
COPY --chown=node packages/aurora-code-block /packages/aurora-code-block

RUN <<EOT
    set -e
    # Keep pnpm from asking to recreate `node_modules`: there's no TTY here.
    export CI=true
    pnpm install --frozen-lockfile
    pnpm --filter @plonegovbr/code-block-core build
    pnpm build
    # Keep only what the server needs at runtime.
    pnpm install --prod --frozen-lockfile
EOT

FROM plone/aurora-prod-config:${AURORA_VERSION}

LABEL maintainer="PloneGov-BR" \
      org.label-schema.name="plone-code-block-aurora" \
      org.label-schema.description="Plone Aurora with the code block add-on." \
      org.label-schema.vendor="PloneGov-BR"

# The image runs `node server.js ./build/server/index.js` on port 3000.
COPY --from=builder /app/ /app/
# The workspace links in `node_modules` point to the add-ons.
COPY --from=builder /packages/ /packages/
