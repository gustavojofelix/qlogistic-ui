# ---------- 1) Build stage ----------
FROM node:20-alpine AS builder
WORKDIR /app

# pnpm
RUN corepack enable && corepack prepare pnpm@10.14.0 --activate

# deps first (cache-friendly)
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml* ./
RUN pnpm install --frozen-lockfile

# bring the whole workspace (this includes root project.json + per-project project.json files)
COPY . .

# Clear NX and Angular caches before building
RUN rm -rf .nx/cache && rm -rf .angular/cache

# Build the Angular app by Nx project name
ARG APP_NAME=qlogistical
RUN pnpm nx build ${APP_NAME} --configuration=production

# ---------- 2) Runtime stage ----------
FROM nginx:1.27-alpine AS runtime

# SPA + /api reverse proxy
COPY nginx.conf /etc/nginx/conf.d/default.conf

# COPY the build output.
# IMPORTANT: set this to the app's real outputPath from its project.json
# Common values:
#   - dist/qlogistical/browser        (Angular application builder output)
#   - dist/qlogistical                (older configs)
# Check libs/apps/<project>/project.json -> targets.build.options.outputPath
ARG OUTPUT_PATH_WEB=dist/qlogistical/browser
COPY --from=builder /app/${OUTPUT_PATH_WEB} /usr/share/nginx/html

# health
RUN printf 'OK' > /usr/share/nginx/html/health

EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO- http://localhost/health || exit 1
CMD ["nginx", "-g", "daemon off;"]
