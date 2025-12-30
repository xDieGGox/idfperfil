# ---------- Etapa 1: Build ----------
FROM node:20-alpine AS builder
WORKDIR /app

ARG PNPM_VERSION=10.20.0
RUN npm i -g pnpm@${PNPM_VERSION}

# Copia manifiestos + .npmrc
COPY package.json pnpm-lock.yaml .npmrc ./

# Instala deps (layout hoisted via .npmrc)
RUN pnpm install --frozen-lockfile

# Copia SOLO el código fuente necesario
COPY astro.config.mjs tsconfig.json ./
COPY src ./src
COPY public ./public
# (si tienes otros archivos necesarios para build, añádelos aquí)

# Build
RUN pnpm run build

# ---------- Etapa 2: Servidor estático ----------
FROM nginx:stable-alpine AS runner
WORKDIR /usr/share/nginx/html
RUN rm -rf ./*
COPY --from=builder /app/dist ./
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
