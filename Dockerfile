# ---- base versions ----
ARG NODE_VERSION=20.15.1

# ---- deps layer: install node_modules with npm ci ----
FROM node:${NODE_VERSION}-alpine AS deps
WORKDIR /app
# musl-friendly bits for Next/SWC/sharp
RUN apk add --no-cache libc6-compat
COPY package.json package-lock.json ./
# Use npm ci for reproducible builds
RUN npm ci

# ---- builder: build Next app ----
FROM node:${NODE_VERSION}-alpine AS builder
WORKDIR /app
RUN apk add --no-cache libc6-compat
ENV NEXT_TELEMETRY_DISABLED=1
COPY --from=deps /app/node_modules ./node_modules
COPY . .
# If you add `output: 'standalone'` to next.config.js, the next step will produce .next/standalone
RUN npm run build

# ---- runner: minimal production image ----
FROM node:${NODE_VERSION}-alpine AS runner
WORKDIR /app

# Good defaults
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
# (Optional) increase V8 heap if your build/pages are heavy
# ENV NODE_OPTIONS=--max-old-space-size=2048

# Non-root user
RUN addgroup -S nodejs && adduser -S nextjs -G nodejs

# --- Option A: generic (works without standalone) ---
# Copy the build output + runtime deps
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json
# If you read config at runtime, also:
# COPY --from=builder /app/next.config.js ./next.config.js

# --- Option B: standalone (smaller image) ---
# If you set `output: 'standalone'` in next.config.js, comment out Option A above
# and uncomment this block instead:
# COPY --from=builder /app/public ./public
# COPY --from=builder /app/.next/standalone ./
# COPY --from=builder /app/.next/static ./.next/static

USER nextjs
EXPOSE 3000
# Use "start" so Next serves the built app
CMD ["npm", "run", "start"]
