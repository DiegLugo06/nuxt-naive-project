# Build stage
FROM node:20-alpine AS builder

# Set working directory
WORKDIR /app

# Set npm configuration for better Docker compatibility
ENV NPM_CONFIG_CACHE=/tmp/.npm-cache
ENV NPM_CONFIG_PREFER_OFFLINE=false
ENV NPM_CONFIG_AUDIT=false
ENV NPM_CONFIG_FUND=false

# Copy package.json and install dependencies
COPY package*.json ./

# Install dependencies with proper cache configuration
RUN npm install

# Copy the rest of the project files
COPY . .

# Clear build cache and build the Nuxt 3 project
RUN npm run build:clean || npm run build

# Production stage
FROM node:20-alpine AS production

# Set working directory
WORKDIR /app

# Set npm configuration for better Docker compatibility
ENV NPM_CONFIG_CACHE=/tmp/.npm-cache
ENV NPM_CONFIG_PREFER_OFFLINE=false
ENV NPM_CONFIG_AUDIT=false
ENV NPM_CONFIG_FUND=false

# Install only production dependencies
COPY package*.json ./
RUN npm ci --only=production

# Copy the built application from the previous stage
COPY --from=builder /app/.output .output

# Clear any remaining cache files
RUN rm -rf .nuxt .output/cache node_modules/.cache

# Expose the port Nuxt 3 runs on
EXPOSE 3000

# Define runtime environment variables
ARG NUXT_PUBLIC_FLASK_BACKEND_URL
ARG NUXT_PUBLIC_FLASK_BACKEND_KEY
ARG NUXT_PUBLIC_API_BASE_URL
ARG NUXT_PUBLIC_API_KEY

ENV NUXT_PUBLIC_FLASK_BACKEND_URL=${NUXT_PUBLIC_FLASK_BACKEND_URL}
ENV NUXT_PUBLIC_FLASK_BACKEND_KEY=${NUXT_PUBLIC_FLASK_BACKEND_KEY}
ENV NUXT_PUBLIC_API_BASE_URL=${NUXT_PUBLIC_API_BASE_URL}
ENV NUXT_PUBLIC_API_KEY=${NUXT_PUBLIC_API_KEY}

# Start the Nuxt app in production mode
CMD ["node", ".output/server/index.mjs"]

