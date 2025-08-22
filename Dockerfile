# ---------- deps ----------
FROM node:20-bookworm-slim AS deps
WORKDIR /app

# Make npm installs more resilient in flaky networks
ENV NODE_ENV=development
RUN npm config set registry https://registry.npmjs.org/ \
 && npm config set fetch-retries 5 \
 && npm config set fetch-retry-factor 2 \
 && npm config set fetch-retry-mintimeout 20000 \
 && npm config set fetch-retry-maxtimeout 120000 \
 && npm config set network-timeout 600000 \
 && npm config set fund false \
 && npm config set audit false

COPY package.json package-lock.json ./
# If you use BuildKit, uncomment the cache line for faster builds:
# RUN --mount=type=cache,target=/root/.npm npm ci --no-audit --no-fund --loglevel=info
RUN npm ci --no-audit --no-fund --loglevel=info

# ---------- builder ----------
FROM node:20-bookworm-slim AS builder
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# ---------- runner ----------
FROM node:20-bookworm-slim AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
# Allow changing port at runtime if needed
ENV PORT=3000

# Create non-root user
RUN useradd -m -r -s /usr/sbin/nologin nextjs

# ---- Option A: generic copy (works without standalone) ----
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json
# If you read config at runtime, also copy it:
# COPY --from=builder /app/next.config.js ./next.config.js

# ---- Option B: standalone (smaller image) ----
# If you set `output: 'standalone'` in next.config.js,
# comment Option A above and use this instead:
# COPY --from=builder /app/public ./public
# COPY --from=builder /app/.next/standalone ./
# COPY --from=builder /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

# Basic healthcheck (200 OK on /)
HEALTHCHECK --interval=30s --timeout=5s --start-period=30s --retries=5 \
  CMD node -e "fetch('http://127.0.0.1:'+(process.env.PORT||3000)).then(r=>{if(r.ok)process.exit(0);process.exit(1)}).catch(()=>process.exit(1))"

CMD ["npm", "run", "start"]
