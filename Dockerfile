# syntax=docker/dockerfile:1

# build stage
FROM oven/bun:1.3.14 AS builder

WORKDIR /app

# Copy dependency manifests first to leverage Docker cache.
COPY package.json bun.lock ./

# Install dependencies. Use --frozen-lockfile to ensure reproducible builds.
RUN bun install --frozen-lockfile

# Copy the rest of the application source code.
COPY . .

# Build the production bundle. Outputs to /app/dist by default for Vite.
RUN bun run build

# prod stage
FROM nginx:1.27-alpine-slim AS production

# Remove the default Nginx website.
RUN rm -rf /usr/share/nginx/html/*

# Copy the custom Nginx configuration for a single-page application.
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy the built static assets from the builder stage.
COPY --from=builder /app/dist /usr/share/nginx/html

# Expose the HTTP port.
EXPOSE 80

# Run Nginx in the foreground.
CMD ["nginx", "-g", "daemon off;"]
