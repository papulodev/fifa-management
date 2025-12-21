# syntax=docker/dockerfile:1

# Build stage (instala deps incluyendo nativas como sqlite3)
FROM node:20-bookworm-slim AS build
WORKDIR /app

# Dependencias para compilar módulos nativos (sqlite3)
RUN apt-get update \
  && apt-get install -y --no-install-recommends python3 make g++ \
  && rm -rf /var/lib/apt/lists/*

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

# Runtime stage
FROM node:20-bookworm-slim AS runtime
WORKDIR /app
ENV NODE_ENV=production

COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/server.js ./server.js
COPY --from=build /app/src ./src
COPY --from=build /app/package.json ./package.json

EXPOSE 3000
CMD ["node", "/app/server.js"]
