# syntax=docker/dockerfile:1
ARG PLONE_VERSION=6.2.3
FROM plone/server-builder:${PLONE_VERSION} AS builder

WORKDIR /app


# Built from the repository root: `docker build . -f backend/<Dockerfile>`.
# The demo project goes to `src`.
COPY backend/scripts/ scripts/
COPY backend src

# Install local requirements and pre-compile mo files
RUN <<EOT
    set -e
    bin/pip install mxdev uv
    sed -i 's/-e .\[test\]/./g' src/mx.ini
    cd /app/src
    # remove potentially existing virtualenv from local build
    rm -rf .venv
    ../bin/mxdev -c mx.ini
    ../bin/uv pip install -r requirements-mxdev.txt
    ../bin/python /compile_mo.py
EOT

FROM plone/server-prod-config:${PLONE_VERSION}

LABEL maintainer="PloneGov-BR" \
      org.label-schema.name="plone-code-block-backend" \
      org.label-schema.description="Code Block for Plone: demo backend image." \
      org.label-schema.vendor="PloneGov-BR"

# Copy /app from builder
COPY --from=builder /app /app

RUN <<EOT
    set -e
    ln -s /data /app/var
EOT
