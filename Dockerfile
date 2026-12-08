# Build stage
FROM node:20-alpine AS builder

WORKDIR /app

# Copy workspace files
COPY package*.json ./
COPY angular.json ./
COPY tsconfig.json ./
COPY projects ./projects/
COPY template.config.js ./

# Install dependencies
RUN npm ci

# Build the stock-market-ui project
RUN npm run build -- --project stock-market-ui --configuration production

# Runtime stage
FROM nginx:alpine

# Copy nginx configuration
COPY nginx.conf /etc/nginx/nginx.conf

# Copy built application from builder stage
COPY --from=builder /app/dist/stock-market-ui/browser /usr/share/nginx/html

# Expose port 80
EXPOSE 80

# Start nginx
CMD ["nginx", "-g", "daemon off;"]
